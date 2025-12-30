// app.js - Simple Diary App (No Classes!)

// MODULE import karo
const diary = require("./diary");
const readline = require("readline");

// Input lene ke liye setup
const input = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

// Welcome message
function showWelcome() {
  console.clear();
  console.log("\n╔════════════════════════════════╗");
  console.log("║   📔 MY DIARY APP 📔          ║");
  console.log("╚════════════════════════════════╝\n");
}

// Menu dikhao
function showMenu() {
  console.log("\n📋 Kya karna hai?\n");
  console.log("1. ✍️  Nayi entry likho");
  console.log("2. 📖 Entry padho");
  console.log("3. 📚 Saari entries dekho");
  console.log("4. 📊 Statistics dekho");
  console.log("5. 🚪 Exit\n");
}

// Option 1: Nayi entry likhna
function writeNewEntry() {
  input.question("📝 Entry ka title: ", function (title) {
    if (title.trim() === "") {
      console.log("❌ Title khali nahi ho sakti!");
      // EVENT LOOP automatically 1 second baad startApp ko call karega
      setTimeout(startApp, 1000);
      return;
    }

    input.question("✍️  Aaj kya hua (content): ", function (content) {
      if (content.trim() === "") {
        console.log("❌ Content khali nahi ho sakti!");
        setTimeout(startApp, 1000);
        return;
      }

      // CALLBACK ke saath entry save karo
      diary.saveEntry(title, content);

      // EVENT LOOP 1 second wait karega
      setTimeout(function () {
        console.log("\n✨ Entry successfully save ho gayi!\n");
        setTimeout(startApp, 1000);
      }, 500);
    });
  });
}

// Option 2: Entry padhna
function readEntry() {
  // CALLBACK use karke saari entries get karo
  diary.getAllEntries(function (error, files) {
    if (error) {
      console.log("❌ Error:", error.message);
      setTimeout(startApp, 1500);
      return;
    }

    if (files.length === 0) {
      console.log("\n📭 Abhi koi entry nahi hai!");
      setTimeout(startApp, 2000);
      return;
    }

    console.log("\n📚 Ye entries available hain:\n");

    // Saari files dikhao
    for (let i = 0; i < files.length; i++) {
      console.log(`${i + 1}. ${files[i]}`);
    }

    input.question("\n🔢 Konsi entry padhni hai? (number): ", function (num) {
      const index = parseInt(num) - 1;

      if (index >= 0 && index < files.length) {
        // STREAM se entry padho
        diary.readOneStream(files[index]);
        setTimeout(startApp, 4000);
      } else {
        console.log("❌ Galat number!");
        setTimeout(startApp, 1500);
      }
    });
  });
}

// Option 3: Saari entries list
function listAllEntries() {
  // CALLBACK pattern
  diary.getAllEntries(function (error, files) {
    if (error) {
      console.log("❌ Error:", error.message);
      setTimeout(startApp, 1500);
      return;
    }

    if (files.length === 0) {
      console.log("\n📭 Koi entry nahi hai. Pehli entry likho!\n");
      setTimeout(startApp, 2000);
      return;
    }

    console.log("\n📚 Tumhari saari entries:\n");
    console.log("─".repeat(40));

    for (let i = 0; i < files.length; i++) {
      console.log(`${i + 1}. ${files[i]}`);
    }

    console.log("─".repeat(40));
    console.log(`\nTotal: ${files.length} entries\n`);

    setTimeout(startApp, 3000);
  });
}

// Option 4: Statistics
function showStatistics() {
  // CALLBACK se stats lao
  diary.showStats(function (error, stats) {
    if (error) {
      console.log("❌ Error:", error.message);
      setTimeout(startApp, 1500);
      return;
    }

    console.log("\n📊 Tumhari Diary Stats:\n");
    console.log("─".repeat(30));
    console.log(`📝 Total Entries: ${stats.total}`);
    console.log(`💾 Total Size: ${stats.size} bytes`);

    if (stats.total > 0) {
      const avgSize = Math.round(stats.size / stats.total);
      console.log(`📏 Average Size: ${avgSize} bytes`);
    }

    console.log("─".repeat(30) + "\n");

    setTimeout(startApp, 3000);
  });
}

// Main function - app yahan se chalu hota hai
function startApp() {
  showMenu();

  input.question("🎯 Option choose karo (1-5): ", function (choice) {
    console.log("");

    // User ki choice check karo
    if (choice === "1") {
      writeNewEntry();
    } else if (choice === "2") {
      readEntry();
    } else if (choice === "3") {
      listAllEntries();
    } else if (choice === "4") {
      showStatistics();
    } else if (choice === "5") {
      console.log("👋 Bye bye! Phir milenge!\n");
      input.close();
      process.exit(0);
    } else {
      console.log("❌ Galat option! 1 se 5 me se choose karo.\n");
      setTimeout(startApp, 1500);
    }
  });
}

// EVENT EMITTER listeners setup
diary.myEvents.on("saved", function (title) {
  console.log(`🔔 "${title}" diary me save ho gayi!`);
});

diary.myEvents.on("read", function (fileName) {
  console.log(`\n👁️  Entry "${fileName}" padh li gayi`);
});

// App start karo!
showWelcome();
console.log("🚀 Diary app start ho raha hai...\n");

// EVENT LOOP yahan kaam karega - 1 second wait karke startApp call hoga
setTimeout(function () {
  startApp();
}, 1000);
