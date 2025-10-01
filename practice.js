const readline = require('readline-sync');
let word = readline.question("What is the word you are looking at? ");
console.log("I think the third character in the word is " + word[2]);