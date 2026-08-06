type user = {
  id: number;
  name: string;
  role: "admin" | "user";
}

const users: user[] = [
  { id: 1,
    name: "Alice",
    role: "admin" 
  },
  { id: 2,
    name: "Bob",
    role: "user"
  },
  { id: 3,
    name: "Charlie",
    role: "user" 
  },
];



// callback is a function - this function u are passing to a different function
//  as an argument and that function will be called at a later time
// function findUserWithCallback(
//   userId: number,
//   callback: (error: Error | null, user?: user) => void
// ): void {
//   setTimeout(() => {
//     const user = users.find((u) => u.id === userId);

//     if (!user) {
//       callback(new Error(`Callback with User id ${userId} was not found`));
//       return;
//     }

//     callback(null, user); 
//   }, 1000);
// }

// findUserWithCallback(8, (error, user) => {
//   if (error) {
//     console.error("Error:", error.message);
//     return;
//   }
//   console.log("User found:", user?.id, user?.name, user?.role);
// })

function findUserWithPromise(userId: number): Promise<user> {
  return new Promise((resolve, reject) => {
    setTimeout(()=>{
      const user = users.find((u) => u.id === userId);
      if(!user){
        reject(new Error(`User with  ${userId} was not found`));
        return;
      } 
        resolve(user)
      
    }, 1000)
  })
}

findUserWithPromise(10)
  .then((user) => {
    console.log("Promise result:", user?.id, user?.name, user?.role);
  })
  .catch((error: Error) => {
    console.error("Promise error:", error.message);
  });