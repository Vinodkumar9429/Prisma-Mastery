import { RequestHandler } from "express";
import prisma from "../lib/prisma";

export const offset : RequestHandler = async (req, res) => {
    const pageSize : number = 5;
    const pageNumber : number | undefined = req.query.pageNumber ? Number(req.query.pageNumber) : undefined;
    const offset : number | undefined = pageNumber && (pageNumber-1)*pageSize;

    const result = await prisma.user.findMany({
        take:pageSize,
        skip:offset,
        orderBy : {id:"asc"}
    })

    console.log(result);

    res.status(200).json({
        success : true,
        response : result
    })
    
    
}

export const cursor : RequestHandler = async (req, res) => {
    const pageSize : number = req.query.pageSize ? Number(req.query.pageSize) : 10;
    const lastUserId : number | null = req.query.cursor ? Number(req.query.cursor) : null;
    
    const users = await prisma.user.findMany({
        take : pageSize,
        
        ...(lastUserId && {
            cursor:{id:lastUserId},
            skip:1
        }),
        orderBy:{id:"asc"}
    })

    console.log(users);

    res.status(200).json({
        success : true,
        response : users
    })
}

