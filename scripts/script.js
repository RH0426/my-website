// this is a single line comment and is ignored by the browser

/*
this is a 
multi-line 
comment
*/

// console.log(10)       // same as print() in python

// let is a variable that can change
// const is a variable that will always stay the same

// console.log("Reid Hughes", 16)
// console.warn("this is a warning")
// console.error("This is an error")

// arithmetic operatos
// basic operators: +, -, *(multiplication), /(divison),
// console.log(5*2)

// Modulus Operator: a % b -> remainder after dividing a by b

// Exponents: a ** b -> a raised to the b power

// Increment (++) & Decrement (--): Quick +1 or -1 operations

// let lives = 3
// lives--
// console.log(lives)

// Concatination and Template Literals
// Concatination is a method of combining strings by adding them

// const userName = "Sam"
// const userAge = "17"
// const favoriteSubject = "Math"

// Method 1: Concatination
// const message = "Hello, my name is " + userName + " and I am " + userAge + " years old."

// console.log(message)

// Method 2: Template Literals (python f{} strings)
// const messageTwo = `Hello, my name is ${userName} and I am ${userAge+1} years old.`

// console.log(messageTwo)

// Multi=Line String withough \n
// const bio = `
// === USER PROFILE ===
// Name: ${userName}
// Age: ${userAge}
// Favorie Subject: ${favoriteSubject}
// `

// console.log(Number(userAge) * .04)


// const amount = prompt("What is the bill amount?")
// const tipPercentage = prompt("How much to you want to tip? (Percentage)")
// const tipAmount = (Number(amount) / 100) * Number(tipPercentage)
// const totalCost = Number(amount) + tipAmount
// const receipt = `
// ===== Receipt =====
// Bill: $${amount}
// Tip Percentage: ${tipPercentage}%
// Tip Cost: $${tipAmount}
// Total Cost: $${totalCost}
// `
// console.log(receipt)

////////// JAVASCRIPT NOTES //////////
// use const in front of a variable if you want it to stay the same
// use let in front of a variable if you want it to change
// use `...${var}` to put a variable into a string (same as f'...{var}' in python); known as a string literal 


////////// JAVASCRIPT FUNCTIONS //////////

///// STANDARD FUNCTION /////
function slope(x1, y1, x2, y2) {
    const numerator = y2 - y1
    const denominator = x2 - x1
    
    if (denominator === 0) {
        return NaN
        
    }
    
    slope = numerator / denominator

    return slope

}
// user_slope = slope(5, 7, 3, 7)
// console.log(user_slope)


///// ARROW FUNCTONS /////

/// TYPE 1 ///
// const function_name = (params) => {
    // body of the function    
    //
// }

/// TYPE 1 EXAMPLE ///
const slope2 = (x1, y1, x2, y2) => {
    const numerator = y2 - y1
    const denominator = x2 - x1
    
    if (denominator === 0) {
        return NaN
        
    }
    
    slope = numerator / denominator

    return slope  
}

// user_slope = slope(5, 7, 3, 7)
// console.log(user_slope)


/// TYPE 2 (Basic Arrow Function) ///
// const function_name = (params) => code to be executed

/// TYPE 2 EXAMPLE ///
const tip_calculator = (bill_amount, tip_percent) => bill_amount * tip_percent/100

// const tip = tip_calculator(100, 20)
// console.log(`The tip is $${tip}`)






///// FUNCTIONS ACTIVITY
// function fahrenheitToCelsius (tempF) {
//     const halfOne = tempF - 32
//     const frac = 5/9

//     const tempC = halfOne * frac
//     return tempC
// }
// user_temp = fahrenheitToCelsius(212)
// user_temp2 = fahrenheitToCelsius(68)

// console.log(`Your first temp is ${user_temp} and your second temp is ${user_temp2}`)


// const milesTokilometers = (miles) => {
//     const kilometers = miles * 1.609
//     return kilometers
// }

// user_kilometers = milesTokilometers(5)
// user_kilometers2 = milesTokilometers(26.2)

// console.log(`Your first distance is ${user_kilometers}km and your second distance is ${user_kilometers2}km`)


// const calculateTotalCost = (price, taxRate, shippingFee) => {
//     const taxCost = price * taxRate
//     const totalShoppingCost = price + taxCost + shippingFee

//     return totalShoppingCost
// }

// user_cost = calculateTotalCost(50, 0.06, 8)

// console.log(`Your total cost is $${user_cost}`)





///// ARRAYS ACTIVITY /////
const myPlaylist = ["Second Hand", "Cardigan", "All Falls Down", "We Don't Care"]
console.log(myPlaylist)
console.log(myPlaylist.length)

console.log(myPlaylist[0])
console.log(myPlaylist[2])
console.log(myPlaylist[myPlaylist.length - 1])

myPlaylist.push("Heartless")
myPlaylist.unshift("Sweet Home")
console.log(myPlaylist)
console.log(myPlaylist.length)
const last = myPlaylist.pop(myPlaylist[myPlaylist.length - 1])
console.log(last)

myPlaylist[1] = "Gold Digger"
console.log(myPlaylist)