import { router } from "../trpc";
import { createUser } from "./auth/create";

export const appRouter = router({
  register: createUser,
});

export type AppRouter = typeof appRouter;
