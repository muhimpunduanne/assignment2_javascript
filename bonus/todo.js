
import { tasks } from "./storage.js";

export const addTask = (task) => {
  tasks.push(task);
};

export const removeTask = (task) => {
  const index = tasks.indexOf(task);
  if (index !== -1) tasks.splice(index, 1);
};

export const listTasks = () => tasks;
