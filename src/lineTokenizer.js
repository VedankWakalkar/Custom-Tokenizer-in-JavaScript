export function lineTokenizer(text) {
  return text.split(/\r?\n/).filter(Boolean);
}
