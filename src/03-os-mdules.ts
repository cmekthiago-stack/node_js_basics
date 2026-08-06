// os
// cpu info
// memory
// home/temp dir

import * as os from "node:os";

function runOsDemo(): void {
  console.log("platform", os.platform());
  console.log("architecture", os.arch());
  console.log("cpu info", os.cpus());
  console.log("free memory", os.freemem());
  console.log("total memory", os.totalmem());
  console.log("home directory", os.homedir());
  console.log("temporary directory", os.tmpdir());
  console.log("uptime", os.uptime());
  console.log("os type", os.type());
  console.log("os release", os.release());
  console.log("network interfaces", os.networkInterfaces());

  const cpus = os.cpus();
  console.log("number of CPUs:", cpus.length);

  if (cpus.length > 0) {
    console.log(
      "First CPU model:",
      cpus[0].model,
      "speed:",
      cpus[0].speed,
      "MHz"
    );
  }
}

runOsDemo();