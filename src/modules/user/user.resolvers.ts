import prisma from "../../db/prisma";

export const userResolvers = {
  Query: {
    users: async () => {
      return await prisma.user.findMany();
    },
    user: async (_: any, { id }: { id: number }) => {
      return await prisma.user.findUnique({ where: { id } });
    },
  },

  Mutation: {
    createUser: async (_: any, { input }: { input: { name: string; email: string } }) => {
      return await prisma.user.create({
        data: input,
      });
    },

    updateUser: async (_: any, { id, input }: { id: number; input: any }) => {
      return await prisma.user.update({
        where: { id },
        data: input,
      });
    },

    deleteUser: async (_: any, { id }: { id: number }) => {
      return await prisma.user.delete({
        where: { id },
      });
    },
  },
};