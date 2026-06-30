import cors from "cors";
import dotenv from "dotenv";
import express from "express";

import aiRoutes from "./routes/ai.js";

dotenv.config();

const app = express();

app.use(cors());

app.use(express.json());

app.use("/api/ai", aiRoutes);
app.use("/ping", (req, res) => {
	res.json({ping: "pong"})
})

app.listen(process.env.PORT, () => {
	console.log(`Servidor iniciado na porta ${process.env.PORT}`);
});
