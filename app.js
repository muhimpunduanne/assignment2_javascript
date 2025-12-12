
import { searchById, searchByName, filterByAge } from "./search.js";

const foundById = searchById(1);
console.log(
  typeof foundById === "object"
    ? `Found student: ${JSON.stringify(foundById)}`
    : `${foundById}`
);


console.log(`${searchById(99)}`);


const foundByName = searchByName("joLiVeT");
console.log(
  typeof foundByName === "object"
    ? `Found student: ${JSON.stringify(foundByName)}`
    : `${foundByName}`
);


const adults = filterByAge(21);
console.log(`Students aged 21 and above: ${JSON.stringify(adults)}`);
