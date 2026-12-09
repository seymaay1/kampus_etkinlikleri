import type {
  Category,
  EventFormData,
  EventPayload,
} from "../types/campus-event";
import { inputToApi } from "./format-date";

export function toPayload(data: EventFormData): EventPayload {
  return {
    title: data.title.trim(),
    category: data.category as Category,
    date: inputToApi(data.date),
    time: data.time,
    location: data.location.trim(),
    capacity: Number(data.capacity),
    description: data.description.trim(),
  };
}