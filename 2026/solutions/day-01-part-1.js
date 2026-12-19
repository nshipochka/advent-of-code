const { readInput } = require('../utils');

function arrayToDictionary(array) {
    return array.reduce((counts, id) => {
        counts[id] = (counts[id] || 0) + 1;
        return counts;
    }, {});
}

function extractIDs(dict, direction, count) {
    if (direction !== 'top' && direction !== 'bottom') {
        throw new RangeError("Direction must be 'top' or 'bottom'.");
    }
    if (!Number.isInteger(count) || count < 0) {
        throw new RangeError('Count must be a non-negative integer.');
    }

    const sortDirection = direction === 'top' ? -1 : 1;

    return Object.entries(dict)
        .sort(([, countA], [, countB]) => sortDirection * (countA - countB))
        .slice(0, count)
        .map(([id]) => id);
}

async function main() {
    const input = await readInput(1);
    const dict = arrayToDictionary(input);
    const productPt1 = extractIDs(dict, 'top', 3)
        // .reduce((accumulator, n) => accumulator * n, neutral_for_operation)
        .reduce((total, id) => total * Number(id), 1);

    const productPt2 = extractIDs(dict, 'bottom', 3)
        .reduce((total, id) => total * Number(id), 1);

    console.log(productPt1);
    console.log(productPt2);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
