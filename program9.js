////////////////////////////////////////////////////////////
//
// File Name   : Program9.js
// Description : check if the number is positive negative or zero 
// Author      : Swaraj Bharat Khopade
// Date        : 11/12/2026
//
////////////////////////////////////////////////////////////

const prompt =require("prompt-sync")();

let num = Number(prompt("enter the number : "));

if (num > 0) 
{   
    console.log("it is positive number");
}

else if (num < 0) 
{
    console.log("it is negative number");
}

else
{
    console.log("number is zero");
}