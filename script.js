// P1: Print all even numbers from 1 to 10.  


// for ( i = 1; i < 6; i++){
//     console.log(i*2);
    
// }

// P2: Print the multiplication table of Prompted value, this value will be taken by prompt (up to 10 times).  

// let table = prompt("Enter your Table")
// for ( i = 1; i < 11; i++) {
//         console.log(`${table} X ${i} = ${table * i}`);
// }

// P3: Find and print the sum of numbers from value a to value b , these values will be taken by prompt.



// let a = parseInt(prompt("Enter starting value (a):"));
// let b = parseInt(prompt("Enter ending value (b):"));

// let sum = 0;

// for (let i = a; i <= b; i++) {
//     sum += i;   // sum = sum + i
// }

// console.log("Sum from " + a + " to " + b + " is: " + sum);




// P4: Print numbers from 10 down to 1.   


// for (i = 10; i >= 1; i--) {
//     console.log(i);
    
// }


// //  for ( i = 1; i < 11; i--) {
//     console.log(i);
    
//  }



// P5: Print the square of prompted number.


// let value = prompt("Enter the value for sqaure")
// for ( i = 1; i < 2; i++) {
//     console.log(value * value);
    
// }




// P6: Count and print how many even and odd numbers exist between Prompted value 1 and Prompted value 2.    


let start = parseInt(prompt("Enter starting number:"));
let end = parseInt(prompt("Enter ending number:"));

let evenCount = 0;
let oddCount = 0;

for (let i = start; i <= end; i++) {

    if (i % 2 === 0) {
        console.log(i + " is EVEN");
        evenCount++;
    } else {
        console.log(i + " is ODD");
        oddCount++;
    }
}

console.log("Total EVEN numbers: " + evenCount);
console.log("Total ODD numbers: " + oddCount);





// P7: Calculate the factorial of a prompted number.  

// let num = parseInt(prompt("Enter a number:"));
// let factorial = 1;

// for (let i = 1; i <= num; i++) {
//     factorial *= i;  
// }

// console.log("Factorial of " + num + " is: " + factorial);



// P8: Print a triangle of stars using loops. 


// let rows = parseInt(prompt("Enter number of rows:"));

// for (let i = 1; i <= rows; i++) {

//     // Spaces
//     let spaces = "";
//     for (let j = 1; j <= rows - i; j++) {
//         spaces += " ";
//     }

//     // Stars
//     let stars = "";
//     for (let k = 1; k <= (2 * i - 1); k++) {
//         stars += "*";
//     }

//     console.log(spaces + stars);
// }




// P9: Print all prime numbers between prompted value 1 and prompted value 2  


// let start = parseInt(prompt("Enter starting number:"));
// let end = parseInt(prompt("Enter ending number:"));

// for (let num = start; num <= end; num++) {
    
//     if (num < 2) continue;  // 0 and 1 are not prime
    
//     let isPrime = true;

//     for (let i = 2; i <= Math.sqrt(num); i++) {
//         if (num % i === 0) {
//             isPrime = false;
//             break;
//         }
//     }

//     if (isPrime) {
//         console.log(num);
//     }
// }


// P10: Print all Odd numbers from prompted value 1 to prompted value 2 .

// let start = Number(prompt("Enter starting number:"));
// let end = Number(prompt("Enter ending number:"));

// for (let i = start; i <= end; i++) {
//     if (i % 2 !== 0) {
//         console.log(i);
//     }
// }
