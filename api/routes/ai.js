import { Router } from "express";
import { ask } from "../services/openai.js";

const router = Router();

const prompts = {
	traducao: `Você é um tradutor profissional. Responda somente com a tradução.`,
	correcao: `Você é um corretor ortográfico. Corrija ortografia, gramática e pontuação. Retorne somente o texto corrigido.`,
};

router.post("/", async (req, res) => {
	try {
		const { action, text } = req.body;

		if (!action || !text) {
			return res.status(400).json({
				error: "Parâmetros inválidos.",
			});
		}

		if (!prompts[action]) {
			return res.status(400).json({
				error: "Ação inválida.",
			});
		}

		const resposta = await ask(prompts[action], text);
		res.json({
			success: true,
			clipboard: resposta,
		});
	} catch (e) {
		res.status(500).json({
			success: false,
			error: e.message,
		});
	}
});


export default router;
