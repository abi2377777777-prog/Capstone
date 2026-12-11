jest.mock('../services/geminiService', () => ({
  embed: jest.fn().mockResolvedValue(Array(768).fill(0.1)),
  answer: jest.fn().mockResolvedValue('According to the handbook, see the leave policy.')
}));
jest.mock('../services/pineconeService', () => ({
  search: jest.fn(), upsertChunks: jest.fn(), deleteResource: jest.fn()
}));
jest.mock('../models/ChatHistory', () => ({ create: jest.fn().mockResolvedValue({ _id: 'chat-id' }) }));
const gemini = require('../services/geminiService');
const pinecone = require('../services/pineconeService');
const rag = require('../services/ragService');
describe('RAG question answering', () => {
  beforeEach(() => {
    process.env.GEMINI_EMBEDDING_DIMENSION = '768';
    process.env.RAG_SIMILARITY_THRESHOLD = '0.65';
    jest.clearAllMocks();
  });
  test('answers from relevant retrieved chunks', async () => {
    pinecone.search.mockResolvedValue([{ score: 0.9, title: 'Handbook.pdf', text: 'Employees receive leave according to policy.' }]);
    const result = await rag.ask('employee-id', 'What is the leave policy?');
    expect(gemini.answer).toHaveBeenCalled();
    expect(result.sources).toContain('Handbook.pdf');
  });
  test('does not call LLM when no relevant chunk exists', async () => {
    pinecone.search.mockResolvedValue([{ score: 0.2, title: 'Other.pdf', text: 'Unrelated content' }]);
    const result = await rag.ask('employee-id', 'What is the leave policy?');
    expect(gemini.answer).not.toHaveBeenCalled();
    expect(result.sources).toEqual([]);
    expect(result.answer).toMatch(/could not find/i);
  });
  test('propagates embedding service failures', async () => {
    gemini.embed.mockRejectedValueOnce(new Error('Gemini unavailable'));
    await expect(rag.ask('employee-id', 'Question')).rejects.toThrow('Gemini unavailable');
  });
});
