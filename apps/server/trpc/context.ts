import type { CreateFastifyContextOptions } from "@trpc/server/adapters/fastify";

export const createContext = (_opts: CreateFastifyContextOptions) => {
  return {};
};

export type Context = ReturnType<typeof createContext>;
