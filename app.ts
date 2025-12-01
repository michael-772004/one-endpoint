
import express from "express";
import dotenv from "dotenv";
import {connectDB} from "./src/config/db"
import Todoroutes from "./src/routes/todoRoutes"
import swaggerUi from "swagger-ui-express"
import SwaggerDocument from "./swagger.json"
import cors from "cors"

dotenv.config();
const app = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}))
app.use(cors())

app.use("/api",Todoroutes)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(SwaggerDocument as any));

const port = process.env.PORT;
app.listen(port,async ()=>{
    await connectDB();
    console.log(`server is running ${port}`)
})

