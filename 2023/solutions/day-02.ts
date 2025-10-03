import { readInputByLines } from "../utils";

let testInput = './inputs/02-test.txt';
let realInput = '../inputs/02.txt';

let games = await readInputByLines(testInput);
console.log(games);

type cubes = {
    red: number;
    green: number;
    blue: number;
}

let parseCubes = (game: string): cubes => {
    let colorCounts: cubes = { red: 0, green: 0, blue: 0 };
    const regex = /(\d+)\s+(blue|red|green)/g;

    let match;
    while ((match = regex.exec(game)) !== null) {
        const count = parseInt(match[1], 10);
        const color = match[2];

        colorCounts[color] += count;
    }

    return colorCounts;
}

/*
    Restrictions: only 12 red cubes, 13 green cubes, and 14 blue cubes
*/
let isGamePossible = (game: string): boolean => {
    const restriction: cubes = { red: 12, green: 13, blue: 14 };
    const gameCubes = parseCubes(game);
    console.log(gameCubes);

    return restriction.red < gameCubes.red ? false :
           restriction.green < gameCubes.green ? false :
           restriction.blue < gameCubes.blue ? false : true;
}

let countPossibleGames = (games: string[]): number => {
    let count: number = 0;

    for(const game in games) {
        console.log(game);
        count += (isGamePossible(game) ? 1 : 0);
    }

    return count;
}

console.log(countPossibleGames(games));