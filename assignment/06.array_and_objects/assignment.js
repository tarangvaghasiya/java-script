//1

// 1.a special, global object used to store an ordered collection of multiple values under a single variable name

// 2.The technical term for the position of a value inside an array is index

// 3. 0

// 4. 30

// 5. 3

//2

// 1. • Array Literal Notation (e.g., const arr = [];)    • The Array Constructor (e.g., const arr = new Array();)

// 2. The array literal notation (using square brackets []) is the method recommended by the notes.

//3.

// const student = ["jenil","Mahir","Priyesha","Yashvi"]

//4.

// const marks = new Array(85, 90, 78);

//5.

// new

//3

//1. To access a specific value stored in an array, you use bracket notation enclosing the item's index number

//2

// jenil

//3

// Priyesha

//4

// undefined


//5

//console.log(colors[0]);

//4

//1. To update a specific value inside an existing JavaScript array, you use bracket notation with the item's index and assign a new value to it using the assignment operator (=).


//2.


//marks[1] = 95;

//3.

// [80, 95, 90]


//4.

// False. You do not need a special built-in method like update() to change an array element's value.

//5.

// automatically expand to accommodate the new index

//5

//1

// const fruits = ["apple", "banana", "cherry"];

// console.log(fruits.length); // Output: 3

//2:-4

//3:- 0

//4:- it dynamically tracks the size of the array in real time

//5:- It is a property, not a function call.

//6

//1:-for and WHILE

//2:-arr.length

//3:-after the array access statement, right before the loop's closing curly brace.

//4:-

// const students = ["Jenil", "Mahir", "Priyesha", "Yashvi"];

// for (let i = 0; i < students.length; i++) {
//   console.log(students[i]);
// }

//5:-

// If your loop condition incorrectly uses <= instead of <, the loop will attempt to execute one extra time and will log undefined during its final iteration.

//6:-

// const subject = ["Math", "Science", "History"];

// for (const sub of subject) {
//   console.log(sub);
// }


//7:- eliminates manual indexing and prevents off-by-one errors

//8:-

// This code will cause a runtime error and throw a ReferenceError: indexOf is not defined.

//7

//1:- .push()

//2:- .unshift()

//3:- 

// let nums = [1,2,3]

// nums.push(4)

// console.log(nums)


//4:-

// let nums = [1,2,3]

// nums.unshift(0)

// console.log(nums)

//5:-

// True. Both push() and unshift() modify the original array directly.

//8

//1:-.pop().

//2:-.shift().

//3:-

// let nums = [100, 200, 300, 400, 500];

// nums.pop();

// console.log(nums)

//4:-

// let nums = [100, 200, 300, 400, 500];

// nums.shift();

// console.log(nums)

//5:-

// true

//9

//1:-the zero-based numeric index of its first occurrence

//2:-   -1

//3:-  1

//4:-  -1

//5:-  

// let student = ["Jenil", "Mahir", "Arjun","Priyesha"];

// console.log(student.indexOf("Priyesha"))

//10 :-


//1:- yes

//2:- const data = [10, "Hello", true, null];

//3

// const data = [10, "Hello", true, null];

// for (let i = 0; i < data.length; i++) {
//   if (data[i] === null) {
//     console.log("null");
//   } else {
//     console.log(typeof data[i]);
//   }
// }

//4:- 100

//5:- boolean

//11


//1

// let matrix = [
//     [1,2],
//     [3,4],
//     [5,6],
//     [7,8]
// ] 
// for (let i = 0; i < matrix.length; i++) {
//   console.log(matrix[i][1]);
// }

//2

// const marks = [
//     [85, 90, 78],
//     [70, 75, 80],
//     [88, 82, 95],
//     [60, 65, 70]
// ];

// console.log(marks[2])

//3

// const matrix = [
//     [1,2,3,4],
//     [5,6,7,8],
//   [9, 10, 11, 12]
// ];

// let totalElements = 0;

// for (let i = 0; i < matrix.length; i++) {
//   totalElements += matrix[i].length;
// }

// console.log(totalElements); 

//4

// let mat = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]

// mat[1][1] = 0

// console.log(mat)

//5

// let mat = [
//     [1,2,3],
//     [4,5,6],
//     [7,8,9]
// ]
// console.log(mat[2][2])

//12

//1:- marks[i] represents the marks of one student

//2:- marks.length automatically gives the total number of students.

//3:-

// const marks = [
//     [85, 90, 92],
//     [70, 75],
//     [88, 82, 89]
// ]; 

//13

//1:- undefined

//2 :- this code is not actually wrong in JavaScript. It is a valid way to add an element to the end of an array.

//3

// let arr = [10, 20, 30];
// arr[arr.length] = 40;
// console.log(arr)

//4 :- array with empty space

// let arr = [10, 20, 30];

// arr[5] = 60;

// console.log(arr);
// console.log(arr.length);

//5 :- false

//6

// Array: Stores multiple values using numbered indexes (0, 1, 2...).
// Object: Stores data using key-value pairs (named properties).

//14

//1

// const numbers = [12, 7, 18, 25, 4, 9, 30];
// for(i = 0 ; i < numbers.length;i++){
//     if(numbers[i]%2 === 0){
//         console.log(numbers[i])
//     }
// }

//2

// const cities = ["Ahmedabad", "Surat", "Rajkot", "Vadodara", "Bhavnagar"];
// for(i = cities.length - 1;i > -1 ; i--){
//     console.log(cities[i])
// }

//3

// const scores = [12, 45, 7, 89, 23];
// let sl = 0
// let fl = 0
// for(let i=0;scores.length;i++){
//     if(scores[i] > fl){
//         sl = fl
//         fl = scores[i]
        
//     }
//     else if(scores[i] > sl){
//         sl = scores[i]
//     }
// }
// console.log(sl)

//4

// const colors = ["Red", "Blue", "Green", "Yellow"];

// colors.push("purple")

// colors.unshift("black")
// console.log(colors)

//5

// const matrix = [
//     [10, 20, 30],
//     [40, 50, 60]
// ];
// sum = 0
// for(i=0;i<matrix.length;i++){
//     for(j=0;j<matrix[i].length;j++){
//         sum += matrix[i][j]
//     }
// }
// console.log(sum)

//6

// const marks = [45, 67, 89, 32, 76, 91, 54];
// count = 0;
// for(i = 0;i< marks.length;i++){
//     if(marks[i] > 50){
//         count += 1;
//     }
// }
// console.log(count)

//7

// const matrix = [
//     [1, 2, 3],
//     [4, 5, 6],
//     [7, 8, 9]
// ];

// for(i = 0 ; i < matrix.length;i++){
//     for(j=0;j<matrix[i].length;j++){
//         if(i === j){
//             console.log(matrix[i][j])
//         }
//     }
// }

//15

//1 :- 20
//2:- c
//3:-c
//4:-c
//5:-b
//6:-c
//7:-b


//16-a

// const cart = [
//     ["Laptop", 45000, 1],
//     ["Mouse", 800, 2],
//     ["Keyboard", 1500, 1],
//     ["Headphones", 2500, 1]
// ];
// total = 0
// for(i = 0;i<cart.length;i++){
//         console.log("product :- ",cart[i][0])
//         console.log("price:-",cart[i][1])
//         console.log("Quantity:-",cart[i][2])
//         console.log("item total:-",cart[i][1]*cart[i][2])
//         total += cart[i][1]*cart[i][2]
    
// }
// console.log("grand total :-",total)
// if(total > 50000){
//     total = total - total/10
//     console.log("total with discount:-",total)
// }


//16-b

// const attendance = [
//     ["Jenil", ["P", "P", "A", "P", "P"]],
//     ["Mahir", ["P", "A", "P", "P", "A"]],
//     ["Yashvi", ["P", "P", "P", "P", "P"]],
//     ["Arjun", ["A", "A", "P", "P", "A"]]
// ];

// for(i = 0;i < attendance.length;i++){
//     acount = 0  
//     pcount = 0
//     for(j=0;j<attendance[i][1].length;j++){
//         if(attendance[i][1][j] === "A"){
//             acount +=1
//         }
//         else{
//             pcount +=1
//         }
//     }
//     attenp = (pcount/5)*100
//     if(attenp >= 75){
//         at = "GOOD"
//     }
//     else{
//         at = " low attendence"
//     }
//     console.log("Name :-",attendance[i][0])
//     console.log("Present :-",pcount)
//     console.log("absent :-",acount)
//     console.log("Attendence :-",attenp)
//     console.log("Status :-",at)
// }

//16-c


// const movies = [
//     ["Inception", [9, 8, 9, 10, 8]],
//     ["Avatar", [7, 8, 7, 6, 8]],
//     ["Interstellar", [10, 9, 9, 10, 9]],
//     ["Joker", [8, 7, 8, 9, 8]]
// ];

// let highestAverage = 0;
// let highestMovie = "";

// for (let i = 0; i < movies.length; i++) {

//     let name = movies[i][0];
//     let ratings = movies[i][1];

//     let total = 0;

//     for (let j = 0; j < ratings.length; j++) {
//         total = total + ratings[j];
//     }

//     let average = total / ratings.length;

//     let verdict;

//     if (average >= 9) {
//         verdict = "Excellent";
//     }
//     else if (average >= 7) {
//         verdict = "Good";
//     }
//     else {
//         verdict = "Average";
//     }

//     console.log("Movie:", name);
//     console.log("Ratings:", ratings.join(" "));
//     console.log("Average Rating:", average);
//     console.log("Verdict:", verdict);
//     console.log("");

//     if (average > highestAverage) {
//         highestAverage = average;
//         highestMovie = name;
//     }
// }

// console.log("Highest Rated Movie:", highestMovie);
// console.log("Highest Average:", highestAverage);

//16-D


// const temperatures = [
//     ["Monday", 32],
//     ["Tuesday", 35],
//     ["Wednesday", 30],
//     ["Thursday", 28],
//     ["Friday", 33],
//     ["Saturday", 36],
//     ["Sunday", 31]
// ];

// let highestTemp = temperatures[0][1];
// let lowestTemp = temperatures[0][1];

// let highestDay = temperatures[0][0];
// let lowestDay = temperatures[0][0];

// let total = 0;

// for (let i = 0; i < temperatures.length; i++) {

//     let day = temperatures[i][0];
//     let temp = temperatures[i][1];

//     console.log(day, ":", temp);

//     total = total + temp;

//     if (temp > highestTemp) {
//         highestTemp = temp;
//         highestDay = day;
//     }

//     if (temp < lowestTemp) {
//         lowestTemp = temp;
//         lowestDay = day;
//     }

//     if (temp >= 35) {
//         console.log("Heat Alert on", day);
//     }
// }

// let average = total / temperatures.length;

// console.log("--------------------");

// console.log("Highest Temperature:", highestTemp);
// console.log("Highest Day:", highestDay);

// console.log("Lowest Temperature:", lowestTemp);
// console.log("Lowest Day:", lowestDay);

// console.log("Average Temperature:", average);


//17

//1

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// bag = ""

// for(i = 0; i <matrix[0].length;i++){
//     bag += matrix[0][i] + " "
// }
// console.log(bag)

//2


// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (let i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][1]);
// }


//3

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for(i=0;i<matrix.length;i++){
//     for(j = 0;j<matrix[i].length;j++){
//         if(i === j){
//             console.log(matrix[i][j])
//         }
//     }
// }

//4


// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33],
//     [44, 55, 66, 77]
// ];

// for (let i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][matrix.length - 1 - i]);
// }

//5

// var matrix = [
//     [10, 20, 30, 40],
//     [50, 60, 70, 80],
//     [90, 11, 22, 33]
// ];

// for(i = 0;i<matrix.length[2];i++){
//     console.log(matrix[2][i])
// }

//6

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90],
//     [11, 22, 33]
// ];

// for (let i = 0; i < matrix.length; i++) {
//     console.log(matrix[i][0]);
// }

//7


// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// let n = matrix.length;

// for (let i = 0; i < n; i++) {
//     console.log(matrix[0][i]);
// }

// for (let i = 1; i < n; i++) {
//     console.log(matrix[i][n - 1]);
// }

// for (let i = n - 2; i >= 0; i--) {
//     console.log(matrix[n - 1][i]);
// }

// for (let i = n - 2; i > 0; i--) {
//     console.log(matrix[i][0]);
// }


//8


// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (let i = 0; i < matrix.length; i++) {

//     for (let j = matrix[i].length - 1; j >= 0; j--) {

//         console.log(matrix[i][j]);

//     }
// }

//9

// var matrix = [
//     [10, 20, 30],
//     [40, 50, 60],
//     [70, 80, 90]
// ];

// for (let j = 0; j < matrix[0].length; j++) {

//     for (let i = 0; i < matrix.length; i++) {

//         console.log(matrix[i][j]);

//     }
// }

//10



var matrix = [
    [10, 20, 30],
    [40, 50, 60],
    [70, 80, 90]
];

let top = 0;
let bottom = 2;
let left = 0;
let right = 2;

while (top <= bottom && left <= right) {

    for (let i = left; i <= right; i++) {
        console.log(matrix[top][i]);
    }
    top++;

    for (let i = top; i <= bottom; i++) {
        console.log(matrix[i][right]);
    }
    right--;

    for (let i = right; i >= left; i--) {
        console.log(matrix[bottom][i]);
    }
    bottom--;

    for (let i = bottom; i >= top; i--) {
        console.log(matrix[i][left]);
    }
    left++;
}

