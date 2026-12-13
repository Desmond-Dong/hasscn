const fs = require('fs');
const path = require('path');
const { SRC, parseFm } = require('./sections.cjs');
const { loadJson, loadActions, buildIntegrationFm, buildPageCtx, INTEG_DIR } = require('./context.cjs');
const { renderLiquid } = require('./liquid.cjs');

const siteActions = loadActions();
const CASES = ['_integrations/aeotec.markdown', '_integrations/abrp.markdown', '_integrations/actiontec.markdown'];

for (const file of CASES) {
  const full = path.join(SRC, file);
  const { attrs, body } = parseFm(fs.readFileSync(full, 'utf8'));
  const domain = attrs.ha_domain || path.basename(file, '.markdown');
  const fm = buildIntegrationFm(attrs, loadJson(path.join(INTEG_DIR, `${domain}.json`)));
  const ctx = buildPageCtx(fm);
  ctx.site = { actions: siteActions };
  const flags = [];
  const out = renderLiquid(body, ctx, flags);
  console.log(`\n########## ${file} flags=${JSON.stringify([...new Set(flags)])}`);
  const lines = out.split('\n').filter((l) => l.trim());
  console.log(lines.slice(0, 4).join('\n'));
  const i = lines.findIndex((l) => /details|summary|Works with|合作伙伴|formatted_type|works_with/.test(l));
  if (i >= 0) console.log('...\n' + lines.slice(i, i + 8).join('\n'));
}
