import { registerUser } from "../services/auth.service.js";

export async function registerUserHandler(req, res) {
  const user = await registerUser(req.body);
  res.status(201).json({ message: "User registered successfully", user });
}
