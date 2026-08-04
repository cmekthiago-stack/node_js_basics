import * as process from 'node:process';
// dotenv
const nodeEnv = process.env.NODE_ENV ?? "development";
console.log({ nodeEnv });
// process.env values are alwasys string or undefined
// const port = Number(process.env.PORT ?? 3000)
const command = process.argv[2] ?? "start";
// fail flag
// crash flag
const shouldFail = process.argv.includes("--fail");
const shouldCrash = process.argv.includes("--crash");
process.on("exit", (code) => {
    console.log(`Process finished with exit code ${code}`);
});
function runApp() {
    console.log({
        command,
    });
    if (shouldFail) {
        console.error("Manual failure triggered with --fail flag");
        process.exit(1);
    }
    if (shouldCrash) {
        console.error("Manual crash triggered with --crash flag");
        process.exit(1);
    }
}
runApp();
//# sourceMappingURL=01-process-object.js.map