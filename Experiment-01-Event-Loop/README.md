# Experiment 01: Node.js Event-Driven Programming and Event Loop

## Aim
Create a custom `EventEmitter` that triggers `greet` and `exit`, simulate DOM-like event handling with two `click` listeners using the built-in `events` module, and visualize the Node.js event loop using `process.nextTick()`, `setTimeout()`, and `setImmediate()`.

## Steps to Run
```bash
cd Experiment-01-Event-Loop
node event-demo.js
```
Run it more than once to observe that `setTimeout(..., 0)` and `setImmediate()` order from the main module is not guaranteed.

## Screenshot
Save terminal output as `../output/Experiment-01.png`.

## Result
Custom `greet`, `exit`, and dual `click` listeners fired immediately when emitted after registration. Synchronous logs printed first, followed by `process.nextTick()`, and then `setTimeout()` / `setImmediate()` (whose relative order from the main module is non-deterministic).
