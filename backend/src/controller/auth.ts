import { User } from "src/models/user";
import { BadRequestError } from "src/utils/error";
import hashPassword, { passwordMatches } from "src/utils/password";
import { Response } from "express";
import { generateJWT } from "src/utils/jwt";

/**
 * @param res
 * @param email
 * @param password
 * @returns
 */
export const loginUser = async (res: Response, email: string, password: string) => {
  const userFromDatabase = await User.findOne({ email });

  if (!userFromDatabase) {
    throw new BadRequestError("Invalid Credentials!");
  }

  const isPasswordSame = await passwordMatches(password, userFromDatabase.password);

  if (!isPasswordSame) {
    throw new BadRequestError("Invalid Credentials!");
  }

  generateJWT(res, userFromDatabase._id.toString(), userFromDatabase.email);

  return userFromDatabase;
};

/**
 *
 * @param email                 string
 * @param password              string
 * @param confirmPassword       string
 * @returns
 */
export const registerUser = async (
  res: Response,
  email: string,
  password: string,
  confirmPassword: string,
) => {
  if (password.trim() !== confirmPassword.trim()) {
    throw new BadRequestError("Passwords do not match!");
  }

  const userFromDatabase = await User.findOne({ email });

  if (userFromDatabase) {
    throw new BadRequestError(`Already registered with this ${email}`);
  }

  const hashedPassword = await hashPassword(password);

  const newAddedUser = new User({ email, password: hashedPassword });

  //Need to save the user as well
  await newAddedUser.save();

  if (newAddedUser) {
    generateJWT(res, newAddedUser._id.toString(), email);
  }

  return newAddedUser;
};

/**
 *
 * @param res
 */
export const logoutUser = async (res: Response) => {
  res.cookie("accessToken", "", { httpOnly: true, expires: new Date(0) });
  res.cookie("refreshToken", "", { httpOnly: true, expires: new Date(0) });
};
