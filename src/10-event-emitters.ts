

// user registered
// send a welcome email
// write a log
// notify some other service

// event emitter - publish and subscribe pattern
// publisher - emits an event
// subscriber - listens to an event

import EventEmitter from "node:events";

// .on() - register one listener
// .once() - register one time listener that runs only once
// .emit() - emit/triggers an event and sends to the listeners

const appEvents = new EventEmitter();

type UserRegisterPayLoad = {
  id: number;
  name: string;
  email: string;
};

appEvents.on("user:Registered", (user: UserRegisterPayLoad) => {
  console.log(`Sending welcome email to this user ${user.email}`);

});

appEvents.on("user:Registered", (user: UserRegisterPayLoad) => {
  console.log(`Writing a log for this user: user${user.id} and his name is ${user.name}`);
});


appEvents.once("app.started",() => {
  console.log(`Once listener: app started`);
});


function registerUser(): void{
  const user = {
    id: 1,
    name: "John",
    email: "johnkang'the@gmail.com"
  }
  console.log("User saved");

  appEvents.emit("user:Registered", user);

  console.log("Register user: event listener completed");
}

registerUser();
appEvents.emit("app.started");
appEvents.emit("app.started");