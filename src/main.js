console.log('Lesson 04 starter loaded');
let string = "42";// string
console.log(string);
console.error(typeof (42));
var a = 12;
var b = [..a];
console.log (b)// reference error
let arr=[1,2,3]; //array
var oldschool = "sad"; //function scoped
var sum = 0
let a = 5;
let b =  6 ;
sum = a + b ;
console.log ("Hi, this is your sum;"+sum);
// Instructor TODO:
// 1. Simple if
// 2. if-else
// 3. Nested if-elseif else else if
// 4. while loop 
// 5. do-while loop
// 6. for loop

// Student TODO:
// 7. Snippet with bugs for debugging practice
// Snippet with bugs for debugging practice - uncomment when ready

const num = 10;

if (num > 5) { 
  console.log('num is greater than 5');
} else {
  console.log('num is 5 or less');
}

for (let k = 6; k < 3; k = k - 1) { // Intentional bug: k should increment
  console.log(k);
}

// 8. Debugging practice
let hobby = "dancing";
if(hobby == "coding"){
  console.log("** I love coding too! **");
} else {
  console.log("** Can you teach me that? **");
}
