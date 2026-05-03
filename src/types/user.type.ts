import { Types } from "mongoose";

export type Role = "PRESIDENT" | "AREA_ADMIN" | "MEMBER" | "VOLUNTEER";

export interface IUser {
  _id?: Types.ObjectId;
  name: string;
  email: string;
  password?: string;
  role: Role;
  assignedEvents: Types.ObjectId[]; // Linkeo con Eventos
}

