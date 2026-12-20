const { readInput } = require('../utils');

const isTree = (char) => char == '#';
const max = (a, b) => a > b ? a : b;

function squaresWithTree(tree_row, tree_col, map) {
    let squares = 0;
    for(let i = 1; i < map.length - max(tree_row, tree_col); i++) {
        if(isTree(map[tree_row][tree_col + i]) && isTree(map[tree_row + i][tree_col]) && isTree(map[tree_row + i][tree_col + i]))
            squares++;

        // console.error(`[${tree_row}, ${tree_col}]: i = ${i}`);
    }

    return squares;
}

function totalSquares(map) {
    let count = 0;
    for(let i = 0; i < map.length; i++) {
        for(let j = 0; j < map.length; j++) {
            if (isTree(map[i][j]))
                count += squaresWithTree(i, j, map);
        }
    }

    return count;
}

async function main() {
    const input = await readInput(3);

    // Part 1
    console.log(totalSquares(input));

    // Part 2
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});
