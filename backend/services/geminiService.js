
const { GoogleGenAI } = require('@google/genai');

function client() {
  if (!process.env.GEMINI_API_KEY) {
    throw Object.assign(new Error('AI service is not configured'), { statusCode: 503 });
  }
  return new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
}

exports.embed = async (text, taskType = 'RETRIEVAL_DOCUMENT') => {
  const ai = client();
  const result = await ai.models.embedContent({
    model: process.env.GEMINI_EMBEDDING_MODEL || 'gemini-embedding-001',
    contents: text,
    config: {
      taskType,
      outputDimensionality: 768
    }
  });
  return result.embeddings[0].values;
};

exports.answer = async (question, chunks) => {
  const ai = client();
  const context = chunks.map((c, i) => `[Source ${i + 1}: ${c.title}]\n${c.text}`).join('\n\n');
  const prompt = `Answer the employee's question using ONLY the supplied handbook excerpts. Do not use outside knowledge. If the excerpts do not contain the answer, say that the uploaded documents do not provide it. Do not invent policies. Cite source titles in your response.\n\nEXCERPTS:\n${context}\n\nQUESTION: ${question}`;

  const result = await ai.models.generateContent({
    model: process.env.GEMINI_CHAT_MODEL || 'gemini-3.8-flash',
    contents: prompt
  });

  return result.text;
};
