//Data types
/**
 * 1.primitive - number,boolean,symbol,undefined,Null,BigInt (immutable)
 * 2.non-primitive - object,function,array
 */

//code1 - number

// let x = 10;
// let y = 20.5
// let z = -100
// let a = 10/0
// let b = 0/0


// console.log(x);
// console.log(y);
// console.log(z);
// console.log(a);
// console.log(b);

// console.log(typeof x);
// console.log(typeof y);
// console.log(typeof z);
// console.log(typeof a);
// console.log(typeof b);

// output:-
// 10
// 20.5
// -100
// Infinity
// NaN
// number
// number
// number
// number
// number


//code2 boolean

// let x = true
// let y = false
// console.log(x , y);

// output:-
// true false

// code 3 :- String
// "use strict"
// let x = "pruthvi"
// let y = "Girme"
// let z = "Programmer"

// console.log(x);
// console.log(y);
// console.log(z);

// console.log(typeof x);
// console.log(x.length);
// console.log(x[0] );
// console.log(x[7]);
// console.log(x+y);
// console.log(x.concat(y));

// x[0] = "H"

// console.log(x);


// output:-
// pruthvi
// Girme
// Programmer
// string
// 7
// p
// undefined
// pruthviGirme
// pruthviGirme
//x[0] = "H"
//      ^

// TypeError: Cannot assign to read only property '0' of string 'pruthvi'

//code 4:- undefined

// var x;
// let y;

// console.log(x);
// console.log(y);

// console.log(typeof x);

// output:-
// undefined
// undefined
// undefined

//code 5 :- Null (historical bug of js)

// let studentPlaced = null
// console.log(studentPlaced);
// console.log(typeof studentPlaced);

// op:-
// null
// object

//code 6:- symbol

// var student1={
//     name: "pruthvi",
//     id: 10,
//     marks: 99
// };

// console.log(student1);

// output:-
// { name: 'pruthvi', id: 10, marks: 99 }

// code 7:-

// let str1 = Symbol("kanha");
// let str2 = Symbol("kanha");

// let student1 ={
//     [str1]:"kale",
//     [str2]:"krushna",   
// }

// console.log(student1);

// output:-
// { Symbol(kanha): 'kale', Symbol(kanha): 'krushna' }

//code 8:-

// let x = "kanha"
// let y = "kanha"

// let student1 ={
//     [x]:"king",
//     [y]:"queen"
// }
// console.log(student1);


// output:-
// { kanha: 'queen' }

//jar donhi key same astil tar to first wali key ignore karto ani fkt second wali key thevto

//code 9 : BigInt

// let x = 1n;
// console.log(x);
// console.log(typeof x);

// output:-
// 1n
// bigint

//code 10

// let x = 11n;
// let y = 10;

// console.log(x+y);

// output:-
// onsole.log(x+y);
//              ^

// TypeError: Cannot mix BigInt and other types, use explicit conversions

//code11:- NON-Primitive Datatype (muttable)
//1:object

// let student1 ={
//     name:"PG",
//     id:10,
//     salary:10000000
// }

// console.log(student1);
// console.log(typeof student1);

// let student2 = student1;
// student2.name="pruthvi"
// console.log(student1);
// console.log(student2);

// output:-
// { name: 'PG', id: 10, salary: 10000000 }
// object
// { name: 'pruthvi', id: 10, salary: 10000000 }
// { name: 'pruthvi', id: 10, salary: 10000000 }

//code 12

// let player1={
//     name:"MSD",
//     jerNo:7
// }

// let player2 = player1

// let player3={
//     name:"MSD",
//     jerNo:7

// }

// console.log(player1);
// console.log(player2);
// console.log(player3);

// console.log(player1 == player2);
// console.log(player1 == player3);
// console.log(player2 == player3);

// output:-
// { name: 'MSD', jerNo: 7 }
// { name: 'MSD', jerNo: 7 }
// { name: 'MSD', jerNo: 7 }
// true
// false
// false



















 
