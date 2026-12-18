import { useLang, useLocation, useSite } from '@rspress/core/runtime';
import {
  HomeLayout as OriginalHomeLayout,
  type LayoutProps,
  Layout as OriginalLayout,
} from '@rspress/core/theme-original';
import {
  Search as PluginAlgoliaSearch,
  ZH_LOCALES,
} from '@rspress/plugin-algolia/runtime';
import { createElement, useEffect } from 'react';
import {
  globalNav,
  homeAssistantNav,
} from '../scripts/nav-config';

// 导出所有核心主题组件
export * from '@rspress/core/theme-original';
export { LlmsViewOptions } from './LlmsViewOptions';

function resolveNavByPathname(pathname: string) {
  if (pathname.startsWith('/home-assistant')) {
    return homeAssistantNav;
  }

  return globalNav;
}

function Layout(props: LayoutProps) {
  const { pathname, hash } = useLocation();
  const { site } = useSite();

  site.themeConfig = {
    ...site.themeConfig,
    nav: resolveNavByPathname(pathname),
  };

  // Rspress 的 hash 链接只更新地址栏，这里补上锚点滚动（如首页「赞助」按钮定位到赞助区）
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    const target = document.getElementById(id);
    if (!target) return;
    const timer = window.setTimeout(() => {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    return () => window.clearTimeout(timer);
  }, [pathname, hash]);

  return createElement(OriginalLayout, props);
}

function HomeLayout() {
  return createElement(OriginalHomeLayout, {
    afterFeatures: createElement(
      'section',
      { className: 'home-sponsors', id: 'sponsor' },
      createElement(
        'div',
        { className: 'home-sponsors__inner' },
        createElement('p', { className: 'home-sponsors__eyebrow' }, 'Sponsor'),
        createElement('h2', { className: 'home-sponsors__title' }, '服务器赞助商信息'),
        createElement(
          'p',
          { className: 'home-sponsors__intro' },
          '感谢以下赞助商的支持。',
        ),
        createElement(
          'a',
          {
            className: 'home-sponsors__card',
            href: 'https://www.coolkit.cn/',
            target: '_blank',
            rel: 'noopener noreferrer',
          },
          createElement('span', { className: 'home-sponsors__badge' }, '服务器赞助'),
          createElement('h3', { className: 'home-sponsors__name' }, '深圳酷宅科技有限公司'),
          createElement(
            'p',
            { className: 'home-sponsors__desc' },
            '为 Home Assistant OS 极速版 与 OTA 服务 提供服务器长期支持。',
          ),
          createElement('span', { className: 'home-sponsors__link' }, '访问官网'),
        ),
        createElement(
          'div',
          { className: 'home-sponsors__qr' },
          createElement('h3', { className: 'home-sponsors__qr-title' }, '扫码赞助'),
          createElement(
            'p',
            { className: 'home-sponsors__qr-intro' },
            '如果本站对你有帮助，欢迎扫码赞助 Home Assistant OS 极速版、加载项（应用）与站点内容的持续维护。',
          ),
          createElement(
            'div',
            { className: 'home-sponsors__qr-grid' },
            createElement(
              'figure',
              { className: 'home-sponsors__qr-item' },
              createElement('img', {
                src: '/images/WeChat_Pay.jpg',
                alt: '微信赞助',
                loading: 'lazy',
              }),
              createElement('figcaption', null, '微信赞助'),
            ),
            createElement(
              'figure',
              { className: 'home-sponsors__qr-item' },
              createElement('img', {
                src: '/images/Ali_Pay.jpg',
                alt: '支付宝赞助',
                loading: 'lazy',
              }),
              createElement('figcaption', null, '支付宝赞助'),
            ),
          ),
        ),
      ),
    ),
  });
}

function Search() {
  const lang = useLang();

  return createElement(PluginAlgoliaSearch, {
    docSearchProps: {
      appId: '3QBOJD1WV0',
      apiKey: 'a63be28a9d0f1a58da227f2d97a08073',
      indexName: 'hasscn.top',
      searchParameters: {
        facetFilters: [`lang:${lang}`],
      },
    },
    locales: ZH_LOCALES,
  });
}

export { HomeLayout, Layout, Search };
