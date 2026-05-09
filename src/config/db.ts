import mongoose from "mongoose";

export const connectDB = async () => {
  try {
    // Si no hay variable de entorno, asumimos un entorno local en el puerto estándar
    const mongoURI:string = process.env.MONGO_URI || "mongodb://localhost:27017/comsoc";
    console.log(`[Base de Datos]: Intentando conectar a MongoDB en ${mongoURI}...`);
    const conn = await mongoose.connect(mongoURI);
    console.log(
      `[Base de Datos]: Vínculo establecido con MongoDB en ${conn.connection.host}`,
    );
  } catch (error: any) {
    console.error(
      "[Error Crítico]: Entropía inmanejable al conectar con la base de datos.",
      error.message,
    );
    // process.exit(1); // Detenemos la ejecución si no hay donde persistir los datos
  }
}
