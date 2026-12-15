const name = "Hansel";
const goal = "backend developer";
const year = 2027;
const skills = ["JavaScript", "Node.js", "Express", "MongoDB"];

skills.forEach( function (skill) {
  console.log(`I am learning ${skill}.`);
});

function introduce(person, target, year) {
  return `Hi, I'm ${person} and I'm going to be a ${target} by ${year}.`;
}

console.log(introduce(name, goal, year));