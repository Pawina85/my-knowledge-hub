// @ts-check
import {themes as prismThemes} from 'prism-react-renderer';

/** @type {import('@docusaurus/types').Config} */
const config = {
  title: 'Professional Knowledge Hub',
  tagline: 'Projects, documentation, and learning notes',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://pawina85.github.io',
  baseUrl: '/notes/',

  organizationName: 'Pawina85',
  projectName: 'notes',

  onBrokenLinks: 'throw',

  i18n: {
    defaultLocale: 'en',
    locales: ['en'],
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.js',
          routeBasePath: 'docs',
        },
        blog: false, // 👈 remove blog for minimal look
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],

  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },

    navbar: {
      title: 'Knowledge Hub',
      items: [
        {to: '/docs/intro', label: 'Documentation', position: 'left'},
        {to: '/projects', label: 'Projects', position: 'left'},
        {
          href: 'https://github.com/Pawina85/notes',
          label: 'GitHub',
          position: 'right',
        },
      ],
    },

    footer: {
      style: 'light',
      copyright: `© ${new Date().getFullYear()} Pawina`,
    },

    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
    },
  },
};

export default config;
