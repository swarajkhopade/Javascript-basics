////////////////////////////////////////////////////////////
//
// File Name   : Program6.js
// Description : Used to find area of circle bt taking radius from user
// Author      : Swaraj Bharat Khopade
// Date        : 11/12/2026
//
////////////////////////////////////////////////////////////

const prompt = require("prompt-sync")();

let radius = Number(prompt("enter radius"));
const PI =  3.14;
let area = PI * radius * radius;

console.log("area of circle is :" + area);