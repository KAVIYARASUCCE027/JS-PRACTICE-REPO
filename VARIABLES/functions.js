function add(a,b){
    return a+b;
}
let value=add(2,3);
console.log(value);


//annoymous function 
//a function that has no name, but often assigned to a variable

const name=function(student){                 //with variable
    console.log(student);
}
name("kavi");

setTimeout(function(){                       //without variable
    console.log("hello");
},10000)

 


//function expression
const variable=function(a,b){          // a function that is stored in a variable
    return a+b;

}
console.log(variable(7,5));





// arrow function

const multiply=(a,b)=>{
    return a*b;
}
console.log(multiply(7,8));




//Immediately Invoked Function Expression (IIFE)
// in this function is executed right after its creation ,also the 
/*| Feature   | Normal Function | IIFE           |
| --------- | --------------- | -------------- |
| Execution | When called     | Immediately    |
| Reuse     | Yes             | No             |
| Scope     | Global          | Private        |
| Use case  | Reusable logic  | One-time setup |*/


(
    function(s){
        console.log(s);

    }
)("kavi");



