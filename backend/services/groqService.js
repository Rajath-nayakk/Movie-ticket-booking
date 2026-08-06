const Groq = require("groq-sdk");

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

async function recommendMovies(genres) {
  const prompt = `
Recommend only 5 movie names for these genres:
${genres.join(", ")}

Only return movie names.
`;

  const response = await groq.chat.completions.create({
    model: "llama-3.3-70b-versatile",
    messages: [
      {
        role: "user",
        content: prompt,
      },
    ],
  });

  return response.choices[0].message.content;
}

module.exports = {
  recommendMovies,
};