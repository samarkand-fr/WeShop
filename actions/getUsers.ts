
import prisma from "@/libs/prismadb";

export default async function getUsers() {
  try {
    return await prisma.user.findMany({
      where: {
        role: "USER",
      },
      orderBy: {
        createdAt: "desc",
      },
    });
  } catch (error) {
    console.error("Error fetching customers:", error);
    throw new Error("Unable to fetch customers");
  }
}
