
// to check even or odd number
// Get input from user
let userInput=prompt("Enter a number: ");
// convert input to an integer
num=parseInt(userInput);
if(num%2==0){
    console.log(`${num} is an even number`)
}
else{
    console.log(`${num} is an odd number`)
}