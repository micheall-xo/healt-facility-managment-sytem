import bcrypt from "bcryptjs";
import User from "./models/User.js";

export async function seedAdminUser() {
  const username = (process.env.ADMIN_USERNAME || "admin").trim().toLowerCase();
  const name = process.env.ADMIN_NAME || "St Luke Admin";
  const password = process.env.ADMIN_PASSWORD || "ChangeMe123!";

  const existingUser = await User.findOne({ username });
  if (existingUser) {
    return;
  }

  const passwordHash = await bcrypt.hash(password, 12);

  await User.create({
    username,
    name,
    passwordHash,
    role: "admin",
  });

  console.log(`Created default admin account for "${username}".`);
}
