import express, { Application } from "express";
import cors from "cors";
import apiRoutes from "./routes";

// Inicializamos la aplicación
const app: Application = express();

// Middlewares globales
app.use(cors()); // Permite peticiones de tu futuro frontend
app.use(express.json()); // Transforma los bodies en JSON crudo a objetos JS usables
app.use("/api", apiRoutes);

// Ruta de comprobación de salud (Health Check)
app.get("/api/health", (req, res) => {
  res.status(200).json({
    status: "Operativo",
    message: "El núcleo del sistema de gestión está activo.",
  });
});

// Exportamos la app pura, sin el listener, para facilitar futuros tests
export default app;

