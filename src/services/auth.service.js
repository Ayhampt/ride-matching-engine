import { createUser} from "../repositories/user.repository.js"

export async function registerUser(userData) {
  try {
    const user = await createUser(userData);
    return user.isSelected("-password");

  } catch (error) {
    throw new Error("Error registering user: " + error.message);

  }
}

