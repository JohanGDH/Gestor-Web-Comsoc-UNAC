import { Schema, model } from "mongoose";
import { IEvent } from "../types/event.type";

const eventSchema = new Schema<IEvent>(
  {
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    startDate: { type: Date, required: true },
    status: {
      type: String,
      enum: ["DRAFT", "LIVE", "COMPLETED"],
      default: "DRAFT",
    },
    // Aquí comienza el "linkeo" estructural
    organizer: { type: Schema.Types.ObjectId, ref: "User", required: false },
    assignedTeam: [{ type: Schema.Types.ObjectId, ref: "User" }],
    materials: [{ name: String, url: String }],
  },
  {
    timestamps: true, // Esto nos regala createdAt y updatedAt automáticamente
  },
);

export const Event = model<IEvent>("Event", eventSchema);
