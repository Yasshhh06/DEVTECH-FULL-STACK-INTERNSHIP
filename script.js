console.log("Hey There !");

console.log("Variables");
let username=prompt("Your Name:");
console.log("Hello" +username);

let age=Number(prompt("Your Age:"));
console.log(age);

const CollegeName= prompt("Your College Name:");
console.log(CollegeName);

var SubjectName= prompt("Your Subject Name");
console.log(SubjectName);

console.log("Operators");
let a=20;
let b=3;

console.log(a+b);
console.log(a-b);
console.log(a*b);
console.log(a%b);
console.log(a/b);
console.log(a**3);
console.log(a<b);
console.log(a==b);
console.log(a>b);
console.log(a&&b);
console.log(a||b);

console.log("Switch Statement ");
let monthNo= 4;
switch(monthNo)
{
    case 1:
        console.log("January");
        break;
    case 2:
         console.log("February");
         break;
    case 3:
         console.log("March");
         break;
    case 4:
         console.log("April");
         break;
    case 5:
         console.log("May");
         break;
}

console.log("Conditional statement");
let month=3;
if (month>3) {
    console.log("Wrong input");
} else if(month<3) {
    console.log("Right input");
}else{
    console.log("Give a month number");
}

console.log("loops:");

for (let i=0;i<4;i++) {
    console.log(i);
}

let marks=50;
do {
    console.log(marks+5);
} while (marks>65);

while (marks=50) {
    console.log(marks-5);
}

console.log("Array:");

Arr=[Suhani,Srabani,Vaibhavi,Disha,Niharika]
for (let j = 0; j< Arr.length; j++) {
    console.log(Arr[j]);
    Arr.push("Soham");
    console.log(Arr);
    Arr.pop("Suhani");
    console.log(Arr); 
}

