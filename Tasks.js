function task_1() {
    let quantity = parseFloat(prompt("What number? ")); //Task 1 part a
    console.log(quantity);
    let reftoquantity = document.querySelector(".quantity"); 
    console.log(reftoquantity);
    reftoquantity.textContent = `Quantity: ${quantity}`;

    let percentage = parseFloat(prompt("What percent? ")); //Task 1 part b
    document.querySelector(".percentage").textContent = `Percentage: ${percentage}`;
    percent = percentage / 100;

    let result1 = quantity * percent
    document.querySelector(".result1").textContent = `Result: ${result1}`;
}

function task_2(){
    let grade = parseFloat(prompt("What number? "));
    document.querySelector(".grade").textContent = `Grade Number: ${grade}`;

    if (isNaN(grade) || grade <= 0 || grade > 100){
        alert("Invalid! Enter a number between 1-100");
        return;
    }

    let letter;
    if (grade >= 91 && grade <= 100){ //Task 2 part a
        letter = "A";
    } else if (grade >= 81 && grade <= 90){
        letter = "B";
    }
    else if (grade >= 71 && grade <= 80){
        letter = "C";
    }
    else if (grade >= 61 && grade <= 70){
        letter = "D";
    } else{
        letter = "F";
    }

    let letterSw; //Task 2 part b
    switch(letter) {
        case 'A':
            letterSw = "A";
            break;
        case 'B': 
            letterSw = "B";
            break;
        case 'C':
            letterSw = "C";
            break;
        case 'D':
            letterSw = "D";
            break;
        case "F":
            letterSw = "F";
            break;
        default:
            letterSw = "Invalid Grade";
            break;
    }

    document.querySelector(".letter").textContent = `Grade Letter If: ${letter}`;
        document.querySelector(".letterSw").textContent = `Grade Letter Switch: ${letterSw}`;
}

function task_3(){
    let professorName = prompt("Enter professor name: "); //Task 3
    let pLine = prompt("Enter the punishment line: ");
    let repCount = prompt("How many times to repeat the line? ");

    if (isNaN(repCount) || repCount <= 0){
        alert("Invalid. Enter number above 0")
        return;
    }

    let output = "";
    for (let i = 1; i <= repCount; i++){
        output += `${i}: (Professor: ${professorName}) ${pLine} \n`;
    }
    console.log(output); //Display output in console

}

function task_4(){
    let professorName = prompt("Enter professor name: "); //Task 4
    let pLine = prompt("Enter the punishment line: ");
    let repCount = prompt("How many times to repeat the line? ");

    if (isNaN(repCount) || repCount <= 0){
        alert("Invalid. Enter number above 0")
        return;
    }

    let output = "";
    let i = 1;

    while (i <= repCount){
        output += `${i}: (Professor: ${professorName}) ${pLine} <br>`;
        i++;
    }

    document.querySelector(".output2").innerHTML = output;
}

const task_5 =() => {
    let professorName = prompt("Enter professor name: "); //Task 5
    let pLine = prompt("Enter the punishment line: ");
    let repCount = prompt("How many times to repeat the line? ");

    if (isNaN(repCount) || repCount <= 0){
        alert("Invalid. Enter number above 0")
        return;
    }

    let output = "";
    let i = 1;

    while (i <= repCount){
        output += `${i}: (Professor: ${professorName}) ${pLine} <br>`;
        i++;
    }

    document.querySelector(".output3").innerHTML = output;
}

function task_6_first(){ //Task 6 Strategy 1
    let output = "";

    for (let factor1 = 1; factor1 <= 12; factor1++){
        for (let factor2 = 1; factor2 <= 12; factor2++){
            let result = factor1 * factor2;
            output += `${factor1} x ${factor2} = ${result} <br>`;
        }
    }
    document.querySelector('.output4').innerHTML = output;
}

function task_6_second(){ //Task 6 Strategy 2
    let output = "";

    for (let factor1 = 1; factor1 <= 12; factor1++){
        output += createTable(factor1); //Call function within loop
    }
    document.querySelector('.output5').innerHTML = output;
}

function createTable(factor){ //Task 6 Strategy 2
    let tableOutput = `<strong>Times Table for ${factor}</strong><br>`; //strong is bold
    for (let i = 1; i <= 12; i++){
        tableOutput += `${factor} x ${i} = ${factor * i} <br>`;
    }
    tableOutput += `<br>`; //Space
    return tableOutput;
}

function task_6_third(){ //Task 6 Strategy 3
    const delimiter = 12;
    allTables(delimiter);
}

const allTables = (delimiter) => {
    let output = "";
    for (let factor = 1; factor <= 12; factor++){
        output += createTables(factor, delimiter);
    }
    document.querySelector('.output6').innerHTML = output;
}

const createTables = (factor, delimiter) => {
    let tableOutput = `<strong>Times Table for ${factor}</strong><br>`;
    for (let i =1; i<= delimiter; i++){
        tableOutput += `${factor} x ${i} = ${factor * i} <br>`;
    }
    tableOutput += `<br>`; //space
    return tableOutput;
}

//Task 7 part a
/*
a) Hoisting is calling a function before its declaration in the code

b) Hoisting  variable declarations using var are hoisted to the top but not their values. Undefined until reached in code
*/

//Hoisting example with function
console.log(greet());
function greet(){
    return "Hi there!";
}

//Hoisting example with variable
console.log(aVari);
var aVari = 10;

/*
ECMA introduced let and const to prevent hoisting issues
This did not allow variables to be accessed before they are declared
*/