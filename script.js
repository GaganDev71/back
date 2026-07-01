// console.log("hello world")

// console.log(99, 88, "hello", true, false, null, undefined)


// document.write("this line is from js file")
// document.write("<br>", 10, "<h1>hello</h1>", null, undefined, false)

// // merger / concatination
// console.log("hello" + " world")
// console.log(10 + 10) //20
// console.log("sum" + 10 + 10)  //sum1010
// console.log("sum", 10 + 10)  //sum20
// console.log(10 + 10 + "sum")  //20sum

// document.write("hello" + " world", "<br>")
// document.write(10 + 10, "<br>") //20
// document.write("sum" + 10 + 10, "<br>")  //sum1010
// document.write("sum", 10 + 10, "<br>")  //sum20
// document.write(10 + 10 + "sum", "<br>")  //20sum

// variable
// int a =10 //other programing language

//  in javascript we have three keywords to declare the variables

// var , let ,const
// console.log(firstname)
// var firstname = "raj";//declaration
// // hoisting process :- this process move the declaration of our varibale to top of the file .only declaration not the data assign

// const price = 3000;
// // var keyword
// // var keyword is oldest keyword amongst all other keyword ,
// // we can declare global scoped and functional scoped variables using this keyword  , we can reassign its value , we redeclare the variable also ,
// console.log("name", firstname)
// firstname = "elonmusk" // reassignment
// console.log("name", firstname)
// if (true) {
//     var b = 10;
// }
// var firstname = "harry"  // redeclaration
// console.log(firstname);
// for (var i = 0; i <= 10; i++) {
//     var c = 20;
// }

// function main() {
//     var a = 10;
// }
// console.log(firstname)
// console.log(b)
// console.log(c)
// console.log(a)


// let keyword :- this is introduced in javasript's 6th update (which is also known as ES6 update),in 2015
// it is a blocked scoped variables ,
// we can reassign its value/data ,  but redeclaration is not possible
//console.log(user)//cannot access before initialization
// let user = "harry";//declaration
// console.log(user);

// if (true) {
//     console.log("inside the if block", user)
//     let price = 10;
// }

// user = "john";//reassignment
// function run() {
//     console.log("inside the function block", user)
//     let innername = "elonmusk";
// }
// run()
// console.log(user)
// console.log(price)
// console.log(innername)

// // let user = 90 ,it give us error because it already declared


// const keyword :- this is introduced in javasript's 6th update (which is also known as ES6 update),in 2015
// it is a blocked scoped variables ,
// we cannot reassign its value/data ,  but redeclaration is not possible
//console.log(user)//cannot access before initialization
// const user = "harry";//declaration
// console.log(user);

// if (true) {
//     console.log("inside the if block", user)
//     const price = 10;
// }

// user = "john";//reassignment is also not possible in const keyword
// function run() {
//     console.log("inside the function block", user)
//     const innername = "elonmusk";
// }
// run()
// console.log(user)
// console.log(price)
// console.log(innername)

// // const user = 90 ,it give us error because it already declared

// rules of naming declaration in variables
// 1 ) name must start with alphabat ,  _ ,$ , cannot start it with number ,and other special charchters,and we use number after first letter,
// 2)  doestnot carry any space btween the variable name ,
// 3) do not use any reserved keyword  (ex , for ,if ,while , const,let,var)

// let For = "raj"

// data type

// string = "djdn",
// number =1,2,3,4, 5.5,
// BigInt = BigInt(9999999999999)
// boolean = true ,false ,
// null (but it show data type as object)
// undefined
// array (but it also show object data type) =[]
// object ;{}
// symbol
// let num = Symbol("0");
// console.log(num)
// console.log(typeof(num));
// let num = 90;


// operators

// arithmatic operator
// + ,- ,*, / , **(power), %(module)
// console.log(10 % 10);

// //assignment operator
// // =, +=, -=, /=,*= ,**= ,%=  ,(-- (decrement) ,++ ,increment)
// let x = 10;//assignment
// console.log(x)
// x += 20; // x = x +20;
// console.log(x)
// x -= 10;
// console.log(x)
// x *= 10;
// console.log(x)
// x /= 10;
// console.log(x)
// x **= 10;
// console.log(x)
// x %= 10;
// console.log(x)

// let y = 10;
// // ++y, pre increment(first increment then  use),
// // y++, post increment (first use then increment);
// // ++y ;
// console.log(y++); //10
// console.log(y++); //11
// console.log(y); //12
// // --y, pre decrement(first decrement then  use),
// // y--, post decrement (first use then decrement);
// // --y ;
// console.log(y--);//12
// console.log(y) //11


// // comparison operator
// // < ,> ,<=,>= , == (equal) , ===(stict equal),
// // !=(not equal) ,!== (strict not equal)
// console.log(10 == '10')//true , double equal only check data not data type,
// console.log(10 === '10')// false,triple equal check data and also data type,
// console.log(10 != '10')//false , not equal only check data not data type,
// console.log(10 !== '10')// true ,,not double equal check data and also data type,

// // logical operator
// // && ,|| ,!
// console.log(true && true) // true
// console.log(true && false) // false
// console.log(false && true) // false
// console.log(false && false) // false

// console.log(true || true) // true
// console.log(true || false) // true
// console.log(false || true) // true
// console.log(false || false) // false

// console.log(!true) //false
// console.log(!false) //false
// console.log(!0)//true
// console.log(!null)//true
// console.log(!undefined)//true
// console.log(!"")//true
// console.log(!1)//false
// console.log(!"ff")//false
// console.log(![])//false
// console.log(!{})//false

// console.log(undefined && "hello second")
// console.log(true || "hello second")

// // true == 1 == "jsd" = [] = {}
// // false ==0 == "" == null == undefined


// // ternery operator
// // true ? "truestatemnt":"falsestate"
// console.log(!true ? "hello" : "by");

// conditionals
// if , if else, elseif  ,switch
// if(condition){
//     // statement/code
// }

// let age = 18;
// if (age >= 18) {
//     console.log("able to vote")
// }

// // if else
// if (age >= 18) {
//     console.log("able to vote")
// } else {
//     console.log("not able to vote")
// }

// // else if
// let city = "indore"
// if (city == "ujjain") {
//     console.log("mahankaleshwar")
// } else if (city == "indore") {
//     console.log("rajwada")
// } else if (city == "bhopal") {
//     console.log("lake view");
// } else {
//     console.log("pls provide valid city");
// }

// if else exercise
//  check the given number is greator than 5 or not ?
// // let num = prompt("Enter the number1");//prompt is used to take user defined inputs , it always convert all the input data into string data type
// console.log(typeof (num), num)
// // Number()
// console.log(Number(num) + 10)
// console.log(num - 10)
// console.log(num * 10)
// if (num >= 5) {
//     console.log("yes the given number is greator or equal to 5");
// } else {
//     console.log("num is less than 5")
// }


// write a code to check the given number is negative or positive
// let num2 = Number(prompt("enter your number2"))
// console.log(num2);

// if (num2 >= 0) {
//     console.log("positive")
// } else {
//     console.log("negative")
// }

// write  a code to convert negative number into positive ,and positive number remain same,
// let num3 = Number(prompt("enter your num3"));
// //ex , -3 -> 3  , 4 -> 4
// if (num3 < 0) {
//     console.log(-num3)
// } else {
//     console.log(num3)
// }

// write a code to find the greatest number btw 3 user inputs

// let p1 = Number(prompt("enter p1"));
// let p2 = Number(prompt("enter p2"));
// let p3 = Number(prompt("enter p3"));
// if (p1 > p2 && p1 > p3) {
//     console.log(p1 + " is greatest")
// } else if (p2 > p3 && p2 > p1) {
//     console.log(p2 + " is greatest")
// } else if (p3 > p2 && p3 > p1) {
//     console.log(p3 + " is greatest")
// } else if (p1 == p2 == p3) {
//     console.log("all are equal")
// } else {
//     console.log("provide valid numbers")
// }


// nested if
// if (!true) {
//     if (!true) {
//         if (!true) {
//             console.log("all are true")
//         } else {
//             console.log("innermost first if is false")
//         }
//     } else {
//         console.log("inner first if is false")
//     }
// } else {
//     console.log('first if is false')
// }

// switch case

// greating
// let day = "morning"
// switch(day){
//     case "morning":console.log("hello good morning"); break;
//     case "evening":console.log("hello good evening"); break;
//     case "afternoon":console.log("hello good afternoon"); break;
//     default: console.log("invalid")
// }
// let day = !true
// switch(day){
//     case 10== 10:console.log("hello good morning"); break;
//     case 10<=9:console.log("hello good evening"); break;
//     case 10 != 10:console.log("hello good afternoon"); break;
//     default: console.log("invalid")
// }
// // break keyword // used to break the flow

// loop:- for ,do while,while


// console.log("helloworld")

// for (let count = 1; count <= 10; count++) {
//     if (count == 5) { continue }
//     console.log("hello world", count);
//     // if (count == 6) {
//     //     break;
//     // }
// }

// // 10 -1
// // for (let i = 1; i <= 10; i++) {
// //     console.log(i)
// // }

// // find the sum of all the numbers btw 1 to 100
// let sum = 0;
// for (let i = 1; i <= 100; i++) {
//     sum += i
// }
// console.log(sum)


// find the factorial of any number using loop
// find all the even numbers btw 1 to 100
//find all the odd numbers btw 1 to 100
// find all the number which is perfectly divisible by 5 in range of 1 to 100

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         document.write(j);
//     }
//     document.write("<br>");
// };

// for (let i = 1; i <= 5; i++) {
//     let output = ""
//     for (let j = 1; j <= i; j++) {
//         output += j ;
//         // console.log(j)
//     }
//     console.log(output);
// };

//
// 12345
// 12345
// 12345
// 12345
// 12345

// 1
// 12
// 123
// 1234
// 12345

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= 6 - i; j++) {
//         document.write(j);
//     }
//     document.write("<br>");
// };

// 12345
// 1234
// 123
// 12
// 1

// 1
// 12
// 123
// 1234
// 12345

// 12345
// 2345
// 345
// 45
// 5

// 5
// 45
// 345
// 2345
// 12345

// 1
// 23
// 456
// 78910
// 1112131415 --. this are diffrent numbers like 11,12,13,14,15

// 1
// 1122
// 111222333
// 1111222233334444
// 1111122222333334444455555
// number goes to the row number also
// like ,1 ,12,123  and also print the same time as the row number like ,1, 1122 (for row number 2 thats why 11, and 22 )

//     *
//    **
//   ***
//  ****
// *****

// for (let i = 1; i <= 5; i++) {
//     for (let j = 5; j >= 1; j--) {
//         if (j > i) {
//             document.write("&nbsp;&nbsp;");
//         } else {
//             document.write("*");
//         }
//     }
//     document.write("<br>");
// };
// *****
//  ****
//   ***
//    **
//     *
// for (let i = 5; i >= 1; i--) {
//     for (let j = 5; j >= 1; j--) {
//         if (j > i) {
//             document.write("&nbsp;&nbsp;");
//         } else {
//             document.write("*");
//         }
//     }
//     document.write("<br>");
// };

// &nbsp; is used to apply space

// * * * * *
// *       *
// *       *
// *       *
// *       *
// * * * * *

// X ,L ,M,N,V,I,Y,T,E,W,A

// for (let i = 1; i <= 10; i++) {
//     for (let j = 1; j <= 10; j++) {
//         // document.write("(" + i + "," + j + ")")
//         document.write(`(${i},${j})`)
//     }
//     document.write("<br>");
// };
// for (let i = 1; i <= 10; i++) {
//     for (let j = 1; j <= 10; j++) {
//         if (  j == 1 || j == 10 || (i==j && i<=5) || (i+j ==11 && i<=5)) {
//             document.write(" * ")
//         } else {
//             document.write("&nbsp;&nbsp; ")
//         }
//     }
//     document.write("<br>");
// };


// 1
// 23
// 456
// 78910
// 1112131415 --. this are diffrent numbers like 11,12,13,14,15
// let k =0;
// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         k++
//         document.write(k)
//     }
//     document.write("<br>");
// };
// 1
// 2

// 1
// 1122
// 111222333
// 1111222233334444
// 1111122222333334444455555

// for (let i = 1; i <= 5; i++) {
//     for (let j = 1; j <= i; j++) {
//         for (let k = 1; k <= i; k++) {
//             document.write(j)
//         }
//     }
//     document.write("<br>");
// };

// while loop
// let i = 1;
// while (i <= 10) {
//     console.log(i);
//     i++
// }


// 1-100
// 1-100 even //
// 1
// 12
// 123
// 1234
// 12345

// let i = 1;
// while (i <= 5) {
//     let j = 1;
//     while (j <=i) {
//         document.write(j)
//         j++
//     }
//     document.write("<br>")
//     i++
// }

// let j = 10;
// while (j) {
//     document.write(j)
//     j--
// }

// let num = 78654 // = count the digit = 5
// let count = 0;
// while (num) {
//     num = Math.floor(num / 10)
//     count++
//     console.log(num)
// }
// console.log(count);

// let num = 12345 // = 54321
// let rev = 0;
// while (num) {
//     let temp = num % 10  //1
//     rev = rev * 10 + temp //54321
//     num = Math.floor(num / 10)
// }
// console.log(rev);


// console.log(num % 10)
// console.log(Math.floor(44.5)) //convert floating into integer
// console.log(Number.parseInt(44.5)) //convert floating into integer
// console.log(Math.min(33, 44, 55, 66))
// console.log(Math.max(33, 44, 55, 66))
// document.write(Math.pow(num, 2))
// console.log(Math.sqrt(81))
// console.log(Math.round(9.5))
// console.log(Math.random())
// console.log(isNaN(8))
// let ar = "sdfdvsdf"
// console.log(Array.isArray(ar))


// do while

// let i = 0;
// do {
//     console.log(i);
//     i++;
// } while (i >= 10)

// functions
// function is reusable block of code 

// function functionname() {
//     //  code 
//     console.log("function called")
// }

// // to call the function ,use its name  with parenthisis
// functionname()

// write a function to print the message 
function messageclg() {
    console.log("this is your message")
}
function messagedoc() {
    document.write("this is your message")
}
function messagealt() {
    alert("this is your message")
}
messageclg();
messagedoc();
// messagealt()

// alert("this is your alert message")


function message() {
    return "this is your message";
    console.log("after return")//this will not execute .
    //    the code written after the return keyword is not execute,because function is end calling after return
}

let a = message();//"this is your message";
document.write(a)
console.log(a)
console.log("hello check this output" + message())
console.log(message())
document.write(message())
// alert(message())

// function fun(){
//     console.log('hello world');
// }
// console.log(fun())//if the function is not returning something then the function is return undefined
// a=0 ,b=0 is default parameter
function sum(a = 0, b = 0) {//a,b = parameters
    console.log(a, b, a + b)
}
sum(3, 9);
sum(37, 39); //33 , 39 arguments 
sum(23);

function greating(name = "user", time = "morning") {
    console.log("hello " + name + " good " + time)
}
greating("naman", "morning")
greating("raman", "evening")
greating("raj", "afternoon")
greating()


// prime number 
// 7 ,5,3,2,13,11,17,19,23,31,41,43 ,47
let num = 47;
let result = ""
for (let i = 2; i < num; i++) {
    if (num % i == 0) {
        result = "not prime";
        break;
    } else {
        result = "prime"
    }
}
console.log(result)

// checkprime
function checkprime(a) {
    let num = a;
    let result = ""
    for (let i = 2; i < num; i++) {
        if (num % i == 0) {
            result = "not prime";
            break;
        } else {
            result = "prime"
        }
    }
    console.log(a + " is " + result)
}
checkprime(19)
// find all the prime number btw 1 to 100;

// for (let j = 2; j <= 100; j++) {
//     let num = j;
//     let result = "";

//     for (let i = 2; i < num; i++) {
//         if (num % i == 0) {
//             result = "not prime";
//             break;
//         } else {
//             result = "prime"
//         }
//     }
//     if (result == "prime" ||  j==2) {
//         console.log(j)
//     }
// }

function findallprime(a, b) {
    for (let j = a; j <= b; j++) {
        let num = j;
        let result = "";

        for (let i = 2; i < num; i++) {
            if (num % i == 0) {
                result = "not prime";
                break;
            } else {
                result = "prime"
            }
        }
        if (result == "prime" || j == 2) {
            console.log(j)
        }
    }
}

findallprime(10, 20)

// find the sum of the given range (1,100) = 5050