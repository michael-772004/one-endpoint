import { Request, Response } from "express";

import { todoRequest, todoResponse } from "../validators/todoValidator";
import { getallServices } from "../services/todoService";


export const getAllTodos = async (req: Request, res: Response) : Promise<void> => {
  try {
    //validate the input

    // send it to the service and get back
    const result = await getallServices();

    if (result.length === 0) {
      res
        .status(400)
        .json({ success: false, message: "no data in the database" });
    }
    console.log("result : ", result);
    // send it to the api

    todoResponse.safeParse(result);
    res
      .status(200)
      .json({ success: true, message: "successfully fetched", result: result });
  } catch (error) {
    res.status(500).json({ success: false, message: error });
  }
};
