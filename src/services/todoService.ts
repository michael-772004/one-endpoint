import { Todo } from "../models/todoModel";
import { getallTodo } from "../repo/todoRepo";

export const getallServices = async () : Promise<Todo[]> => {
  try {
    const result = await getallTodo();
    return result;
  } catch (error) {
    throw error;
  }
};
