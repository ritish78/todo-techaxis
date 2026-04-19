import { Todo } from "src/models/todo";
import { BadRequestError } from "src/utils/error";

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
