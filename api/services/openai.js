import OpenAI from "openai";

const client = new OpenAI({
	apiKey: process.env.OPENAI_API_KEY,
});

export async function ask(prompt, text) {
	console.log(`[API]: texto: ${text}`)
	const response = await client.responses.create({
		model: process.env.OPENAI_MODEL,

		input: [
			{
				role: "developer",
				content: prompt,
			},
			{
				role: "user",
				content: text,
			},
		],
	});

	return response.output_text;
}
