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

const distance = (from, to) =>
    ((to - from - 1 + TOTAL_COLORS) % TOTAL_COLORS) + 1;

// Part 1
function parseProgram(str) {

    let total = 0;
    let curr = parseColor('r');

    for (let i = 0; i < str.length; i++) {
        const next = parseColor(str[i]);
        total += distance(curr, next);

        curr = next;
    }

    return total;
}

// Part 2
function colorDict(str) {
    return str.split('').reduce((count, id) => {
        count[id] = (count[id] || 0) + 1;
        return count;
    }, {});
}

function findBestNext(curr, dict) {
    let best = null;
    let bestDistance = 0;
    
    Object.entries(dict).forEach(([color, count]) => {
        const dist = distance(parseColor(curr), parseColor(color));
        if (count && dist > bestDistance) {
            best = color;
            bestDistance = dist;
        }
    });

    if (best != null) {
        dict[best] -= 1;
    }

    return { next: best, dist: bestDistance};
}

function maximumDistance(str) {
    let dict = colorDict(str);
    let totalDistance = 0;
    let curr = 'r';
    while(curr != null) {
        const result = findBestNext(curr, dict);
        curr = result.next;
        totalDistance += result.dist;
    }

    return totalDistance;
}

async function main() {
    const input = await readInput(2);

    console.log(parseProgram(input[0]));
    console.log(maximumDistance(input[0]));
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
