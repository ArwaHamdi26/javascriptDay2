//Task 1
function FizzBuzz(n){
    if (n%3==0 && n%5==0){
        return"FizzBuzz";
    }
    
    else if(n%5==0){
        return"Buzz";
    }
    else if(n%3==0){
        return"Fizz";
    }
    else{return String(n)}
}

for(let n=1;n<=100;n++){
   console.log( FizzBuzz(n));
}

//Task 2
function getGrade(score){
 if(typeof score !== "number"||!Number.isFinite(score)||score>100 || score<0){
 console.log("Invalid score");
}
else if(score>=0 && score<=59){
    console.log("F");
}
else if(score>=60 && score<=69){
 console.log("D");
}
else if(score>=70 && score<=79){
 console.log("C");
}else if(score>=80 && score<=89){
 console.log("B");
}
else{
 console.log("A");
}
}

getGrade(70);
getGrade(-2);
getGrade("A");

//Task 3
function getDayName(n){
switch(n){
    case 0:
        return "Sunday";
    case 1:
        return "Monday";
    case 2:
        return "Tuesday";
    case 3:
        return "Wednesday";
    case 4:
        return "Thursday";
    case 5:
        return "Friday";
    case 6:
        return "Saturday";
    default:
        return "Invalid Day";
        
}
}

// function isWeekend(n){
//     switch(n){
//      case 5:
//      case 6:
//         return true;
//     case 0:
//     case 1:
//     case 2:
//     case 3:
//     case 4:
//       return false;
//     default:
//       return "Invalid day";
//     }
// }
// let x=isWeekend(5);
// console.log(x);

const isWeekend=(n)=>(n==5||n==6?true:[0,1,2,3,4].includes(n)?false:"Invalid day");
let x=isWeekend(5);
console.log(x);


//Task 4:
function describeUser(name="Anonymous", age=18 ,isAdmin="false"){
    return `${name}, ${age} years old, admin: ${isAdmin}`;

}

console.log(describeUser("Ali",25,false));
console.log(describeUser("Arwa",0));
console.log(describeUser());

//Task 5
function sumRange(from, to){
    if(from>to){
        return null;
    }
    let sum=0;

    for(let i=from;i<=to;i++){
      sum+=i;
    }
    return sum;
}

// let b=sumRange(5,5);
// let b=sumRange(5,2);
// let b=sumRange(10,1);
 let b=sumRange(1,10);
console.log(b);

function averageRange(from, to){
    let sum=sumRange(from,to);
    if(sum===null){
        return null;
    }
    let count=to-from+1;
    let average=sum/count;
    return average;
}
// let a=averageRange(6,2);
let a=averageRange(2,6);
console.log(a);

//Task 6
function multiplicationTable(n){
    const table=[];
    for(let i=1;i<=10;i++){
        table.push(`${n} x ${i}= ${n*i}`);
    }
    return table.join("\n");
}

let f=multiplicationTable(9);
console.log(f);

// function Grid() {
//   for (let row = 1; row <= 10; row++) {
//     let line = "";
//     for (let col = 1; col <= 10; col++) {
//       line += String(row * col).padStart(4);
//     }
//     console.log(line);
//   }
// }

// Grid();

//Task 9
function countVowels(str){
    const vowel="aeiou";
    let count=0;
    for(const c of str.toLowerCase()){
        if(vowel.includes(c)){
            count++;
        }
    }
    return count;
}
console.log(countVowels("Hello from Javascript"));
console.log(countVowels("ALKJEPOIUT"));


//Task 10
function checkPassword(pw){
    if(pw.length<8){
        return "weak";
    }
    let hasDigit=false;
    let isUpper=false;
    for(const char of pw){
        if(char>="0" && char<="9"){
            hasDigit=true;
        }
        if(char >="A" && char<="Z"){
            isUpper=true;
        }
    }
    if(hasDigit && isUpper){
        return "strong";
    }
    return "medium";

}

console.log(checkPassword("abc123")); 
console.log(checkPassword("abcdefgh"));  
console.log(checkPassword("Abcdefgh"));   
console.log(checkPassword("Abcdefg1"));   