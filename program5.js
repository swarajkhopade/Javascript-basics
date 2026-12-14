////////////////////////////////////////////////////////////
//
// File Name   : Program5.js
// Description : Used to perform addition of 2 numbers by taking input from user
// Author      : Swaraj Bharat Khopade
// Date        : 11/12/2026
//
////////////////////////////////////////////////////////////

const prompt = require("prompt-sync")();

let no1 = Number(prompt("enter the first number"));
let no2 = Number(prompt("enter the second number"));
let ans = no1 + no2;

console.log("Addition is :" + ans);