"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var utils_1 = require("../utils");
var testInput = './inputs/02-test.txt';
var realInput = '../inputs/02.txt';
var games = (0, utils_1.readInputByLines)(testInput);
console.log(games);
var parseCubes = function (game) {
    var colorCounts = { red: 0, green: 0, blue: 0 };
    var regex = /(\d+)\s+(blue|red|green)/g;
    var match;
    while ((match = regex.exec(game)) !== null) {
        var count = parseInt(match[1], 10);
        var color = match[2];
        colorCounts[color] += count;
    }
    return colorCounts;
};
/*
    Restrictions: only 12 red cubes, 13 green cubes, and 14 blue cubes
*/
var isGamePossible = function (game) {
    var restriction = { red: 12, green: 13, blue: 14 };
    var gameCubes = parseCubes(game);
    console.log(gameCubes);
    return restriction.red < gameCubes.red ? false :
        restriction.green < gameCubes.green ? false :
            restriction.blue < gameCubes.blue ? false : true;
};
var countPossibleGames = function (games) {
    var count = 0;
    for (var game in games) {
        console.log(game);
        count += (isGamePossible(game) ? 1 : 0);
    }
    return count;
};
console.log(countPossibleGames(games));
