//My first lift
let exercise = "Bench Press";
let weight = 135;
let reps = 8;

console.log(exercise);
console.log(weight, reps);

// A list of reps for each set
let setReps = [8, 8, 6];

console.log(setReps);
console.log(setReps[0])
console.log(setReps.length);

// One exercise, all in one object 
let bench = {
    name: "Bench Press",
    weight: 135,
    reps: [8, 8, 6],
};

console.log(bench);
console.log(bench.name);
console.log(bench.reps[0]);

// A recipe for working out the voluce of one set
function setVolume(weight, reps) {
    return weight * reps;
}

console.log(setVolume(135, 8));
console.log(setVolume(185, 5));
console.log(setVolume(bench.weight, bench.reps[0]));

