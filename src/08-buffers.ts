

// buffers - raw binary data
// binary data means - when your data is stored in bytes


// reading files
// receiving http req bodies
// working with streams
// encrypt and hashing

// string - human readable text
// buffer - raw bytes

const textBuffer = Buffer.from("Mutuma");
console.log(textBuffer);

// M- 4d
// U - 75
// T - 74
// U - 75
// M - 6d
// A - 61

console.log(textBuffer.toString("utf-8"));
console.log(textBuffer.length);


// alloc - allocating a fixed size buffer
const fixedBuffer = Buffer.alloc(6);
console.log("Empty fixed buffer",fixedBuffer);
console.log(fixedBuffer.length);

fixedBuffer.write("Hello");
console.log("Fixed buffer after writing",fixedBuffer);
console.log("Fixed buffer content",fixedBuffer.toString("utf-8"));
// Buffer.allocUnsafe - allocates a buffer without initializing the memory

const chunks = [
    Buffer.from("Hello "),
    Buffer.from("Node "),
    Buffer.from("JS")    
];

const combineBuffer = Buffer.concat(chunks);
console.log("Combined buffer ",combineBuffer.toString("utf-8"));

