import { z } from "zod";

export type DatabaseAction<T, S extends z.ZodType = z.ZodType> = Promise<
  {
    message: string
  } & (
  | {
      success: false;
      errors?: z.core.$ZodErrorTree<z.infer<S>>
      data?: T;
    }
  | {
      success: true;
      data: T;
    }
  )
>;