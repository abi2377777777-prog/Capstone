const { Pinecone } = require('@pinecone-database/pinecone');
let instance;
function index() {
  if (!process.env.PINECONE_API_KEY || !process.env.PINECONE_INDEX)
    throw Object.assign(new Error('Pinecone is not configured'), { statusCode: 503 });
  if (!instance) instance = new Pinecone({ apiKey: process.env.PINECONE_API_KEY }).index(process.env.PINECONE_INDEX);
  return instance;
}
const namespace = () => index().namespace(process.env.PINECONE_NAMESPACE || 'employee-handbooks');
exports.upsertChunks = async (items) => namespace().upsert(items);
exports.search = async (vector, topK = 5) => {
  const result = await namespace().query({ vector, topK, includeMetadata: true });
  return (result.matches || []).map((m) => ({ score: m.score || 0, ...m.metadata }));
};
exports.deleteResource = async (resourceId) =>
  namespace().deleteMany({ filter: { resourceId: { $eq: String(resourceId) } } });
