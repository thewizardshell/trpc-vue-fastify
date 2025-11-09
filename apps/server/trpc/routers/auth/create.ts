import { z } from "zod";
import { publicProcedure, router } from "../../trpc";

export const createUser = router({
  create: publicProcedure
    .input(
      z.object({
        username: z.string().min(3).max(20),
        email: z.string().email(),
        password: z.string().min(6).max(100),
      }),
    )
    .mutation(async ({ input, ctx }) => {
      const { username, email, password } = input;
      const newUser = {
        id: Math.floor(Math.random() * 10000),
        username,
        email,
      };

      return newUser;
    }),
});
