import { defineConfig } from 'vitepress'

export default defineConfig({
  base: '/vitepress-sandbox/',
  title: 'なんかすごいプロダクト',
  description: 'なんかすごいプロダクトの仕様・設計ドキュメントです',
  lang: 'ja',

  themeConfig: {
    siteTitle: 'なんかすごいプロダクト',

    nav: [
      { text: 'ホーム', link: '/' },
      { text: 'はじめに', link: '/spec/' },
      { text: 'PRD', link: '/spec/prd/overview' },
      { text: '画面', link: '/spec/screens/cart' },
      { text: '機能', link: '/spec/features/auth/login' },
    ],

    sidebar: {
      '/spec/': [
        {
          text: 'はじめに',
          items: [
            { text: 'ドキュメント索引', link: '/spec/' },
          ],
        },
        {
          text: 'PRD',
          items: [
            { text: 'プロダクト概要', link: '/spec/prd/overview' },
            { text: 'リリース計画', link: '/spec/prd/release-plan' },
          ],
        },
        {
          text: '画面',
          items: [
            { text: 'カート', link: '/spec/screens/cart' },
            { text: 'チェックアウト', link: '/spec/screens/checkout' },
          ],
        },
        {
          text: '機能 - 認証',
          collapsed: false,
          items: [
            { text: 'ログイン', link: '/spec/features/auth/login' },
            { text: '新規登録', link: '/spec/features/auth/signup' },
            { text: '再同意', link: '/spec/features/auth/re-consent' },
          ],
        },
        {
          text: '機能 - コマース',
          collapsed: false,
          items: [
            { text: 'クーポンシステム', link: '/spec/features/commerce/coupon-system' },
            { text: 'ポイントシステム', link: '/spec/features/commerce/point-system' },
            { text: 'カートロジック', link: '/spec/features/commerce/cart-logic' },
          ],
        },
        {
          text: '機能 - 法的',
          collapsed: false,
          items: [
            { text: '利用規約', link: '/spec/features/legal/terms' },
            { text: 'プライバシーポリシー', link: '/spec/features/legal/privacy' },
          ],
        },
        {
          text: '機能 - 通知',
          collapsed: false,
          items: [
            { text: 'トランザクションメール', link: '/spec/features/notification/transactional-email' },
            { text: 'プッシュ通知', link: '/spec/features/notification/push' },
          ],
        },
      ],
    },

    socialLinks: [
      { icon: 'github', link: 'https://github.com/kumamoto-tsuyoshi/vitepress-sandbox' },
    ],

    footer: {
      message: 'サンプルドキュメントです。実際の機密情報は含まれていません。',
    },

    search: {
      provider: 'local',
    },

    editLink: {
      pattern: 'https://github.com/kumamoto-tsuyoshi/vitepress-sandbox/edit/main/docs/:path',
      text: 'このページを編集する',
    },

    lastUpdated: {
      text: '最終更新日',
    },
  },
})
