import { a1 } from "./a1";
import { a2 } from "./a2";
import { b1 } from "./b1";
import { createRepository } from "./repository";
import type { Level } from "./schema";

/**
 * Curriculum registry. Unit data lives in a1/, a2/, and b1/; index wires the
 * levels together and exposes the default repository. B2 stays registered in
 * the schema but is not added until its pilot unit is ready.
 */
export const levels: Level[] = [a1, a2, b1];

export const repository = createRepository(levels);