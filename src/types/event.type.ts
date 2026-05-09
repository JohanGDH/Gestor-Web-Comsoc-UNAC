import { Types } from "mongoose";

export interface IEvent {
  _id?: Types.ObjectId;
  title: string;
  description: string;
  startDate: string;
  status: "DRAFT" | "LIVE" | "COMPLETED";
  organizer: Types.ObjectId; // Referencia al creador (User)
  assignedTeam: Types.ObjectId[]; // Personas asignadas
  materials?: { name: string; url: string }[]; // Preparado para expansión
}
