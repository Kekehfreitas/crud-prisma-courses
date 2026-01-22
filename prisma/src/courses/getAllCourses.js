import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function getAllCourses() {
  const courses = await prisma.course.findMany();
  console.log("Lista de cursos:", courses);
}

getAllCourses()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
