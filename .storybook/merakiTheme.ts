import { create } from 'storybook/theming/create';

/**
 * Storybook's own chrome (sidebar, toolbar, docs pages) in Meraki's brand.
 * Values mirror src/styles/tokens.css; the theme cannot read CSS variables,
 * so update both places if the palette changes.
 */
const ink = '#17262e'; // --color-ink-900
const deep = '#245b59'; // --color-deep-700
const slate = '#536970'; // --color-slate-600
const control = '#6e8c92'; // --color-slate-400
const line = '#d0e0e4'; // --color-line-200
const mist = '#f1f7f8'; // --color-mist-50
const white = '#ffffff';

export const merakiTheme = create({
  base: 'light',

  brandTitle: 'Meraki Spa',
  brandUrl: './?path=/docs/start-here-overview--docs',
  brandImage: './sb/meraki-lockup.svg',
  brandTarget: '_self',

  fontBase: "'Figtree Variable', 'Avenir Next', 'Segoe UI', system-ui, sans-serif",
  fontCode: "ui-monospace, SFMono-Regular, Menlo, Consolas, monospace",

  // Deep teal carries selection and links: 7.7:1 on white. Aqua is a fill, never text.
  colorPrimary: deep,
  colorSecondary: deep,

  appBg: mist,
  appContentBg: white,
  appPreviewBg: white,
  appBorderColor: line,
  appBorderRadius: 16,

  textColor: ink,
  textInverseColor: white,
  textMutedColor: slate,

  barBg: white,
  barTextColor: slate,
  barHoverColor: deep,
  barSelectedColor: deep,

  buttonBg: white,
  buttonBorder: control,
  booleanBg: mist,
  booleanSelectedBg: white,

  inputBg: white,
  inputBorder: control,
  inputTextColor: ink,
  inputBorderRadius: 8,
});
