import { User } from "src/models/user";
import { BadRequestError } from "src/utils/error";
import { passwordMatches } from "src/utils/password";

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

  return userFromDatabase;
};
