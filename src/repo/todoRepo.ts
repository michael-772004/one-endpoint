import { FlattenMaps } from "mongoose";
import { Todo, TodoModel } from "../models/todoModel";

export const getallTodo = async (): Promise<FlattenMaps<Todo>[]> => {
  try {
    const data = await TodoModel.find({}).lean();
    if (data.length === 0) {
      return [];
    }
    return data;
  } catch (error) {
    throw new Error("error in the data fetching");
  }
};
