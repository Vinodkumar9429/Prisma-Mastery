import express from "express";
import { createUser, createUsers, deleteUser, deleteUsers, findAllUsers, findFirst, findMany, findUnique, updateUser, updateUsers, Upserting } from "../controllers/user.controller";

const prismaRouter = express.Router();

prismaRouter.get("/", createUser);
prismaRouter.post("/", createUsers);
prismaRouter.get("/users", updateUsers);
prismaRouter.post("/users/:id", updateUser);
prismaRouter.post("/delete-user", deleteUser);
prismaRouter.post("/delete-users", deleteUsers);
prismaRouter.post("/find", findUnique);
prismaRouter.get("/find", findFirst);
prismaRouter.get("/find-many", findMany);
prismaRouter.get("/find-all-users", findAllUsers);
prismaRouter.post("/upsert", Upserting);



export default prismaRouter;