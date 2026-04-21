const fs = require("fs");

const readableStream = fs.createReadStream("./docs/Hugefile.txt");
const writableStream = fs.createWriteStream("./docs/Hugefile1.txt");

readableStream.pipe(writableStream);

readableStream.on("end", () => {
    console.log("File reading completed");
});

readableStream.on("error", (err) => {
    console.log("Read error:", err);
});

writableStream.on("finish", () => {
    console.log("File writing completed");
});

writableStream.on("error", (err) => {
    console.log("Write error:", err);
});