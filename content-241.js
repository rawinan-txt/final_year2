window.CONTENT=window.CONTENT||{};
CONTENT['241']={
'L9':{file:'web app programing/Lecture09-NodeJS-Part-I.pdf',
sum:`
## ★ Node.js คืออะไร
- **asynchronous JavaScript runtime** สร้างบน **V8 engine** ของ Chrome · เป็น server environment แบบ open-source (p.12)
- **ไม่มี** DOM, window, document, cookies แบบในเบราว์เซอร์ · **มี** module เช่น file system, HTTP, utilities
- สถาปัตยกรรม **single thread event loop** + **non-blocking**: thread หลักรับ request แล้วส่งงานต่อ ไม่รอให้เสร็จ (p.13–15)
- เหมาะกับงาน **I/O เยอะ, real-time, scalable, JSON API** · **ไม่เหมาะ** กับงานคำนวณหนัก (p.16)

## ★ Client-side vs Server-side
- client-side = HTML, CSS, JS รันในเบราว์เซอร์
- server-side = PHP, Python, Ruby, C#, Node.js · เข้าถึง OS และ file system ของเซิร์ฟเวอร์ได้ · เลือกว่าจะส่งอะไรกลับให้เบราว์เซอร์

## ★ Module system
- ทุกไฟล์ .js คือ module · ตัวแปรและฟังก์ชันในไฟล์เป็น **private** ของไฟล์นั้น
- ส่งออก: [[module.exports = ...]] หรือ [[module.exports.ชื่อ = ...]] · นำเข้า: [[const x = require('./file')]]
- global object ใช้ได้ทุกไฟล์โดยไม่ต้อง require: [[__dirname]] [[__filename]] [[require()]] [[module]] [[exports]] [[process]] [[console]]

## ★ Built-in modules
- **path**: [[path.resolve()]] หา absolute path · [[path.parse()]] แยกเป็น root, dir, base, name, ext · [[path.join()]] ต่อ path · [[path.extname()]]
- **url**: [[new URL(str)]] แล้วอ่าน href, protocol, host, port, pathname, search, searchParams
- **fs**: readFile, writeFile, appendFile, unlink (ลบ), rename · ทุกตัวมีคู่ **async** (non-blocking) กับ **Sync** (blocking)
- **http**: [[http.createServer((req,res)=>{...})]] แล้ว [[.listen(port)]]

## ★ Async
- async หลายไฟล์ → ลำดับผลลัพธ์ไม่แน่นอน
- อยากได้ลำดับแน่นอน: ใช้ Sync, ซ้อน callback (เสี่ยง **callback hell**), Promise หรือ async/await

## ★ Server แรก
- [[res.statusCode = 200]] · [[res.setHeader("Content-Type","text/plain")]] · [[res.write()]] · [[res.end()]]
- [[req.url]] ใช้ทำ routing · [[req.method]] บอก GET/POST · ไม่ตรงทางไหนส่ง **404**`,
full:`
## บทนี้เรียนอะไร
Node.js Part I เป็นบทแรกของฝั่ง server เป้าหมายคือเข้าใจว่า Node.js คืออะไร ใช้ module พื้นฐานได้ และสร้าง web server ง่าย ๆ เองได้ (p.3)

## ★ ฝั่ง client กับฝั่ง server ต่างกันยังไง
โค้ดฝั่ง client เขียนด้วย HTML, CSS, JavaScript และ **รันในเบราว์เซอร์** ส่วนโค้ดฝั่ง server เขียนได้หลายภาษา เช่น PHP, Python, Ruby, C#, Node.js และ **เข้าถึง OS กับ file system ของเครื่อง server ได้เต็มที่** งานหลักของฝั่ง server คือเลือกว่าจะตอบอะไรกลับไปให้เบราว์เซอร์ (p.6)
@img wb9-7 | ขั้นตอน request/response: static ส่งไฟล์เลย · dynamic ส่งต่อให้ web application ไปดึงฐานข้อมูล (p.7)
- **1** client ส่ง HTTP GET ไปที่ web server
- **2** server ดูว่าขออะไร ถ้าเป็นไฟล์ static (CSS, รูป, JS) ส่งกลับเลย
- **3** ถ้าเป็น dynamic ส่งต่อให้ web application (โค้ดฝั่ง server) ไปอ่านข้อมูลจาก database
- **4** เอาข้อมูลมารวมกับ HTML template
- **5–6** ส่ง HTML ที่สร้างเสร็จกลับไป เบราว์เซอร์แสดงผล

## ★ Node.js คืออะไร
Node.js คือ **asynchronous JavaScript runtime ที่สร้างบน V8 engine ของ Chrome** เป็น server environment แบบ open-source (p.12)
- Node = **JS engine (V8) + module** เช่น file system, HTTP, utilities
- สิ่งที่ **ไม่มี** ใน Node: DOM, window, document, cookies (ของพวกนี้อยู่ในเบราว์เซอร์)
- [[console.log()]] ใน Node พิมพ์ลง command line ไม่ใช่ console ของเบราว์เซอร์ เพราะไม่มี window (p.19)

@img wb9-14 | event loop: thread เดียวรับ request แล้วส่งงานไปทำ ไม่รอ จึงรับ request ถัดไปได้ทันที
**Single thread event loop model** (p.13–15)
- มี thread หลักตัวเดียวรับ request แล้วส่งไปให้หน่วยที่เกี่ยวข้อง (file system, database, computation)
- thread **ไม่รอ** ให้งานเสร็จ (non-blocking) พร้อมรับ request ถัดไปเลย
- พองานเสร็จ thread ค่อยตอบกลับ request นั้น

**เหมาะกับอะไร** (p.16): แอปที่ต้อง scale สูง ใช้ข้อมูล/I/O เยอะ real-time และ JSON API · ใช้ JavaScript ทั้งระบบ · **ไม่เหมาะ** กับงานคำนวณหนัก (computation-intensive)
! จำให้ได้ 3 อย่าง: Node รันบน V8 · ทำงานแบบ single thread มี event loop ไม่รอ I/O · ไม่มี DOM, window, document

## ★ เริ่มใช้ Node.js
- ติดตั้ง LTS จาก nodejs.org · เช็กเวอร์ชันด้วย [[node --version]] (p.18)
- เขียนโค้ดเป็นไฟล์ .js แล้วรันด้วย [[node ชื่อไฟล์.js]] ผลออกที่ command line (p.19)

**Global objects** ใช้ได้ทุกไฟล์โดยไม่ต้อง import (p.20)
- [[__dirname]] โฟลเดอร์ปัจจุบัน · [[__filename]] path เต็มของไฟล์
- [[exports]] [[module]] [[require()]] [[console.log()]] [[process]]
- [[global]] คือ global namespace เช่น [[global.console.log(message)]]

## ★ Module system
- **ทุกไฟล์ JS ใน Node คือ module** · ข้างในมักเป็นชุดฟังก์ชันที่จะเอาไปใช้ในแอป (p.22)
- ตัวแปรและเมธอดในไฟล์มี scope แค่ในไฟล์นั้น (private) สองไฟล์จึงมีฟังก์ชันชื่อซ้ำกันได้โดยไม่ทับกัน

**module.exports** ใช้ส่งของออกไปให้ไฟล์อื่น (p.23)
> // msg.js  ส่งข้อความตรง ๆ
> module.exports = "Hello World!"
> // hello.js  ส่งฟังก์ชันออกในชื่อ sayHi
> function sayHello(){ console.log("Hello"); }
> module.exports.sayHi = sayHello;
> // ictgreet.js  ส่งตัวแปร
> module.exports.greetICT = 'Hello ICT';

**require** ใช้โหลด module ด้วย relative path (p.24)
> const eng = require("./hello");
> const ictgreet = require('./message/ictgreet');
> const msg = require('./message/msg');
> eng.sayHi();                    // Hello
> console.log(\`\${msg}\`);           // Hello World!
> console.log(ictgreet.greetICT); // Hello ICT
! ไฟล์ที่ export ฟังก์ชันชื่อ sayHello ออกไปเป็น sayHi ฝั่งที่ require ต้องเรียก eng.sayHi() ไม่ใช่ sayHello()

## ★ Built-in: Path และ URL
**path module** จัดการ path ให้ถูกตามระบบปฏิบัติการ (p.27–28)
- [[path.resolve(__filename)]] คืน absolute path
- [[path.extname(__filename)]] คืน .js
- [[path.parse(fullPath)]] คืน object { root, dir, base, name, ext } · base = ชื่อไฟล์ + นามสกุล · name = ชื่ออย่างเดียว
- [[path.join(__dirname,'test.js')]] ต่อ path หลายท่อนเป็นอันเดียว

@img wb9-30 | ส่วนประกอบของ URL ตามเอกสาร Node.js
**url module** แยก URL เป็นส่วน ๆ ด้วย [[new URL()]] (p.29–31)
> const u = new URL('https://www.covid19.com:8080/p/a/t/h?country=TH&time=now');
> u.protocol  // https:
> u.host      // www.covid19.com:8080
> u.port      // 8080
> u.pathname  // /p/a/t/h
> u.search    // ?country=TH&time=now
> u.searchParams.get('time')  // now

## ★ Built-in: File System (fs)
ใช้อ่าน/เขียนไฟล์ (p.33)
- อ่าน [[fs.readFile()]] · สร้าง/ต่อท้าย [[fs.appendFile()]] · เขียน [[fs.writeFile()]] · ลบ [[fs.unlink()]] · เปลี่ยนชื่อ [[fs.rename()]]
- ทุกเมธอดมี **คู่ async กับ Sync** เช่น readFile / readFileSync
- **Sync = blocking**: JS ต้องรอจนอ่าน/เขียนเสร็จ · **async = non-blocking**: แนะนำให้ใช้เพื่อไม่ให้โปรแกรมค้าง
@img wb9-34 | ซ้าย async (ทำงานอื่นต่อได้ระหว่างรอ) · ขวา sync (ต้องรอ)
> fs.readFile(file, "utf8", function(err, contents){
>   if(err) console.log("Error: ", err);
>   else console.log(contents);
> });

**อ่านหลายไฟล์แบบ async** ลำดับผลลัพธ์ **ไม่แน่นอน** รันแต่ละครั้งอาจได้ลำดับต่างกัน (p.36–37)

**อยากให้ลำดับแน่นอน** (p.38–40)
- ใช้เวอร์ชัน Sync เช่น [[let c = fs.readFileSync(file,"utf8")]]
- ซ้อน callback ไว้ข้างใน callback ก่อนหน้า ได้ลำดับแน่นอน แต่โค้ดเป็นขั้นบันได **callback hell** อ่านยาก ดูแลยาก
- ทางที่สะอาดกว่า: **Promise** หรือ **async/await**

## ★ Built-in: HTTP + server แรก
HTTP module สร้าง server ที่ฟัง port และตอบ client เมื่อมี request (p.42–48)
> const http = require("http");
> const myServer = http.createServer((req, res) => {
>   res.statusCode = 200;                          // 200 = OK
>   res.setHeader("Content-Type", "text/plain");
>   res.write("Hello World!");
>   res.end();                                     // จบ response
> });
> myServer.listen(8081, () => console.log("Listening on the port 8081"));
- [[createServer]] รับ callback ที่ทำงานทุกครั้งที่มี request
- [[listen(8081)]] ผูก server กับ localhost port 8081 · เปิดเบราว์เซอร์ที่ http://localhost:8081 · หยุดด้วย Ctrl+C
- เปิดหน้าเว็บครั้งเดียวจะเห็น request 2 อัน คือ [[/]] กับ [[/favicon.ico]] (p.49)
- [[req.url]] = path ที่ขอ · [[req.method]] = GET/POST (p.50)

## ★ Routing ด้วย req.url
@img wb9-52 | เช็ก req.url ถ้าเป็น /bbq ส่ง bbq.html ถ้า /shabu ส่ง shabu.html ไม่ตรงทั้งคู่ส่ง 404
> if (req.url === "/") { /* ข้อความทักทาย */ }
> else if (req.url === "/shabu") { /* ส่ง shabu.html */ }
> else if (req.url === "/bbq") {
>   fs.readFile("./bbq.html", (err, data) => {
>     res.statusCode = 200;
>     res.setHeader("Content-Type", "text/html");
>     res.write(data); res.end();
>   });
> } else { res.statusCode = 404; res.write("Invalid requested :("); res.end(); }
- ส่ง HTML ต้องตั้ง Content-Type เป็น [[text/html]] · ข้อความธรรมดาใช้ [[text/plain]]
- http://localhost:8081/bbq มี req.url = "/bbq"`},

'L10':{file:'web app programing/Lecture10-Node.js-Part-II.pdf',
sum:`
## ★ Express
- **minimal และ flexible** Node.js web framework · ช่วยเรื่อง **routing**, สร้าง **API**, ใช้ **template engine** (Pug, EJS) (p.16)
- template engine แทนตัวแปรใน template ด้วยค่าจริงตอนรัน แล้วแปลงเป็น HTML ส่งให้ client

## ★ ตั้งโปรเจกต์ (npm)
- [[npm init]] สร้าง **package.json** (metadata ของโปรเจกต์) · [[npm install express]] เพิ่มใน **dependencies**
- [[npm install nodemon]] รีสตาร์ท server อัตโนมัติเมื่อแก้ไฟล์
- ตั้ง [["start": "nodemon app.js"]] ใน scripts แล้วรันด้วย [[npm start]]

## ★ Server + Routing
- [[const app = express()]] · [[app.get('/', (req,res)=>res.send(...))]] · [[app.listen(port)]]
- **express.Router()** = middleware จัดการ route · middleware คือฟังก์ชันที่เข้าถึง **req** กับ **res** ได้
- [[res.send()]] ส่งข้อความ · [[res.sendFile(path.join(__dirname,'html/x.html'))]] ส่งไฟล์ HTML
- [[router.use((req,res,next)=>res.status(404).send(...))]] จับทุก path ที่ไม่ได้กำหนด (ทุก method)
- modular routes: [[app.use("/product", router1)]] → router1.get('/add') = /product/add

## ★ Static files
- [[app.use('/', express.static(path.join(__dirname,'public')))]] · ใน HTML อ้าง [[/mystyle.css]] ไม่ต้องมี public

## ★ Form: GET vs POST
- form ต้องมี **action** (ปลายทาง) กับ **method** (GET/POST) · ค่าอ้างด้วย attribute **name**
- **GET** → ข้อมูลอยู่ใน URL หลัง ? → อ่านด้วย [[req.query.fname]]
- **POST** → ข้อมูลอยู่ใน body → ต้องมี [[express.json()]] และ [[express.urlencoded({extended:true})]] → อ่านด้วย [[req.body.fname]]
- path และ method ใน route ต้องตรงกับ action และ method ใน form`,
full:`
## บทนี้เรียนอะไร
Node.js Part II เปลี่ยนจาก http module มาใช้ **Express** สร้าง server, ทำ routing และรับข้อมูลจาก form (p.3)

## ★ Express Framework
Express คือ **Node.js web application framework ที่ minimal และ flexible** มีฟีเจอร์ครบสำหรับเว็บและแอปมือถือ (p.16)
- ช่วยจัดการ **routing**
- ช่วยสร้าง **API**
- ใช้คู่กับ **template engine** เช่น **Pug** หรือ **EJS** ได้ · ตอนรัน template engine จะเอาค่าจริงแทนตัวแปรใน template แล้วแปลงเป็น HTML ส่งให้ client 

## ★ ตั้งโปรเจกต์ทีละขั้น (p.17–24)
- **1** สร้างโฟลเดอร์งาน
- **2** [[npm init]] ตอบคำถามแล้วได้ **package.json** = ข้อมูลของโปรเจกต์ (ชื่อ, version, entry point เช่น app.js, scripts, dependencies) · npm คือตัวจัดการ package ของ Node.js
- **3** [[npm install express]] ติดตั้ง Express และเพิ่มชื่อลงใน **dependencies** ของ package.json (ได้ไฟล์ package-lock.json ด้วย)
- **4** (ไม่บังคับ) [[npm install nodemon]] คอยดูไฟล์ ถ้าแก้โค้ดจะรีสตาร์ทโปรแกรมให้เอง
- **5** สร้างไฟล์ entry point เช่น app.js
- **6** ใส่ [["start": "nodemon app.js"]] ในส่วน scripts แล้วรันด้วย [[npm start]]

**app.js แรก** (p.21)
> const express = require('express');
> const port = 3000;
> const app = express();                     // สร้างแอป Express
> app.get('/', (req, res) => {               // route ที่ root
>   res.send('Hello World from Root!');
> });
> app.listen(port, () => console.log(\`Server listening on port: \${port}\`));

## ★ express.Router และ middleware
**Middleware** คือฟังก์ชันที่เข้าถึง request object (req) และ response object (res) ได้ · [[express.Router()]] เป็น middleware ที่ช่วยจัดการ route (p.26)
> const router = express.Router();
> app.use(router);                           // ลงทะเบียน router
> router.get('/', (req, res) => res.send('Hello World from Root!'));
> router.get('/shabu', (req, res) => {
>   res.sendFile(path.join(\`\${__dirname}/html/shabu.html\`));
> });
> router.use((req, res, next) => {          // path อื่นที่ไม่ได้กำหนด
>   res.status(404).send("Invalid Path");
> });
- [[res.send()]] ส่งข้อความ · [[res.sendFile()]] ส่งไฟล์ HTML (p.28)
- [[__dirname]] = absolute path ของโฟลเดอร์ไฟล์ที่รันอยู่ · [[path.join()]] รวม path หลายท่อนเป็นอันเดียว
- [[router.use()]] ถูกเรียก **เสมอไม่ว่า HTTP method อะไร** จึงใช้วางท้ายสุดเพื่อจับ path ที่ไม่มี (p.30)
- ลิงก์ใน navbar ต้องตรงกับ route เช่น [[<a href="/shabu">]] (p.31)

**Modular routes** เว็บใหญ่ขึ้นให้แยก router ตามหมวด (p.35–38)
> app.use("/product", router1);   // router1 ดูแล /product/...
> app.use("/user", router2);      // router2 ดูแล /user/...
> router1.get('/add', ...)        // = http://localhost:3030/product/add
> router2.get('/', ...)           // = http://localhost:3030/user

## ★ Static files
ไฟล์ CSS, รูป, JS ฝั่งหน้าเว็บ ถ้าอ้างแบบ relative path ธรรมดาจะไม่ขึ้น ต้องใช้ middleware **express.static** (p.32–34)
> app.use('/', express.static(path.join(__dirname, 'public')));
- พอกำหนดแล้ว ใน HTML อ้างโดยเริ่มจากในโฟลเดอร์ public เลย เช่น [[href="/mystyle.css"]] [[src="/images/sampleImg.png"]] (ไม่ต้องเขียน ../public)

## ★ Form handling
@img wb10-41 | flow ของ form: GET ขอหน้า form → ผู้ใช้กรอก → POST ส่งข้อมูล → server ตรวจและบันทึก
- ควรตรวจข้อมูล (validate) ฝั่งเบราว์เซอร์ก่อนเท่าที่ทำได้ (JS, attribute ของ HTML5) แล้วตรวจซ้ำฝั่ง server ถ้าจะลงฐานข้อมูล (p.40)
- ใน [[<form>]] ต้องกำหนด **action** = ปลายทางที่ส่งไป และ **method** = GET หรือ POST (p.42, 45)
- server อ่านค่าโดยใช้ **attribute name** ของ input (ไม่ใช่ id)

**แบบที่ 1: GET** (p.46–48)
> <form action="/form-get" method="GET">
>   <input type="text" name="fname"> <input type="text" name="lname">
> </form>
> router.get("/form-get", (req, res) => {
>   const fname = req.query.fname;          // ค่ามาจาก URL ?fname=John&lname=Doe
>   res.send(\`Form submitted by \${fname} with \${req.method}\`);
> });
- **req.query** เก็บ query parameter หลัง ? ใน URL · ข้อมูลจึงเห็นในแถบ URL

**แบบที่ 2: POST** (p.49–52)
> router.use(express.json());
> router.use(express.urlencoded({ extended: true }));
> router.post("/form-post", (req, res) => {
>   const fname = req.body.fname;           // ค่ามาจาก body ของ request
>   res.send(\`Form submitted by \${fname} with \${req.method}\`);
> });
- POST เก็บข้อมูลใน **message body** จึงต้องมี middleware แปลงก่อน
- [[express.json()]] แปลง body ที่เป็น JSON · [[express.urlencoded()]] แปลง body แบบ urlencoded (จาก form) · ทั้งคู่มาจาก body-parser ซึ่งรวมเข้า Express ตั้งแต่ 4.16
- **req.body** เก็บข้อมูลที่ client ส่งมา
! path ใน route (/form-get) ต้องตรงกับ action และ method ใน route (get/post) ต้องตรงกับ method ใน form ไม่งั้นจะเจอ 404`},

'L11':{file:'web app programing/Lecture11-Node.js-Part-III.pdf',
sum:`
## ★ npm
- [[npm init]] (ถามทีละข้อ) · [[npm init -y]] (ใช้ค่า default) · [[npm install]] (ลงทุกตัวใน package.json) · [[npm install <pkg>]] · [[npm uninstall <pkg>]]

## ★ Environment variable
- คู่ key=value สำหรับ config (PORT, API_KEY, DB_HOST) เก็บ **นอกโค้ด** ในไฟล์ **.env** → ย้ายเครื่องไม่ต้องแก้โค้ด ไม่ hardcode
- [[npm install dotenv]] · [[require("dotenv").config()]] · อ่านด้วย [[process.env.PORT]]

## ★ Cookie vs Session
- **HTTP เป็น stateless**: แต่ละ request ไม่รู้จักกัน cookie ช่วยให้มี state
- **Cookie** เก็บที่ **client** (เบราว์เซอร์) · ใช้ทำ session management, personalization, tracking
- **Session** เก็บที่ **server** · client อ่านไม่ได้ ปลอดภัยกว่า

## ★ Cookie ใน Express
- [[npm install cookie-parser]] · [[router.use(cp())]]
- สร้าง [[res.cookie(name, value)]] · อ่านทั้งหมด [[req.cookies]] · อ่านตัวเดียว [[req.cookies['name'] ]] · ลบ [[res.clearCookie(name)]]
- อายุ: [[{expire: 360000 + Date.now()}]] หรือ [[{maxAge: 360000}]] (ms)
- ไม่มี cookie → [[res.status(401)]]

## ★ Session ใน Express
- [[npm install express-session]] · เก็บใน **MemoryStore** (ไว้ dev ไม่ใช่ production)
- options: **secret** (ใช้ sign session ID) · **resave: false** (บันทึกเมื่อแก้) · **saveUninitialized: true** (สร้างให้ทุกคน)
- ใช้ [[req.session.numviews]] อ่าน/เขียน · เข้าถึงได้จากทุก route

## ★ MySQL + Node
- [[npm install mysql2]] · [[mysql.createConnection({host,user,password,database})]] · [[connection.connect()]]
- [[connection.query(sql, (error, results)=>{...})]] · SELECT ได้ array (results.length) · INSERT ได้ results.affectedRows
- SQL: SELECT, INSERT, UPDATE, DELETE, WHERE, GROUP BY, HAVING, ORDER BY`,
full:`
## บทนี้เรียนอะไร
Node.js Part III: เก็บ config ด้วย environment variable, ทำ cookie กับ session และเชื่อม Node.js กับฐานข้อมูล MySQL (p.3–4)

## ★ คำสั่ง npm (p.9)
- [[npm init]] สร้างโปรเจกต์ใหม่ ถามรายละเอียดทีละข้อ
- [[npm init -y]] สร้างแบบใช้ค่า default ข้ามคำถาม
- [[npm install]] ลงทุก package ที่อยู่ใน package.json (ใช้หลัง clone โปรเจกต์มา)
- [[npm install <package>]] เพิ่ม library ใหม่ เช่น express
- [[npm uninstall <package>]] ลบ package ที่ไม่ใช้แล้ว

## ★ Environment variable
Environment variable คือคู่ **key=value** สำหรับเก็บค่า config เช่น PORT, API_KEY, DB_HOST, DB_NAME โดย **เก็บไว้นอก source code** (p.12)
- ทำไมต้องใช้: รันได้หลายเครื่องหรือบน cloud โดยไม่ต้องแก้โค้ด · ไม่ hardcode ค่าเฉพาะเครื่อง · deploy ที่ไหนก็ได้ · ดูแลง่าย
- เก็บรวมไว้ในไฟล์ **.env** ที่ root ของโปรเจกต์

**ใช้ยังไง** (p.13–14)
> npm install dotenv
> # .env
> PORT=3000
> // app.js
> const dotenv = require("dotenv");
> dotenv.config();                         // โหลดค่าจาก .env เข้า process.env
> app.listen(process.env.PORT, ...);
- **dotenv** เป็น module ที่ไม่มี dependency อื่น โหลดตัวแปรจาก .env เข้า **process.env**

## ★ cookie กับ session มีไว้ทำไม
@img wb11-17 | HTTP เป็น stateless: request แต่ละครั้งไม่เกี่ยวกัน
- **HTTP เป็น stateless** ไม่มีความเชื่อมโยงระหว่าง request สองครั้ง (p.17)
- cookie ทำให้มี stateful session ได้ คือให้หลาย request รู้ว่ามาจากคนเดิม
- เก็บข้อมูลชั่วคราวได้ 2 ที่ (p.16): **Cookie เก็บฝั่ง client** · **Session เก็บฝั่ง server**

## ★ Cookie
Cookie คือข้อมูลชิ้นเล็กที่ server ส่งให้เบราว์เซอร์ เบราว์เซอร์เก็บไว้แล้วส่งกลับมาใน request ครั้งต่อไปไปยัง server เดิม (p.18)
- ใช้บอกว่า request สองอันมาจากเบราว์เซอร์เดียวกัน
- ใช้ทำ **session management** (ล็อกอินค้าง) · **personalization** · **tracking**
- server ส่ง cookie ผ่าน header **Set-Cookie** · เบราว์เซอร์ส่งกลับผ่าน header **Cookie** (p.19)

**ใช้ใน Express** ต้องลง **cookie-parser** = middleware ที่แปลง cookie ที่แนบมากับ request (p.20)
> npm install cookie-parser
> const cp = require("cookie-parser");
> router.use(cp());
> router.get('/setCookie', (req, res) => {
>   res.cookie('cookie#1', 'chocolate-chip-cookie');      // สร้าง cookie
>   res.send('Cookie has been created');
> });
> router.get('/showCookie', (req, res) => res.send(req.cookies));   // อ่านทั้งหมด
> router.get('/restrict', (req, res) => {
>   if (req.cookies['cookie#1']) res.send('allowed');                // อ่านตัวเดียว
>   else res.status(401).end('Error 401: You need to have our secret cookies');
> });
- ดู cookie ที่สร้างได้ใน developer tool ของเบราว์เซอร์ > Application > Cookies (p.22)
- **อายุ cookie** (p.26): [[res.cookie(name,"value",{expire: 360000 + Date.now()})]] หมดหลัง 360000 ms จากตอนตั้ง · [[{maxAge: 360000}]] อยู่ได้ 360000 ms
- **ลบ cookie**: [[res.clearCookie("username")]]
- ตัวอย่าง login/logout (p.27–28): login สร้าง cookie tokenID · หน้า restrict เช็กว่ามี tokenID ไหม · logout เรียก clearCookie
! cookie อ่านได้จากฝั่ง client จึงไม่ควรเก็บของลับ (p.29) ข้อมูลที่ต้องปลอดภัยให้เก็บใน session ฝั่ง server

## ★ Session
Session ใช้เก็บข้อมูลที่ทุกหน้าในเว็บแอปใช้ร่วมกัน **เก็บฝั่ง server** client มองไม่เห็น (p.30)
> npm install express-session
> const session = require('express-session');
> router.use(session({
>   secret: process.env.SESSION_SECRET,   // ใช้ sign session ID
>   resave: false,                        // บันทึกเฉพาะตอนที่ session ถูกแก้
>   saveUninitialized: true,              // สร้าง session ให้ทุกคน แม้ยังไม่ได้ใช้
> }));
> router.get("/pageview", (req, res) => {
>   if (req.session.numviews) req.session.numviews++;
>   else req.session.numviews = 1;          // เข้าครั้งแรก
>   res.send("Session created!!!");
> });
- express-session เก็บ session ใน **MemoryStore** เป็นค่าเริ่มต้น ซึ่งทำไว้สำหรับ debug/พัฒนา **ไม่เหมาะกับ production** (p.31)
- อ่าน/เขียนด้วย [[req.session.ชื่อ]] และเข้าถึงได้จากทุก route ใน server (p.34)

## ★ Node.js + Database
- ใช้ package **mysql2**: [[npm install mysql2]] (p.36)
- relational database = ชุดของ schema, table, query, view ฯลฯ (p.37)
@img wb11-38 | ฐานข้อมูลตัวอย่าง tinycollege: professor, department, student, class, course, enroll
- SQL พื้นฐาน (p.39): **INSERT, SELECT, UPDATE, DELETE, WHERE, GROUP BY, HAVING, ORDER BY**
- ใช้ **MySQL Workbench** จัดการ MySQL server · สร้าง user ที่ host localhost แล้วให้สิทธิ์ (privilege) ที่ Server > Users and Privileges (p.40–44)

**เชื่อมต่อ** (p.46)
> const mysql = require('mysql2');
> var connection = mysql.createConnection({
>   host: process.env.MYSQL_HOST,
>   user: process.env.MYSQL_USERNAME,
>   password: process.env.MYSQL_PASSWORD,
>   database: process.env.MYSQL_DATABASE
> });
> connection.connect(function(err){
>   if (err) throw err;
>   console.log(\`Connected DB: \${process.env.MYSQL_DATABASE}\`);
> });

**SELECT** (p.47–48)
> router.get("/cis-courses", (req, res) => {
>   let sql = \`SELECT course_code, course_name FROM Course WHERE dept_code='CIS'\`;
>   connection.query(sql, function (error, results) {
>     if (error) throw error;
>     console.log(\`\${results.length} rows returned\`);
>     return res.send(results);            // ส่งกลับเป็น JSON
>   });
> });

**INSERT** (p.49)
> let sql = \`INSERT INTO Course VALUES('CIS-223','Introduction to Web Development',3,'CIS')\`;
> connection.query(sql, function (error, results) {
>   console.log(\`\${results.affectedRows} record inserted\`);
>   return res.redirect("/cis-courses");     // เด้งกลับไปหน้ารายการ
> });
- ตัวอย่างในสไลด์ใช้ GET เพื่อความง่าย แต่ปกติการเพิ่มข้อมูลควรใช้ **POST**
- mysql2 รองรับ Promise API และ async/await ด้วย (p.50)`},

'L12':{file:'web app programing/Lecture12-Web_Services.pdf',
sum:`
## ★ Tier architecture
- 3 layer: **resource management (DB)** · **application logic** · **presentation (UI)** · แยกเครื่องเรียกว่า tier
- **1-tier** ทุกอย่างเครื่องเดียว (mainframe) scale ยาก · **2-tier** = client-server · **3-tier** แต่ละ layer แยก = front-end, middleware, back-end · **N-tier** = distributed เพิ่ม app server หลายตัว

## ★ HTTP
- ง่าย อ่านออก · ขยายได้ · **stateless แต่ไม่ sessionless** · ใช้ MIME type บอกชนิดเอกสาร
- **Request** = request line (method path version) + headers (Host, User-Agent, Accept, Content-Type, Authorization) + body
- **Response** = status line (version, code, text) + headers (Content-Type, Date, Server, Content-Length) + body
- status: **200 OK · 404 Not Found · 500 Internal Server Error** (+ 401 Unauthorized, 400 Bad Request ในโค้ด)

## ★ XML
- tag ไม่กำหนดล่วงหน้า · ใช้แลกเปลี่ยน/เก็บข้อมูล · ไม่ได้ทำเพื่อเบราว์เซอร์ · โครงสร้างเป็น tree มี root · XML Schema กำหนด data type

## ★ Cookie / LocalStorage / sessionStorage
- Cookie ~**4KB** · มีวันหมดอายุ · ส่งไปกับทุก request · server อ่านได้
- LocalStorage ~**5MB**/domain · key/value เป็น **string** · อยู่จนกว่าจะลบ · ไม่ถูกส่งไป server · JS ฝั่ง client เท่านั้น
- sessionStorage อยู่แค่ **แท็บปัจจุบัน** · refresh ยังอยู่

## ★ JSON
- serialisation (stringify) / deserialisation (parse) · **JSON เป็น string** · ชื่อ property ต้องมี **"..."**
- type: number, string, boolean, array, object, null
- [[JSON.stringify(obj)]] object→JSON · [[JSON.parse(str)]] JSON→object

## ★ Web Service & REST
- WS = ระบบให้ **เครื่องคุยกับเครื่อง** ผ่าน network (W3C) · encoding: XML (SOAP) / JSON · **WS ทุกตัวเป็น API แต่ API ไม่ใช่ WS ทุกตัว** · WS ต้องใช้ network
- REST เป็น **architecture** ไม่ใช่ protocol/มาตรฐาน · ใช้ HTTP, URL, JSON/XML, MIME
- 6 constraints: **Client/Server · Stateless · Cacheable · Uniform Interface · Layered System · Code-On-Demand (optional)**
- uniform interface: identify resource (URI, **คำนาม**) · representation · self-descriptive · **HATEOAS**
- method: GET อ่าน · POST สร้าง · PUT แก้ (ทั้งก้อน) · PATCH แก้บางส่วน · DELETE ลบ · **PUT idempotent, POST ไม่**

## ★ เรียก WS ด้วย JS
- **XMLHttpRequest**: open(method,url) → send(body) · onload/onerror/onprogress · status, statusText, response · readyState 0–4 (4 = DONE)
- **fetch(url,[options])** คืน **Promise** · response.ok = status 200–299 · body ใช้ response.json()/text()`,
full:`
## บทนี้เรียนอะไร
อธิบายแนวคิด JSON, Web Services และเรียก Web Service ด้วย JavaScript ได้ (p.2) บทยาว เริ่มจากสถาปัตยกรรมระบบ แล้วไป HTTP, XML, ที่เก็บข้อมูลฝั่ง client, JSON, Web Service/REST และจบที่ XHR กับ fetch

## ★ ก่อนมีเว็บ: tier architecture
ระบบสารสนเทศมี 3 layer: **Resource management (database)** · **Application logic / Business** · **Presentation (UI)** ถ้าแยกไปอยู่คนละเครื่องเรียกว่า **tier** (p.5)
- **1-Tier**: ทั้ง 3 layer อยู่เครื่องเดียว เช่น dumb terminal กับ mainframe · ผูกกันแน่น scale และย้ายยาก (p.6)
- **2-Tier = Client-Server**: presentation อยู่ฝั่ง client · data อยู่ฝั่ง server · application logic อยู่ฝั่งไหนก็ได้ (p.7)
@img wb12-8 | 3-tier: client, application server, database server แยกกัน
- **3-Tier**: แต่ละ layer แทบอิสระและอยู่คนละ tier · บางทีเรียก **front-end (GUI), middleware, back-end** (p.8)
@img wb12-9 | N-tier: เพิ่ม application server หลายตัวเพื่อกระจาย business logic
- **N-Tier = distributed application**: คล้าย 3-tier แต่มี application server หลายตัวแยกเป็น tier ของตัวเอง (p.9)

## ★ HTTP
@img wb12-14 | เอกสารหนึ่งหน้าประกอบจากหลาย request: HTML, รูป, วิดีโอ, โฆษณา จากหลาย server
- HTTP ออกแบบมาเพื่อแลกเปลี่ยนเอกสาร คล้ายอีเมล (ใช้ header แบบ RFC 822 และ MIME type) · เป็นพื้นฐานของการแลกเปลี่ยนข้อมูลบนเว็บ (p.13)
- **MIME type** บอก client ว่าเอกสารที่ส่งมาเป็นชนิดไหน
- คุณสมบัติ (p.16): **ง่ายและคนอ่านออก** · **ขยายได้** · **stateless แต่ไม่ sessionless** (ใช้ cookie ทำ session ได้)

**HTTP Request** มี 3 ส่วน (p.17–23)
@img wb12-23 | request line · request headers · request body
- **Request line**: method (GET, POST, PUT, DELETE) + path (URI/URL) + version (HTTP/1.1, HTTP/2.0) เช่น [[GET / HTTP/1.1]]
- **Request headers**: **Host** (โดเมน/IP ปลายทาง) · **User-Agent** (เบราว์เซอร์/OS ที่ส่ง) · **Accept** (ชนิดข้อมูลที่ client รับได้ เช่น application/json, text/html, image/png) · **Content-Type** (ชนิดข้อมูลใน body ที่ส่งไป) · **Authorization** (token/credential)
- **Request body**: ข้อมูลที่ส่งไป ใช้กับ POST, PUT, DELETE · รูปแบบตาม Content-Type

**HTTP Response** มี 3 ส่วน (p.24–29)
@img wb12-29 | status line · response headers · response body
- **Status line**: version + status code + status text เช่น [[HTTP/1.1 200 OK]]
- status code: **200 OK** (สำเร็จ) · **404 Not Found** (ไม่พบ resource) · **500 Internal Server Error** (server ผิดพลาด) · ในโค้ดบทอื่นมี 400 (ข้อมูลไม่ครบ) และ 401 (ไม่ได้รับอนุญาต)
- **Response headers**: **Content-Type** (ชนิดของ body) · **Date** · **Server** (ซอฟต์แวร์ server) · **Content-Length** (ขนาด body เป็น byte)
- **Response body**: HTML, JSON, XML, text ฯลฯ ตาม Content-Type

## ★ HTML กับ XML
- HTML เป็น markup บอกว่าเอกสาร **แสดงผลยังไง** สำหรับคนอ่าน · บอกความหมาย (semantics) ของเนื้อหาไม่ได้ จึงมี XML (p.32–33)
- **XML** (p.34): tag ไม่ได้กำหนดไว้ล่วงหน้า · ใช้กำหนดโครงสร้างข้อมูลเพื่อ **แลกเปลี่ยนและเก็บข้อมูล** · XML Schema รองรับ data type · **ไม่ได้ทำมาให้เบราว์เซอร์แสดง** · โปรแกรมอ่านได้อัตโนมัติ · ใช้ serialize ข้อมูลตอนเรียก service ข้ามอินเทอร์เน็ต
> <?xml version="1.0" encoding="ISO-8859-1"?>   <!-- declaration -->
> <note>                                         <!-- root element -->
>   <to>Wud</to> <from>Bell</from>               <!-- child elements -->
> </note>
- เอกสาร XML เป็น **tree** เริ่มที่ root แตกไปถึง leaves (p.35)

## ★ Cookie, LocalStorage, sessionStorage
**Cookie** (p.38–40): ข้อมูลเล็กมากที่ได้จาก web server เบราว์เซอร์เก็บไว้ · ส่งไปกับ request ไปยัง server เดิม · เป็นคู่ key/value · ใช้คงสถานะข้ามหน้า เช่นตะกร้าสินค้า · **จำกัด ~4KB** · **มีวันหมดอายุ** · ใช้ทำ session management, personalization, tracking

**LocalStorage** (p.41): อย่างน้อย **5MB ต่อ domain** · เว็บใน domain เดียวกันใช้ร่วมกัน · server แก้ผ่าน HTTP header ไม่ได้ · เก็บเป็น key/value และ **ทั้ง key และ value ต้องเป็น string**
@img wb12-42 | ตารางเทียบ cookie กับ LocalStorage
- ความจุ: cookie ~4KB · LocalStorage ~5MB
- ใครเข้าถึง: cookie ทั้ง client (JS) และ server (HTTP header) · LocalStorage ฝั่ง client (JS) เท่านั้น
- หมดอายุ: cookie ตั้งวันหมดอายุได้ · LocalStorage อยู่จนผู้ใช้หรือโปรแกรมลบ
- การส่ง: cookie **ถูกแนบไปกับทุก HTTP request** ไป domain เดิม · LocalStorage **ไม่ถูกส่งอัตโนมัติ**

**sessionStorage** (p.44): เหมือน LocalStorage แต่ **อยู่แค่ในแท็บปัจจุบัน** · refresh หน้ายังอยู่ (ปิดแท็บหาย)

## ★ JSON
- โปรแกรมส่วนใหญ่เก็บข้อมูลเป็น object แต่ LocalStorage รับแค่ string จึงต้องแปลง object เป็น string โดยเก็บโครงสร้างไว้ครบ (p.46)
- แปลง object → string เรียก **serialisation / stringifying** · แปลงกลับเรียก **deserialisation / parsing** (p.47)
- **JSON (JavaScript Object Notation)** มาจาก object literal ของ JS ต่างกันที่ (p.48): **JSON เป็น string** · ไม่รองรับ property แบบเมธอด · **ชื่อ property ต้องอยู่ในเครื่องหมายคำพูด**
- ชนิดข้อมูลใน JSON (p.49): **number, string, boolean, array, object, null**
> // object literal ของ JS          // JSON
> { firstName: "Wudhichart" }       { "firstName": "Wudhichart" }
> { "people": [ {"firstName":"A"}, {"firstName":"B"} ] }   // JSON array
- [[JSON.stringify(object)]] object → JSON · [[JSON.parse(json)]] JSON → object (p.54)

## ★ Web Service
"Web service คือระบบซอฟต์แวร์ที่ออกแบบให้ **เครื่องกับเครื่องทำงานร่วมกันได้ผ่าน network**" (W3C) (p.56)
- request และ response เข้ารหัสในรูปที่โปรแกรมอ่านง่าย ที่ใช้มากคือ **XML (SOAP หรือ POX)** และ **JSON**
- มี 2 แบบหลัก: **SOAP** กับ **RESTful web services**
- สร้างบน (p.57): **SOAP** (Simple Object Access Protocol) · **WSDL** (Web Services Description Language) · **HTTP** · **REST**
- **WS vs API** (p.58): WS ใช้ให้เครื่องคุยกันผ่าน network · API คือ interface ระหว่าง 2 แอป · **WS ทุกตัวเป็น API แต่ API ไม่ได้เป็น WS ทุกตัว** · **WS ต้องมี network แต่ API ไม่จำเป็น**

## ★ REST
**REST (REpresentational State Transfer) เป็น architecture** ไม่ใช่เทคโนโลยี ไม่ใช่มาตรฐาน ไม่ใช่ protocol · ใช้มาตรฐานที่มีอยู่: HTTP, URL, XML/HTML/JSON, MIME type (p.60)

**6 REST constraints** (p.61–76)
- **Client/Server**: แยก UI ของ client ออกจากการเก็บข้อมูลของ server ให้พัฒนาแยกกันได้ · UI ย้ายแพลตฟอร์มง่าย · server ง่ายขึ้น scale ได้
- **Stateless**: server ไม่จำอะไรของ request ก่อนหน้า ทุก request ต้องมีข้อมูลครบในตัว · ไม่มี session ไม่มี history · scale และเชื่อถือได้ดีขึ้น
- **Cacheable**: response ต้องบอกว่า cache ได้ไหม · ถ้าได้ client ใช้ซ้ำได้ เร็วขึ้น server ภาระลด · เสี่ยงได้ข้อมูลเก่า (stale)
- **Uniform interface**: resource หนึ่งมี URI เดียว · เข้าถึงด้วย method มาตรฐาน GET, POST, PUT, DELETE · ระบบเรียบง่ายขึ้นแต่ประสิทธิภาพลดลงเพราะส่งข้อมูลรูปแบบมาตรฐาน
- **Layered system**: วาง API เป็นชั้น ๆ ได้ client ไม่รู้ว่าคุยกับ server ปลายทางหรือตัวกลาง · ช่วยทำ load balancing
- **Code on demand** (**optional**): server ส่งโค้ด (script) ให้ client ดาวน์โหลดไปรันได้

**หลักของ uniform interface 4 ข้อ** (p.67–74)
- **Identifying the resource**: ทุก resource มี URI เฉพาะ · ใช้ **คำนามไม่ใช่คำกริยา** · เช่น googleapis.com/customsearch/v1 = เจ้าของ / ชื่อ API / version
- **Resource representation**: resource หนึ่งแสดงได้หลายแบบ (HTML, XML, JSON, TXT) · client เลือกผ่าน header Accept
- **Self-descriptive messages**: message มีข้อมูลพอให้รู้วิธีจัดการ เช่น status code, Host, Content-Type
@img wb12-74 | HATEOAS: response มีลิงก์ (href) ให้ไปต่อ resource อื่น
- **HATEOAS**: ใช้ hypertext (ลิงก์ใน response) นำทางผ่าน API

**REST methods** (p.71)
- **GET** อ่าน resource · **POST** สร้าง (บางทีใช้แก้) · **PUT** แก้ (บางทีใช้สร้าง) · **PATCH** แก้บางส่วน · **DELETE** ลบ
- **PUT idempotent แต่ POST ไม่** (ส่ง PUT ซ้ำผลเหมือนเดิม · POST ซ้ำได้ของใหม่เพิ่ม)
- ใช้ **PUT** เมื่อ **client** เป็นคนกำหนด URI ของ resource ใหม่ · ใช้ **POST** เมื่อ **server** เป็นคนกำหนด

## ★ เรียก Web Service ด้วย JavaScript
มี 2 วิธี: **XMLHttpRequest (XHR)** กับ **fetch** (p.78)

**XMLHttpRequest** เป็น object ในเบราว์เซอร์ ปัจจุบันใช้เพื่อรองรับโค้ดเก่าและเบราว์เซอร์เก่า (p.79–85)
> let request = new XMLHttpRequest();
> request.open("GET", url);        // open(method, URL, [async, user, password])
> request.responseType = "json";    // "", text, arraybuffer, blob, document, json
> request.onload = () => console.log(request.status, request.response);
> request.send();                   // send([body]) GET ไม่มี body
- event: **load** (เสร็จแล้ว แม้ status 400/500) · **error** (ส่งไม่ได้) · **progress** (กำลังดาวน์โหลด) → ใช้ onload, onerror, onprogress
- property: **status** (ตัวเลข 200, 404) · **statusText** (OK, Not Found) · **response** (body)
- **readyState**: 0 UNSENT · 1 OPENED · 2 HEADERS_RECEIVED · 3 LOADING · **4 DONE** · ดักการเปลี่ยนด้วย onreadystatechange

**fetch** วิธีสมัยใหม่ **คืนค่าเป็น Promise** (p.86–89)
> fetch(url)                          // fetch(url, [options]) เช่น method, headers
>   .then(res => res.json())          // ขั้น 2: อ่าน body เป็น JSON
>   .then(data => console.log(data))
>   .catch(err => console.log(err));
- ขั้นที่ 1: promise resolve เป็น **Response** ทันทีที่ได้ header · เช็ก **status** และ **ok** (true เมื่อ status 200–299) · promise reject เมื่อส่ง request ไม่ได้เลย
- ขั้นที่ 2: อ่าน body ด้วย response.text(), **response.json()**, formData(), blob(), arrayBuffer()`},

'L13':{file:'web app programing/Lecture13-Web_Services_with_Node.js.pdf',
sum:`
## ★ สร้าง REST WS ด้วย Node + MySQL
- package: **dotenv, express, mysql2, nodemon**
- CRUD ↔ SQL ↔ RESTful: **Create = INSERT = POST** · **Read = SELECT = GET** · **Update = UPDATE = PUT** · **Delete = DELETE = DELETE**
- POST /student · PUT /student · DELETE /student · GET /student/:id ([[req.params.id]]) · GET /students
- [[dbConn.query("INSERT INTO student SET ?", student, cb)]] · ข้อมูลไม่ครบ → [[res.status(400)]]
- ผลลัพธ์ทุกอันเป็น **JSON** { error, data, message }

## ★ Postman
- โปรแกรมทดสอบ API: เลือก method ใส่ URL ใส่ body (JSON) แล้ว Send

## ★ เรียก WS จากหน้าเว็บ
- [[async function callStudentWS(url, method, sentData)]] ใช้ [[await fetch(url,{method:'GET'})]] แล้ว [[await response.json()]]

## ★ CORS
- **same-origin policy**: script เข้าถึงข้อมูลได้เฉพาะหน้าที่ **origin เดียวกัน**
- ต่าง origin = ต่าง **domain / subdomain / port / protocol**
- [[npm install cors]] · [[app.use(cors())]] เปิดทุก route · [[app.get('/x', cors(), ...)]] เปิด route เดียว
- [[cors({origin:'http://localhost:3100', methods:'GET,POST,PUT,DELETE'})]] · origin ใส่ array ได้
- ไม่ใช้ package: [[res.header("Access-Control-Allow-Origin", ...)]]

## ★ Token-based auth + JWT
- flow: login → auth service → token generator → ได้ access token → เก็บใน LocalStorage/sessionStorage/Cookie → ส่ง header **Authorization: Bearer <token>** → WS ตรวจ → success/deny
- **JWT** (RFC 7519) = **Header . Payload . Signature** ([[xxxxx.yyyyy.zzzzz]])
- header: type (JWT) + algorithm (HS256, RS256, HS384) · payload: claims (registered: **iss, exp, sub, aud, iat** · public · private) · signature: header + payload + secret + algorithm
- package **jsonwebtoken**: [[jwt.sign(payload, secret, {expiresIn:"1h"})]] · [[jwt.verify(token, secret)]]
- middleware auth.js: [[req.headers.authorization.split(" ")[1] ]] → verify → [[next()]] หรือ **401**

## ★ เรียก WS จาก Node: Axios
- [[npm install axios]] · ใช้ได้ทั้ง browser และ Node · แปลง JSON อัตโนมัติ · มี timeout, ยกเลิก request, ป้องกัน CSRF
- [[axios.get(url,{params, responseType:"json"}).then(res=>res.data)]] · get/delete(url,config) · post/put/patch(url,data,config)

## ★ Debug
- VSCode: Run and Debug → create **launch.json** → ตั้ง "program" → ใส่ breakpoint`,
full:`
## บทนี้เรียนอะไร
สร้าง Web Service ด้วย Node.js, อธิบาย CORS, อธิบาย JWT และทดสอบ Web Service ได้ (p.2)
@img wb13-3 | REST API: client ส่ง HTTP method + URL ไปที่ server ได้ JSON กลับมา

## ★ หลัก REST ที่สไลด์สรุป (p.5)
- ให้ทุกอย่างมี ID · ลิงก์ของถึงกัน · ใช้ method มาตรฐาน · resource มีได้หลาย representation · สื่อสารแบบ stateless

## ★ สร้าง Student Web Service (p.8–26)
@img wb13-9 | หน้าเว็บส่ง GET/POST/PUT/DELETE ไปที่ studentservices.js ได้ JSON กลับมา
ขั้นตอน: สร้าง database และ table → ลง package **dotenv, express, mysql2, nodemon** → สร้าง .env → เขียน studentservices.js (ต่อ DB + CRUD) → ทำ studentform.html ให้ผู้ใช้กด

**.env** (p.13)
> DB_user = "itcs212"
> DB_pass = "itcs212"
> DB_name = "itcs212"
> host = "localhost"

**เชื่อม DB** (p.15)
> let dbConn = mysql.createConnection({
>   host: process.env.host, user: process.env.DB_user,
>   password: process.env.DB_pass, database: process.env.DB_name,
> });

@img wb13-14 | ตาราง CRUD เทียบ SQL และ HTTP method
- **Create** = INSERT = **POST**
- **Read** = SELECT = **GET**
- **Update** = UPDATE = **PUT** (บางทีใช้ POST/PATCH)
- **Delete** = DELETE = **DELETE**

**Insert: POST /student** (p.16–17) body เป็น JSON [[{ "student": { "STU_ID": 99998, "STU_FNAME": "...", ... } }]]
> route.post('/student', function (req, res) {
>   let student = req.body.student;
>   if (!student) return res.status(400).send({ error: true, message: 'Please provide student information' });
>   dbConn.query("INSERT INTO student SET ? ", student, function (error, results) {
>     if (error) throw error;
>     return res.send({ error: false, data: results.affectedRows, message: 'New student has been created successfully.' });
>   });
> });

**Update: PUT /student** (p.18–19) ใช้ [["UPDATE student SET ? WHERE STU_ID = ?", [student, student_id] ]]

**Delete: DELETE /student** (p.20–21) body [[{ "student_id": 99998 }]] → [['DELETE FROM student WHERE STU_ID = ?']]

**Select ตัวเดียว: GET /student/:id** (p.22–23)
> route.get('/student/:id', function (req, res) {
>   let student_id = req.params.id;          // ค่าจาก URL เช่น /student/4
>   dbConn.query('SELECT * FROM student where STU_ID=?', student_id, function (error, results) {
>     return res.send({ error: false, data: results[0], message: 'Student retrieved' });
>   });
> });

**Select ทั้งหมด: GET /students** (p.24–25) → [[data: results]] เป็น array
- ทุก output ของ studentservices.js เป็น **JSON** (p.26)
! สามตัวนี้คนชอบสลับกัน: **req.params** = ค่าใน path (/student/:id) · **req.query** = ค่าหลัง ? · **req.body** = ข้อมูลใน body (POST/PUT/DELETE)
- [[?]] ใน SQL เป็น placeholder ให้ mysql2 ใส่ค่าให้ (ปลอดภัยกว่าต่อ string เอง)

## ★ ทดสอบด้วย Postman (p.27–31)
@img wb13-30 | Postman: เลือก method (GET, POST, PUT, DELETE...) ใส่ URL แล้วกด Send
- Postman คือแพลตฟอร์มช่วยพัฒนาและทดสอบ API · สร้าง request เลือก method ใส่ URL ใส่ body (raw JSON) แล้วส่ง ดูผลที่ได้

## ★ หน้าเว็บเรียก WS (p.35–36)
> async function callStudentWS(url, method, sentData = {}) {
>   let data;
>   if (method == "select") {
>     let response = await fetch(url, { method: 'GET' });
>     data = await response.json();
>   }
>   return data;
> }
> selectBtnRef.addEventListener("click", () => {
>   callStudentWS("http://localhost:3000/student/" + STU_ID, "select")
>     .then((data) => { STU_FNAMETxtRef.value = data.data.STU_FNAME; });
> });

## ★ CORS (Cross-Origin Resource Sharing)
@img wb13-39 | same-origin policy
- **Same-origin policy**: script ในหน้าเว็บเข้าถึงข้อมูลของอีกหน้าได้ **ก็ต่อเมื่อ origin (domain) เดียวกัน** (p.39)
- **CORS** คือกลไกที่ยอมให้ขอ resource จาก domain อื่นได้ (p.40)
- request ข้าม origin จะล้มถ้าต่างกันที่: **domain · subdomain · port · protocol**
> npm install --save cors
> var cors = require('cors');
> app.use(cors());                               // เปิด CORS ทุก route
> app.get('/student/:id', cors(), (req, res) => {...});   // เปิดเฉพาะ route นี้
> let corsOptions = { origin: 'http://localhost:3100', methods: 'GET,POST,PUT,DELETE' };
> app.use(cors(corsOptions));                    // จำกัด origin และ method
> // origin เป็น array ได้: ['http://localhost:3100', 'http://localhost:3200']
> res.header("Access-Control-Allow-Origin", "http://localhost:3200");   // ตั้ง header เองไม่ใช้ package
> res.header("Access-Control-Allow-Methods", "GET");
! หน้าเว็บที่ localhost:5500 เรียก API ที่ localhost:3000 จะติด CORS เพราะ port ไม่เหมือนกัน นับเป็นคนละ origin

## ★ Token-Based Authentication (p.47–48)
@img wb13-48 | 8 ขั้นของการยืนยันตัวตนด้วย token
- **1** ผู้ใช้ login ส่ง username/password · **2** authentication service ตรวจ · **3** token generator สร้าง token · **4** ส่ง access token กลับ
- **5** client เก็บ token ไว้ใน **LocalStorage, sessionStorage หรือ Cookies**
- **6** ส่ง request พร้อม header **Authorization: Bearer <token>** · **7** web service ตรวจ token · **8** ตอบ success หรือ deny

## ★ JWT (JSON Web Token)
JWT คือ JSON object ตามมาตรฐานเปิด **RFC 7519** สำหรับส่งข้อมูลระหว่างสองฝ่ายอย่างปลอดภัย · ใช้ทำ **authorization** และ **information exchange** (p.50)
@img wb13-51 | JWT มี 3 ส่วนคั่นด้วยจุด
- โครงสร้าง **Header.Payload.Signature** หน้าตา [[xxxxx.yyyyy.zzzzz]] (p.51)
- **Header** = ชนิด token (JWT) + อัลกอริทึม sign เช่น **HS256**, RS256, HS384 (p.52)
- **Payload** = **claims** (ข้อมูลเกี่ยวกับผู้ใช้) 3 แบบ: **registered** (iss = issuer, exp = expiration, sub = subject, aud = audience, iat = issued at) · **public** (ควรลงทะเบียนใน IANA กันชื่อชน) · **private** (ตกลงกันเองระหว่างสองฝ่าย)
- **Signature** = เอา header ที่ encode + payload ที่ encode + secret + อัลกอริทึมใน header มา sign (p.53)

**package jsonwebtoken** (p.54–57)
- [[sign(payload, secretOrPrivateKey, [options, callback])]] สร้าง token · options: algorithm (default HS256), **expiresIn** (เช่น 60, "2 days", "10h", "7d"), audience, issuer
- [[verify(token, secretOrPublicKey, [options, callback])]] ตรวจ token · options: algorithms, audience, issuer, ignoreExpiration
- ติดตั้ง [[npm install --save jsonwebtoken]] · เก็บ SECRET ใน .env

**สร้าง token ตอน login** (p.59)
> router.post("/signin", (req, res) => {
>   let user = req.body;
>   let jwtToken = jwt.sign(
>     { email: user.user.email, userid: user.user.userid.toString() },   // payload
>     process.env.SECRET,                                               // secret
>     { expiresIn: "1h" });                                             // option
>   res.status(200).json({ token: jwtToken, message: user });
> });

**middleware ตรวจ token (auth.js)** (p.60–61)
> module.exports = (req, res, next) => {
>   try {
>     const token = req.headers.authorization.split(" ")[1];   // ตัดคำว่า Bearer ออก
>     var decoded = jwt.verify(token, process.env.SECRET);
>     next();                                                  // ผ่าน ไปทำ route ต่อ
>   } catch (error) {
>     res.status(401).json({ error: true, message: "Authentication failed!" });
>   }
> };
> router.get('/students', authorize, function (req, res) {...});   // ใส่ middleware ไว้หน้า handler

**ฝั่งหน้าเว็บส่ง token** (p.62–65)
> fetch(url, { method: 'POST', headers: { 'Accept': 'application/json', 'Content-Type': 'application/json' },
>              body: JSON.stringify(sentData) });                 // login
> fetch(url, { method: 'GET', headers: { 'Authorization': 'Bearer ' + token } });   // เรียกข้อมูล

## ★ Node เรียก RESTful WS อื่น: Axios (p.68–78)
- package ที่ใช้ได้: http, request, needle, **axios**, superagent, got, node-fetch · ในวิชาใช้ **Axios**: [[npm install axios]]
- **ข้อดีของ Axios**: ใช้ได้ทั้ง **browser และ Node.js** · รองรับเบราว์เซอร์เก่า · ยกเลิก request ได้ · ตั้ง timeout ได้ · มี **CSRF protection** · ติดตาม upload progress · **แปลง JSON อัตโนมัติ**
- เมธอด: [[axios.get(url[, config])]] [[axios.delete(url[, config])]] [[axios.post(url[, data[, config]])]] [[axios.put(url[, data[, config]])]] [[axios.patch(url[, data[, config]])]] หรือ [[axios(config)]] กำหนด url, method, params, data เอง
> const axios = require("axios").default;
> let params = { number: 20, query: "pizza", apiKey: API_key };
> axios.get("https://api.spoonacular.com/recipes/complexSearch?", { params, responseType: "json" })
>   .then((res) => console.log(res.data.results.length))
>   .catch((err) => console.log(err));

## ★ Debug ใน VSCode (p.80–82)
- เพิ่มโฟลเดอร์โปรเจกต์เข้า workspace → เมนู Run and Debug → **create a launch.json file** → เลือก Node.js → แก้ "program" เป็นไฟล์ที่จะ debug เช่น server.js → ใส่ breakpoint → เริ่ม debug`},

'L14':{file:'web app programing/Lecture14-Introduction_to_React1.pdf',
sum:`
## ★ React คืออะไร
- **JavaScript framework สำหรับสร้าง UI** · open-source · ใช้ **Virtual DOM** · อัปเดตเฉพาะส่วนที่เปลี่ยน
- สร้างโปรเจกต์: [[npm create vite@latest myapp -- --template react-swc]] → [[npm install]] → [[npm run dev]]
- **SWC** = Speedy Web Compiler เขียนด้วย Rust · ไฟล์: index.html ← main.jsx (render) ← App.jsx (component)

## ★ 3 aspects
- **Virtual DOM**: สำเนา DOM ในหน่วยความจำ แก้เร็วกว่าเพราะไม่วาดจอ · ขั้นตอน: state/props เปลี่ยน → re-render → เทียบ (**diffing**) → หาความต่าง → **reconciliation** (สร้าง/ลบ/แก้ element จริง)
- **Data binding แบบ one-way**: ข้อมูลไหลจาก parent → child · คาดเดาได้ (Action → Dispatcher → Store → View)
- **Server-side rendering**: pre-render ที่ server · โหลดหน้าแรกเร็ว · ดีกับเครื่องสเปกต่ำ

## ★ JSX
- **JavaScript XML** เขียน HTML ใน JS · ใส่ expression ใน **{ }**
- เทียบเท่า [[React.createElement(type, props, children)]]
- [[ReactDOM.createRoot(document.getElementById('root')).render(<App />)]] · **StrictMode** ตรวจเพิ่มตอน dev

## ★ Component & Props
- ทุกอย่างคือ component · แบบ **function** (รับ props คืน element) หรือ **class** (extends React.Component + render())
- **props อ่านอย่างเดียว (read-only)** ส่งจาก parent → child · [[<Hello name="Wud" />]] → [[props.name]] / [[this.props.name]]

## ★ State & Lifecycle
- **state** = ข้อมูลที่อัปเดตได้ของ component (stateful) · ตั้งใน constructor [[this.state = {...}]] · แก้ด้วย [[this.setState()]] เท่านั้น
- **Lifting state up**: เก็บ state ไว้ที่ parent แล้วส่งลง child ทาง props (เช่น Board เก็บ squares)
- 4 phase: **Initial → Mounting → Updating → Unmounting**
- [[componentDidMount()]] หลัง render ครั้งแรก · [[componentDidUpdate()]] หลังอัปเดต · [[componentWillUnmount()]] ก่อนถูกลบ (เช่น clearInterval)

## ★ Event
- ชื่อแบบ **camelCase** (onClick) · ส่ง **ฟังก์ชัน** ไม่ใช่ string · กันค่าเริ่มต้นด้วย [[e.preventDefault()]] (return false ไม่ได้) · e = synthetic event
- class: ต้อง **bind this** ([[this.handleClick = this.handleClick.bind(this)]]) หรือใช้ class field arrow function

## ★ Lists & Keys / Forms
- [[array.map(x => <li key={...}>{x}</li>)]] · **key** = id เฉพาะ ช่วยรู้ว่า item ไหนเปลี่ยน/เพิ่ม/ลบ · ใส่ที่ map()
- **controlled component**: ค่า input มาจาก state + onChange เรียก setState · textarea และ select ใช้ attribute **value**
- หลาย input: ใส่ **name** แล้ว [[this.setState({[e.target.name]: e.target.value})]]`,
full:`
## บทนี้เรียนอะไร
อธิบายแนวคิดของ React และสร้างเว็บแอปพื้นฐานด้วย React (p.2) เริ่มจากทำเกม Tic Tac Toe แล้วค่อยอธิบายทีละหัวข้อ: JSX, components/props, state/lifecycle, event, lists/keys, forms (p.31)

## ★ เริ่มโปรเจกต์ React (p.7–9, 45–48)
> npm create vite@latest mytictactoe -- --template react-swc   # สร้างโปรเจกต์ด้วย Vite
> npm install                                                  # ลง package ทั้งหมด
> npm run dev                                                  # รันดูผล
- **SWC (Speedy Web Compiler)** เป็นคอมไพเลอร์เร็วที่เขียนด้วย **Rust** ใช้แปลงและรวมไฟล์ JS/TS (p.8)
- React ใช้ใน HTML ตรง ๆ ได้ แต่ production นิยมใช้ผ่าน npm + Node.js (p.45)
@img wb14-46 | npm run dev → index.html ← main.jsx (render) ← เรียก App.jsx (component)
> const root = ReactDOM.createRoot(document.getElementById('root'));   // สร้าง root จาก container
> root.render(<React.StrictMode><App /></React.StrictMode>);
- **StrictMode** ตรวจเพิ่มเฉพาะตอน development ช่วยหาบั๊กเร็ว (p.48)

## ★ ตัวอย่าง Tic Tac Toe (p.3–30)
@img wb14-11 | เกมมี 3 component: Game → Board → Square (ปุ่ม)
- React สร้าง UI ซับซ้อนจากชิ้นเล็กที่เรียกว่า **component** · component รับพารามิเตอร์เรียกว่า **props** · แสดงผลผ่านเมธอด **render** ซึ่งคืน React element · เขียนด้วยไวยากรณ์ **JSX** (p.10)
- **ส่งข้อมูลด้วย props** (p.12): Board ส่ง [[<Square value={i} />]] → Square แสดง [[{this.props.value}]]
- **state** (p.14–15): component จำค่าได้ด้วย [[this.state = { value: null }]] ใน constructor และเปลี่ยนด้วย [[this.setState({ value: "X" })]]
- **Lifting state up** (p.17–22): ถ้าลูกหลายตัวต้องใช้ข้อมูลร่วมกัน ให้ย้าย state ไปไว้ที่ parent แล้วส่งลงมาทาง props · Board เก็บ [[squares: Array(9).fill(null)]] แล้วส่ง [[value={this.state.squares[i]}]] กับ [[onClick={() => this.handleClick(i)}]] ให้ Square
- state เป็น **private** ของ component ลูกแก้ state ของพ่อตรง ๆ ไม่ได้ จึงต้องส่งฟังก์ชันลงไปให้เรียก (p.20)
> handleClick(i) {
>   const squares = this.state.squares.slice();   // copy array ก่อน (ไม่แก้ของเดิม)
>   if (findWinner(squares) || squares[i]) return; // มีผู้ชนะแล้วหรือช่องไม่ว่าง → ไม่ทำ
>   squares[i] = this.state.xIsNext ? "X" : "O";
>   this.setState({ squares: squares, xIsNext: !this.state.xIsNext });
> }
- **Function component** (p.23–24): component ที่ไม่ต้องมี constructor/state เขียนเป็นฟังก์ชันได้ [[function Square(props){ return <button onClick={props.onClick}>{props.value}</button>; }]]
- findWinner (p.28): เช็ก 8 แถวชนะ [0,1,2] [3,4,5] [6,7,8] [0,3,6] [1,4,7] [2,5,8] [0,4,8] [2,4,6]

## ★ 3 aspects ของ React (p.35–42)
**Virtual DOM**
- ปัญหา: framework ส่วนใหญ่แก้ DOM มากเกินจำเป็น · virtual DOM คือตัวแทนของ DOM ที่ **อยู่ในหน่วยความจำทั้งหมด** · แก้ virtual DOM เร็วกว่าเพราะยังไม่ได้วาดบนจอ (p.36)
@img wb14-38 | ขั้นตอนอัปเดต: state/props เปลี่ยน → re-render → เทียบ virtual DOM → หาความต่าง → reconciliation
- **1 State/Prop change** เจอการเปลี่ยน · **2 Re-render** สร้าง virtual DOM tree ใหม่ · **3 Virtual DOM comparison** เทียบกับอันเก่า เรียกว่า **diffing** · **4 Determining differences** หาส่วนต่างที่น้อยที่สุด · **5 Reconciliation** ตัดสินว่าจะแก้ DOM จริงยังไง: **สร้าง** element ใหม่ · **ลบ** element ที่ไม่มีแล้ว · **อัปเดต** element ที่เปลี่ยน (p.38–40)

**Data binding**
@img wb14-41 | one-way data flow: Action → Dispatcher → Store → View
- React ใช้ **one-way data binding** เป็นหลัก ควบคุมง่าย · ข้อมูลไหลจาก **parent ไป child** · ลดผลข้างเคียง พฤติกรรมคาดเดาได้ (p.41)

**Server-side rendering**
- client-side rendering: เบราว์เซอร์โหลด HTML เปล่า ๆ แล้วรัน JS เติมเนื้อหา · **SSR**: pre-render component ที่ server (p.42)
- ข้อดี: **หน้าแรกโหลดเร็วขึ้น** · ดีกับเครื่องสเปกต่ำ · ไม่ต้องพึ่ง JS ฝั่ง client · แสดงผลเหมือนกันทุกเบราว์เซอร์

## ★ React คืออะไร (p.44)
- **JavaScript web framework สำหรับสร้าง UI** · open-source · ใช้แนวคิด **Virtual DOM** · **เปลี่ยนเฉพาะส่วนที่ต้องเปลี่ยน**

## ★ JSX (p.50–57)
- **JSX = JavaScript XML** ให้เขียน HTML ใน React ได้ [[const aElement = <h1>Hello, JSX</h1>;]]
- ใส่ **expression ใน { }** ได้: ตัวแปร, property, นิพจน์ JS เช่น [[<h1>Hello, {aName + " " + aPerson.lastName}</h1>]]
- เขียนโดยไม่ใช้ JSX ก็ได้ด้วย [[React.createElement(type, props, children)]]
> React.createElement("center", null,
>   React.createElement("h1", null, \`Hello, \${aName}\`));   // props = null คือไม่มี attribute

## ★ Components and Props (p.59–64)
@img wb14-60 | ทุกอย่างคือ component · แต่ละตัวคืน DOM object · แยก UI เป็นชิ้นที่ใช้ซ้ำได้
- component เขียนเป็น **function** หรือ **class** ก็ได้ React มองว่าเหมือนกัน
> function Hello(props) { return <h1>Hello, {props.name}</h1>; }            // function component
> class Hello extends React.Component {                                    // class component
>   render() { return <h1>Hello, {this.props.name}</h1>; }
> }
> <Hello name="Wudhichart Sawangphol" />   // ใช้งาน → <h1>Hello, Wudhichart Sawangphol</h1>
- component เรียก component อื่นได้ (composing) · ควรแตก component ใหญ่เป็นชิ้นเล็ก (p.63)
- **Props เป็น read-only** component ห้ามแก้ props ของตัวเอง · ส่งจาก parent ลงไป child (p.64)

## ★ State and Lifecycle (p.66–75)
- **state** คือโครงสร้างข้อมูลที่อัปเดตได้ ใช้เก็บข้อมูลของ component · component ที่มี state เรียกว่า **stateful component** · ทำให้ component เปลี่ยนแปลงและโต้ตอบได้ · ควรเก็บให้เรียบง่าย ถ้าหลาย component ใช้ข้อมูลเดียวกันให้มี container component ตัวเดียวถือ state (p.66)
- ตั้งค่าเริ่มต้นใน constructor [[this.state = { date: new Date() }]] · อัปเดตด้วย [[setState()]] (p.67)
- **mounting** = component ถูก render ขึ้นจอ · **unmounting** = ถูกเอาออก (p.68)
> componentDidMount()   { this.triggerID = setInterval(() => this.trigger(), 1000); }  // หลัง render
> componentWillUnmount(){ clearInterval(this.triggerID); }                             // ก่อนถูกลบ
> trigger() { this.setState({ date: new Date() }); }                                   // อัปเดตทุกวินาที
@img wb14-73 | 4 phase ของ lifecycle และเมธอดในแต่ละ phase
- **Initial phase**: getDefaultProps(), getInitialState() (กำหนดค่าเริ่มต้นของ state)
- **Mounting phase**: componentWillMount() (ก่อน render) · **componentDidMount()** (หลัง render)
- **Updating phase**: componentWillReceiveProps() (ได้ props ใหม่) · **componentDidUpdate()** (หลังอัปเดต) · ใช้รับมือการโต้ตอบของผู้ใช้
- **Unmounting phase**: **componentWillUnmount()** (ก่อนถูกทำลาย)

## ★ Event Handling (p.77–83)
- event = การกระทำของผู้ใช้หรือระบบ เช่น คลิก, โหลดหน้า
- ต่างจาก DOM: ชื่อ event เป็น **camelCase** (onClick ไม่ใช่ onclick) · ใน JSX ส่ง **ฟังก์ชัน** เป็น handler ไม่ใช่ string
> <a href="#" onclick="handleClick()">   <!-- HTML DOM -->
> <a href="#" onClick={handleClick}>     {/* React */}
- React **return false เพื่อกันค่าเริ่มต้นไม่ได้** ต้องเรียก **e.preventDefault()** · e เป็น **synthetic event** (p.79)
- ไม่ต้องเรียก addEventListener ใส่ listener ตอน render ได้เลย (p.80)
- ใน class component ต้องระวัง **this**: ถ้าไม่ bind แล้วส่ง this.handleClick ให้ onClick ค่า this จะเป็น **undefined** (p.81)
> this.handleClick = this.handleClick.bind(this);           // วิธี 1: bind ใน constructor (แนะนำ)
> handleClick = () => { this.setState(s => ({ isClick: !s.isClick })); }   // วิธี 2: class field (แนะนำ)
> <button onClick={() => this.handleClick()}>Click</button>  // วิธี 3: arrow ใน JSX (ช้ากว่า)

## ★ Lists and Keys (p.85–88)
> const listMenus = myMenus.map((menu) => <li>{menu}</li>);
> root.render(<ul>{listMenus}</ul>);
- **key** = ตัวระบุไม่ซ้ำ ช่วยให้ React รู้ว่า item ไหนเปลี่ยน อัปเดต หรือถูกลบ [[<li key={index}>{fruit}</li>]]
- ถ้าแยกเป็น component ให้ใส่ key ที่ตัว component ใน **map()** [[<FruitItem key={fruit.toString()} item={fruit} />]] ไม่ใช่ใส่ที่ li ข้างใน

## ★ Forms (p.90–98)
- form ใน React ให้ **component** จัดการแทน DOM ด้วย **controlled component** · input มี 2 แบบ: **uncontrolled** (เหมือน HTML form) และ **controlled** (ค่าอยู่ใน state)
> class InfoForm extends React.Component {
>   constructor(props) { super(props); this.state = { firstname: "" };
>     this.handleChange = this.handleChange.bind(this); this.handleSubmit = this.handleSubmit.bind(this); }
>   handleChange(e) { this.setState({ firstname: e.target.value }); }
>   handleSubmit(e) { e.preventDefault(); alert(\`Hello, \${this.state.firstname}\`); }
>   render() { return (
>     <form onSubmit={this.handleSubmit}>
>       <input type="text" value={this.state.firstname} onChange={this.handleChange} />
>       <input type="submit" value="Submit" />
>     </form>); }
> }
- **textarea**: HTML ใส่ข้อความเป็น children แต่ React ใช้ attribute **value** (p.95)
- **select**: ใช้ **value** ที่ตัว select กำหนดตัวที่เลือก (p.96)
- **หลาย input**: ใส่ attribute **name** แล้วใช้ computed property name (p.97–98)
> handleChange(e) { this.setState({ [e.target.name]: e.target.value }); }   // name="firstname" → อัปเดต firstname`}
};
CONTENT['241']['L1–8']={file:'web app programing',
sum:`
## ★ L1 Internet, WWW, HTML พื้นฐาน
- Internet ใช้ **TCP/IP** · TCP แบ่งข้อมูลเป็น packet แล้วประกอบคืน · IP ส่ง packet (routing)
- IPv4 = ###.###.###.### แต่ละช่อง 0–255 · port = เลขห้อง บอกว่าใช้ service ไหน · **DNS** จับคู่ domain name กับ IP
- WWW: Tim Berners-Lee · ใช้ **HTTP** · URL = protocol://user:pass@domain:port/path
- **[[<!DOCTYPE html>]] ต้องอยู่บรรทัดแรก** · tag ไม่สนตัวพิมพ์ · ซ้อนได้แต่ห้ามไขว้ · tag ที่ไม่รู้จัก browser ข้ามไป ไม่ error
- [[<br>]] [[<img>]] ไม่มี tag ปิด · comment [[<!-- -->]] · entity [[&lt; &gt; &amp; &nbsp; &copy;]] (สนตัวพิมพ์)
- list: ol / ul / li · dl / dt / dd · table: tr, td, **th (ตัวหนา จัดกลาง)**, colspan / rowspan · link: absolute / relative / mailto:

## ★ L2 HTML Part 2: media, form, semantic
- audio: MP3 WAV OGG · video: MP4 WebM OGG · autoplay, controls · YouTube ใช้ iframe
- input type: text password radio checkbox email tel date · **radio ชื่อ name เดียวกัน = เลือกได้ 1** · checkbox เลือกได้หลายอัน
- checked / selected = ค่าเริ่มต้น · button type: **submit / reset / button** · [[label for]] ชี้ไปที่ id
- validate: **min max pattern title placeholder required** · GET ส่งทาง URL · POST ใส่ใน packet
- **form ส่งเฉพาะ input ที่มี name**
- semantic: header nav section article aside footer · **article** = เนื้อหาจบในตัว · **section** = ส่วนทั่วไป

## ★ L3 CSS Part 1
- [[selector { property: value; }]] · selector: [[*]] [[p]] [[.cls]] [[p.cls]] [[#id]] [[a, b]] [[article p]] [[a:hover]]
- **specificity: id > class > element** · เท่ากันตัวหลังชนะ
- **cascading: inline > internal = external > browser default** (internal กับ external ดูว่าตัวไหนประกาศทีหลัง)
- box model: content → padding → border → margin · [[margin:auto]] จัดกลาง
- หน่วย absolute: px pt cm mm in · relative: em rem % · float: left/right · clear: left/right/both

## ★ L4 CSS Part 2: layout
- layout 4 วิธี: table (ไม่แนะนำ) · float · **flexbox** · framework (Bootstrap)
- flex: [[display:flex]] ที่ตัวแม่ · flex-direction (row/column) · flex-wrap · justify-content (flex-start, center, space-between, space-evenly)
- responsive: **@media screen and (max-width:768px) {...}** · mobile first · [[<meta name="viewport" content="width=device-width, initial-scale=1.0">]]
- Bootstrap: container (มี max-width) / container-fluid (กว้าง 100%) · grid **12 ช่อง** · container → row → col · col-sm-6 ซ้อนลงเมื่อจอ < 576px

## ★ L6 JavaScript Part 1
- ใส่ใน [[<script>]] ใน head หรือ body ก็ได้ · หรือ [[<script src="x.js">]]
- **var = function scope** · **let / const = block scope** · let แก้ค่าได้แต่ประกาศซ้ำไม่ได้ · const แก้ไม่ได้
- 6 type: Boolean Number String Null Undefined Object · [[typeof]]
- **[["1" == 1]] true · [["1" === 1]] false** · % = เศษ · ternary [[c ? a : b]]
- if / else if / switch (ลืม break จะไหลลงเคสถัดไป) · while · **do-while ทำอย่างน้อย 1 รอบ** · for · for...in (วน property) · label + break / continue

## ★ L7 JavaScript Part 2
- function มี default parameter · **constructor function** เรียกด้วย [[new]] และใช้ [[this]]
- first-class function · higher-order (เช่น map) · callback · closure
- scope: let/const ใช้นอก block ไม่ได้ (ReferenceError) · var ใช้ได้ทั้ง function · ชื่อซ้ำกัน local ชนะ
- class: [[class A { constructor(){} method(){} }]] · [[class B extends A]] · [[new A()]]
- DOM: getElementById (1 ตัว) · getElementsByClassName / TagName (หลายตัว) · **querySelector (ตัวแรก)** · querySelectorAll
- innerHTML · textContent · createElement + appendChild · removeChild · setAttribute · event: onclick onchange onmouseover onmouseout

## ★ ECMAScript (ES) แต่ละเวอร์ชัน
- **ES6 = ES2015**: arrow, let/const, class, Promise, template literal, default param, spread, destructuring, for-of, Map/Set, rest
- 2016 includes(), ** · 2017 **async/await**, padStart, Object.values/entries · 2018 object rest/spread, for-await-of
- 2019 flat/flatMap, fromEntries · **2020 BigInt, ??, ?.** · 2021 1_000, replaceAll, &&= ||= ??= · 2022 .at(), Object.hasOwn
- 2023 findLast, toSorted/with · 2025 JSON import, Set union, Promise.try · 2026 Math.sumPrecise, Error.isError, Array.fromAsync
- Promise: **pending → fulfilled / rejected** · .then .catch .finally`,
full:`
## บทนี้เรียนอะไร
รวมเนื้อหาก่อนมิดเทอม (L1–L4, L6–L7 และ ECMAScript) ไว้หัวข้อเดียว ส่วนใหญ่เป็นพื้นฐานที่ไม่ยาก แต่มีจุดที่โจทย์หลอกได้ ซึ่งทำตัวหนาไว้

## ★ L1 Internet และ WWW
- **Internet** เป็นเครือข่ายใหญ่ที่สุดในโลก ใช้มาตรฐานเดียวกันคือ **TCP/IP** · เริ่มจาก ARPANET (1969) (p.5)
- องค์ประกอบ: **client** (ขอบริการ) · **server** (ให้บริการ) · network (p.8)
- **TCP** แบ่งข้อมูลเป็น packet และประกอบกลับ · **IP** ส่ง packet ไปถึงปลายทาง (routing) (p.9)
- **IP address** ระบุที่อยู่อุปกรณ์ · IPv4 เป็นเลข 4 ชุด ชุดละ 0–255 (p.10)
- **port** เหมือนเลขห้อง IP พาไปถึงตึก port พาไปถึง service ที่ต้องการ (p.11)
- **domain name** คือชื่อแทน IP เป็นลำดับชั้น (.com .edu .th ...) · **DNS** จับคู่ชื่อกับ IP (p.12)
- **WWW** โดย Tim Berners-Lee เป็นบริการหนึ่งบน Internet ใช้ hyperlink และ **HTTP** (p.14)
@img w1-16 | ส่วนประกอบของ URL: protocol, username:password, domain name, port, path
- browser ส่ง HTTP request ที่มี URL ไปหา web server แล้วแปลคำสั่ง HTML ที่ได้กลับมาเพื่อแสดงผล (p.16–17)

## ★ L1 HTML พื้นฐาน
- HTML = HyperText Markup Language ไฟล์ .html หรือ .htm (p.21)
- tag เปิด/ปิด [[<tag>content</tag>]] · **ไม่สนตัวพิมพ์เล็กใหญ่** (p.26)
- tag **ซ้อนกันได้แต่ห้ามไขว้กัน** (p.27)
- บาง tag ไม่มี tag ปิด เช่น [[<br>]] [[<img>]] · **tag ที่ไม่รู้จักหรือพิมพ์ผิด browser จะข้ามไปโดยไม่แจ้ง error** (p.28)
- attribute อยู่ใน tag เปิด รูปแบบ [[name="value"]] · ถ้าค่ามี " อยู่ข้างในให้ใช้ ' ครอบ (p.29–30)
- โครง: **[[<!DOCTYPE html>]] ต้องมาก่อนทุกอย่าง** → html → head (title, script, style, meta) → body (p.31)
- comment [[<!-- ... -->]] browser ไม่แสดง (p.34)
- h1 ใหญ่สุด h6 เล็กสุด · [[<p>]] ย่อหน้า **browser ยุบช่องว่างหลายตัวเหลือตัวเดียว** · [[<br>]] ขึ้นบรรทัดใหม่ (p.38–40)
- [[<a href>]]: absolute path (URL เต็ม) · relative path (ไฟล์ในโฟลเดอร์เดียวกัน) · [[mailto:abc@example.com]] (p.43–46)
- list: ol (ตัวเลข) · ul (bullet) · li · dl/dt/dd (definition) · ซ้อนกันได้ (p.47–50)
- [[<img src alt>]] ไม่มี tag ปิด · alt ช่วยผู้ใช้ screen reader · รูปที่ใช้บ่อย GIF JPEG PNG SVG · เอา img ไว้ใน a = รูปกดได้ (p.53–55)
- **character entity**: & + ชื่อหรือ # เลข + ; เช่น [[&lt;]] หรือ [[&#60;]] · **สนตัวพิมพ์** (p.57–58)
- table: tr = แถว · td = ช่อง · **th = หัวตาราง ตัวหนาจัดกลาง** · ตารางไม่มีเส้นขอบถ้าไม่ใส่ CSS · ช่องว่างใช้ &nbsp; · **colspan** ขยายหลายคอลัมน์ · **rowspan** ขยายหลายแถว (p.61–65)

## ★ L2 HTML Part 2
**Media** (p.11–13)
- audio รองรับ MP3, WAV, OGG · video รองรับ MP4, WebM, OGG · **autoplay** เล่นเอง · **controls** มีปุ่มควบคุม
- ก่อน HTML5 ต้องใช้ plug-in (Flash) · YouTube ใช้ [[<iframe src="https://www.youtube.com/embed/ID">]]

**Form** (p.15–33)
- form element ต้องอยู่ใน [[<form>]] · input, textarea (rows/cols), select + option, button, fieldset + legend
- [[<label for="id">]] ผูกกับ input ตาม id ช่วย screen reader
- **radio**: name เดียวกัน = กลุ่มเดียว เลือกได้ 1 · **checkbox**: เลือกได้หลายอัน · checked = ค่าเริ่มต้น · select ใช้ selected
- tel ใช้คู่ pattern เช่น [[pattern="[0-9]{3}-[0-9]{3}-[0-9]{4}"]] · email ตรวจรูปแบบอีเมลตอน submit · date มี min/max
- regex: [[[A-Za-z]{3}]] ตัวอักษร 3 ตัว · [[[A-Z]{5,}]] พิมพ์ใหญ่ 5 ตัวขึ้นไป · [[.{2,4}]] อะไรก็ได้ 2–4 ตัว
- button: **submit** ส่งฟอร์ม · **reset** คืนค่าเดิม · **button** ปุ่มทั่วไป (เรียกฟังก์ชัน)

**Validation** (p.36–38): ทำได้ด้วย HTML5 attribute หรือ JavaScript · attribute: **min, max, pattern, title (อธิบาย pattern), placeholder (คำใบ้), required**

**Submission** (p.41–44): action = ส่งไปที่ไหน · method = GET (ข้อมูลอยู่ใน URL เป็นคู่ name=value) หรือ POST (อยู่ใน packet)
! input ที่ไม่มี attribute name จะไม่ถูกส่งไปด้วย

**Semantic elements** (p.46–55)
@img w2-48 | header nav section article aside footer
- ก่อนมี semantic ใช้ div + class · semantic ช่วย screen reader และ search engine
- **article** = เนื้อหาที่จบในตัว (โพสต์, ข่าว, คอมเมนต์) · **section** = ส่วนทั่วไปของเอกสาร · ซ้อนกันได้ทั้งสองทาง
- aside = เนื้อหาข้าง ๆ ที่เกี่ยวข้อง (sidebar)

## ★ L3 CSS Part 1
- CSS แยก style ออกจาก HTML · external CSS ไฟล์เดียวใช้ได้หลายหน้า (p.5)
- ไวยากรณ์ [[selector { property: value; }]] · comment [[/* */]] · สีใช้ชื่อหรือ hex เช่น #FF0000 (p.6–8)

**Selector** (p.11–19)
- [[*]] ทุก element · [[p]] element · [[.clsSp]] class · [[p.clsSp]] เฉพาะ p ที่มี class นี้ · [[#p1]] id
- class หลายตัวคั่นด้วยเว้นวรรค [[class="line red"]] · grouping [[#p1, .clsSp]] · descendant [[article p]] = p ทุกตัวใน article
- pseudo-class [[a:hover]] (เอาเมาส์ชี้) [[a:active]] (กำลังกด)

@img w3-22 | specificity: id > class > element · เท่ากันตัวหลังชนะ
! ข้อสอบตัวอย่าง (p.23): [[<h1 id="blue" class="green">]] กับ rule #header, h1.green, h1, .red → ได้ **green** เพราะ #header กับ .red ไม่ตรง และ class ชนะ element

**ใส่ CSS 3 แบบ** (p.25–32): external [[<link rel="stylesheet" href="x.css">]] ใน head · internal [[<style>]] ใน head · inline [[style="..."]]
- **ลำดับ: inline > internal > external > browser default** (p.35)
- แต่ **internal กับ external สำคัญเท่ากัน** ตัวที่ประกาศทีหลังชนะ เช่น link อยู่หลัง style → external ชนะ (p.36)

**Property** (p.40–47)
- font: color, font-family, font-size (px/em), font-weight, font-style · border: color, width, style (solid/dashed/dotted), radius
@img w3-43 | box model: content → padding → border → margin
- width เป็น % = เทียบกับตัวแม่ · หน่วย **absolute**: cm mm in px pt · **relative**: em (เทียบ font-size) rem %
- float: none/left/right · clear: none/left/right/both (ห้าม float อยู่ด้านนั้น)
- [[margin: auto]] จัด block ไว้กลาง · [[display: block]] เริ่มบรรทัดใหม่และกว้างเต็ม · [[text-decoration: none]] เอาขีดเส้นใต้ลิงก์ออก

## ★ L4 CSS Part 2
- วิธีทำ layout หลายคอลัมน์ (p.17): table (**ไม่แนะนำ** ใช้กับข้อมูลตาราง) · float · **flexbox** · framework เช่น Bootstrap
- float layout ต้องเคลียร์ float ด้วย [[.row::after { content:""; display:table; clear:both; }]] (p.23)
@img w4-26 | flex container: display:flex, flex-direction, flex-wrap, justify-content
- flex ตั้งที่ตัวแม่ ([[display:flex]]) ลูกโดยตรงกลายเป็น flex item · ไม่ต้องใช้ float/clear (p.25–31)
- flex-direction: row / row-reverse / column / column-reverse · flex-wrap: nowrap / wrap · justify-content: flex-start / flex-end / center / space-between / space-around / space-evenly

**Responsive** (p.33–43)
- ใช้แค่ HTML + CSS (media query) · **mobile first** = ออกแบบมือถือก่อน
> body { background-color: black; }
> @media screen and (max-width: 768px) { body { background-color: lightgreen; } }   /* จอ ≤ 768px */
> @media screen and (min-width: 1000px) { body { background-color: red; } }        /* จอ ≥ 1000px */
- ต้องใส่ [[<meta name="viewport" content="width=device-width, initial-scale=1.0">]] ใน head

**Bootstrap** (p.47–58)
- framework ฟรี responsive และ mobile first · ต้องมี HTML5 doctype + viewport + link CSS/JS จาก CDN
- **.container** มี max-width ตาม breakpoint · **.container-fluid** กว้าง 100% ตลอด
- grid สร้างบน flexbox · **แถวละ 12 ช่อง** · container → row → col → content
- [[col-sm-6]] กว้าง 6 ช่อง · จอเล็กกว่า sm (576px) จะซ้อนลงมาเป็นแถว

## ★ L6 JavaScript Part 1
- JS เป็น scripting language แบบ **interpreted** (ไม่ต้อง compile) ใช้เพิ่ม interactivity · ทำได้: ใส่ข้อความ, ตอบ event, อ่าน/เขียน HTML, validate, สร้าง cookie (p.20–21)
- ใส่ [[<script>]] ได้ใน head หรือ body · หรือ [[<script src="myScript.js">]] (ในไฟล์ .js ไม่ต้องมี tag script) (p.23–24)
- ชื่อตัวแปร: ขึ้นต้นด้วยตัวอักษร · ห้ามมีช่องว่าง · ห้ามเป็น keyword · [[=]] คือ assignment ไม่ใช่เท่ากับ (p.29–30)

**var / let / const** (p.31–33)
> var number = 1;  { var number = 4; }  console.log(number);   // 4  (var ไม่มี block scope)
> let n = 2;       { let n = 5; }       console.log(n);        // 2  (let แยกตัวใน block)
- let แก้ค่าได้แต่ประกาศซ้ำไม่ได้ · const แก้ค่าไม่ได้และประกาศซ้ำไม่ได้

**Data types** (p.38–48): Boolean, Number, String, Null (ตั้งใจว่าไม่มี), Undefined (ยังไม่ได้กำหนดค่า), Object
- object เข้าถึงด้วย [[.prop]] หรือ [["prop"]] · built-in: Number (parseInt, parseFloat, isNaN), Math (PI, pow, round, abs), Date, Array (length, isArray, forEach, map, filter, reduce), String (length, charAt, split)

**Operators** (p.50–56)
- arithmetic + - * / % ** ++ -- · 5 % 3 = 2 · assignment += -= *= /= %=
- **=== strict** ต้องชนิดและค่าเหมือนกัน · **== แปลงชนิดก่อน**: [["1" == 1]] true, [["1" === 1]] false
- logical && || ! · ลำดับ: () → x++ → ! และ ++x → ** → * / % → + - → < > → == ===

**Control** (p.60–77)
- if / else / else if · ternary [[var big = a > b ? a : b;]] · switch + break
> n = 1; x = 0; while (n < 1) { n++; x += n; }      // n=1, x=0  (ไม่เข้าเลย)
> n = 1; x = 0; do { n++; x += n; } while (n < 1);  // n=2, x=2  (ทำ 1 รอบก่อนเช็ก)
> for (i = 0; i < 10; i++) { if (i % 3 == 0) continue; console.log(i); }   // 1 2 4 5 7 8
- **break** ออกจากลูป · **continue** ข้ามไปรอบถัดไป · ใช้คู่ label ได้ (break myLoop)
- counter-controlled (รู้จำนวนรอบ) · sentinel-controlled (หยุดเมื่อเจอค่าพิเศษ ไม่รู้จำนวนรอบ ใช้ while)
- for วน array ด้วย index · **for...in วน property ของ object**

## ★ L7 JavaScript Part 2
- ทำไมใช้ function: reuse, modular, จัดระเบียบ, ดูแลง่าย (p.4) · parameter มีค่า default ได้ [[function f(from, text="no message")]] (p.7)
- **constructor function** สร้าง object ที่ property ชุดเดียวกัน เรียกด้วย **new** และใช้ **this** อ้าง object ที่กำลังสร้าง (p.10–12)
> function Person(first, last, age){ this.firstName = first; this.lastName = last; this.age = age; }
> var p1 = new Person("Wudhichart", "Sawangphol", 30);
- **first-class function**: เก็บใส่ตัวแปร, ส่งเป็น argument, return ออกมาได้ (p.14) · **higher-order**: รับหรือคืน function เช่น [[arr.map(fn)]] (p.19) · **callback**: function ที่ส่งให้ API เรียกทีหลัง (p.21)

**Scope** (p.23–29)
- let/const = **block scope** ใช้นอก { } ไม่ได้ → ReferenceError · var = scope ของ function (ใช้นอก if ได้ ไม่ error)
- ตัวแปรใน [[<script type="module">]] มี module scope script อื่นมองไม่เห็น
- global อยู่จนปิดหน้า · local อยู่จน function จบ · **ชื่อซ้ำกัน local ชนะ**
- **closure** = function ที่จำตัวแปรภายนอกไว้ได้ (p.30)

**Class** (p.35–42)
> class Instructor { constructor(f, l, s){ this.firstName = f; this.lastName = l; this.subjects = s; }
>   sayHello(){ ... } }
> class UnivInstructor extends Instructor { constructor(f, l, s, u, c){ super(f, l, s); this.university = u; } }
> let k = new Instructor("Jidapa", "Kraisangka", ["HTML"]);
- ต้องประกาศ class ก่อนสร้าง object · subclass ได้ทุกอย่างของ superclass (inheritance) และมีของตัวเองเพิ่ม (polymorphism)
- อ่าน property ที่ไม่มี → undefined · กำหนดค่าใหม่ให้ property ที่ไม่มี → เพิ่มเข้าไปได้

**DOM** (p.44–66)
- DOM เป็นมาตรฐาน W3C ให้โปรแกรมเข้าถึงและแก้ไขเนื้อหา โครงสร้าง style ของเอกสาร · HTML เป็น tree ของ object
@img w7-49 | ทุกอย่างเป็น node: document, element, text, attribute, comment · parent / child / sibling
- [[getElementById]] ได้ 1 ตัว · [[getElementsByClassName]] / [[getElementsByTagName]] ได้หลายตัว (แบบ array) · [[querySelector]] ได้**ตัวแรก**ที่ตรง · [[querySelectorAll]] ได้ทั้งหมด
- [[innerHTML]] อ่าน/เขียน HTML ข้างใน · [[textContent]] อ่าน/เขียนข้อความ · [[createElement]] + [[createTextNode]] + [[appendChild]] (ต่อท้ายลูก) · [[removeChild]] · [[setAttribute("attr","value")]]
- event: onclick, ondblclick, onchange (เปลี่ยนค่าแล้วออกจากช่อง), onfocus, onmouseover, onmouseout, onmousedown, onmouseup, onreset, onresize
> function sum(){ var a = parseFloat(document.getElementById("num1").value); ... }
> <button onclick="sum()">Sum Me</button>

## ★ ECMAScript
- ES เป็นภาษามาตรฐานโดย Ecma International · JavaScript คือ implementation ที่นิยมที่สุด (p.4)
- **ES6 (ES2015)**: arrow function, let/const, class, Promise, template literal (backtick + \${}), default parameter, spread [[...]], destructuring [[let [a,b] = arr]], for-of, Map/Set, rest parameter (p.9)
- **Promise**: pending → fulfilled (resolve) หรือ rejected (reject) · ใช้ .then .catch .finally (p.10–20)
- spread: [[ [...a, 4] ]] ต่อ array · [[ [...a] ]] copy · [[ [..."Hello"] ]] แตก string เป็นตัวอักษร (p.24–25)
- for-of ใช้ break/continue/return ได้ ต่างจาก forEach (p.27) · WeakMap key ต้องเป็น object (p.29–30)
- **2016**: Array.includes(), ** · **2017**: padStart/padEnd, Object.values/entries, trailing comma, **async/await** (async คืน Promise เสมอ)
- **2018**: rest/spread ของ object, for-await-of · **2019**: flat(depth), flatMap, Object.fromEntries, trimStart/trimEnd
- **2020**: BigInt, **??** (ใช้ค่าขวาเมื่อซ้ายเป็น null/undefined เท่านั้น), **?.** (optional chaining ไม่ error ถ้าเจอ null), matchAll
- **2021**: [[1_000_000]], replaceAll, &&= (ซ้าย truthy ถึงกำหนด) ||= (ซ้าย falsy ถึงกำหนด) ??= (ซ้าย null/undefined ถึงกำหนด)
- **2022**: .at() (รองรับเลขติดลบ), Object.hasOwn, error cause · **2023**: findLast/findLastIndex, toReversed/toSorted/toSpliced/with (คืน copy ใหม่)
- **2024**: toWellFormed, top-level await (pipeline, records/tuples, decorators, Temporal ยังเป็น proposal)
- **2025**: import JSON, Iterator helpers, Set union/intersection/difference, RegExp.escape, Promise.try, Float16Array
- **2026**: Math.sumPrecise, Error.isError, Array.fromAsync, Map getOrInsert, rawJSON
> x = 1; x &&= 5;   // 5      y = 0; y &&= 5;   // 0
> x = 1; x ||= 5;   // 1      y = 0; y ||= 5;   // 5
> 0 ?? 5            // 0      0 || 5            // 5`};
CONTENT['241']['ฝึกอ่านโค้ด']={file:'',sum:'',full:'',quiz:[{"l": "L1", "code": "<p>Hello        world</p>\n<p>A</p><p>B</p>", "q": "browser แสดงผลยังไง", "ch": ["Hello        world แล้ว A B อยู่บรรทัดเดียวกัน", "Hello world (เว้นวรรคเหลือช่องเดียว) แล้ว A กับ B แยกคนละย่อหน้า", "Hello world แล้ว AB ติดกัน", "error เพราะเว้นวรรคเยอะ"], "a": 1, "why": "browser ยุบช่องว่างหลายตัวให้เหลือตัวเดียว และ <p> แต่ละอันเป็นย่อหน้าใหม่ ถ้าอยากขึ้นบรรทัดในย่อหน้าเดียวกันใช้ <br>"}, {"l": "L1", "code": "<mytag>Hi</mytag>\n<p>OK</p>", "q": "เกิดอะไรขึ้น", "ch": ["หน้าเว็บ error ทั้งหน้า", "ไม่ error · browser ข้าม tag ที่ไม่รู้จักไป แต่ข้อความ Hi ยังแสดง", "Hi ไม่แสดง แต่ OK แสดง", "แสดง <mytag> เป็นตัวอักษร"], "a": 1, "why": "tag ที่ไม่รู้จัก browser จะข้ามการตีความ tag ไปโดยไม่มี error เนื้อหาข้างในยังแสดงตามปกติ"}, {"l": "L2", "code": "<form action=\"x.html\" method=\"GET\">\n  <input type=\"text\" id=\"fname\">\n  <input type=\"text\" name=\"lname\">\n  <button type=\"submit\">Go</button>\n</form>", "q": "กรอก Ann / Lee แล้วกด Go URL ที่ได้คือ", "ch": ["x.html?fname=Ann&lname=Lee", "x.html?lname=Lee", "x.html?id=fname&lname=Lee", "x.html (ไม่มีข้อมูล)"], "a": 1, "why": "form ส่งเฉพาะ input ที่มี attribute name ช่องแรกมีแค่ id จึงไม่ถูกส่ง (เหมือนฝั่ง Express ที่อ่านค่าด้วย name)"}, {"l": "L2", "code": "<input type=\"radio\" name=\"g\" value=\"A\">A\n<input type=\"radio\" name=\"g\" value=\"B\">B\n<input type=\"radio\" name=\"h\" value=\"C\">C", "q": "เลือกพร้อมกันได้มากสุดกี่ตัว", "ch": ["1", "2", "3", "0"], "a": 1, "why": "radio ที่ name เหมือนกันเป็นกลุ่มเดียว เลือกได้ 1 ตัว · A กับ B อยู่กลุ่ม g ส่วน C อยู่กลุ่ม h แยกกัน จึงเลือกได้ 2 (A หรือ B อย่างละหนึ่ง + C)"}, {"l": "L3", "code": "<style>\n#header {background-color: blue;}\nh1.green {background-color: green;}\nh1 {background-color: yellow}\n.red {background-color: red;}\n</style>\n<h1 id=\"blue\" class=\"green\">Tester</h1>", "q": "h1 มีพื้นหลังสีอะไร", "ch": ["blue", "green", "yellow", "red"], "a": 1, "why": "#header ไม่ตรงเพราะ id คือ blue · .red ไม่ตรงเพราะ class คือ green · ที่ตรงคือ h1.green (class) กับ h1 (element) · class เฉพาะเจาะจงกว่า element จึงได้ green"}, {"l": "L3", "code": "<!-- myStyle.css: h1 { color: orange; } -->\n<head>\n  <style> h1 { color: deeppink; } </style>\n  <link rel=\"stylesheet\" href=\"myStyle.css\">\n</head>", "q": "h1 เป็นสีอะไร", "ch": ["deeppink เพราะ internal ชนะ external เสมอ", "orange เพราะ external ถูกโหลดทีหลัง", "สีดำ (default)", "ผสมกัน"], "a": 1, "why": "internal กับ external มีลำดับความสำคัญเท่ากัน ตัวที่ประกาศทีหลังชนะ ในข้อนี้ link อยู่หลัง style จึงได้ orange (แต่ inline ชนะทั้งสองแบบ)"}, {"l": "L6", "code": "var number = 1;\n{ var number = 4; }\nconsole.log(number);\nlet n2 = 2;\n{ let n2 = 5; }\nconsole.log(n2);", "q": "ผลลัพธ์ทั้งสองบรรทัด", "ch": ["1 กับ 2", "4 กับ 2", "4 กับ 5", "1 กับ 5"], "a": 1, "why": "var ไม่มี block scope การประกาศใน { } จึงทับตัวเดิมเป็น 4 · let มี block scope ตัวใน { } เป็นคนละตัว ตัวนอกยังเป็น 2"}, {"l": "L6", "code": "console.log(\"1\" == 1, \"1\" === 1);", "q": "ผลลัพธ์คือ", "ch": ["true true", "true false", "false false", "false true"], "a": 1, "why": "== แปลงชนิดก่อนเทียบ จึงเป็น true · === เทียบทั้งชนิดและค่า string กับ number ต่างชนิด จึงเป็น false"}, {"l": "L6", "code": "var n = 1, x = 0;\ndo { n++; x += n; } while (n < 1);\nconsole.log(n, x);", "q": "ผลลัพธ์คือ", "ch": ["1 0", "2 2", "2 1", "วนไม่จบ"], "a": 1, "why": "do-while ทำอย่างน้อย 1 รอบก่อนเช็กเงื่อนไข n เป็น 2, x เป็น 2 แล้วเช็ก 2 < 1 เป็น false จึงหยุด (ถ้าเป็น while ธรรมดาจะไม่เข้าเลย ได้ 1 0)"}, {"l": "L6", "code": "var n = 0, x = 0;\nwhile (n < 10) { n++; x += n; }\nconsole.log(n, x);", "q": "ผลลัพธ์คือ", "ch": ["9 45", "10 55", "10 45", "11 66"], "a": 1, "why": "n เพิ่มก่อนบวก จึงได้ x = 1+2+...+10 = 55 และหยุดตอน n = 10"}, {"l": "L6", "code": "myLoop:\nfor (var i = 0; i < 10; i++) {\n  if (i % 3 == 0) continue myLoop;\n  console.log(i);\n}", "q": "พิมพ์อะไรออกมา", "ch": ["0 3 6 9", "1 2 4 5 7 8", "1 2", "0 1 2"], "a": 1, "why": "continue ข้ามรอบที่ i หาร 3 ลงตัว (0, 3, 6, 9) ที่เหลือพิมพ์ปกติ"}, {"l": "L7", "code": "<span class=\"colors\">R</span>\n<span class=\"colors\">G</span>\n<script>\n  console.log(document.querySelector('.colors').textContent);\n  console.log(document.getElementsByClassName('colors').length);\n</script>", "q": "ผลลัพธ์คือ", "ch": ["R G แล้ว 1", "R แล้ว 2", "G แล้ว 2", "error"], "a": 1, "why": "querySelector คืนแค่ตัวแรกที่ตรง · getElementsByClassName คืนทั้งชุด มี 2 ตัว"}, {"l": "L7", "code": "function Person(name){ this.name = name; }\nvar p = new Person('Ann');\nconsole.log(p.name, p.age);", "q": "ผลลัพธ์คือ", "ch": ["Ann 0", "Ann undefined", "undefined undefined", "error"], "a": 1, "why": "constructor ตั้งแค่ name ไว้ · อ่าน property ที่ไม่มี (age) ได้ undefined ไม่ error"}, {"l": "ES", "code": "const a = 0 ?? 5;\nconst b = 0 || 5;\nconst c = null ?? 'J';\nconsole.log(a, b, c);", "q": "ผลลัพธ์คือ", "ch": ["5 5 J", "0 5 J", "0 0 J", "5 0 null"], "a": 1, "why": "?? ใช้ค่าขวาเฉพาะตอนซ้ายเป็น null หรือ undefined · 0 จึงยังเป็น 0 · || ใช้ค่าขวาเมื่อซ้ายเป็น falsy ซึ่ง 0 เป็น falsy จึงได้ 5"}, {"l": "ES", "code": "let x = 1, y = 0;\nx &&= 5;\ny ||= 5;\nconsole.log(x, y);", "q": "ผลลัพธ์คือ", "ch": ["1 0", "5 5", "5 0", "1 5"], "a": 1, "why": "&&= กำหนดค่าเมื่อซ้ายเป็น truthy (x=1 → 5) · ||= กำหนดค่าเมื่อซ้ายเป็น falsy (y=0 → 5) · มาใน ES2021"}, {"l": "ES", "code": "const arr = [...'Hi', ...[1, 2]];\nconsole.log(arr.length, arr.at(-1));", "q": "ผลลัพธ์คือ", "ch": ["2 2", "4 2", "4 1", "3 undefined"], "a": 1, "why": "spread string ได้ทีละตัวอักษร ['H','i'] แล้วต่อด้วย 1, 2 รวม 4 ตัว · .at(-1) คือตัวสุดท้าย ได้ 2"}, {"l": "ES", "code": "async function f(){ return 2; }\nconsole.log(f() instanceof Promise);", "q": "ผลลัพธ์คือ", "ch": ["false (ได้เลข 2)", "true", "undefined", "error"], "a": 1, "why": "async function คืน Promise เสมอ ต้องใช้ f().then(...) หรือ await เพื่อเอาค่า 2"}, {"l": "L9", "code": "// a.js\nfunction hello(){ return 'Hi'; }\nmodule.exports.greet = hello;\n// main.js\nconst a = require('./a');\nconsole.log(a.hello());", "q": "รัน main.js แล้วได้อะไร", "ch": ["Hi", "undefined", "TypeError: a.hello is not a function", "Error: Cannot find module"], "a": 2, "why": "a.js ส่งออกในชื่อ greet ไม่ได้ส่ง hello ออกไป a.hello จึงเป็น undefined และพอเอา undefined ไปเรียกเป็นฟังก์ชันก็ได้ TypeError ถ้าแก้เป็น a.greet() จะได้ Hi"}, {"l": "L9", "code": "// msg.js\nmodule.exports = 'Hello World!';\n// main.js\nconst msg = require('./msg');\nconsole.log(typeof msg);", "q": "ผลลัพธ์คือ", "ch": ["object", "string", "function", "undefined"], "a": 1, "why": "module.exports ถูกแทนทั้งก้อนด้วย string ตัวที่ require ได้กลับมาจึงเป็น string ตรง ๆ ไม่ได้ห่อเป็น object"}, {"l": "L9", "code": "console.log('A');\nfs.readFile('x.txt','utf8',(err,data)=>{\n  console.log('B');\n});\nconsole.log('C');", "q": "ลำดับที่พิมพ์ออกมา (สมมติว่าไฟล์มีอยู่)", "ch": ["A B C", "A C B", "B A C", "C A B"], "a": 1, "why": "readFile เป็น async ระหว่างอ่านไฟล์ Node รันบรรทัดถัดไปเลย C จึงขึ้นก่อน callback ที่พิมพ์ B ทำงานตอนอ่านเสร็จ"}, {"l": "L9", "code": "console.log('A');\nlet d = fs.readFileSync('x.txt','utf8');\nconsole.log('B');\nconsole.log('C');", "q": "ลำดับที่พิมพ์ออกมา", "ch": ["A B C", "A C B", "ไม่แน่นอน", "B A C"], "a": 0, "why": "readFileSync เป็น blocking โปรแกรมรอให้อ่านเสร็จก่อนค่อยไปบรรทัดถัดไป ลำดับจึงตรงตามโค้ด"}, {"l": "L9", "code": "const p = path.parse('/home/user/app/index.js');\nconsole.log(p.base, p.name, p.ext);", "q": "ผลลัพธ์คือ", "ch": ["index.js index .js", "index index.js js", "/home/user/app index.js .js", "index.js index js"], "a": 0, "why": "base = ชื่อไฟล์รวมนามสกุล · name = ชื่ออย่างเดียว · ext = นามสกุลมีจุดนำหน้า ส่วน dir คือ /home/user/app"}, {"l": "L9", "code": "const u = new URL('https://shop.com:8080/item/list?cat=book&page=2');\nconsole.log(u.host, u.pathname, u.searchParams.get('page'));", "q": "ผลลัพธ์คือ", "ch": ["shop.com /item/list 2", "shop.com:8080 /item/list 2", "shop.com:8080 /item/list?cat=book 2", "shop.com 8080 page=2"], "a": 1, "why": "host รวม port ด้วย (hostname ถึงจะไม่มี port) · pathname ไม่รวม query · searchParams.get('page') ได้ '2'"}, {"l": "L9", "code": "http.createServer((req,res)=>{\n  if(req.url==='/bbq'){ res.write('BBQ'); res.end(); }\n  else { res.statusCode=404; res.write('Invalid'); res.end(); }\n}).listen(8081);", "q": "เปิด http://localhost:8081/BBQ (ตัวใหญ่) ได้อะไร", "ch": ["BBQ status 200", "Invalid status 404", "หน้าโหลดค้าง", "Error"], "a": 1, "why": "เทียบด้วย === แบบตรงตัว '/BBQ' ไม่เท่ากับ '/bbq' จึงตกไป else ได้ 404"}, {"l": "L10", "code": "<form action=\"/search\" method=\"GET\">\n  <input name=\"q\"> <button>Go</button>\n</form>\nrouter.get('/search',(req,res)=>{\n  res.send('You searched ' + req.body.q);\n});", "q": "พิมพ์ cat แล้วกด Go ได้อะไร", "ch": ["You searched cat", "You searched undefined", "404", "Error: req.body undefined เสมอ"], "a": 1, "why": "GET ส่งค่ามาทาง URL (/search?q=cat) ต้องอ่านด้วย req.query.q · req.body.q จึงไม่มีค่า (ถ้าไม่ได้ใส่ express.json/urlencoded ไว้ req.body เองก็ undefined แล้วจะ error แทน ในข้อนี้ถือว่าใส่ไว้แล้ว)"}, {"l": "L10", "code": "<form action=\"/login\" method=\"POST\"> ... </form>\nrouter.get('/login',(req,res)=>res.send('OK'));\nrouter.use((req,res,next)=>res.status(404).send('Invalid Path'));", "q": "กด submit ฟอร์มนี้ได้อะไร", "ch": ["OK", "Invalid Path (404)", "Cannot POST /login แต่ status 200", "หน้าว่าง"], "a": 1, "why": "ฟอร์มส่ง POST แต่มีแค่ router.get ไม่มี router.post('/login') request จึงไหลต่อลงไปเจอ router.use ที่ตอบ 404"}, {"l": "L10", "code": "router.use((req,res,next)=>res.status(404).send('Invalid Path'));\nrouter.get('/',(req,res)=>res.send('Home'));", "q": "เปิด http://localhost:3000/ ได้อะไร", "ch": ["Home", "Invalid Path", "ทั้งสองข้อความ", "Error"], "a": 1, "why": "Express ทำ middleware ตามลำดับที่เขียน router.use อยู่บนสุดและจับทุก path ตอบไปเลยโดยไม่เรียก next() route '/' ข้างล่างจึงไม่ถูกเรียก ต้องย้าย 404 ไปไว้ท้ายสุด"}, {"l": "L10", "code": "const r1 = express.Router();\nr1.get('/add',(req,res)=>res.send('Add product'));\napp.use('/product', r1);", "q": "URL ไหนได้ 'Add product'", "ch": ["/add", "/product", "/product/add", "/add/product"], "a": 2, "why": "app.use('/product', r1) เอา /product ไปนำหน้าทุก route ใน r1 route '/add' จึงกลายเป็น /product/add"}, {"l": "L10", "code": "router.post('/form-post',(req,res)=>{\n  res.send('Hi ' + req.body.fname);\n});\n// ไม่มี express.json() และ express.urlencoded()", "q": "ส่งฟอร์ม POST ที่มี fname=Ann แล้วเกิดอะไร", "ch": ["Hi Ann", "Hi undefined", "TypeError เพราะ req.body เป็น undefined", "404"], "a": 2, "why": "ถ้าไม่ใส่ middleware แปลง body Express จะไม่สร้าง req.body ให้ (เป็น undefined) พออ่าน .fname จาก undefined ก็ error ต้องเพิ่ม router.use(express.urlencoded({extended:true}))"}, {"l": "L11", "code": "router.get('/pageview',(req,res)=>{\n  if(req.session.numviews) req.session.numviews++;\n  else req.session.numviews = 1;\n  res.send('Views: ' + req.session.numviews);\n});", "q": "เบราว์เซอร์เดียวกันเปิดหน้านี้ 3 ครั้ง ครั้งที่ 3 แสดงอะไร", "ch": ["Views: 1", "Views: 2", "Views: 3", "Views: 4"], "a": 2, "why": "ครั้งแรกยังไม่มีค่า เข้า else ได้ 1 · ครั้งที่ 2 ++ เป็น 2 · ครั้งที่ 3 เป็น 3 (ถ้าเปิดจากเบราว์เซอร์อื่นจะเริ่ม 1 ใหม่เพราะ session แยกกัน)"}, {"l": "L11", "code": "router.get('/restrict',(req,res)=>{\n  if(req.cookies['tokenID']) res.send('allowed');\n  else res.status(401).end('Error 401');\n});", "q": "ผู้ใช้ที่ logout แล้ว (เรียก res.clearCookie('tokenID')) เข้าหน้านี้ได้อะไร", "ch": ["allowed", "Error 401", "404", "หน้าโหลดค้าง"], "a": 1, "why": "clearCookie ลบ cookie tokenID ไปแล้ว req.cookies['tokenID'] จึงเป็น undefined เข้า else ตอบ 401"}, {"l": "L11", "code": "connection.query('SELECT * FROM Course WHERE dept_code=\"CIS\"', (error, results)=>{\n  console.log(results.length);\n});", "q": "ถ้ามี 4 วิชาที่ dept_code เป็น CIS จะพิมพ์อะไร", "ch": ["1", "4", "true", "[object Object]"], "a": 1, "why": "SELECT ได้ results เป็น array ของแถว length คือจำนวนแถว ส่วน INSERT/UPDATE/DELETE จะดู results.affectedRows แทน"}, {"l": "L12", "code": "const s = JSON.stringify({ name: 'Ann', age: 20 });\nconsole.log(typeof s, s);", "q": "ผลลัพธ์คือ", "ch": ["object {name:'Ann',age:20}", "string {\"name\":\"Ann\",\"age\":20}", "string {name:\"Ann\",age:20}", "object {\"name\":\"Ann\",\"age\":20}"], "a": 1, "why": "stringify แปลง object เป็น JSON ซึ่งเป็น string และชื่อ property ต้องอยู่ใน \" \" เสมอ"}, {"l": "L12", "code": "const o = JSON.parse(\"{name:'Ann'}\");", "q": "เกิดอะไรขึ้น", "ch": ["o.name เป็น 'Ann'", "SyntaxError", "o เป็น string", "o เป็น null"], "a": 1, "why": "นี่ไม่ใช่ JSON ที่ถูกต้อง ชื่อ property ต้องมีเครื่องหมายคำพูดคู่ และค่า string ต้องใช้ \" ไม่ใช่ ' ที่ถูกคือ '{\"name\":\"Ann\"}'"}, {"l": "L12", "code": "fetch('/api/nothing')            // server ตอบ 404\n  .then(res => console.log('then', res.ok, res.status))\n  .catch(err => console.log('catch'));", "q": "พิมพ์อะไร", "ch": ["catch", "then true 404", "then false 404", "ไม่พิมพ์อะไร"], "a": 2, "why": "fetch reject (ไป catch) เฉพาะตอนส่ง request ไม่ได้เลย เช่นเน็ตหลุด ถ้า server ตอบ 404 ถือว่าได้ response จึงเข้า then โดย ok เป็น false เพราะไม่อยู่ในช่วง 200–299"}, {"l": "L12", "code": "let r = new XMLHttpRequest();\nr.open('GET', url);\nr.onload = () => console.log(r.readyState, r.status);\nr.send();", "q": "ถ้าสำเร็จ onload พิมพ์อะไร", "ch": ["1 200", "4 200", "3 200", "4 OK"], "a": 1, "why": "onload ทำงานเมื่อโหลดเสร็จ ซึ่งตรงกับ readyState 4 (DONE) · status เป็นตัวเลข 200 ส่วนคำว่า OK อยู่ใน statusText"}, {"l": "L12", "code": "localStorage.setItem('n', 5);\nconsole.log(typeof localStorage.getItem('n'));", "q": "ผลลัพธ์คือ", "ch": ["number", "string", "object", "undefined"], "a": 1, "why": "LocalStorage เก็บทั้ง key และ value เป็น string ใส่ 5 เข้าไปก็ได้ '5' กลับมา ถ้าจะเก็บ object ต้อง JSON.stringify ก่อน"}, {"l": "L13", "code": "route.get('/student/:id',(req,res)=>{\n  res.send(typeof req.params.id + ' ' + req.params.id);\n});", "q": "เรียก GET /student/42 ได้อะไร", "ch": ["number 42", "string 42", "undefined 42", "string :id"], "a": 1, "why": "ค่าที่มาจาก URL เป็น string เสมอ req.params.id จึงเป็น '42' ถ้าต้องการตัวเลขต้อง Number() หรือ parseInt เอง"}, {"l": "L13", "code": "route.post('/student',(req,res)=>{\n  let student = req.body.student;\n  if(!student) return res.status(400).send({error:true, message:'Please provide student information'});\n  ...\n});", "q": "ส่ง POST /student โดย body เป็น {} ได้อะไร", "ch": ["200 {error:false}", "400 {error:true, message:...}", "404", "500"], "a": 1, "why": "body ว่าง req.body.student เป็น undefined !student จึงเป็น true ตอบ 400 Bad Request ตามโค้ด"}, {"l": "L13", "code": "const token = req.headers.authorization.split(' ')[1];\n// header ที่ส่งมา: Authorization: Bearer abc.def.ghi", "q": "token มีค่าอะไร", "ch": ["Bearer", "abc.def.ghi", "Bearer abc.def.ghi", "abc"], "a": 1, "why": "split(' ') แยกเป็น ['Bearer','abc.def.ghi'] index 1 คือตัว token ส่วน token เองมี 3 ท่อนคั่นจุด (header.payload.signature)"}, {"l": "L13", "code": "module.exports = (req,res,next)=>{\n  try { jwt.verify(token, process.env.SECRET); next(); }\n  catch(e){ res.status(401).json({error:true}); }\n};\nrouter.get('/students', authorize, handler);", "q": "token หมดอายุแล้ว (เกิน expiresIn) เรียก /students ได้อะไร", "ch": ["รายชื่อนักศึกษา", "401 {error:true}", "404", "handler ทำงานแต่ไม่มีข้อมูล"], "a": 1, "why": "verify ตรวจ exp ด้วย ถ้าหมดอายุจะ throw error เข้า catch ตอบ 401 และไม่เรียก next() handler จึงไม่ทำงาน"}, {"l": "L13", "code": "// หน้าเว็บที่ http://localhost:5500\nfetch('http://localhost:3000/students')\n// server ฝั่ง 3000 ไม่ได้ใช้ cors()", "q": "เกิดอะไรขึ้น", "ch": ["ได้ข้อมูลปกติ", "เบราว์เซอร์บล็อกเพราะ CORS", "404", "server ล่ม"], "a": 1, "why": "port ต่างกัน (5500 กับ 3000) นับเป็นคนละ origin same-origin policy จึงบล็อก แก้ด้วย app.use(cors()) หรือตั้ง Access-Control-Allow-Origin"}, {"l": "L14", "code": "function Hello(props){ return <h1>Hi, {props.name}</h1>; }\n<Hello name=\"Ann\" />", "q": "แสดงผลอะไร", "ch": ["Hi, {props.name}", "Hi, Ann", "Hi, name", "Hi, undefined"], "a": 1, "why": "{ } ใน JSX คือใส่ค่า expression · props.name มาจาก attribute name=\"Ann\" ที่ parent ส่งมา"}, {"l": "L14", "code": "<button onClick={this.handleClick()}>Click</button>", "q": "ปัญหาของโค้ดนี้คือ", "ch": ["ไม่มีปัญหา", "handleClick ถูกเรียกทันทีตอน render แทนที่จะรอคลิก", "ต้องเขียน onclick ตัวเล็ก", "ต้องใส่เป็น string \"handleClick()\""], "a": 1, "why": "ใส่ () คือเรียกฟังก์ชันตอน render แล้วเอาค่าที่คืนมาเป็น handler ที่ถูกคือ onClick={this.handleClick} หรือ onClick={() => this.handleClick()}"}, {"l": "L14", "code": "class Btn extends React.Component {\n  constructor(p){ super(p); this.state={n:0}; }\n  handleClick(){ this.setState({n: this.state.n+1}); }\n  render(){ return <button onClick={this.handleClick}>{this.state.n}</button>; }\n}", "q": "กดปุ่มแล้วเกิดอะไร", "ch": ["เลขเพิ่มทีละ 1", "TypeError เพราะ this เป็น undefined", "เลขเพิ่มทีละ 2", "ไม่เกิดอะไรเลย ไม่มี error"], "a": 1, "why": "ส่ง this.handleClick ไปโดยไม่ bind พอ React เรียก ค่า this ข้างในเป็น undefined this.setState จึง error แก้ด้วย this.handleClick = this.handleClick.bind(this) ใน constructor หรือเขียนเป็น handleClick = () => {...}"}, {"l": "L14", "code": "handleClick(){ this.state.n = this.state.n + 1; }   // bind แล้ว", "q": "กดปุ่มแล้วหน้าจอเป็นยังไง", "ch": ["เลขเพิ่มทันที", "เลขไม่เปลี่ยน เพราะไม่ได้เรียก setState", "error", "เลขกลับเป็น 0"], "a": 1, "why": "แก้ state ตรง ๆ React ไม่รู้ว่าเปลี่ยน จึงไม่ re-render ต้องใช้ this.setState เท่านั้น"}, {"l": "L14", "code": "handleClick(i){\n  const squares = this.state.squares.slice();\n  if (findWinner(squares) || squares[i]) return;\n  squares[i] = this.state.xIsNext ? 'X' : 'O';\n  this.setState({ squares, xIsNext: !this.state.xIsNext });\n}", "q": "เริ่มเกม (xIsNext = true) กดช่อง 0 แล้วกดช่อง 0 ซ้ำ ช่อง 0 เป็นอะไร และตาต่อไปคือใคร", "ch": ["X, ตาของ O", "O, ตาของ X", "X, ตาของ X", "ว่าง, ตาของ X"], "a": 0, "why": "กดครั้งแรกช่อง 0 = X แล้ว xIsNext กลายเป็น false · กดซ้ำ squares[0] มีค่าแล้วจึง return ทันที ไม่เปลี่ยนอะไร ยังเป็นตาของ O"}, {"l": "L14", "code": "const fruits = ['apple','banana'];\nconst list = fruits.map((f,i) => <li key={i}>{f}</li>);", "q": "key มีไว้ทำอะไร", "ch": ["กำหนดลำดับการแสดงผล", "ให้ React รู้ว่า item ไหนเปลี่ยน เพิ่ม หรือถูกลบ", "ใช้เป็น id ของ CSS", "ไม่จำเป็น ใส่หรือไม่ใส่ก็เหมือนกัน"], "a": 1, "why": "key เป็นตัวระบุที่ไม่ซ้ำกันในรายการ React ใช้ตอน diffing เพื่อจับคู่ item เก่ากับใหม่ ถ้าไม่ใส่จะมี warning"}, {"l": "L14", "code": "<input name=\"lastname\" value={this.state.lastname} onChange={this.handleChange} />\nhandleChange(e){ this.setState({ [e.target.name]: e.target.value }); }", "q": "พิมพ์ Lee ในช่องนี้ state ไหนเปลี่ยน", "ch": ["state.name", "state.lastname", "state.value", "state['e.target.name']"], "a": 1, "why": "[e.target.name] เป็น computed property name เอาค่าของ attribute name ('lastname') มาเป็นชื่อ key จึงอัปเดต state.lastname = 'Lee'"}]};
