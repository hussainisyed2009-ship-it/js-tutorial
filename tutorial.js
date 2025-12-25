console.log("hello world")

//var
var x = "taha"
console.log(x)

// let(perferred) - same as var, but indicates that the variable can be changed

// const = constant - means that we cant change the variable later on

// declares prompt lib
const prompt = require("prompt-sync")()
// how its used
const name = prompt("What is your name? ")
console.log("hello ", name, " How are you?")

const shoudWePlay = prompt("Do you want to play?(y/n) ")


if (shoudWePlay.toLowerCase() == "y") {
    // game logic
    const leftOrRight = prompt("You enter the maze, left or right?");
    if (leftOrRight == "left") {
        console.log("You go left and see a bridge...")
        const cross = prompt("Do you want to cross the bridge?")
        if (cross == "yes") {
            console.log("you die")
        } else {
            console.log("good choice you win")
        }
    } else {
        console.log("you die")
    }
} else if (shoudWePlay.toLowerCase() == "n") {
    const condition = false;
    console.log("lets not play");
} else {
    const condition = null
    console.log("error");
}

/*
const condition = shoudWePlay .toLowerCase()=== "y"
console.log(condition);
*/