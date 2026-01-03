const maxRange = prompt("enter the max range of no. that you want to generate");
const num = Math.floor(Math.random()*maxRange)+1;
console.log("random no. is ", num);
let guess = prompt("guess the random no.");

while(true){
     if(guess == "quit"){
        console.log("your are quiting the app");
        break;
     }
     if(guess == num){
        console.log("woho congrats you guess it right!!!");
        break;
     }
     else{
       guess = prompt("guess the random no. again");
     }
}