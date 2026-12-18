import path from "node:path";
import { existsSync } from "node:fs";
import { cp, rm } from "node:fs/promises";

// Generated from the Netuno API: copied from the English docs instead of translated
export const LIBRARY_FOLDERS = ["objects", "resources"];

// Replaces each library folder in the destination with the one in the source
// library (docs/library, kept up to date by the team). Never writes to the source.
export async function copyLibrary(
  sourceLibraryPath: string,
  destinationLibraryPath: string,
): Promise<void> {
  if (path.resolve(sourceLibraryPath) === path.resolve(destinationLibraryPath)) {
    return;
  }

  // Checks every source first, so nothing is deleted if one is missing
  for (const folder of LIBRARY_FOLDERS) {
    const sourcePath = path.join(sourceLibraryPath, folder);

    if (!existsSync(sourcePath)) {
      throw new Error(`Pasta da biblioteca não encontrada: ${sourcePath}`);
    }
  }

  for (const folder of LIBRARY_FOLDERS) {
    const destinationPath = path.join(destinationLibraryPath, folder);

    await rm(destinationPath, {
      recursive: true,
      force: true,
    });

    await cp(path.join(sourceLibraryPath, folder), destinationPath, {
      recursive: true,
    });
  }
}
