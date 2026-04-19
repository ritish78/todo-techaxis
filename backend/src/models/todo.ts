import mongoose, { Document } from "mongoose";

export interface ITodo extends Document {
  title: string;
  description: string;
  status: string;
  owner: mongoose.Types.ObjectId;
}

enum TodoStatus {
  DONE = "Done",
  IN_PROGRESS = "In Progress",
  NOT_STARTED = "Not Started",
}

const TodoSchema = new mongoose.Schema<ITodo>(
  {
    title: {
      type: String,
      required: true,
      unique: true,
    },
    description: {
      type: String,
      required: true,
    },
    status: {
      type: String,
      required: true,
      enum: Object.values(TodoStatus),
      default: TodoStatus.NOT_STARTED,
    },
    owner: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Users",
      required: true,
    },
  },
  { timestamps: true },
);

export const User = mongoose.model<ITodo>("Todo", TodoSchema);
