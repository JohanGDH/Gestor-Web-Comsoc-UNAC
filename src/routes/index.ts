import { Router } from "express";
import eventRoutes from "./event.routes";
// import userRoutes from './user.routes'; // Espacio reservado para el futuro

const router = Router();

// Reubicamos aquí el Health Check para mantener app.ts aséptico
router.get("/health", (req, res) => {
  res.status(200).json({
    status: "Operativo",
    message: "Bus de enrutamiento central activo.",
  });
});

// Multiplexor de rutas
router.use("/events", eventRoutes);
// router.use('/users', userRoutes);

export default router;
