// //Data Types:

// //String:
// let name="Suhani";
// console.log(typeof(name));

// //Double:
// let num= 10n;
// console.log(typeof(num));

// //Character:
// let val='S';
// console.log(typeof(val));

// //Integer
// let i=12;
// console.log(typeof(i));

// //loat:
// let float =14.6;
// console.log(typeof(float));

// console.log("boolean");
// let isPassed=true;
// console.log(typeof(isPassed));

// console.log("long");
// let long=2.66666;
// console.log(typeof(long));

// console.log("undefined no");
// let und=undefined;
// console.log(typeof(und));

// console.log("Null");
// let sp=null;
// console.log(typeof(sp));

// console.log("Object");
// let fruits={name1:"mango",name2:"banana"}
// console.log(typeof(fruits));

// //Double:

// let d = 5n;
// console.log(typeof(d));
 
// //Set:
// let m=new Set([1,4,5,6]);
// console.log(typeof(m));

// let n=23;
// if (n>75)
// {
//     console.log("Passed");
// } 
// else if(n>60 )
// {
//     console.log("Just Passed");
// }
// else{
//     console.log("Failed");
// }

// if (name="Riya") 
// {
//     if (age=25) {
//         console.log("Correct Information");
//     }
//     else{
//         console.log("Wrong Information:");
//     }
// }

// //Switch Case
// let month=5;
// switch (month)
// {
//     case 1:
//         console.log("January");
//     break;
//     case 2:
//         console.log("February");
//     break;
//     case 3:
//         console.log("March");
//     break;
//     case 4:
//         console.log("April");
//     break;
//     case 5:
//         console.log("May");
//     break;
//     case 6:
//         console.log("June");
//     break;
//     default:
//         console.log("Enter correct inforamtion");
// }

// //Array:
// let arr=["Suhani","Soham","Anurag","Subhu","Vaibhavi"]
// for(let i=0;i<=arr.length;i++)
// {
//     console.log(arr[i]);
// }
// arr.push("Srabani");
// console.log(arr);

// arr.pop();
// console.log(arr);

// arr.shift();
// console.log(arr);

// arr.unshift("Gopali");
// console.log(arr);

// console.log(arr.length());

// console.log(arr.reverse());

// let arr1=["Abu","Zar"]
// console.log(arr.concat(arr1));

//function:
function multiply(w,y)
{
    return w*y;
}
let result=multiply(3,4)
console.log(result);

function add()
{
    let h= parseInt(prompt("Enter h"));
    let k= parseInt(prompt("Enter k"));
    let sum=h+k;
    console.log(sum);
}


