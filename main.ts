// The Headline From Crypto's Last Day — make.fun one-liner entry.
// The judge compares the text itself, so this program has one job:
// write that exact text to /output/entry.txt, byte-for-byte, every run.
// Craft: a real headline's shape — the event, the human detail, then
// the deadpan kicker that Bitcoin declined to comment.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY = `CRYPTO DIES QUIETLY: LAST HODLER SELLS LAPTOP TO PAY FOR OWN FUNERAL; BITCOIN UNAVAILABLE FOR COMMENT`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
