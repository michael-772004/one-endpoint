import express from "express";
import { getAllTodos } from "../controllers/todoControllers";

const router = express.Router();

router.get("/get-all-todos", getAllTodos);

export default router;
