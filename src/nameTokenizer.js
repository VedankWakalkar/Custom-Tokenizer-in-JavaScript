export function nameTokenizer(text) {
  return text.match(/\b[A-Z][a-zA-Z]+\b/g) || [];
}
