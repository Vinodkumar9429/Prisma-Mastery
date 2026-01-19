import { RequestHandler, response } from "express";
import prisma from "../lib/prisma";

export const equals: RequestHandler = async (req, res) => {
  const { email } = req.body;
  const result = await prisma.user.findFirst({
    where: {
      email: {
        equals: email,
      },
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};

export const contains: RequestHandler = async (req, res) => {
  const { val } = req.body;
  const result = await prisma.user.findMany({
    where: {
      name: {
        contains: val,
        mode: "insensitive",
      },
    },
  });

  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};

export const startsWith: RequestHandler = async (req, res) => {
  const { val } = req.body;
  const result = await prisma.user.findMany({
    where: {
      name: {
        startsWith: val,
      },
    },
  });

  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};

export const endsWith: RequestHandler = async (req, res) => {
  const { val } = req.body;
  const result = await prisma.user.findMany({
    where: {
      name: {
        endsWith: val,
      },
    },
  });
  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};

export const caseInsensitive: RequestHandler = async (req, res) => {
  const { val } = req.body;
  const result = await prisma.user.findMany({
    where: {
      email: {
        contains: val,
        mode: "insensitive",
      },
    },
  });

  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};

export const logicalOperatorsOne: RequestHandler = async (req, res) => {
  const { val } = req.body;
  const result = await prisma.user.findMany({
    where: {
      // id : Number(val)
      // id : {gt:Number(val)}
      // id : {gte:Number(val)}
      // id : {lt:Number(val)}
      // id : {lte:Number(val)}
      id: {not: { lte: Number(val) }},
    },
    select: {
      id: true,
      name: true,
      email: true,
    },
  });

  console.log(result);
  res.status(200).json({
    success: true,
    response: result,
  });
};





export const in_notIn : RequestHandler = async (req, res) => {
    const {val} = req.body;
    const result = await prisma.user.findMany({
        where : {
            // id : {in: [...val]}
            id : {notIn : [...val]}
        }
    })

    console.log(result);
    res.status(200).json({
        success : true,
        response : result
    })
}



export const And : RequestHandler = async (req, res) => {
    const result = await prisma.user.findMany({
        where : {
            AND : [
                {name: {contains:"v", mode:"insensitive"}},
                {id:{lt:40}}
            ]
        }
    })

    console.log(result);
    res.status(200).json({
        sucess : true,
        response : result
    })
}



export const Or : RequestHandler = async (req, res) => {
    const result = await prisma.user.findMany({
        where : {
            OR : [
                {name : {endsWith:"r", mode:"insensitive"}},
                {id : {lt:21}}
            ]
        }
    })

    console.log(result);
    res.status(200).json({
        success : true,
        response : result
    })
}

export const NOT : RequestHandler = async (req, res) => {
    const result = await prisma.user.findMany({
        where : {
            NOT : [
                {name: {contains:"Vi", mode:"insensitive"}},
                {id: {lt:20}}
            ]
        }
    })

    console.log(result);
    res.status(200).json({
        success : true,
        response : result
    })
}


export const getPosts : RequestHandler = async (req, res) => {
  const result = await prisma.post.findMany();
  console.log(result);
  
  res.status(200).json({
    success : true,
    response : result
  })
}




export const Some : RequestHandler = async (req, res) => {
  const result = await prisma.user.findMany({
    where : {
      post : {
        some: {
          published : true
        }
      }
    }
  })

  console.log(result);

  res.status(200).json({
    success : true,
    response : result
  })
  
}

