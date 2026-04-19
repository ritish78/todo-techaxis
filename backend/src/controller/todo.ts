import { Todo } from "src/models/todo";
import { User } from "src/models/user";
import { AuthError, BadRequestError } from "src/utils/error";

/**
 * Too much to do and not much of time left. 15 questions.
 *
 * @param userId
 * @param title
 * @param description
 * @returns
 */
export const createTodo = async (userId: string, title: string, description: string) => {
  const todoFromDatabase = await Todo.findOne({ title });

  if (todoFromDatabase) {
    throw new BadRequestError("Todo already exists!");
  }

  const todo = new Todo({
    title,
    description,
    owner: userId,
  });

  await todo.save();

  return todo;
};

/**
 *
 * @param   userId
 * @param   limit
 * @param   skip
 * @returns
 */
export const getAllTodoOfUser = async (userId: string, limit: number, skip: number) => {
  const todos = await Todo.find({ owner: userId }).skip(skip).limit(limit);

  return todos;
};

/**
 *
 * @param todoId
 * @param userId
 * @returns
 */
export const getTodoById = async (todoId: string, userId: string) => {
  const todo = await Todo.findById(todoId).populate("owner", "-password");

  if (!todo) {
    throw new BadRequestError("Todo not found!");
  }

  const userFromDatabase = await User.findById(userId);

  if (!userFromDatabase) {
    throw new BadRequestError("User not found!");
  }

  console.log(userId);
  console.log(todo.owner._id.toString());

  if (userId != todo.owner._id.toString()) {
    throw new AuthError("You are not authorized to view this todo!", 403);
  }

  return todo;
};
