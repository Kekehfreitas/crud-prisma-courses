
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function createCourse() {
  const course = await prisma.course.create({
    data: {
      name: "Prisma com Node.js",
      description: "Curso introdutório ao Prisma ORM",
      workload: 40
    }
  });

  console.log("Curso criado:", course);
}

createCourse()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
