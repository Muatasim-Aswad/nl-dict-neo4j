/* eslint-disable @typescript-eslint/no-empty-object-type */
import { z } from "zod";

// common schemas/types are useful when multiple endpoints use the same structures
// * ----------- Schemas -----------
/**
 * Standard success response
 */

/**
 * Standard error response schema
 */

/**
 * Union schema for API responses
 */

// * ----------- Types -----------
/**
 * Success response type
 */

/**
 * Error response type
 */

/**
 * Union type for API responses
 */

// * ----------- Utilities -----------

/**
 * Zod flattened error type
 */
export type ZodFlattenedError<U> = ReturnType<typeof z.flattenError<U>>;
/**
 * Prettify type utility
 */
export type Prettify<T> = {
  [K in keyof T]: T[K];
} & {};

/**
 * X levels Prettify type utility
 */
export type XPrettify<
  T,
  Depth extends number,
  seen extends any[] = [],
> = seen["length"] extends Depth
  ? T
  : T extends object
  ? Prettify<{ [K in keyof T]: XPrettify<T[K], Depth, [...seen, any]> }>
  : T;
