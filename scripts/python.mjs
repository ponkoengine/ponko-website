import { execFileSync } from "node:child_process";

// The engine's guide-note preprocessor (scripts/guide-note.py) reads
// Cargo.toml with `tomllib`, which Python has from 3.11. mdBook runs it as
// `python3`, and macOS's /usr/bin/python3 is 3.9: look for a newer one.
export const candidates = [
  "python3",
  "python3.14",
  "python3.13",
  "python3.12",
  "python3.11",
  "python",
];

/** The version of `command` as [major, minor], or null when it does not run. */
export function pythonVersion(command) {
  try {
    const out = execFileSync(
      command,
      ["-c", "import sys; print(sys.version_info[0], sys.version_info[1])"],
      { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] },
    );
    const [major, minor] = out.trim().split(" ").map(Number);
    return Number.isInteger(major) && Number.isInteger(minor) ? [major, minor] : null;
  } catch {
    return null;
  }
}

/** The first command that runs Python 3.11 or newer, with its version. */
export function findPython(probe = pythonVersion, names = candidates) {
  for (const command of names) {
    const version = probe(command);
    if (version && version[0] === 3 && version[1] >= 11)
      return { command, version: version.join(".") };
  }
  return null;
}
