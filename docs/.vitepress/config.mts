import { defineConfig } from 'vitepress'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  title: "Jiangmiao's Blog",
  description: "Network Security / VPN Traffic Detection / AI Research",
  themeConfig: {
    nav: [
      { text: '首页', link: '/' },
      { text: '项目', link: '/projects/' },
      { text: '学习', link: '/study/' },
      { text: '实验', link: '/research/' },
      { text: '计划', link: '/plans/' }
    ],

    sidebar: {
      '/projects/': [
        {
          text: '项目',
          items: [
            {
              text: 'VPN流量检测系统',
              link: '/projects/vpn-detection'
            },
            {
              text: 'AIkaoyan',
              link: '/projects/ml-detection'
            }
          ]
        }
      ],

      '/study/': [
        {
          text: '学习笔记',
          items: [
            {
              text: 'PyTorch',
              link: '/study/pytorch'
            },
            {
              text: 'WireGuard分析',
              link: '/study/wireguard'
            }
          ]
        }
      ]
    },

    socialLinks: [
      {
        icon: 'github',
        link: 'https://github.com/gsdgb'
      }
    ]
  }
})
