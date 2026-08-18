// Question 1
// Print numbers from 1 to 10

for (var number = 1; number <= 10; number++) {
    console.log(number);
}


// Question 2
// Print numbers from 10 to 1

for (var number = 10; number >= 1; number--) {
    console.log(number);
}


// Question 3
// Print "Hello, JavaScript!" 5 times

for (var count = 1; count <= 5; count++) {
    console.log("Hello, JavaScript!");
}


// Question 4
// Print all elements of the fruits array

var fruits = ["Apple", "Banana", "Mango", "Orange"];

for (var index = 0; index < fruits.length; index++) {
    console.log(fruits[index]);
}


// Question 5
// Calculate and print the total marks

var marks = [50, 60, 70, 80];
var totalMarks = 0;

for (var index = 0; index < marks.length; index++) {
    totalMarks = totalMarks + marks[index];
}

console.log("Total Marks:", totalMarks);


// Question 6
// Calculate and print the average marks

var marks = [50, 60, 70, 80];
var totalMarks = 0;

for (var index = 0; index < marks.length; index++) {
    totalMarks = totalMarks + marks[index];
}

var averageMarks = totalMarks / marks.length;

console.log("Average Marks:", averageMarks);


// Question 7
// Print all elements in reverse order

var colors = ["Red", "Green", "Blue", "Yellow"];

for (var index = colors.length - 1; index >= 0; index--) {
    console.log(colors[index]);
}


// Question 8
// Print each element along with its index

var numbers = [5, 10, 15, 20];

for (var index = 0; index < numbers.length; index++) {
    console.log("Index:", index, "Value:", numbers[index]);
}


// Question 9
// Count how many elements the array contains

var cities = ["Karachi", "Lahore", "Islamabad", "Quetta", "Peshawar"];
var cityCount = 0;

for (var index = 0; index < cities.length; index++) {
    cityCount++;
}

console.log("Number of cities:", cityCount);


// Question 10
// Print only the even numbers

var numbers = [2, 5, 8, 11, 14, 17, 20];

for (var index = 0; index < numbers.length; index++) {
    if (numbers[index] % 2 === 0) {
        console.log(numbers[index]);
    }
}