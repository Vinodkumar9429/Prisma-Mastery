import { RequestHandler } from "express";
import prisma from "../lib/prisma";

export const createUser: RequestHandler = async (req, res) => {
  const { name, email, password } = req.body;

  const createUser = await prisma.user.create({
    data: {
      name,
      email,
      password,
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });
  console.log(createUser);
  res.end();
};

export const createUsers: RequestHandler = async (req, res) => {
  const { users } = req.body;
  const createdUsers = await prisma.user.createMany({
    data: users,
    skipDuplicates: true,
  });
  console.log(createdUsers);
  res.end();
};

export const updateUser: RequestHandler = async (req, res) => {
  const { id } = req.params;
  const { name, email, password } = req.body;
  const updatedUser = await prisma.user.update({
    where: {
      id: Number(id),
    },
    data: {
      name,
      email,
      password,
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  console.log(updatedUser);

  res.status(200).json({
    success: true,
    data: updatedUser,
  });
};

export const updateUsers: RequestHandler = async (req, res) => {
  const many = await prisma.user.updateMany({
    where: {
      name: "Vinod",
    },
    data: {
      password: null,
    },
  });

  res.status(200).json({
    success: true,
    message: "Updated Users",
  });
};

export const deleteUser: RequestHandler = async (req, res) => {
  const { email } = req.body;
  const deleted = await prisma.user.delete({
    where: {
      email,
    },
  });

  console.log(deleted);
  res.status(200).json({
    success: true,
    message: "The user has been successfully deleted!",
  });
};

export const deleteUsers: RequestHandler = async (req, res) => {
  const { name } = req.body;
  const deleted = await prisma.user.deleteMany({
    where: {
      name,
    },
  });
  console.log(deleted);
  res.status(200).json({
    success: true,
    message: "Selected users have been successfully deleted!",
  });
};

export const findUnique: RequestHandler = async (req, res) => {
  const { email } = req.body;
  const result = await prisma.user.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  console.log(result);
  res.status(200).json({
      success: true,
      message: result,
    });
};

export const findFirst: RequestHandler = async (req, res) => {
    const result = await prisma.user.findFirst({
        where: { name: "Guest User" },
        orderBy: {email:"asc"},
        select: { id:true, name: true, email: true },
    });
    console.log(result);
    res.status(200).json({
      success: true,
      message: result,
    });
};

export const findMany : RequestHandler = async (req, res) => {
    const result = await prisma.user.findMany({
        select:{
            id:true,
            name:true,
            email:true
        }
    });
    console.log(result);
    res.status(200).json({
        success:true,
        response : result
    })
}

export const findAllUsers : RequestHandler = async (req, res) => {
  const result = await prisma.user.findMany(
    {
      select : {
        id:true, 
        name : true,
        email : true
      }
    }
  );

  console.log(result);
  res.status(200).json({
    success : true,
    response : result
  })
}

export const Upserting : RequestHandler = async (req, res) => {
    const {email} = req.body;
    const result = await prisma.user.upsert({
        where : {email},
        update: {name:"CH Vinod Kumar"},
        create:{id:1000, email, createdAt:new Date(), password:"Vinod", name:"CH Vinod Kumar"}
    })
    console.log(result);
    res.status(200).json({
        success : true,
        response : result
    })
}