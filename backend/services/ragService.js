const crypto = require('crypto');
const gemini = require('./geminiService');
const pinecone = require('./pineconeService');
const Resource = require('../models/Resource');
const ChatHistory = require('../models/ChatHistory');

function splitText(text, size = 900, overlap = 120) {
  const clean = text.replace(/\s+/g, ' ').trim();
  const chunks = [];
  for (let start = 0; start < clean.length; start += size - overlap) {
    const part = clean.slice(start, start + size).trim();
    if (part) chunks.push(part);
  }
  return chunks;
}
exports.ingest = async (resource) => {
  const pdfParse = require('pdf-parse');
  const parsed = await pdfParse(resource.data);
  if (!parsed.text || parsed.text.trim().length < 20) throw Object.assign(new Error('PDF contains no extractable text'), { statusCode: 400 });
  const chunks = splitText(parsed.text);
  const dimension = Number(process.env.GEMINI_EMBEDDING_DIMENSION || 768);
  const vectors = [];
  for (let i = 0; i < chunks.length; i++) {
    const values = await gemini.embed(chunks[i]);
    if (values.length !== dimension) throw new Error(`Embedding dimension ${values.length} does not match configured dimension ${dimension}`);
    vectors.push({
      id: crypto.randomUUID(),
      values,
      metadata: { resourceId: String(resource._id), title: resource.title, chunkNumber: i, text: chunks[i] }
    });
  }
  await pinecone.upsertChunks(vectors);
  return { chunks: vectors.length };
};
exports.remove = (resourceId) => pinecone.deleteResource(resourceId);
exports.ask = async (employeeId, question) => {
  const vector = await gemini.embed(question, 'QUESTION_ANSWERING');
  const dimension = Number(process.env.GEMINI_EMBEDDING_DIMENSION || 768);
  if (vector.length !== dimension) throw new Error('Question embedding dimension does not match Pinecone index configuration');
  const matches = await pinecone.search(vector, 5);
  const threshold = Number(process.env.RAG_SIMILARITY_THRESHOLD || 0.65);
  const relevant = matches.filter((m) => m.score >= threshold && m.text);
  let answer, sources;
  if (!relevant.length) {
    answer = 'I could not find this information in the uploaded onboarding documents.';
    sources = [];
  } else {
    answer = await gemini.answer(question, relevant);
    sources = [...new Set(relevant.map((m) => m.title))];
  }
  const record = await ChatHistory.create({ employeeId, question, answer, sourceDocuments: sources });
  return { answer, sources, chatId: record._id };
};
