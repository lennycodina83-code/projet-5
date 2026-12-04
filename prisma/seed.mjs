import "dotenv/config";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client.ts";

const topics = [
  {
    id: "javascript",
    title: "JavaScript",
    description: "Le langage JavaScript et son écosystème.",
  },
  {
    id: "react",
    title: "React",
    description: "La création d’interfaces avec React.",
  },
  {
    id: "bases-de-donnees",
    title: "Bases de données",
    description: "La modélisation et les requêtes de bases de données.",
  },
];

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL doit être renseignée.");
}

const prisma = new PrismaClient({
  adapter: new PrismaPg({ connectionString: databaseUrl }),
});

try {
  const result = await prisma.topic.createMany({
    data: topics,
    skipDuplicates: true,
  });

  console.log(`${result.count} thème(s) ajouté(s).`);
} finally {
  await prisma.$disconnect();
}
