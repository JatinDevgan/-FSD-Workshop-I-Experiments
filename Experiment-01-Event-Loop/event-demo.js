const EventEmitter = require("events");

class MyEmitter extends EventEmitter {}

const myEmitter = new MyEmitter();
const button = new EventEmitter();

// Register listeners before emitting events
myEmitter.on("greet", (name) => {
  console.log(`Hello, ${name}!`);
});

myEmitter.on("exit", (code) => {
  console.log(`Exit event received with code ${code}.`);
});

button.on("click", () => {
  console.log("Listener 1: button clicked");
});

button.on("click", () => {
  console.log("Listener 2: update interface");
});

// Emit custom and DOM-like events
myEmitter.emit("greet", "Student");
myEmitter.emit("exit", 0);
button.emit("click");

// Event loop demonstration
console.log("1. Synchronous start");

process.nextTick(() => {
  console.log("2. process.nextTick callback");
});

setTimeout(() => {
  console.log("3. setTimeout callback");
}, 0);

setImmediate(() => {
  console.log("4. setImmediate callback");
});

console.log("5. Synchronous end");
