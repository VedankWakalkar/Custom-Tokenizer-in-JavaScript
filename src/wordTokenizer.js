export function wordTokenizer(text) {
  return text.match(/\b\w+\b/g) || [];
}
