import type { User } from "../types/user";
import { api } from "./client";

export async function register(body: {
  name: string;
  email: string;
  password: string;
}) {
  const res = await api.post<User>("/auth/register", body);
  return res.data;
}

export async function login(email: string, password: string) {
  const res = await api.post<{ token: string; user: User }>("/auth/login", {
    email,
    password,
  });
  return res.data;
}

export async function getCurrentUser() {
  const res = await api.get<User>("/auth/me");
  return res.data;
}