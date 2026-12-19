const { readInput } = require('../utils');

// roygbv
const TOTAL_COLORS = 6;

const parseColor = (color) => {
    switch (color) {
        case 'r':
            return 0;
        case 'o':
            return 1;
        case 'y':
            return 2;
        case 'g':
            return 3;
        case 'b':
            return 4;
        case 'v':
            return 5;
        default:
            throw new RangeError(`Unknown color: ${color}`);
    }
};

function parseProgram(str) {
    const distance = (from, to) =>
        ((to - from - 1 + TOTAL_COLORS) % TOTAL_COLORS) + 1;

    let total = 0;
    let curr = parseColor('r');

    for (let i = 0; i < str.length; i++) {
        const next = parseColor(str[i]);
        total += distance(curr, next);

        curr = next;
    }

    return total;
}

async function main() {
    const input = await readInput(2);

    console.log(parseProgram(input[0]));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
