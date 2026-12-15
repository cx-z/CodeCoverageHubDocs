import { defineConfig, type DefaultTheme } from 'vitepress'

const origin = 'https://cx-z.github.io'
const base = '/CodeCoverageHubDocs/'

function sidebar(zh: boolean): DefaultTheme.SidebarItem[] {
  const prefix = zh ? '/zh' : ''
  return [
    {
      text: zh ? '了解平台' : 'Understand the platform',
      items: [
        { text: zh ? '项目介绍' : 'Overview', link: `${prefix}/guide/overview` },
        { text: zh ? '真实效果与证据' : 'Real results & evidence', link: `${prefix}/guide/results` },
        { text: zh ? '快速开始' : 'Getting started', link: `${prefix}/guide/getting-started` },
        { text: zh ? '整体架构' : 'Architecture', link: `${prefix}/architecture/overview` },
        { text: zh ? '覆盖率口径' : 'Coverage semantics', link: `${prefix}/guide/coverage-semantics` }
      ]
    },
    {
      text: zh ? '组件接入' : 'Integrate components',
      items: [
        { text: 'iOS · LLVM', link: `${prefix}/ios/` },
        { text: 'Android · JaCoCo', link: `${prefix}/android/` },
        { text: zh ? '共享服务端' : 'Shared server', link: `${prefix}/server/` },
        { text: zh ? 'GitLab MR 扩展' : 'GitLab MR extension', link: `${prefix}/gitlab/` }
      ]
    },
    {
      text: zh ? '更多资料' : 'Resources',
      items: [
        { text: zh ? '排查与常见问题' : 'Troubleshooting & FAQ', link: `${prefix}/guide/faq` },
        { text: zh ? '仓库与文档' : 'Repositories & docs', link: `${prefix}/resources` },
        { text: zh ? '支持范围与路线图' : 'Support & roadmap', link: `${prefix}/roadmap` }
      ]
    }
  ]
}

export default defineConfig({
  title: 'CodeCoverageHub',
  description: 'Runtime code coverage for iOS and Android. Connect real-device testing, LLVM, JaCoCo and GitLab merge request diff coverage.',
  base,
  lastUpdated: true,
  sitemap: { hostname: `${origin}${base}` },
  head: [
    ['link', { rel: 'icon', type: 'image/svg+xml', href: `${base}logo.svg` }],
    ['meta', { name: 'theme-color', content: '#087f8c' }],
    ['meta', { property: 'og:site_name', content: 'CodeCoverageHub' }],
    ['meta', { property: 'og:type', content: 'website' }],
    ['meta', { name: 'twitter:card', content: 'summary' }]
  ],
  transformHead({ pageData }) {
    const path = pageData.relativePath.replace(/\.md$/, '.html').replace(/(^|\/)index\.html$/, '$1')
    const alternate = path.startsWith('zh/') ? path.slice(3) : `zh/${path}`
    const description = pageData.description || 'CodeCoverageHub runtime coverage documentation.'
    return [
      ['link', { rel: 'canonical', href: `${origin}${base}${path}` }],
      ['link', { rel: 'alternate', hreflang: path.startsWith('zh/') ? 'zh-CN' : 'en', href: `${origin}${base}${path}` }],
      ['link', { rel: 'alternate', hreflang: path.startsWith('zh/') ? 'en' : 'zh-CN', href: `${origin}${base}${alternate}` }],
      ['meta', { property: 'og:title', content: `${pageData.title} | CodeCoverageHub` }],
      ['meta', { property: 'og:description', content: description }],
      ['meta', { property: 'og:url', content: `${origin}${base}${path}` }]
    ]
  },
  locales: {
    root: {
      label: 'English', lang: 'en',
      themeConfig: {
        nav: [
          { text: 'Guide', link: '/guide/getting-started' },
          { text: 'Architecture', link: '/architecture/overview' },
          { text: 'Components', items: [
            { text: 'iOS · LLVM', link: '/ios/' },
            { text: 'Android · JaCoCo', link: '/android/' },
            { text: 'Server', link: '/server/' },
            { text: 'GitLab extension', link: '/gitlab/' }
          ] },
          { text: 'Roadmap', link: '/roadmap' }
        ],
        sidebar: sidebar(false),
        editLink: { pattern: 'https://github.com/cx-z/CodeCoverageHubDocs/edit/main/docs/:path', text: 'Edit this page on GitHub' },
        footer: { message: 'Runtime evidence. Traceable builds. Reviewable changes.', copyright: 'CodeCoverageHub · Open-source mobile coverage platform' }
      }
    },
    zh: {
      label: '简体中文', lang: 'zh-CN', title: 'CodeCoverageHub',
      description: '连接 iOS / LLVM、Android / JaCoCo 真机测试与 GitLab MR 增量代码覆盖率的开源平台。',
      themeConfig: {
        nav: [
          { text: '接入指南', link: '/zh/guide/getting-started' },
          { text: '整体架构', link: '/zh/architecture/overview' },
          { text: '组件', items: [
            { text: 'iOS · LLVM', link: '/zh/ios/' },
            { text: 'Android · JaCoCo', link: '/zh/android/' },
            { text: '共享服务端', link: '/zh/server/' },
            { text: 'GitLab 扩展', link: '/zh/gitlab/' }
          ] },
          { text: '路线图', link: '/zh/roadmap' }
        ],
        sidebar: sidebar(true),
        outline: { label: '本页目录' },
        docFooter: { prev: '上一页', next: '下一页' },
        lastUpdated: { text: '最后更新' },
        returnToTopLabel: '返回顶部', sidebarMenuLabel: '菜单', darkModeSwitchLabel: '外观',
        editLink: { pattern: 'https://github.com/cx-z/CodeCoverageHubDocs/edit/main/docs/:path', text: '在 GitHub 上编辑此页' },
        footer: { message: '采集执行证据，追溯测试构建，查看变更覆盖。', copyright: 'CodeCoverageHub · 开源移动端覆盖率平台' }
      }
    }
  },
  themeConfig: {
    logo: '/logo.svg',
    socialLinks: [{ icon: 'github', link: 'https://github.com/cx-z/CodeCoverageHub' }],
    outline: [2, 3],
    search: {
      provider: 'local',
      options: {
        locales: {
          zh: { translations: {
            button: { buttonText: '搜索文档', buttonAriaLabel: '搜索文档' },
            modal: { noResultsText: '没有找到结果', resetButtonTitle: '清除搜索', footer: { selectText: '选择', navigateText: '切换', closeText: '关闭' } }
          } }
        }
      }
    }
  }
})
