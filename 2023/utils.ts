import { promises as fs } from 'fs';

export async function readInputByLines(inputFile: string): Promise<string[]> {
    const data = await fs.readFile(inputFile, 'utf-8');
    return data.split(/\r?\n/);
}
