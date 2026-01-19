import { PrismaClient } from "@prisma/client";
const prisma = new PrismaClient();

async function runTest() {
  const result = await prisma.user.findMany({
    select: {
      id: true,
      name: true,
      email: true,
      post: {
        select: {
          title: true,
          published: true,
        },
      },
    },
    // include:{post:true}
  });

  console.dir(result, { depth: null });
}

runTest();
