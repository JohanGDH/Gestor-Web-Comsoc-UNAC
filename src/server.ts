import dotenv from "dotenv";
dotenv.config();

import app from "./app";
import { connectDB } from './config/db'; // Descomentaremos esto al configurar MongoDB

// Usamos el puerto del entorno o el 3000 por defecto
const PORT = process.env.PORT || 3000;

const startServer = async () => {
  try {
    // Aquí inicializaremos la conexión a la base de datos antes de escuchar peticiones
    await connectDB();

    app.listen(PORT, () => {
      console.log(`[Servidor]: Escuchando peticiones en el puerto ${PORT}`);
    });
  } catch (error) {
    console.error(
      "[Error Crítico]: Entropía inmanejable al iniciar el servidor.",
      error,
    );
    process.exit(1); // Cerramos el proceso de Node si algo falla irremediablemente
  }
};

startServer();
