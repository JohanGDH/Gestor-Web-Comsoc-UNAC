import { Request, Response } from "express";
import * as eventService from "../services/event.service";

export const create = async (req: Request, res: Response): Promise<void> => {
  try {
    const event = await eventService.createEvent(req.body);
    
    res
      .status(201)
      .json({ message: "Evento materializado con éxito", data: event });
  } catch (error: any) {
    res
      .status(400)
      .json({
        message: "Error de entropía al crear el evento",
        details: error.message,
      });
  }
};


export const getList = async (_req: Request, res: Response): Promise<void> => {
  console.log("peticion la base de datos");

  try {
    const events = await eventService.getAllEvents();
    console.log("respuesta de la base de datos", events);
    res.status(200).json({ data: events });
    
  } catch (error: any) {
    console.error("Error detallado:", error);
    res
      .status(500)
      .json({ message: "Falla interna en la recuperación de datos" });
  }
};

export const getOne = async (req: Request<{ id: string }>, res: Response) => {
  const { id } = req.params; // Aquí TS ya sabe 100% que 'id' es un string

  try {
    const event = await eventService.getEventById(id);
    if (!event) {
      res
        .status(404)
        .json({
          message: "El evento solicitado no existe en el tejido del sistema",
        });
      return;
    }
    res.status(200).json({ data: event });

  } catch (error: any) {
    res
      .status(400)
      .json({
        message: "ID malformado o error de lectura",
        details: error.message,
      });
  }
};

export const update = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const updatedEvent = await eventService.updateEvent(
      req.params.id,
      req.body,
    );
    if (!updatedEvent) {
      res
        .status(404)
        .json({ message: "No se puede modificar un evento inexistente" });
      return;
    }
    res
      .status(200)
      .json({ message: "Evento reconfigurado", data: updatedEvent });
  } catch (error: any) {
    res
      .status(400)
      .json({ message: "Error al actualizar", details: error.message });
  }
};

export const remove = async (req: Request<{ id: string }>, res: Response): Promise<void> => {
  try {
    const deletedEvent = await eventService.deleteEvent(req.params.id);
    if (!deletedEvent) {
      res
        .status(404)
        .json({ message: "El evento ya fue erradicado o no existe" });
      return;
    }
    res
      .status(200)
      .json({ message: "Evento eliminado del registro permanentemente" });
  } catch (error: any) {
    res
      .status(400)
      .json({ message: "Error en la eliminación", details: error.message });
  }
};


