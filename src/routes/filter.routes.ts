import express from "express";
import { And, caseInsensitive, contains, equals, getPosts, in_notIn, logicalOperatorsOne, NOT, Or, Some } from "../controllers/filter.controller";

const filterRouter = express.Router();


// filterRouter.get("/", equals);
// filterRouter.get("/", contains);
// filterRouter.get("/", caseInsensitive);
// filterRouter.get("/", logicalOperatorsOne);
// filterRouter.get("/", in_notIn);
// filterRouter.get("/", And);
// filterRouter.get("/", Or);
// filterRouter.get("/", NOT);
// filterRouter.get("/", getPosts);
filterRouter.get("/", Some);






export default filterRouter;