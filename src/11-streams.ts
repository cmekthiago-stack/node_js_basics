

// handles data pice by piece
// read large files
// upload files
// dowloading files
// video/audio processing
// compression

// CHUNKS

import {Readable, Transform, Writable} from 'node:stream';
import { pipeline } from 'node:stream/promises';

// here is my 500mbfile
// here is chunk 1
// here is chunk 2
// here is chunk 3
// here is chunk 4
// here is chunk 5

// it is efficient

// stream types 
// readable stream - data source u can read from
// writable stream - data destination u can write to
// duplex stream - both readable and writable
// byte stream - stream of binary data
// transform stream - a duplex stream that can modify or transform the data as it is written and reads

const readableStream = Readable.from([
  "hello ",
  "from ", 
  "node.js ",
  "streams"
]);

// callback(error, result)

const uppercaseTransform = new Transform({
  transform(chunk, encoding, callback) {
    const text = chunk.toString();
    callback(null, text.toUpperCase());
  }
}
)

const writableStream = new Writable({
  write(chunk, encoding, callback) {
    console.log('received chunk',  chunk.toString());
    callback();
  }
}
)

async function main(): Promise<void> {
  try{
    await pipeline(
      readableStream,
      uppercaseTransform,
      writableStream
    );
    console.log('stream completed successfully');

  }catch(error){
    const msg = error instanceof Error ? error.message : "Unknown error"; 
    console.error('stream failed', msg);
  }
}
main();




