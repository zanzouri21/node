// Task 3 - File System
const fs = require("fs");

// Step 1: Create welcome.txt with "Hello Node"
fs.writeFile("welcome.txt", "Hello Node", (err) => {
  if (err) throw err;
  console.log("welcome.txt created successfully!");

  // Step 2: Read and log the contents of welcome.txt
  fs.readFile("welcome.txt", "utf8", (err, data) => {
    if (err) throw err;
    console.log(data);
  });
});