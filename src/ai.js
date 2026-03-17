import Groq from "groq-sdk";

const client = new Groq({
  apiKey: import.meta.env.VITE_GROQ_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function getRecipeFromMistral(ingredientsArr) {

  const ingredientsString = ingredientsArr.join(", ");

  try {

    const completion = await client.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: "You are a cooking assistant that suggests recipes using given ingredients. You can add a few ingredients to make a good tasting meal but not too many. Format the answer in markdown."
        },
        {
          role: "user",
          content: `I have these ingredients: ${ingredientsString}. What recipe can I make?`
        }
      ]
    });

    return completion.choices[0].message.content;

  } catch (error) {
    console.error("AI error:", error);
    return "Failed to generate recipe.";
  }
}