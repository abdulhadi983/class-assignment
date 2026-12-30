// var age = prompt("Enter your Age");
// if (age>=18) {
//   console.log("You Are Eligible");
// }else if(age<=17) {
//     cobsole.log("You Are Not Eligible");
// }


// var stuName = "muhammad hasan shraf";
// var upperCase = stuName.toUpperCase();

// console.log(upperCase);
// console.log(stuName.length);

// if (stuName.includes("hasan")){
//     console.log("word mil gya h...")
// }else  {
//     console.log("word nhi mil gya h...")
// }




// var number = Number(prompt("Enter a number:"));

// if (number ===0){
//     console.log("Num zero h..")
// }else if(number > 0 && number % 2===0){ 
//     console.log(" Number is positive and even ")
// }else if(number > 0 &&  number % 2 !==0){
//     console.log("Num is negative")
// }




for(let i =1 ; i<= 10; i++){
    if(i % 2 !==0){
        continue;
    }
    console.log(i)
}




// var students = ["Ali", "Ahmed", "Sara", "Usman"];

// students.push("Zain");
// students.shift();

// console.log("Total length: " + students.length);
// console.log(students);



function calculateGrade(marks) {
  if (marks >= 80) {
    return "A Grade";
  } else if (marks >= 70) {
    return "B Grade";
  } else if (marks >= 60) {
    return "C Grade";
  } else if (marks >= 50) {
    return "D Grade";
  } else {
    return "Fail";
  }
}

console.log("Marks 85 -> " + calculateGrade(85));
console.log("Marks 74 -> " + calculateGrade(74));
console.log("Marks 62 -> " + calculateGrade(62));
console.log("Marks 55 -> " + calculateGrade(55));
console.log("Marks 42 -> " + calculateGrade(42));




var numbers = [10, 25, 30, 45, 50, 65, 70];
var sum = 0;


for (var i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];

  if (numbers[i] > 30) {
    console.log(numbers[i]);
  }
}

var average = sum / numbers.length;

console.log("Sum: " + sum);
console.log("Average: " + average);







var str = "javascript";

var vowelCount = 0;

for (var i = 0; i < str.length; i++) {
  var currentChar = str.charAt(i);
  console.log(currentChar);

  if (
    currentChar === "a" ||
    currentChar === "e" ||
    currentChar === "i" ||
    currentChar === "o" ||
    currentChar === "u"
  ) {
    vowelCount = vowelCount + 1;
  }
}

console.log("Total vowels: " + vowelCount);





var numbers = [12, 45, 7, 89, 34, 2, 56];
var largest = numbers[0];
var smallest = numbers[0];

for (var i = 1; i < numbers.length; i++) {
  if (numbers[i] > largest) {
    largest = numbers[i];
  }

  if (numbers[i] < smallest) {
    smallest = numbers[i];
  }
}

console.log("Largest number: " + largest);
console.log("Smallest number: " + smallest);