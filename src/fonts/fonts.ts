import localFont from 'next/font/local'

export const mozillaText = localFont({
  src: './mozilla/MozillaText-VariableFont_wght.ttf',
  weight: '200 700',
  style: 'normal',
  variable: '--font-mozilla-text',
})

export const ppEditorialNew = localFont({
  src: './pp-editorial-new/PPEditorialNew-Regular.woff2',
  weight: '400',
  style: 'normal',
  variable: '--font-pp-editorial-new',
})
