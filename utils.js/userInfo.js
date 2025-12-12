const user = { firstName:"jolivet", lastName:"shema", age:24, city:"kigali", skills:["React","Node.js","UI & UX"] };

const { firstName, lastName, age, city, skills } = user;
console.log(`${firstName} ${lastName} is ${age} years old, lives in ${city}, and has skills in ${skills.join(", ")}.`);
