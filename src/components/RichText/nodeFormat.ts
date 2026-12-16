// Lexical text-format bitmask flags.
// Mirrors Lexical's own LexicalConstants so the serializer can read `node.format`
// (a bitmask) without importing Lexical internals.
// https://github.com/facebook/lexical/blob/main/packages/lexical/src/LexicalConstants.ts

export const IS_BOLD = 1
export const IS_ITALIC = 1 << 1
export const IS_STRIKETHROUGH = 1 << 2
export const IS_UNDERLINE = 1 << 3
export const IS_CODE = 1 << 4
export const IS_SUBSCRIPT = 1 << 5
export const IS_SUPERSCRIPT = 1 << 6
