import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const blockFile = resolve(process.env.BLOCKLIST_FILE || `${here}/blocked-senders.json`);

async function readBlocks() {
  try {
    const value = JSON.parse(await readFile(blockFile, "utf8"));
    return Array.isArray(value) ? value.filter(id => /^[a-f0-9]{16}$/.test(id)) : [];
  } catch (error) {
    if (error.code === "ENOENT") return [];
    throw error;
  }
}

export const blockedSenders = new Set(await readBlocks());
let saveQueue = Promise.resolve();

export function setSenderBlocked(senderId, blocked) {
  if (blocked) blockedSenders.add(senderId);
  else blockedSenders.delete(senderId);
  saveQueue = saveQueue.catch(() => {}).then(async () => {
    await mkdir(dirname(blockFile), { recursive: true });
    await writeFile(blockFile, `${JSON.stringify([...blockedSenders], null, 2)}\n`, { mode: 0o600 });
  });
  return saveQueue;
}
