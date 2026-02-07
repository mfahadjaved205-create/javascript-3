// three types of condition
// if
// syntex
// if(condition){
// code
// }
const age = 26
if (age <= 25) {
    console.log("You can not drive")
}


// nested if 

let personAge = 16
let country = "USA"
let city="New york city"

if (country == "Pakistan") {
    if (personAge >= 16) {
        console.log("You can drive")
    }
    if(city=="New York city"){
        console.log("Your lives in usa")
    }
}
else {
    console.log("you can not drive")
}

if (new Date().getHours() < 18) {
    console.log("Good Day")
}
else {
    console.log("Good night")
}


// if-else
if (age <= 20) {
    console.log("You can not drive")
}
else {
    console.log("You can driv")
}

// if-else if
// if(condition){
// }
// else if(condition){
// }
// else if(condition){
// }
// else{
// }


if (new Date().getHours() < 10) {
    console.log("Good Morning")
}
else if (new Date().getHours() < 20) {
    console.log("Good Day")
}
else {
    console.log("Good evening")
}

// switch statment

// syntex

// switch(expression){
// case 0:
//    code
// break;
// case 1:
// code 
// break;
// }

switch (new Date().getDay()) {
    case 0:
        console.log("Sunday")
        break;
    case 1:
        console.log("Monday")
        break;
    case 2:
        console.log("Tuesday")
        break;
    case 3:
        console.log("Wednesday")    
        break;
     case 4:
        console.log("Thursday")    
        break;    
     case 5:
        console.log("Friday")    
        break; 
     case 6:
        console.log("Saturday")    
        break;       

}
