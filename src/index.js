import fs from "fs";
import path from "path";
import { whitespaceTokenizer } from "./whitespaceTokenizer.js";
import { wordTokenizer } from "./wordTokenizer.js";
import { lineTokenizer } from "./lineTokenizer.js";
import { nameTokenizer } from "./nameTokenizer.js";

const corpus = fs.readFileSync(path.resolve("data/corpus.txt"), "utf-8");
const vocab = JSON.parse(fs.readFileSync(path.resolve("data/vocab.json"), "utf-8"));

// Encoding function
function encode(text, vocab) {
  const tokens = wordTokenizer(text);
  return tokens.map(t => vocab[t] || 0); // unknown tokens → 0
}

// Decoding function
function decode(ids, vocab) {
  const reverseVocab = Object.fromEntries(Object.entries(vocab).map(([k, v]) => [v, k]));
  return ids.map(id => reverseVocab[id] || "<UNK>").join(" ");
}

// Demo
console.log("Whitespace:", whitespaceTokenizer(corpus));
console.log("Word:", wordTokenizer(corpus));
console.log("Line:", lineTokenizer(corpus));
console.log("Name:", nameTokenizer(corpus));

const sample = "Alice met Bob in Pune";
const encoded = encode(sample, vocab);
const decoded = decode(encoded, vocab);

console.log("\nSample text:", sample);
console.log("Encoded:", encoded);
console.log("Decoded:", decoded);
