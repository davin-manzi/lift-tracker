# Lesson 01

## Variables
// My first lift 
- // is a comment: a note for humans. Java Script ignores anything after // on a line

let exercice = " Bench Press " 
- let: creates a variable, a labled box that holds value. (other words: "make me a new box")
- = puts the value in it 
- "Bench Press" is in quotes because it'a text (also called: a string)
- ; marks the end of an instruction, just like a full stop.

console.log(exercises); and console.log(weight, reps);
- console.log(...) prints whatever is inside the brackets to the termina. Used often to constantly see that the code is doing. Separating things with a comma prints themm on one line.

node practice/basics.js
- node: the program that runs JavaScript files on your computer, outside a browser
- practice/basics.js : it the path to the file " go into the practice folder and use basics.js.

let setReps = [8, 8, 6]; 
- makes an array; one variable that holds a list. Square brackets hold the list, and commas separate the items. Each number is the reps for one set

setReps[0] 
- picks outs one item by its position (its index), Counting starts at 0, so this is the first set

setReps.length 
- tells you how many items are in the list, which here means how many sets you did

rules to remember 
- Objects: use a dot and a key name: bench.name, bench.weight
- Arrays: use square brackets and a position number: setReps[0], and bench.press[2]

## Step 3: Functions 
- A function is a reusabel recipe: you write the steps once, give them a name, then call (use) them whenever you want, with different ingredients each time. Lifters care about volume, which is weigth x reps. 