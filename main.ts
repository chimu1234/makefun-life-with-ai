// One line about life with an AI assistant, written to the output folder.
// The joke: prompting habits leak into family dinner, so the human gets
// the prompt syntax and the assistant gets the normal conversation.
// Deterministic by design: same bytes on every run, no network, no clock.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  'At Sunday dinner I told Dad, "Be specific, think step by step"—I prompt my family now and save normal conversation for the AI.';

function folderForOutput(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv && fromEnv.trim() !== "" ? fromEnv : "/output";
}

function checkGate(payload: string): void {
  const count = [...payload].length;
  if (count < 1 || count > 140) {
    throw new Error(`entry must be 1-140 characters including newline, got ${count}`);
  }
  if (payload.trim() === "") {
    throw new Error("entry must not be only white space");
  }
  if (LINE.includes("\n") || LINE.includes("\r")) {
    throw new Error("entry must stay on one line");
  }
}

function publish(): void {
  const payload = LINE + "\n";
  checkGate(payload);

  const folder = folderForOutput();
  mkdirSync(folder, { recursive: true });
  const target = join(folder, "entry.txt");
  writeFileSync(target, payload, "utf8");

  const readBack = readFileSync(target, "utf8");
  if (readBack !== payload) {
    throw new Error("verify-after-write failed: entry.txt does not match the line");
  }
}

publish();
