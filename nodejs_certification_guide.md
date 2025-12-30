
# Node.js HackerRank Certification Guide (Roman Urdu)

Ye guide specially design ki gayi hai taake aap **HackerRank Node.js (Basic)** certificate easily clear kar sakein. Har topic ko simple words me, examples ke saath explain kiya gaya hai.

---

## 1. Event Loop

### Concept (Simple Words)
Imagine karein ek restaurant hai jahan sirf **ek hi waiter** hai (Node.js single-threaded hai).
- Agar wo waiter har customer ka khana banne ka wait karega, toh baaki customers bhooke rahenge (Blocking).
- Isliye, waiter order leta hai, kitchen (system) ko deta hai, aur foran dusre customer ke paas chala jata hai. Jab khana ready hota hai, kitchen waiter ko notify karta hai aur wo serve kar deta hai.
- **Event Loop** wo mechanism hai jo ye check karta rehta hai: "Kya koi kaam (task) ready hai jo main execute karu?"

### Real-World Use
Node.js isliye fast hai kyunki ye **I/O operations** (jaise database se data lana, file read karna) ke liye block nahi hota. Industry me ye high-traffic websites (jaise Uber, Netflix) me use hota hai jahan hazaron requests ek saath aati hain.

### Code Snippet & Explanation

```javascript
console.log('1. Order liya'); // Sync task: Foran chalega

// Async task (jese kitchen me order dena)
setTimeout(() => {
    console.log('2. Pizza ready hai!'); 
}, 2000); // 2 seconds baad chalega

console.log('3. Dusra order liya'); // Sync task: Wait nahi karega, foran chalega
```

**Line-by-Line:**
1. `console.log('1...')`: Sabse pehle ye print hoga.
2. `setTimeout`: Ye bata raha hai "2 second baad ye kaam karna". Node.js iska wait nahi karega, ise side me rakh dega (Event Loop ke paas).
3. `console.log('3...')`: Jab tak 2 second poore honge, Node.js agla kaam kar dega.
4. Finally, jab 2 second khatam honge, "2. Pizza ready hai!" print hoga.

**Output:**
```
1. Order liya
3. Dusra order liya
2. Pizza ready hai!
```

---

## 2. Event Emitter

### Concept (Simple Words)
Ye **Radio Station** aur **Radio Listener** jaisa hai.
- **Emitter (Station):** Signal ya message bhejta hai.
- **Listener (Aap):** Jab wo signal aata hai, aap kuch action lete hain (jaise gaana sunna).
Node.js me `events` module use hota hai apne signals banane ke liye.

### Real-World Use
Chat applications me jab koi naya message aata hai, server ek 'new-message' event emit karta hai, aur app usse sun kar message dikha deti hai.

### Code Snippet & Explanation

```javascript
// Node.js ka built-in module import kiya
const EventEmitter = require('events');
const myEmitter = new EventEmitter();

// Listener banaya: Jab 'bell' bajegi, ye function chalega
myEmitter.on('bell', () => {
    console.log('Door open karo, koi aaya hai!');
});

// Event Emit kiya: 'bell' baja di
myEmitter.emit('bell'); 
```

**Line-by-Line:**
1. `require('events')`: Node.js se event system mangwaya.
2. `myEmitter.on(...)`: Humne 'bell' naam ke event ke liye ek listener set kiya.
3. `myEmitter.emit(...)`: Humne actually 'bell' event trigger kar diya (ghanti baja di).

---

## 3. Buffers

### Concept (Simple Words)
Buffer ek **Waiting Room** hai raw data (binary data) ke liye.
Jab data ek jagah se dusri jagah move karta hai (jese internet se video stream hona), wo 0s aur 1s (binary) me hota hai. Node.js ko kabhi kabhi is raw data ko thodi der store karna padta hai process karne se pehle.
JavaScript normal strings samajhta hai, lekin **Buffers** binary data handle karte hain.

### Real-World Use
Image processing, file uploading, ya video streaming karte waqt data `Buffer` ke form me aata hai.

### Code Snippet & Explanation

```javascript
// Ek buffer banaya jo "Hello" string ko binary me store karega
const buf = Buffer.from('Hello');

console.log(buf); // Binary/Hex output dikhega (e.g., <Buffer 48 65 6c 6c 6f>)
console.log(buf.toString()); // Waapis String me convert kiya -> "Hello"
console.log(buf[0]); // Pehla character 'H' ka ASCII code (72)
```

**Line-by-Line:**
1. `Buffer.from('Hello')`: "Hello" text ko raw binary data me convert kar ke buffer me daal diya.
2. `console.log(buf)`: Ye human-readable text nahi, balki computer readable numbers (hex) dikhayega.
3. `toString()`: Wapis insani zaban (text) me convert karne ke liye.

---

## 4. File Systems (fs)

### Concept (Simple Words)
Ye apke computer ki hard drive ke saath baat karne ka tareeqa hai.
Node.js files ko **create, read, update, aur delete** (CRUD) kar sakta hai.

### Real-World Use
Logs save karna (error aya toh file me likh lo), config files read karna, ya user ka upload kiya hua photo save karna.

### Code Snippet & Explanation

```javascript
const fs = require('fs');

// File Write karna (Create)
fs.writeFileSync('note.txt', 'HackerRank Pass karna hai!');
console.log('File ban gayi!');

// File Read karna
const data = fs.readFileSync('note.txt');
console.log('File ka content:', data.toString()); 
```

**Line-by-Line:**
1. `require('fs')`: File System module import kiya.
2. `writeFileSync`: Synchronous tareeqe se file banai. Agar file pehle se thi, toh replace ho jayegi.
3. `readFileSync`: File ko read kiya. Note: Ye Buffer return karta hai, isliye hum `.toString()` lagate hain text dekhne ke liye.

---

## 5. Packages and Modules Management

### Concept (Simple Words)
**Modules** = Lego Blocks.
**Packages** = Bane banaye Lego sets (jo dusron ne banaye hain).
- **Built-in Modules:** Node.js ke saath aate hain (jese `fs`, `http`, `events`).
- **Local Modules:** Jo aap khud banate hain files.
- **NPM (Node Package Manager):** Ek badi dukan jahan se aap dusron ke code (libraries) free me download kar sakte hain.

### Real-World Use
Har project me hum libraries use karte hain, jese `express` (server ke liye) ya `moment` (date time ke liye). Ye sab NPM se aati hain.

### Code Snippet & Explanation
Isme hum code se zyada concept samjhte hain, lekin code bhi dekhte hain:

**File: myMath.js (Local Module)**
```javascript
// Ek function banaya
function add(a, b) {
    return a + b;
}
// Is function ko export kiya taake bahar use ho sake
module.exports = add;
```

**File: index.js (Main File)**
```javascript
// Apne module ko import kiya
const jodna = require('./myMath'); 

console.log(jodna(5, 10)); // Output: 15
```

---

## 6. Streams

### Concept (Simple Words)
**Netflix vs Download:**
- Agar aap koi movie download karte hain, toh poori download hone ka wait karna padta hai dekhne se pehle.
- **Streams (Netflix):** Movie ka chota sa hissa aata hai, play hota hai, phir agla hissa aata hai. Aapko wait nahi karna padta.
Memory bachane ke liye streams best hain.

### Real-World Use
Badi files (jese 1GB ki video) ko process karna. Agar poori file memory (RAM) me load karenge toh server crash ho sakta hai. Streams ke saath thoda thoda data process karte hain.

### Code Snippet & Explanation

```javascript
const fs = require('fs');

// Read Stream banaya (Maan lo 'bigFile.txt' ek bohot badi file hai)
const readStream = fs.createReadStream('bigFile.txt', 'utf8');

// Jab bhi data ka ek 'chunk' (tukda) aajaye, ye function chalega
readStream.on('data', (chunk) => {
    console.log('--- Naya Chunk Aaya ---');
    console.log(chunk); 
});
```

**Line-by-Line:**
1. `createReadStream`: Poori file ek saath nahi padhega, thoda thoda karke padhega.
2. `.on('data', ...)`: Ye wait karega. Jese hi data ka ek packet ayega, ye 'chunk' variable me dedega aur function chala dega.

---

## 7. Callbacks

### Concept (Simple Words)
"Main tumhe call karta hu jab main free ho jaunga."
JavaScript me functions first-class citizens hain (variable ki tarah pass ho sakte hain).
**Callback** ek function hai jo hum dusre function ko dete hain aur kehte hain: "Jab tumhara kaam khatam ho jaye, toh ye wala function chala dena."

### Real-World Use
Node.js me har async kaam (file read, database query) callback use karta hai (ya Promise/Async-Await jo callbacks ki hi advanced shakal hain) taake code block na ho.

### Code Snippet & Explanation

```javascript
// Ek function jo kaam karne me der lagata hai
function downloadPhoto(url, callbackFunction) {
    console.log(`Downloading ${url}...`);
    
    // Fake delay
    setTimeout(() => {
        // Download complete hone par callback ko call kiya
        console.log('Download complete!');
        callbackFunction(); 
    }, 2000);
}

function notifyUser() {
    console.log('Aapki photo download ho gayi hai!');
}

// downloadPhoto ko call kiya aur 'notifyUser' function pass kiya
downloadPhoto('http://google.com/cat.png', notifyUser);
```

**Line-by-Line:**
1. `downloadPhoto` function call hua.
2. Usne log kiya "Downloading...".
3. Phir 2 second wait kiya (simulate kiya).
4. Jab kaam khatam hua, usne `callbackFunction()` call kiya.
5. `callbackFunction` asal me `notifyUser` tha, toh "Aapki photo download ho gayi hai!" print hua.

---

## Summary aur Tips for Exam

- **Async nature:** Yaad rakhen Node.js by default async hota hai.
- **Event Loop Order:** Timers (`setTimeout`) -> I/O Callbacks -> Check (`setImmediate`) -> Close Callbacks.
- **Buffer:** Binary data.
- **Stream:** Chunks me data handle karna.
- **Syntax:** Exam me syntax par dhyan dein, khas kar `require` kaise karte hain aur callbacks ka structure `(err, data)`.

Best of luck! Aap ye certificate araam se clear kar lenge. 👍
