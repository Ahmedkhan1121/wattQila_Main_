import { promises as fs } from "node:fs";
import path from "node:path";

/**
 * Tiny atomic JSON store used by the backend repository layer.
 *
 * Every mutation for a given file is serialized in-process, written to a
 * temporary file, then renamed into place. This prevents partial writes and
 * lost updates when two admin actions land at the same time. The database
 * phase can replace this module without changing any repository callers.
 */

const DATA_DIR = path.join(process.cwd(), "data");
const queues = new Map<string, Promise<unknown>>();

function resolveFile(file: string): string {
  if (path.isAbsolute(file)) return file;
  return path.join(DATA_DIR, file);
}

async function withLock<T>(file: string, task: () => Promise<T>): Promise<T> {
  const previous = queues.get(file) ?? Promise.resolve();
  let release!: () => void;
  const gate = new Promise<void>((resolve) => {
    release = resolve;
  });
  // `tail` resolves only after this task releases its gate. The next writer
  // waits on that tail, so mutations run strictly one after another.
  const tail = previous.then(() => gate);
  queues.set(file, tail);

  await previous;
  try {
    return await task();
  } finally {
    release();
    if (queues.get(file) === tail) queues.delete(file);
  }
}

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  const target = resolveFile(file);
  try {
    const raw = await fs.readFile(/*turbopackIgnore: true*/ target, "utf8");
    return JSON.parse(raw) as T;
  } catch (error) {
    const code = (error as NodeJS.ErrnoException).code;
    if (code === "ENOENT" || error instanceof SyntaxError) return fallback;
    throw error;
  }
}

export async function writeJson<T>(file: string, value: T): Promise<void> {
  const target = resolveFile(file);
  await fs.mkdir(path.dirname(target), { recursive: true });
  const temp = `${target}.${process.pid}.${Date.now()}.${Math.random().toString(36).slice(2, 8)}.tmp`;
  const contents = `${JSON.stringify(value, null, 2)}\n`;
  await fs.writeFile(temp, contents, "utf8");
  try {
    await fs.rename(temp, target);
  } catch {
    // Windows refuses rename over an existing file that another worker just
    // created. Removing it first keeps the atomic swap behavior on that platform.
    try {
      await fs.unlink(target);
    } catch {
      /* target may not exist */
    }
    try {
      await fs.rename(temp, target);
    } catch {
      await fs.copyFile(temp, target);
      await fs.unlink(temp);
    }
  }
}

/**
 * Reads, mutates and atomically persists a JSON document as one serialized
 * operation. The mutator may be async (e.g. hashing a password) and the lock
 * is held until it resolves.
 */
export async function mutateJson<T>(
  file: string,
  fallback: T,
  mutator: (current: T) => T | Promise<T>
): Promise<T> {
  return withLock(resolveFile(file), async () => {
    const current = await readJson(file, fallback);
    const next = await mutator(current);
    await writeJson(file, next);
    return next;
  });
}
