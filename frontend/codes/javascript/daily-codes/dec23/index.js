//code 1

// var x = 10;
// console.log(x);
// x = 20;
// console.log(x);

//code 2

// var a;
// console.log(a)       //op:undefined                     
// let b;               // undefined 
// console.log(b);      // 20
// const c = 20
// console.log(c)    

//code3

// var x;
// console.log(x);                                             undefined
//                                                             30
//                                                             30
// var x = 30
// console.log(x);

// var x;
// console.log(x);


//code 4

// {
//     var x = 10;                                                 10
//                                                                 10
//     console.log(x);
    
// }
// console.log(x);


//code 5

// {
//     let x = 20
//     console.log(x);
    
// }
// console.log(x);

// op
// console.log(x);
//             ^

// ReferenceError: x is not defined


//code 6

// function demo(){
//     var x = 10
//     console.log(x);
    
// }
// console.log(x);
// demo();

// op:-
// console.log(x);
//             ^

// ReferenceError: x is not defined

//var scope la manat nasal tari to function block la manto ani tyach block madhe janamala yeto ani function chi stack frame pop zhali ki sampun jato


// variable shadowing

//code 7

// var x = 10
// {
//     var x = 20
//     {
//         var x = 30
//         console.log(x);
        
//     }
//     console.log(x);
    
// }
// console.log(x);


// output:-
// 30
// 30
// 30

//code 8


// let x = 10;
// {
//     let x = 20
//     {
//         let x = 30
//         console.log(x);
//     }
//     console.log(x);   
// }
// console.log(x);

// output:-
// 30
// 20
// 10

//HOSTING AND TDZ(TEMPORAL DEAD ZONE)

//CODE 9 : Hosting

// console.log(x);
// var x = 10;
// console.log(x);

// output:-
// undefined
// 10

//explanation:-
// - JavaScript moves the var declaration to the top of its scope during hoisting.
// - Its initial value is undefined.
// - Therefore, the first console.log(x) prints undefined.
// - Then x = 10 executes.
// - The second console.log(x) prints 10.

//internal code 

// var x;               // Declaration is hoisted

// console.log(x);      // undefined

// x = 10;              // Assignment stays here

// console.log(x);      // 10

//code 10 :- TDZ temporal dead zone

// console.log(x)
// let x = 10;
// console.log(x);

// output:-
// onsole.log(x)
//             ^

// ReferenceError: Cannot access 'x' before initialization

// //explanation
// - JavaScript knows that x is declared using let.
// - But let variables cannot be accessed before their declaration is executed.
// - This period is called the Temporal Dead Zone (TDZ).

//code 11

// let x = 20
// {
//     console.log(x);
//     let x = 10
    
// }
// console.log(x);

// output:-
//  console.log(x);
//                 ^

// ReferenceError: Cannot access 'x' before initialization

//same TDZ ha x initilize karychya adhic print kartoy tya mule error deto 


//code 12

// function demp(){
//     console.log(x);
    
// }

// const x = 10

// demp()

// output:-
// 10



















