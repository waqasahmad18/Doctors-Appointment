import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

/** Hash plain-text password before saving to database */
export const hashPassword = async (plainPassword) => {
  return bcrypt.hash(String(plainPassword), SALT_ROUNDS);
};

/** Compare plain-text password from login with stored hash */
export const verifyPassword = async (plainPassword, hashedPassword) => {
  return bcrypt.compare(String(plainPassword), hashedPassword);
};
