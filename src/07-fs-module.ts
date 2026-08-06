import path from "node:path";
import fs from "node:fs";


const DEMO_FOLDER_PATH = path.join(process.cwd(), 'file-system', 'fs-demo');
const SYNC_FILE_PATH = path.join(DEMO_FOLDER_PATH, 'sync-note.txt');
const CALLBACK_FILE_PATH = path.join(DEMO_FOLDER_PATH, 'callback-note.txt');
const PROMISE_FILE_PATH = path.join(DEMO_FOLDER_PATH, 'promise-note.txt');


type FileResult = {
  style: string;
  content: string;
  fileName: string;
  sizeInBytes: number;
}



// fs - file system
// create folders
// write folders
// read folders
// check file information
// delete files

// sync apis: fs.readfilesync
// promise apis
// callback apis

function ensureDemoFolderExists() {
  if (!fs.existsSync(DEMO_FOLDER_PATH)) {
    fs.mkdirSync(DEMO_FOLDER_PATH, { recursive: true });
  }}

function runSyncDemo(): FileResult {
  // write content to a file
  fs.writeFileSync(SYNC_FILE_PATH, "Created using sync fs", "utf-8" );

  fs.appendFileSync(SYNC_FILE_PATH, " Appended using sync fs", "utf-8");

  const content = fs.readFileSync(SYNC_FILE_PATH, "utf-8");

  const stats = fs.statSync(SYNC_FILE_PATH);

  return {
    style: "sync",
    content,
    fileName: path.basename(SYNC_FILE_PATH),
    sizeInBytes: stats.size
  };
} 

// callback(error, result) => {}

function runCallbackDemo(): Promise<FileResult> {
    return new Promise((resolve, reject) => {
      fs.writeFile(
        CALLBACK_FILE_PATH, 
        "Created using callback fs",
        "utf-8", (writeError) => {
        if (writeError) {
          reject(writeError);
          return;
        }

        fs.appendFile(
          CALLBACK_FILE_PATH,
          " Appended using callback fs",
          "utf-8", (appendError) => {
          if (appendError) {
            reject(appendError);
            return;
          }

          fs.readFile(CALLBACK_FILE_PATH, "utf-8", (readError, content) => {
            if (readError) {
              reject(readError);
              return;
            }

            fs.stat(CALLBACK_FILE_PATH, (statError, stats) => {
              if (statError) {
                reject(statError);
                return;
              }

            resolve({
              style: "callback",
              content,
              fileName: path.basename(CALLBACK_FILE_PATH),
              sizeInBytes: stats.size
            });
          });
        });
      });
    });
  },
)}
async function  main(): Promise<void> {
  try{

    ensureDemoFolderExists();

    const syncResult = runSyncDemo();
    const callbackResult = await runCallbackDemo();
    console.log([syncResult, callbackResult]);

  } catch (error) {
    const message = error instanceof Error ? error.message : "unknown error";
    console.error("File system error", message);
  }
}
main();