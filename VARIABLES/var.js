if(true){
    let c=7;
    c=10;                                   // re-assign is possible
    let c=10;                               // cannot be re-declare 
    console.log(c);                        //here output works
}
console.log(c);                     // c is noy defined , only within the block accessible


console.log(variable);                //hoisting happens  reference error will occur 
let variable="string";

const s;                           // value is initialize during declaration , cannot be redeclare
s=2;
console.log(s);

const x=7;                           // correct form
console.log(x);

const arr;                             //wrong
arr=[1,2,3];               

const user;
user={name:"kavi",age:10};


const arr1=[1,2,3];  //correct
arr[0]=100;
arr.push(7);

const user={name:"kavi",age:10};
user.name="vijay";

/*
1️⃣ Hoisting with var
console.log(a);
var a = 10;

🔹 What JS engine sees internally:
var a;           // hoisted
console.log(a);
a = 10;

🔹 Output:
undefined


📌 var is:

Hoisted

Initialized with undefined

2️⃣ Hoisting with let and const
console.log(b);
let b = 20;

🔹 Internal view:
// b is hoisted but uninitialized
console.log(b); // ❌
b = 20;

🔥 Result:
ReferenceError: Cannot access 'b' before initialization
📌 let and const exist in Temporal Dead Zone (TDZ)
TDZ = time between hoisting and initialization
*/

const fruits = ["apple", "banana", "apple"];

const freq = fruits.reduce((acc, curr) => {
  acc[curr] = (acc[curr] || 0) + 1;     // this is suitable if we use acc[curr]++ at first the value is undefined we will receive NaN
  return acc;
}, {});

console.log(freq);


