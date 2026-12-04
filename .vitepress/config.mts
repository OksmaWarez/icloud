import { defineConfig } from 'vitepress'
import multimdTable from 'markdown-it-multimd-table'
import footnote from 'markdown-it-footnote'

// https://vitepress.dev/reference/site-config
export default defineConfig({
  base: '/icloud/',
  markdown: {
    config: (md) => {
      md.use(footnote, multimdTable, {
        rowspan: true, // Enables column/row merging syntax
      })
      md.renderer.rules.footnote_anchor = (tokens, idx, options, env, slf) => {
        if (tokens[idx].meta.subId > 0) return ''

        const id = slf.rules.footnote_anchor_name!(tokens, idx, options, env, slf)
        return ` <a href="#fnref${id}" class="footnote-backref">\u21a9\uFE0E</a>`
      }
      md.renderer.rules.footnote_caption = (tokens, idx) => {
        return `[${Number(tokens[idx].meta.id) + 1}]`
      }
    }
  },
  title: "iCloud Bypass Guide",
  description: "A complete iCloud bypassing guide, from stock to bypassed.",
  ignoreDeadLinks: true,
  themeConfig: {
    // https://vitepress.dev/reference/default-theme-config
    nav: [
      { text: 'Home', link: '/' },
      { text: 'Compatibility Chart', link: '/charts/' }
    ],

    sidebar: [
      {
        items: [
          { text: 'iCloud Bypass Guide' , link: '/' },
          { text: 'Get Started', link: '/charts/' },
          { text: 'Sideloading without Setup.app', link: '/guides/misc/sideloading-without-setupapp' },
          { text: 'iTunes Syncing without Setup.app', link: '/guides/misc/itunes-syncing-without-setupapp' },
          { text: 'Pwning with checkm8-a5', link: '/guides/misc/pwning-with-checkm8-a5' },
          { text: 'Bypassing MDM', link: '/guides/misc/bypassing-mdm' },
        ]
      }
    ],

    socialLinks: [
      { icon: 'github', link: 'https://github.com/OksmaWarez/icloud' },
      { icon: 'discord', link: 'https://discord.gg/QewGtKS4dP' }
    ]
  }
})