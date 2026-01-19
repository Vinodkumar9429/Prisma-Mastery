import express, { Router } from "express";
import { cursor, offset } from "../controllers/pagination.controller";

const pageRouter : Router = express.Router();


pageRouter.get("/", offset);
pageRouter.get("/cursor", cursor);



export default pageRouter;