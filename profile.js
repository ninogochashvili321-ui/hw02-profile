// profile.js - my profile card

const firstName = "Nino";
let age = 32;
let sessionsDone = 1;

const city = "Tbilisi";
const isLearningJavaScript = true;

// Update completed sessions
sessionsDone = sessionsDone + 1;

// Print profile card
console.log(`
--- MY PROFILE ---
Name: ${firstName}
Age: ${age}
City: ${city}
Sessions completed: ${sessionsDone}
Learning JavaScript: ${isLearningJavaScript}
------------------
`);

console.log(typeof firstName);
console.log(typeof age);
console.log(typeof isLearningJavaScript);