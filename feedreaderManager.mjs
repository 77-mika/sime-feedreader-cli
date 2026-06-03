import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { access, constants, writeFile, readFile } from "node:fs/promises";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const jsonFile = join(__dirname, "feeds.json");

export async function getLinks() {
    try {
        await access(jsonFile, constants.F_OK);
    } catch (error) {
        await writeFile(jsonFile, JSON.stringify([]));
    }
    const contents = await readFile(jsonFile, { encoding: "utf8" });
    return JSON.parse(contents);
}

export async function saveLinks(links) {
    await writeFile(jsonFile, JSON.stringify(links));
}
