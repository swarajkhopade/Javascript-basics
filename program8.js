////////////////////////////////////////////////////////////
//
// File Name   : Program8.js
// Description : check if the number is even or odd
// Author      : Swaraj Bharat Khopade
// Date        : 11/12/2026
//
////////////////////////////////////////////////////////////

const prompt =require("prompt-sync")();

let num = Number(prompt("enter the number :"));

if (num % 2 === 0)
{
    console.log(num + " Is even");   
}

else
{
    console.log(num + " Is odd");
}