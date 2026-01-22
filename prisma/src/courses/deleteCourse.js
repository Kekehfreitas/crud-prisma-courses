import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function deleteCourse() {
  const course = await prisma.course.delete({
    where: { id: 1 }
  });

  console.log("Curso removido:", course);
}

deleteCourse()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
