/*
Exercise 1: maxOfTwoNumbers()

In this exercise, create a function named maxOfTwoNumbers. 
It should take two numbers as inputs and return the larger number. 
If they're equal, return either one.

Exercise 1 has been completed for you:
*/

const maxOfTwoNumbers = (x, y) => {
  if (x >= y) {
    return x;
  } else {
    return y;
  }
}

console.log('Exercise 1 Result:', maxOfTwoNumbers(3, 9));
// exercise 2
function isAdult = (age) = {
    if (age >= 21) {
        return 'adult';
    } else {
        return 'minor'; 
    }

}
console.log('Exercise 2 Result:', isAdult(21));

exercise 3 
function isCharAVowel = (a){
    if (a = vowel) {
        console.log(true)
    }else{
        console.log(false)
 }
}
 console.log('Exercise 3 Result:', isCharAVowel("a"));

 //exercise 4

 const generateEmail = ("rev", "yahoo.com"){
    if ("Rev uses his name for the email, it should return rev@yahoo.com")


 }

console.log('Exercise 4 Result:', generateEmail("rev", "yahoo.com"));

//exercise 5
function greetUser('rev', 'morning') 
console.log('Exercise 5 Result:', greetUser("rev", 'morning'));
    
// exercise 6

function maxOfThree(x, y, z) {
  if (x >= y && x >= z) {
    return x;
  } else if (y >= x && y >= z) {
    return y;
  } else {
    return z;
  }
}

console.log('Exercise 6 Result:', maxOfThree(5, 10, 8));

// exercise 8
function convertTemperature(temperature, scale) {
  if (scale === 'C') {
    return (temperature * 9 / 5) + 32;
  } else if (scale === 'F') {
    return (temperature - 32) * 5 / 9;
  }
}

console.log('Exercise 8 Result:', convertTemperature(32, "C"));

// exercise 9
function basicCalculator(num1, num2, operation) {
  if (operation === 'add') {
    return num1 + num2;
  } else if (operation === 'subtract') {
    return num1 - num2;
  } else if (operation === 'multiply') {
    return num1 * num2;
  } else if (operation === 'divide') {
    return num1 / num2;
  }
}

console.log('Exercise 9 Result:', basicCalculator(10, 5, "subtract"));

// exercise 10
function calculateGrade(score) {
  if (score >= 90) {
    return 'A';
  } else if (score >= 80) {
    return 'B';
  } else if (score >= 70) {
    return 'C';
  } else if (score >= 60) {
    return 'D';
  } else {
    return 'F';
  }
}

console.log('Exercise 10 Result:', calculateGrade(85));

