import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function updateCourse() {
  const course = await prisma.course.update({
    where: { id: 1 },
    data: {
      workload: 60
    }
  });

  console.log("Curso atualizado:", course);
}

updateCourse()
  .catch(console.error)
  .finally(() => prisma.$disconnect());
