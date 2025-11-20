 //task 1
 /*for(let i=1; i<=10; i++){
            console.log("Number:",i);
        }
*/

//Task 2
/* let i=1;

while(i<=20){
    if(i%2===0)
        console.log(i);
    i++;
}
*/

//Task 3

/*let i=1;
do{
    console.log("Hello World");
    i++;
}while(i<=5);
*/
/*
for(let i=1; i<=10; i++){
    console.log("5 * " + i + " = " + (5*i));
}
    */

//slide 4
//Task#1
/*
function sayHello(){
    console.log("Hello, wellcome to javaScript!");
}
sayHello();
*/

//Task#2
/*
function multiply(num1, num2){
    return num1*num2;
}

console.log(multiply(5,5));
*/

//Task#3
/*
const greetUser = (name) => {
    console.log("Hello " + name + ", have a great day!");
}

greetUser("Irfan");
*/
/*
let globle = "globle Scope";

function showScope() {
    
    let local = "Local Scope";

    console.log(globle);
    console.log(local);
}

showScope();
console.log(globle);
console.log(local);
*/
/*
// Slide 5
//task # 1
let fruits = ["Apple", "Banana", "Mango"]
console.log("Original : ", fruits);

fruits.push("Orange");
console.log("after Push : ", fruits);

fruits.pop();
console.log("after pop: ", fruits)
*/

//Task 2
/*
let color = ["Orange", "Yellow", "Pink", "White", "Black"]
let newColor = color.slice(1,4)
console.log("after slice: ", newColor)

newColor = color.slice(1,8) // es may me end number 8 dia hy but ye print ho rha?
console.log("after slice: ", newColor)

console.log("Original: ", color)

color.splice(2,1)
console.log("After splice: ", color)
*/

// Task 3
/*
let num = [1, 2, 3, 4, 5, 6,7]
let double = num.map(num => num * 2)

console.log("Original", num)
console.log("double", double)


let even = num.filter(num => num%2===0)

console.log("even: ", even)

*/
//Task 4
/*
let num = [10,5,20,30,50]
let sum = num.reduce((a,b) => a+b)

console.log(sum)
*/

/*
let student = {
  name: "Ayesha",
  age: 19,
  marks: 92,
  address: {
    city: "Lahore",
    country: "Pakistan"
  }
};

console.log(student.address["city"]);  
*/
