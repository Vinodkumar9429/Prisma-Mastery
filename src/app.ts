import express, { type Application } from "express"
import { globalError } from "./middleware/globalError.middleware";
import { notFound } from "./middleware/notFound.middleware";
import prismaRouter from "./routes/prisma.routes";
import filterRouter from "./routes/filter.routes";
import pageRouter from "./routes/pag.routes";

const app:Application = express();

app.use(express.json());
app.use(express.urlencoded({extended:true}));






app.use("/prisma", prismaRouter);
app.use("/filter", filterRouter);
app.use("/page", pageRouter);





app.use(notFound);
app.use(globalError);

export default app;