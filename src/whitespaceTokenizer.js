export function whitespaceTokenizer(text) {
  return text.split(/\s+/).filter(Boolean);
}
