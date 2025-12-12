
import { addTask, removeTask, listTasks } from "./todo.js";


addTask("Finish assignment");
addTask("Review JavaScript modules");
addTask("Practice networking lab");


removeTask("Review JavaScript modules");


listTasks().forEach((t, i) => console.log(`Task ${i + 1}: ${t}`));

console.log(`All tasks: ${JSON.stringify(listTasks())}`);
