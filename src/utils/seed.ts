import prisma from "../lib/prisma"

async function main () {
    const posts = [
    { title: "Prisma vs TypeORM", published: true, userId: 16 },
    { title: "Building Scalable APIs", published: true, userId: 16 },
    { title: "Secret Projects", published: false, userId: 17 },
    { title: "Top 10 Baking Tips", published: true, userId: 18 },
    { title: "Justice League Chronicles", published: true, userId: 19 },
    { title: "Stealth Tactics 101", published: false, userId: 20 },
    { title: "Environmental Impact of Code", published: true, userId: 21 },
    { title: "How to stay Anonymous", published: true, userId: 22 },
    { title: "System Security Protocols", published: true, userId: 24 },
    { title: "Backend Architecture Guide", published: true, userId: 15 }
  ]


  const result = await prisma.post.createMany({
    data : posts,
    skipDuplicates:true
  })

  console.log(`Successfully seeded ${result.count} posts`);
  
  
}

main().catch(e=>console.log(e)).finally(async ()=> await prisma.$disconnect());