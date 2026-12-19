const fs = require('node:fs/promises');
const path = require('node:path');

async function readInput(day) {
    if (!Number.isInteger(day) || day < 1) {
        throw new RangeError('Day must be a positive integer.');
    }

    const inputFile = path.join(__dirname, 'inputs', `day-${String(day).padStart(2, '0')}.txt`);
    const data = await fs.readFile(inputFile, 'utf8');
    const trimmedData = data.trim();

    return trimmedData ? trimmedData.split(/\r?\n/) : [];
}

module.exports = { readInput };
