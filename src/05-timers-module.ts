// after some delay
// repeatedly after some delay


// set timeout
// set interval
// clear timeout
// clear interval
// set immediate
// clear immediate

import {setTimeout as sleep} from "node:timers/promises";

function runSetTimeout(): void {
  console.log("1. Before timeout");
    setTimeout(() => {
        console.log("2. This is a timeout of two seconds");
    }, 2000);

    console.log("3. After timeout. node doesn't wait for the timeout to complete");
}

function clearTimer(): void {
    const timeoutId = setTimeout(() => {
      console.log("This message will not run");
        
    }, 2000);

    clearTimeout(timeoutId);
    console.log("4. cleartimeout cancelled the  two seconds timer");
}

// setInterval is going to run the callback again and again after the fixed delay

function runSetInterval(): void {
  let counter = 0;
  const intervalId = setInterval(() => {
    counter++;
    console.log(`5. This is an interval of one second. Counter: ${counter}`);
    if (counter === 5) {
      clearInterval(intervalId);
      console.log("6. clearInterval stopped the interval after 5 seconds");
    }
  }, 1000);
};


//set immediate -> schedules a callback to run in the next iteration of the event loop, 
// right after the current event loop cycle finishes (after I/O callbacks).

function runSetImmediate(): void {
  console.log("7. Before setImmediate");
  setImmediate(() => {
    console.log("8. This is a setImmediate callback");
  });
  console.log("9. After setImmediate");
}

async function runPromiseTimer(): Promise<void> {
  console.log("10. Waiting for promise based timer to resolve");
  await sleep(5500);
  console.log("11. Promise based timer resolved after 5.5 seconds");
}

function runTimerDemo(): void {
  runSetTimeout();
  clearTimer();
  runSetInterval();
  runSetImmediate();
}

runTimerDemo();

runPromiseTimer().catch((err: unknown) => {
  console.error("Error in runPromiseTimer:", err);
});

