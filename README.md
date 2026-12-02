# ปฏิทินอ่านหนังสือสอบ (Study Planner)

https://rawinan-txt.github.io/final_year2/

เว็บแอปหน้าเดียวสำหรับวางแผนอ่านหนังสือสอบปลายภาค มีปฏิทิน เนื้อหาสรุปแต่ละบท (โหมดสรุป/อ่านเต็ม) รูปจากสไลด์ และแบบทดสอบที่กดตอบแล้วเห็นเฉลยทันที

เป็นไฟล์ static ล้วน ไม่มี build step และไม่ต้องลง package

## รันในเครื่อง

```bash
python3 -m http.server 8000
# แล้วเปิด http://localhost:8000
```

## Deploy

อัปทั้งโฟลเดอร์ขึ้น static host ได้เลย:

- **GitHub Pages:** Settings → Pages → Deploy from a branch → `main` / `(root)`
- **Netlify / Vercel:** import repo นี้ เลือก framework เป็น Other และเว้น build command ว่าง

## โครงไฟล์

- `index.html` หน้าแอปทั้งหมด (HTML + CSS + JS)
- `content-232.js`, `content-211.js`, `content-241.js` เนื้อหาแต่ละวิชา
- `diagrams.js` แผนภาพประกอบ
- `img/` รูปจากสไลด์

ความคืบหน้าและคำตอบแบบทดสอบเก็บใน `localStorage` ของเบราว์เซอร์แต่ละเครื่อง
