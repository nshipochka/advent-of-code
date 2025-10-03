const fs = require('fs');

// Reading from file
const stream = fs.createReadStream('../inputs/01.txt', 'utf-8');

let input: string = '';
stream.on('data', chunk => {
    input += chunk;
});

stream.on('error', err => console.error('Error:', err));
stream.on('end', () => console.log('File read complete.'));

const createError = (errMsg: string): never => {
    throw new Error(errMsg);
}

// Solution
let parseDigits = (str: string): string => {
    return str.replace(/\D/g, "");
}

let getCalibrationValue = (str: string): string => {
    const digits: string = parseDigits(str);

    const firstChar = str.length > 0 ? str[0] : '';
    const lastChar = str.length > 0 ? str[str.length - 1] : '';

    if (firstChar === '' || lastChar === '')
        return createError('Empty string.'); 

    return firstChar + lastChar;
}

// Exit on uncaught errors
process.on('uncaughtException', err => {
    // Check difference between `` and ''
    console.error(`There was an uncaught error: ${err}`);
    process.exit(1);
});