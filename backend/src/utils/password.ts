import argon2 from "argon2";

/**
 * @param plainPassword     string
 * @returns                 string
 */
const hashPassword = async (plainPassword: string) => {
  //Argon2 does not need to use salt rounds like bcrypt
  const hashedPassword = await argon2.hash(plainPassword);

  return hashedPassword;
};

/**
 * @param plainPassword     string
 * @param hashedPassword    string
 * @returns                 boolean
 */
export const passwordMatches = async (plainPassword: string, hashedPassword: string) => {
  const isPasswordSame = await argon2.verify(hashedPassword, plainPassword);

  return isPasswordSame;
};

export default hashPassword;
