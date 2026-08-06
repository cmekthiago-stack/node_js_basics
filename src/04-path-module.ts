// build and read file paths


import path from "node:path";

// path.join : uses the correct separator for the current os
// users/clinton/project/file.txt

// c:\users\clinton\project\file.txt


// process.CWD : the folder from where the node js process started 
// cwd -> current working directory


const projectRoot = process.cwd();
console.log(projectRoot);

// const filepath = projectroot + "/uploads" + filename
// /uploads/users/42/profile.photo.png

const userId = "54";
const originalName = "profile.photo.png"

// imp -> path.join creares a path strimg
// it will not create the file folder

// it will not check whether th exists or not

const uploadFilePath = path.join(
  projectRoot,
  "uploads",
  "users",
  userId,
  originalName
)

console.log(uploadFilePath);

// final part of the path
const fileName = path.basename(uploadFilePath);

const fileExt = path.extname(uploadFilePath)
const parentFolder = path.dirname(uploadFilePath)
console.log(fileName, fileExt, parentFolder);