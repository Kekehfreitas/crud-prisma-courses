import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function getCourseById() {
  const course = await prisma.course.findUnique({
    where: { id: 1 }
  });

  console.log("Curso encontrado:", course);
}

getCourseById()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
