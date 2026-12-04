import { readFileSync, writeFileSync } from "node:fs";

export function readJSON(path) {
    const data = readFileSync(path, 'utf-8');
    return JSON.parse(data);
}

export function writeJSON(path, data) {
    const dataJSON = JSON.stringify(data, null, 2);
    writeFileSync(path, dataJSON, 'utf-8');
}