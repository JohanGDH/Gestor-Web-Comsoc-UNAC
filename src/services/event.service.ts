import { createConnection } from "mongoose";
import { Event } from "../models/event";
import { IEvent } from "../types/event.type";

// CREATE
export const createEvent = async (eventData: Partial<IEvent>) => {
  const newEvent = new Event(eventData);
  return await newEvent.save();
};

// READ (Todos)
export const getAllEvents = async () => {
  
  return await Event.find()
    // .populate("organizer", "name email role")
    // .populate("assignedTeam", "name")
    .exec();
};

// READ (Uno específico)
export const getEventById = async (id: string) => {
  return await Event.findById(id)
    .populate("organizer", "name email role")
    .populate("assignedTeam", "name")
    .exec();
};

// UPDATE
export const updateEvent = async (id: string, updateData: Partial<IEvent>) => {
  // { new: true } obliga a Mongoose a devolver el documento ya actualizado, no el antiguo
  return await Event.findByIdAndUpdate(id, updateData, { new: true }).exec()
};
// DELETE
export const deleteEvent = async (id: string) => {
  return await Event.findByIdAndDelete(id).exec();
};