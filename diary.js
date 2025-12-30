const fs = require("fs");
const EventEmitter = require("events");

// Simple event emitter object banate hain
const myEvents = new EventEmitter();

// Entries folder ka naam
const folderName = "myEntries";

// check kro ke folder exists krta hai ya nhi.
function createFolderIfNeeded() {
  if (!fs.existsSync(folderName)) {
    fs.mkdirSync(folderName);
    console.log("✅ myEntries folder ban gya");
  }
}

// Naya entry likhna (BUFFER + FS + CALLBACK)
function saveEntry(title, content) {
  createFolderIfNeeded();

  // Current date/time
  const now = new Date();
  const dateString = now.toLocaleDateString();
  const timeString = now.toLocaleTimeString();

  // Filename banate hain
  const fileName = `${Date.now()}_${title.replace(/ /g, "_")}.txt`;
  const filePath = `${folderName}/${fileName}`;

  // Entry ka content tayyar karo
  const entryText = `
📅 Date: ${dateString}
🕒 Time: ${timeString}
📝 Title: ${title}
─────────────────────────────
${content}
─────────────────────────────`;

  // Text ko Buffer me convert karo
  const buffer = Buffer.from(entryText);

  // File me write karo (CALLBACK use karke)
  fs.writeFile(filePath, buffer, function (error) {
    if (error) {
      console.log("❌ Save nahi hua:", error.message);
    } else {
      console.log("✅ Entry save ho gayi:", fileName);

      myEvents.emit("saved", title);
    }
  });
}

// Saari entries ki list (CALLBACK)
function getAllEntries(callback) {
  createFolderIfNeeded();

  // Folder me se saari files read karo
  fs.readdir(folderName, function (error, files) {
    if (error) {
      callback(error, null);
    } else {
      // Sirf .txt files filter karo
      const txtFiles = files.filter(function (file) {
        return file.endsWith(".txt");
      });
      callback(null, txtFiles);
    }
  });
}

// Ek entry ko padhna (STREAM)
function readOneStream(fileName) {
  const filePath = `${folderName}/${fileName}`;

  console.log("\nEntries padh rha hoon...\n");
  console.log("=".repeat(50));

  // STREAM se file read karo
  const readStream = fs.createReadStream(filePath, "utf-8");

  // Jab data aaye
  readStream.on("data", function (chunk) {
    console.log(chunk);
  });

  // Jab reading complete ho
  readStream.on("end", function () {
    console.log("=".repeat(50));
    // EVENT emit karo
    myEvents.emit("read", fileName);
  });

  // Agar error ho
  readStream.on("error", function (error) {
    console.log("❌ Error:", error.message);
  });
}

// Statistics nikalna (kitni entries hain)
function showStats(callback) {
  getAllEntries(function (error, files) {
    if (error) {
      callback(error, null);
      return;
    }

    if (files.length === 0) {
      callback(null, { total: 0, size: 0 });
      return;
    }

    let totalSize = 0;
    let counted = 0;

    // Har file ka size check karo
    files.forEach(function (file) {
      const filePath = `${folderName}/${file}`;

      fs.stat(filePath, function (error, stats) {
        if (!error) {
          totalSize = totalSize + stats.size;
        }

        counted = counted + 1;

        // Jab saari files count ho jayen
        if (counted === files.length) {
          callback(null, {
            total: files.length,
            size: totalSize,
          });
        }
      });
    });
  });
}

module.exports = {
  saveEntry: saveEntry,
  getAllEntries: getAllEntries,
  readOneStream: readOneStream,
  showStats: showStats,
  myEvents: myEvents
}
