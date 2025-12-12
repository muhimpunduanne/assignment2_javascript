// Exported function sayHello(name, time)
export function sayHello(name, time) {
    let greeting;
  
    if (time < 12) {
      greeting = `Good morning, ${name}!`;
    } else if (time < 18) {
      greeting = `Good afternoon, ${name}!`;
    } else {
      greeting = `Good evening, ${name}!`;
    }
  
    return greeting;
  }