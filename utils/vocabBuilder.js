import fs from "fs";
import path from "path";
import { wordTokenizer } from "../src/wordTokenizer.js";

const corpusPath = path.resolve("data/corpus.txt");
const vocabPath = path.resolve("data/vocab.json");

const corpus = fs.readFileSync(corpusPath, "utf-8");

// Tokenize and get unique words
const tokens = wordTokenizer(corpus);
const uniqueTokens = [...new Set(tokens)];
const vocab = {};

uniqueTokens.forEach((word, index) => {
  vocab[word] = index + 1; // start IDs from 1
});

fs.writeFileSync(vocabPath, JSON.stringify(vocab, null, 2), "utf-8");

console.log(`✅ Vocabulary built with ${uniqueTokens.length} tokens`);
