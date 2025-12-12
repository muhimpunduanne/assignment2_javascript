// search.js

const students = [
    { id: 1, name: "Jolivet", age: 24 },
    { id: 2, name: "Aline", age: 21 },
    { id: 3, name: "Kevin", age: 28 },
    { id: 4, name: "Sarah", age: 19 }
  ];
  
  export const searchById = (id) => {
    const student = students.find((s) => s.id === id);
    return student ? student : "Student not found";
  };
  
  export const searchByName = (name) => {
    const target = name.toLowerCase();
    const student = students.find((s) => s.name.toLowerCase() === target);
    return student ? student : "No student with that name";
  };
  
  export const filterByAge = (minAge) => students.filter((s) => s.age >= minAge);
  