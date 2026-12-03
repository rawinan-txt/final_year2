window.CONTENT=window.CONTENT||{};
CONTENT['261']={
'Detailed DFD':{file:'ITDS261/L6, L7',
sum:`
## ★ สัญลักษณ์ 4 ตัว
- **External entity** (สี่เหลี่ยม) = คน องค์กร หรือระบบภายนอกที่ส่งหรือรับข้อมูล
- **Process** (วงกลม / สี่เหลี่ยมมุมมน) = แปลง input เป็น output · ตั้งชื่อเป็น **กริยา + กรรม** เช่น "คำนวณราคาตั๋ว"
- **Data flow** (ลูกศร) = ข้อมูลที่เคลื่อนที่ ต้องมีชื่อเป็น**คำนาม**เสมอ
- **Data store** (เส้นคู่ / สี่เหลี่ยมเปิดข้าง) = ที่เก็บข้อมูล เช่น D1 ตั๋ว
- แบบ Yourdon/DeMarco ใช้วงกลม · แบบ Gane/Sarson ใช้สี่เหลี่ยมมุมมน

## ★ กฎที่ห้ามผิด
- data flow ทุกเส้น**ต้องเริ่มหรือจบที่ process** (entity → store, store → store, entity → entity ผิด)
- process ต้องมี input อย่างน้อย 1 และ output อย่างน้อย 1 (ชื่อเรียกทั่วไป: ไม่มี output = black hole, ไม่มี input = miracle)
- data flow ห้ามแตกเป็นหลายเส้นจากจุดเดียว · ห้ามไม่มีชื่อ
- **Balancing**: flow เข้าออกของ process แม่ต้องไปโผล่ครบใน diagram ลูก
- เลข process: context = 0 · level 1 = 1, 2, 3 · level 2 = 1.1, 1.2 · level 3 = 1.1.1
- context diagram มี process เดียว (เลข 0) · level ละไม่เกิน 7 process`,
full:`
## Part 2 ออกอะไร
Final guideline บอกว่า Part 2 (25 คะแนน) มี **Detailed DFD** · ฝึกจากโจทย์ Zoo Ticketing System (Exercise 3) ที่ให้วาด DFD Level 1 ทุก process แล้วเลือก 1 process ไปวาด Level 2

## ★ Flow modeling คืออะไร (L6 p.5–9)
- structured analysis มองข้อมูลกับ process แยกกัน · process แปลงข้อมูลขณะที่ข้อมูลไหลผ่านระบบ
- DFD แสดงว่าข้อมูลถูกแปลงอย่างไรระหว่างเคลื่อนที่ในระบบ · input → computer-based system → output

## ★ สัญลักษณ์ (L6 p.10–16)
@img se-d10 | สัญลักษณ์แบบ Yourdon/DeMarco และ Gane/Sarson
- **External entity**: ผู้ผลิตหรือผู้ใช้ข้อมูลที่อยู่นอกระบบ เช่น คน อุปกรณ์ เซนเซอร์ ระบบอื่น · ข้อมูลต้องมีต้นทางและปลายทางเสมอ
- **Process**: ตัวแปลงข้อมูล เช่น compute taxes, format report · ใส่ process ที่ คำนวณ, ตัดสินใจ, เรียง/กรอง/สรุป, จัดเป็นรายงาน, สั่ง process อื่น, ใช้ข้อมูลที่เก็บไว้ (CRUD)
- **Data flow**: ข้อมูลที่เคลื่อนที่ · input ของ process, output ของ process, หรือการสร้าง/ลบ/แก้ข้อมูลใน data store
- **Data flow packet**: ข้อมูลที่ไปด้วยกันให้รวมเป็นเส้นเดียว แม้จะมีหลายเอกสาร
- **Data store**: ข้อมูลที่เก็บไว้ใช้ทีหลัง · ลูกศร**ออกจาก** store = อ่านข้อมูล · ลูกศร**เข้า** store = update / เพิ่มข้อมูล

## ★ ลำดับชั้นของ DFD (L6 p.17–24)
- business process ซับซ้อนเกินจะใส่ diagram เดียว จึงแตกเป็น level (decomposition) · child diagram ขยายส่วนหนึ่งของ parent
- เริ่มจาก **context diagram (level 0)** เสมอ · มี process เดียว (process 0) · แสดงทุก external entity
@img se-d22 | context (P) ถูกแตกเป็น p1–p5 ใน level 1 โดย flow a, b, x, y ยังครบ
- แตก bubble ไปจนแต่ละอันทำแค่เรื่องเดียว · ระบบส่วนใหญ่ใช้ 3–7 level

## ★ Balancing และความต่างระหว่าง parent กับ child (L6 p.25–26)
@img se-d26 | child ต้องมี flow เข้าออกตรงกับ process แม่ · เพิ่ม process, flow error และ data store ภายในได้
- flow ของ parent ต้องลงมาอยู่ใน child ครบ · child เพิ่ม process ใหม่และ flow ใหม่ได้
- data store ที่ใช้ใน parent ต้องตรงกันใน child · เส้น error และไฟล์ transaction เพิ่มใน child ได้

## ★ กฎของ DFD (L6 p.27–30)
@img se-d28 | ข้อห้าม 3 ข้อ
- data flow ต้องมีชื่อ และชื่อบอก "ข้อมูลอะไร" ไม่ใช่ "ทำยังไง"
- data flow ต้องเริ่มและ/หรือจบที่ process
- data flow ห้ามแตกเป็นหลายเส้น
- process ต้องมี input และ output อย่างน้อยอย่างละ 1
**Internal consistency**
- context diagram ต้องมี มี process เดียว เลข 0 มี input จาก entity อย่างน้อย 1 และ output ไป entity อย่างน้อย 1
- detailed DFD มี process 1–7 ตัว
- external entity อยู่บน context diagram เท่านั้น (ตามสไลด์) ต้องต่อกับ process และมีชื่อ
- data flow เชื่อม process กับ process, store หรือ entity · flow เข้า/ออก store มีข้อมูลเป็นส่วนย่อยของ store
- data store ต้องอยู่ระหว่างสอง process และมีชื่อ

**Hierarchical consistency** (p.31–32)
- ทุก diagram ต้องมี parent ยกเว้น context · process แตกเป็น diagram ลูกหรือ process spec · เลขตาม parent
- flow เข้า (ออก) ของ parent ต้องเป็น flow เข้า (ออก) ใน child และกลับกัน
- flow ที่แตกจากเส้นเดียวใน parent ต้องรวมกันได้เท่ากับเส้นนั้น

## ★ เลข process (L6 p.33–34)
- context = level 0 · level 1 = 1, 2, 3 · level 2 = 1.1, 1.2 · level 3 = 1.1.1

## ★ ตัวอย่าง Library Query System (L6 p.35–37)
@img se-d35 | Level 0: Student, Publishers กับ process 0
@img se-d36 | Level 1: 1 Search for book · 2 Check member status
@img se-d37 | Level 2 ของ process 1: 1.1 ค้นตามชื่อหนังสือ · 1.2 ค้นตามชื่อผู้แต่ง

## ★ ฝึกหาจุดผิด (L6 p.38–42)
@img se-d42 | List the errors
- ดูให้ครบ: entity ต่อ entity ตรง · entity ต่อ store ตรง · store ต่อ store · process ไม่มี input หรือ output · flow ไม่มีชื่อ · เลข process ไม่ตรง parent

## ★ ขั้นตอนวาด DFD จากโจทย์
- อ่านโจทย์ แล้ววงคำนามที่เป็น **ผู้ใช้/ระบบภายนอก** (entity) · คำกริยาที่ระบบทำ (process) · ข้อมูลที่ต้องเก็บ (store)
- context: ระบบ 1 วง + entity รอบ ๆ + flow เข้าออก
- level 1: แตกเป็น process หลักไม่เกิน 7 · เพิ่ม data store · ตรวจว่า flow ระหว่างระบบกับ entity ครบเท่า context
- level 2: เลือก 1 process แตกเป็น x.1, x.2 ... · flow เข้าออกต้องตรงกับ process x

**ตัวอย่าง Zoo Ticketing System**
- entity: ผู้เยี่ยมชม · เจ้าหน้าที่ขายตั๋ว · ผู้ดูแลระบบ · (ระบบชำระเงิน/ธนาคาร ถ้าจะแยก)
- process level 1 ที่เป็นไปได้: 1 ซื้อตั๋วออนไลน์ · 2 ขายตั๋วหน้าจุดบริการ · 3 ตรวจสอบตั๋ว · 4 ยกเลิกตั๋วและคืนเงิน · 5 จัดการรอบและราคา · 6 จัดการบัญชีเจ้าหน้าที่ · 7 สร้างรายงาน
- data store: D1 ตั๋ว/การจอง · D2 ราคาและรอบเข้าชม · D3 การชำระเงิน · D4 บัญชีเจ้าหน้าที่
- level 2 ของ "1 ซื้อตั๋ว": 1.1 เลือกประเภทและวันที่ → 1.2 คำนวณราคา (อ่าน D2) → 1.3 รับชำระเงิน (เขียน D3) → 1.4 ออกตั๋ว Booking ID + QR (เขียน D1)
! ตัวอย่างนี้ผมแบ่ง process เอง เพื่อเป็นแนว · ในสไลด์ไม่มีเฉลย

## ★ Process specification (L7 p.10–18)
@img se-p15 | Structured English: sequence, if-then-else, case
- PSPEC อธิบายว่าใน process ทำอะไร: narrative · pseudocode (PDL) · สมการ · ตาราง · diagram
- **Structured English** = ภาษาอังกฤษแบบมีโครงสร้าง (sequence, if, case, loop)
- **Decision table** = ตารางเงื่อนไขกับ action ที่ใช้ทำตาม policy
- **Control flow** = เหตุการณ์ (event) วาดเป็น**ลูกศรเส้นประ** · ใช้ CSPEC (state diagram, state transition table, decision table)`},

'ECP and BVA':{file:'ITDS261/L12, L13',
sum:`
## ★ ECP (Equivalence Class Partitioning)
- black-box · แบ่ง input เป็นกลุ่มที่ระบบทำงานเหมือนกัน · **เลือกตัวแทน 1 ค่าต่อกลุ่ม**
- มี class **valid** และ **invalid** (น้อยกว่าช่วง / มากกว่าช่วง)
- ตัวอย่าง Age 18–56 → invalid ≤17 · valid 18–56 · invalid ≥57

## ★ BVA (Boundary Value Analysis)
- ทดสอบ**ที่ขอบ**ของแต่ละ class: ขอบ, ขอบ−1, ขอบ+1
- ตารางมี 4 ช่อง: **All cases** (ทุกค่ารอบขอบล่างและขอบบน) → **Belonging cases** (เฉพาะค่าที่อยู่ใน class) → **Reduced** (เหลือแค่ขอบล่างกับขอบบนของ class) → **Expected result**
- ใช้ได้กับค่าที่เรียงลำดับได้ (ordinal) เท่านั้น

## ★ ตัวอย่างอุทยาน (Ex 5)
- <0 invalid · 0–11 ฟรี · 12–17 100 · 18–60 200 · >60 100
- reduced: −1 · 0, 11 · 12, 17 · 18, 60 · 61`,
full:`
## ★ Black-box testing (L12 p.20–21)
- เรียกว่า behavioral / functional testing · ดูจาก requirement ไม่ดูโค้ด · ทดสอบที่ interface
- หาข้อผิดพลาด: ฟังก์ชันผิดหรือหาย · interface · data structure / database · behavior หรือ performance · initialization/termination
- เทคนิคในวิชา: **ECP** และ **BVA**

## ★ ECP (L12 p.22–26)
@img se-t22 | หา max ของ 2 ตัวเลข แบ่ง 3 class
- แบ่ง input เป็น class ที่ "ถ้าตัวหนึ่งผิด ตัวอื่นในกลุ่มก็น่าจะผิดเหมือนกัน" · ใช้ตัวแทนกลุ่มละ 1
- **Age 18–56**: valid 18–56 · invalid ≤17 · invalid ≥57
- **1–1000**: invalid ≤0 · valid 1–1000 · invalid ≥1001
- **รับแค่ 75, 253, 414**: valid = 3 ค่านั้น · invalid = ค่าอื่น
- **อุทยาน** (ฟรี <12 · 18–60 200 บาท · <18 และ >60 100 บาท): invalid <0 · 0–11 ฟรี · 12–17 100 · 18–60 200 · >60 100

**ส่วนลดออนไลน์ (L13 Ex 6)**
- ≤0 → −5 invalid · 1–500 → 450 ไม่ลด · 501–999 → 658 ลด 5% · 1,000–4,999 → 2,599 ลด 10% · 5,000–100,000 → 45,100 ลด 20% · >100,000 → 111,111 invalid
! สังเกต: เฉลยในสไลด์ใส่ 500 ไว้กลุ่มไม่ลด ทั้งที่โจทย์เขียน "< 500 ไม่ลด, 500–999 ลด 5%" · ตอนสอบให้อ่านเงื่อนไขในโจทย์ให้ดีว่าขอบเป็น < หรือ ≤ แล้วยึดตามโจทย์

## ★ วิธีทำตาราง ECP
- หัวตาราง: Class · Representative · Expected result
- ใส่ class invalid ทั้งฝั่งต่ำและฝั่งสูง (ถ้ามี) · ตัวแทนเลือกค่ากลาง ๆ ในช่วง

## ★ BVA (L12 p.27–30)
- ขอบมักเกิด bug · ทดสอบที่ขอบ ไม่ใช่แค่ค่ากลาง
- ทำ ECP ก่อน แล้วเพิ่ม test ที่ boundary, +1, −1
- reduced: มองว่าขอบอยู่ "ระหว่าง" เลข เช่น ขอบ 12 → normal 11, 12, 13 · reduced 12, 13
- ใช้กับค่าที่เรียงลำดับได้เท่านั้น
@img se-t28 | ตัวอย่าง Age classification

**อ่านตาราง BVA (ทำตามนี้ได้ทุกโจทย์)**
- **All cases**: ขอบล่าง−1, ขอบล่าง, ขอบล่าง+1 · ขอบบน−1, ขอบบน, ขอบบน+1
- **Belonging cases**: ตัดค่าที่ไม่อยู่ใน class ทิ้ง (เหลือ ขอบล่าง, ขอบล่าง+1, ขอบบน−1, ขอบบน)
- **Reduced class**: เหลือขอบล่างกับขอบบนของ class
- class invalid ฝั่งต่ำ: All = ขอบ−1, ขอบ · Belonging = ขอบ−1
- class invalid ฝั่งสูง: All = ขอบ, ขอบ+1 · Belonging = ขอบ+1

**1–1000 (Ex 4)**
- <1: all 0, 1 · belonging 0 · reduced 0
- 1–1000: all 0, 1, 2, 999, 1000, 1001 · belonging 1, 2, 999, 1000 · reduced 1, 1000
- >1000: all 1000, 1001 · belonging 1001 · reduced 1001
- test case: 0 invalid · 1 valid · 1000 valid · 1001 invalid

@img se-t30 | Ex 5 อุทยาน พร้อม expected result
**อุทยาน (Ex 5)**
- <0: −1 → Error
- 0–11: all −1,0,1,10,11,12 · belonging 0,1,10,11 · reduced 0, 11 → ฟรี
- 12–17: reduced 12, 17 → 100
- 18–60: reduced 18, 60 → 200
- >60: 61 → 100

**ส่วนลดออนไลน์ (L13 Ex 7)**
- ≤0: −1 → Error · 1–500: 1, 500 → ไม่ลด · 501–999: 501, 999 → 5% · 1,000–4,999: 1000, 4999 → 10% · 5,000–100,000: 5000, 100000 → 20% · >100,000: 100001 → Error`},

'Path analysis':{file:'ITDS261/L12, L13',
sum:`
## ★ ขั้นตอน (white-box)
- ① วาด **flowchart** จากโค้ด: S = statement · C = decision (เพชร) · ใส่เลขให้ทุกเส้น (segment)
- ② **จำนวน independent path = #decision + 1** (cyclomatic number)
- ③ list ทุก path ที่เป็นไปได้
- ④ เลือก **linearly independent set**: แต่ละ path ใหม่ต้องมี**อย่างน้อย 1 เส้นที่ยังไม่เคยผ่าน**

## ★ จำ
- if ธรรมดา: 1 decision → 2 path
- loop: 1 decision → 2 path (ไม่เข้า loop / เข้า 1 รอบ)
- if 3 อันเรียงกัน: logical path = 2³ = 8 · independent = 3+1 = 4
- if/elif 4 ชั้น (Ex 8 zoo): decision 4 → independent 5`,
full:`
## ★ White-box testing (L12 p.31–32)
- เรียก glass-box / structural testing · ดู logic ภายในโค้ด · ใช้ control structure สร้าง test case
- สร้าง test ที่: ผ่านทุก independent path อย่างน้อย 1 ครั้ง · ทุก decision ทั้ง true และ false · loop ที่ขอบและในช่วง · ตรวจ data structure ภายใน
- path analysis: วิเคราะห์จำนวน path แล้วเลือกว่าจะทดสอบ path ไหน
- coverage เรียงจากมากไปน้อย: **logical paths > independent paths > branch coverage > statement coverage**

## ★ อ่าน flowchart (L12 p.33)
@img se-t33 | if 1 ตัว: path1 S1–C1–S3 (1,4) · path2 S1–C1–S2–S3 (1,2,3)
- เขียน path ได้ 2 แบบ: ลำดับ node (S1–C1–S3) หรือ ลำดับ segment (1,4)

## ★ CASE structure (L12 p.34)
@img se-t34 | 3 decision → 4 independent path
- path1 S1-C1-S2-S5 · path2 S1-C1-C2-S3-S5 · path3 S1-C1-C2-C3-S4-S5 · path4 S1-C1-C2-C3-S5

## ★ Loop (L12 p.35)
@img se-t35 | loop: path1 (1,4) ไม่เข้า · path2 (1,2,3,4) เข้า 1 รอบ

## ★ Linearly independent set (L12 p.36–37)
@img se-t36 | ตาราง path × segment ใช้ตรวจว่าแต่ละ path มีเส้นใหม่
- ① จำนวน independent path = **#decision + 1**
- ② list ทุก path
- ③ เลือกชุดที่ path ใหม่แต่ละอันมีเส้นใหม่อย่างน้อย 1 เส้น
- ทำตาราง: แถว = path · คอลัมน์ = segment · ใส่ 1 ถ้าผ่าน · path ไหนไม่มี 1 ในคอลัมน์ใหม่ = ไม่ independent
@img se-t37 | 3 decision เรียงกัน: logical 8 path · independent 4 path
- ชุดหนึ่งที่ใช้ได้: (1,2,4,6,9) · (1,2,4,6,8) · (1,2,4,5,7,9) · (1,3,6,9) · ชุดคำตอบมีได้หลายชุด

## ★ Exercise 8 (L13 p.39) ทำเอง
[[class Zoo:
  def get_ticket_price(self, age):
    if 0 < age <= 12:    return 50
    elif 13 <= age <= 20: return 100
    elif 21 <= age <= 60: return 150
    elif age > 60:        return 100]]
- flowchart: C1 (0<age≤12) T→return 50 · F→C2 (13–20) T→100 · F→C3 (21–60) T→150 · F→C4 (>60) T→100 · F→จบ (ไม่ return)
- decision = 4 → **independent path = 5**
- path ทั้งหมด = 5 (if/elif ต่อกัน แต่ละ path ออกที่ return ต่างกัน): C1T · C1F-C2T · C1F-C2F-C3T · C1F-C2F-C3F-C4T · C1F-C2F-C3F-C4F
- ชุด linearly independent = ทั้ง 5 path นี้ (แต่ละ path เพิ่มเส้น T ใหม่ หรือเส้น F สุดท้าย)
- test case ตัวอย่าง: age 5 → 50 · 15 → 100 · 30 → 150 · 70 → 100 · 0 → ไม่มีค่าคืน (เจอ bug ตอน age ≤ 0)
! ถ้านับเงื่อนไขย่อย (0<age และ age≤12 แยกกัน) decision จะเป็น 7 · ในสไลด์นับ decision ตามกล่องเพชร ถ้าโจทย์ไม่บอก ให้วาดตามรูปแบบที่อาจารย์ใช้ (1 เพชรต่อ if)

## ★ เมื่อไหร่หยุดทดสอบ (L12 p.39–41)
- รัน test ครบตามแผน และแก้ปัญหาที่เจอหมด · หรือหาไม่เจอแล้ว (problem find rate ลดลง) · defect seeding
- **Inspection** ถูก หาเจอเร็ว ใช้กับเอกสารได้ · **Testing** แก้แพงกว่า ใช้ได้กับโค้ดเท่านั้น เจอช้ากว่า`},

'L8':{file:'ITDS261/L8',
sum:`
## ★ UI design process 4 phase (วนเป็นเกลียว)
- ① user, task, environment analysis ② interface design ③ construction/implementation ④ interface validation
## ★ Golden rules (Theo Mandel)
- **Place the user in control** · **Reduce the user's memory load** · **Make the interface consistent**
## ★ Prototype
- **Low fidelity**: หยาบ เน้นโครงสร้าง ใช้ช่วงแรก (paper, click-through)
- **High fidelity**: ละเอียดเหมือนจริง ใช้ทดสอบ usability ก่อนพัฒนา (digital, coded)`,
full:`
## ★ UI (L8 p.4–9)
- ส่วนที่ผู้ใช้เห็นชัดที่สุด · ปัญหาหลัก 2 อย่าง: flow of interactions · look and feel
- ประเภท: **CLI** (คำสั่งข้อความ) · **text menu** · **GUI** · touchscreen · **VUI** (เสียง เช่น Siri) · gesture · **AR** · **VR**
- กฎพื้นฐาน: น่าดึงดูด · ใช้ง่าย · ตอบสนองเร็ว · เข้าใจชัด · สม่ำเสมอทุกหน้าจอ

## ★ UI design process (L8 p.10–16)
@img se-f3 | วนเป็นเกลียว 4 phase
- **Phase 1** user, task, environmental analysis: ผู้ใช้เป็นใคร มีทักษะแค่ไหน ทำงานอะไร สภาพแวดล้อม (ยืน/นั่ง แสง เสียง)
- **Phase 2** interface design: interface objects, actions · ประเด็น response time, command structure, error handling
- **Phase 3** construction: เริ่มจาก prototype แล้ววนปรับ (iterative)
- **Phase 4** validation: ทำ task ได้ครบ รองรับทุกรูปแบบ ใช้ง่าย เรียนรู้ง่าย ผู้ใช้ยอมรับ

## ★ Golden rules (L8 p.17–20)
- **Place the user in control**: ไม่บังคับ mode ที่ไม่ต้องการ (ออกจาก spell check ได้ง่าย) · โต้ตอบได้หลายทาง (keyboard, mouse, touch, voice) · หยุดและ undo ได้ · ผู้ใช้เก่งปรับแต่งได้ · ซ่อนเรื่องเทคนิค · ทำงานกับวัตถุบนจอตรง ๆ (ลากไฟล์ลงถังขยะ)
- **Reduce memory load**: ไม่ต้องจำเยอะ · default ที่สมเหตุผล · shortcut ที่เดาได้ (Ctrl+S) · ใช้ metaphor จากโลกจริง (ไอคอนบ้าน = หน้าแรก) · แสดงข้อมูลเป็นชั้น
- **Make consistent**: บอก context (ชื่อหน้าต่าง ไอคอน สี) · สม่ำเสมอทั้งระบบ · ไม่เปลี่ยน pattern ที่คนคุ้น (Ctrl+S ต้องเป็น save)

## ★ Prototype (L8 p.21–25)
- **Low fidelity**: เรียบง่าย หยาบ · เน้นโครงสร้างและฟังก์ชัน ไม่เน้นรายละเอียด · ได้ feedback ช่วงแรก · เช่น paper prototype, click-through
- **High fidelity**: ละเอียด มี UI จริง เนื้อหาและ interaction · ใกล้ของจริง (มี animation) · ทดสอบผู้ใช้ได้แม่น · validate ก่อนพัฒนา · เช่น digital prototype, coded prototype`},

'L9':{file:'ITDS261/L9',
sum:`
## ★ Architectural vs Detailed design
- **Architectural** (high-level) = ส่วนหลักของระบบ หน้าที่ interface และความสัมพันธ์ (เช่น แยก UI ออกจากโค้ดอื่น)
- **Detailed** = ภายใน component: class, algorithm, data structure, schema (เช่น ใช้ binary search, เก็บใน hash table)
## ★ Architectural styles
- pipe & filter · data-centered · layered · client-server · microservice · call & return
## ★ Design principles
- Basic: **Feasibility, Adequacy, Economy, Changeability**
- Constructive: **Modularity** (small, info hiding, least privilege, **high cohesion, low coupling**) · **Implementability** (simplicity, design with/for reuse) · **Aesthetic** (beauty, symmetry, balance, proportion)
- cohesion ดีสุด = functional · แย่สุด = coincidental · coupling ดีสุด (ที่ทำได้จริง) = data · แย่สุด = content`,
full:`
## ★ Design architecture (L9 p.6–13)
- เริ่มจาก requirement · ซอฟต์แวร์จะมีโครงสร้างยังไง มี component อะไร สัมพันธ์กันยังไง
@img se-f7 | detailed design มาจาก requirement และ architecture
- **Architectural design**: กำหนดส่วนหลัก หน้าที่ คุณสมบัติ interface และความสัมพันธ์ · layers/modules, components/services, data flow & storage, security & performance, scalability, integration & APIs
- **Detailed design**: ลงรายละเอียดภายใน component · module, class & object, function & algorithm, database schema, interface & API, error handling & logging, security
- แบบฝึกในสไลด์ (เฉลยแนวคิด): binary search, hash table, Car register กับ Clock, ClockUser = **detailed** · แยก UI ออกจากโค้ด, เวลา client/server, graphics library thread-safe = **architectural**

## ★ Architectural styles (L9 p.14–22)
@img se-a15 | pipe and filter
- **Batch sequential / pipe & filter**: ข้อมูลผ่าน filter ต่อกันด้วย pipe · ข้อดี reuse filter ได้ เหมาะงานคำนวณเป็นขั้น · ข้อเสีย ไม่เหมาะ interactive, อาจต้องเพิ่ม filter แปลง, ถ้าออกแบบไม่อิสระจะ coupling สูง
- **Data-centered**: repository กลาง ทุก subsystem อ่าน/แก้ได้ · ข้อดี แชร์ข้อมูลมาก, component อิสระ, backup รวม · ข้อเสีย แก้ data model ยากและแพง, ต้องใช้ model ร่วม
- **Layered**: เป็นชั้น แต่ละชั้นพึ่งชั้นล่าง · ข้อดี portable, แตกปัญหาย่อย, เปลี่ยนชั้นได้ถ้า interface เดิม · ข้อเสีย แยกชั้นให้ชัดยาก, ชั้นเยอะ performance ลด
- **Client-server**: server ให้บริการ client ขอ · ข้อดี กระจายได้ เพิ่ม/อัปเกรด server ง่าย · ข้อเสีย จัดการยากถ้า server เป็นของคนอื่น, server รับ request เยอะเกิน
- **Microservice**: แอปเดียวแตกเป็น service เล็ก ๆ รันใน process ของตัวเอง คุยผ่าน HTTP API · deploy แยกอิสระ
- **Call & return**: main program เรียก component ย่อยต่อ ๆ กัน (ใช้มากที่สุด) · ข้อดี modular, ปรับง่าย · ข้อเสีย interface ไม่ชัดทำให้ coupling สูง

## ★ Structured design: จาก DFD เป็น structure chart (L9 p.24–39)
@img se-f9 | transform flow (ไหลเป็นสาย) เทียบ transaction flow (มีศูนย์กลางแยกทาง)
- **Transform flow**: input → แปลง → output · **Transaction flow**: มี transaction center แยกไปหลายทาง
- วิธี map: หาขอบ incoming/outgoing (หรือ transaction center) → map transform เป็น module → เพิ่ม control module → refine
- **First-level factoring**: main → input controller, processing controller, output controller · ชั้นบนตัดสินใจ ชั้นล่างทำงาน (worker)
@img se-a29 | ยิ่งขึ้นบนยิ่งตัดสินใจ ชั้นล่างเป็น worker
@img se-f10 | structure chart ที่ได้
- **Logical module** = กิจกรรมทางธุรกิจ · **Physical module** = วิธีทำจริง (เช่น 2FA → ใส่รหัสผ่าน, ยืนยันขั้นที่ 2)

## ★ Design principles (L9 p.40–64)
- **Basic**: **Feasibility** (ทำได้จริง) · **Adequacy** (ตอบความต้องการได้มาก) · **Economy** (ถูก เร็ว เสี่ยงน้อย) · **Changeability** (แก้ง่าย)
- **Constructive**: modularity · implementability · aesthetic
- **Modularity**: หน่วยเล็ก เข้าใจง่าย อิสระ คุยผ่าน interface ชัด · ข้อดี เข้าใจ document แก้ ทดสอบ ปรับ ง่ายขึ้น
- modularity principles: **Small modules** · **Information hiding** (ซ่อนรายละเอียดภายใน) · **Least privilege** (ไม่ให้เข้าถึงสิ่งที่ไม่จำเป็น) · **Cohesion** · **Coupling**
@img se-f16 | cohesion ยิ่งสูงยิ่งดี · coupling ยิ่งต่ำยิ่งดี
- **Cohesion** = ความเกี่ยวข้องกันภายใน module · **functional** สูงสุด (ทำหน้าที่เดียว) · **coincidental** ต่ำสุด (หลายอย่างไม่เกี่ยวกัน)
- **Coupling** = ความพึ่งพากันระหว่าง module · **content** สูงสุด (เข้าถึงข้อมูลภายในของอีกตัว) · **data** ต่ำสุดที่ทำได้จริง (ส่งแค่ข้อมูลที่จำเป็น) · no coupling ดีแต่ไม่สมจริง
- แบบฝึก p.56: ทำหลายหน้าที่ = low cohesion · ใช้ตัวแปรภายในของอีก module = content coupling (high) · หน้าที่เฉพาะ = high cohesion · ติดต่อผ่าน interface = low coupling · แก้ที่หนึ่งต้องแก้ที่อื่น = high coupling
- **Implementability**: **simplicity** · **design with reuse** (ใช้ของเดิม) · **design for reuse** (สร้างของที่ใช้ซ้ำได้)
- **Aesthetic**: **beauty** (เรียบ ชัด ไม่ซ้ำซ้อน ไม่ใช่เรื่อง UI) · **symmetry** (ส่วนคล้ายกันออกแบบคล้ายกัน) · **balance** (กระจายหน้าที่ ไม่มี God class) · **proportion** (ขนาดเหมาะ ไม่ใหญ่หรือเล็กเกิน)
- ส่งเสริมกัน: cohesion–coupling–info hiding · simplicity–beauty · simplicity–small modules · ขัดกัน: simplicity–design for reuse · small modules–design for reuse · cohesion–small modules`},

'L10':{file:'ITDS261/L10',
sum:`
## ★ Implementation
- แปลง detailed design เป็นโปรแกรม: **writing code, unit testing, debugging, configuration management**
- good implementation: **readability, completeness, maintainability, correctness, performance, traceability**
- style guide 3 แบบ: rules to **avoid dangers** · **enforce best practices** · **ensure consistency**
## ★ Debugging 4 phase
- **stabilization (reproduce) → localization → correction → verification**
## ★ Refactoring
- ปรับโครงสร้างภายใน **โดยไม่เปลี่ยนพฤติกรรมภายนอก** · code smells: duplicated code, long method, large class, switch, feature envy · action: extract method/class, move method, substitute algorithm
## ★ Code review
- **Fagan inspection** (1976, IBM): planning → overview → preparation → inspection → rework → follow-up
- modern code review = ทำผ่านเครื่องมือ (pull request)`,
full:`
## ★ Programming paradigms (L10 p.4–7)
- **Imperative** บอกทีละขั้น (C, Python) · **Declarative** บอกว่าอยากได้อะไร (SQL) · **OOP** object มี attribute + method · **Logic** นิยามปัญหา (Prolog)
- **No-code**: ลากวาง ไม่เขียนโค้ด · **Low-code**: ลากวาง + เขียนโค้ดเพิ่มได้ · **Vibe coding**: บอกด้วยภาษาธรรมชาติให้ AI สร้าง · ข้อจำกัดร่วม: ยืดหยุ่นน้อยกับ logic ซับซ้อน, พึ่ง platform (vibe: พึ่ง AI มากเกิน)

## ★ Implementation (L10 p.9–23)
- "Good programmers write code that humans can understand" (Fowler)
- กิจกรรม: writing code · unit testing · debugging · configuration management
- **Good implementations**: readability · completeness · maintainability · correctness · performance · traceability
- **Style guide** (Google): rules to **avoid dangers** (static, lambda, exception, thread) · **enforce best practices** (comments) · **ensure consistency** (scale เครื่องมือ, คนย้ายโปรเจกต์ได้, ทนเวลา)
- good practices: function เล็กทำเรื่องเดียว · จัดการ error ชัด · DRY · commit เล็กและบ่อย · test ระหว่างเขียน · เขียนให้คนอ่าน

## ★ Code comments 9 rules (Ellen Spertus)
- 1 ไม่ซ้ำกับโค้ด · 2 comment ดีไม่ได้แก้ตัวให้โค้ดไม่ชัด · 3 เขียน comment ให้ชัดไม่ได้ อาจเป็นที่โค้ด · 4 ช่วยลดความสับสน · 5 อธิบายโค้ดที่ไม่เป็นไปตามธรรมเนียม · 6 ใส่ลิงก์แหล่งที่มาของโค้ดที่ copy · 7 ใส่ลิงก์อ้างอิงภายนอก · 8 comment ตอนแก้ bug · 9 ใช้ comment มาร์คงานที่ยังไม่เสร็จ (TODO)

## ★ Debugging (L10 p.36–37)
- 4 phase: **stabilization (reproduction) → localization → correction → verification**
- heuristic: บาง routine มี error เยอะ · routine ที่มี error มักมีอีก · โค้ดใหม่มี error มากกว่า
- tools: code comparator · lint · interactive debugger · profiler

## ★ Refactoring (L10 p.39–43)
- "เปลี่ยนระบบโดย**ไม่เปลี่ยนพฤติกรรมภายนอก** แต่ปรับโครงสร้างภายใน" (Fowler) · ไม่ใช่การเขียนใหม่ทั้งหมด
- **Code smells**: duplicated code · long method · large class · switch statement · feature envy · intimacy
- **Refactoring actions**: extract method · substitute algorithm · move method · extract class

## ★ Code review (L10 p.44–57)
- **Fagan inspection** (IBM 1976): หา defect เพิ่มคุณภาพและ productivity · ใช้กับโค้ด design requirement test plan ได้
@img se-c48 | 6 ขั้นของ inspection
- **Planning** (เตรียมเอกสาร คน สถานที่) → **Overview** (อธิบาย แจก role) → **Preparation** (ศึกษาเอกสาร) → **Inspection** (หา defect ไม่ถกวิธีแก้) → **Rework** (ผู้เขียนแก้) → **Follow-up** (moderator ตรวจว่าแก้ครบ)
- **Modern code review**: ทำในเครื่องมือ (GitHub PR, Gerrit)
- ประโยชน์ (Google): ตรวจความถูกต้อง · คนอื่นเข้าใจได้ · โค้ดสม่ำเสมอ · ความเป็นเจ้าของร่วม · แชร์ความรู้ · บันทึกประวัติ
- checklist: implementation · dependencies · security & privacy · logic/bugs · error handling & logging · testing · readability · usability · performance · expert opinion`},

'L11':{file:'ITDS261/L11',
sum:`
## ★ Configuration management
- ควบคุมการเปลี่ยนแปลงของซอฟต์แวร์ · มาตรฐาน IEEE 828, 1042 · **configuration item** = อะไรก็ได้ที่เปลี่ยนแปลงและต้องติดตาม (โค้ด เอกสาร test config hardware)
- version id: **version numbering** (V1, V1.1) · **attribute-based** (date, creator, status)
## ★ VCS
- จุดประสงค์ 3 ข้อ: **restore previous configurations · coordinate changes · identify versions and components**
- centralized (CVS, Subversion) vs **distributed (Git)**: เกือบทุกอย่าง local, เร็ว, ทุก clone เป็น backup, offline ได้
- Git มี **staging area** · add (working → staging) · commit (staging → local repo) · push (local → remote) · pull (remote → local + merge)
## ★ Branching model
- หลัก: **master** (production-ready) · **develop** (พัฒนาสำหรับ release ถัดไป)
- รอง: **feature** · **release** · **hotfix** (แตกจาก master แก้บั๊ก production ด่วน)`,
full:`
## ★ Software configuration management (L11 p.4–7)
- ศาสตร์ของการเริ่ม ประเมิน และควบคุมการเปลี่ยนแปลงซอฟต์แวร์ ระหว่างและหลังพัฒนา · IEEE 828 (plan) · IEEE 1042 (guide)
@img se-f27 | CM process เชื่อมกับ project management และ product development
- **Configuration item**: สิ่งที่เปลี่ยนแปลงได้และต้องติดตาม: โค้ด, test driver, requirement/design doc, คู่มือ, config ของระบบ (compiler version), hardware
- **Version identification**: **version numbering** (V1, V1.1, V2.1 ชื่อไม่มีความหมาย) · **attribute-based** (date, creator, language, customer, status)

## ★ Version control system (L11 p.10–24)
- เป็นส่วนหนึ่งของ CM · จุดประสงค์: **restoring previous configurations** · **coordinating changes** · **identifying versions and components**
@img se-f29 | CVS: repository กลาง checkout/checkin
@img se-f31 | Git: distributed ทุกคนมี repository ของตัวเอง
- **Git**: ฟรี open source distributed VCS · เร็ว เล็ก · branch ถูก มี staging area
- **Distributed**: เกือบทุกอย่างทำ local · เร็ว · ทุก clone เป็น backup · ทำงาน offline · มีประวัติครบ
- **Staging area (index)**: เตรียมการเปลี่ยนแปลงก่อน commit
@img se-f32 | file status: untracked → staged → unmodified → modified
- **add**: working → staging เลือกว่าอะไรจะเข้า commit
- **commit**: staging → local repo สร้างเวอร์ชันใหม่ พร้อม message
- **pull**: remote → local (fetch + merge) อาจ conflict
- **push**: local → remote อาจถูกปฏิเสธถ้า remote มีของใหม่ที่ local ไม่มี
- "decentralized but centralized": ทุกคนมี repo แต่มี origin กลางที่ push/pull

## ★ Branch (L11 p.25–33)
- default = **master** (deployable, production) · ห้าม push สิ่งที่ไม่ได้ test
- สร้าง branch ใหม่เมื่อ: เพิ่ม feature · ทำ release ใหม่ · ทดลอง · แก้ bug
- branch/merge ง่ายใน Git แต่ merge อาจ conflict · ควรใช้ workflow ที่ตกลงกัน
@img se-f35 | Git branching model (nvie)
- **master**: production-ready เสมอ · **develop**: รวมงานล่าสุดสำหรับ release ถัดไป
- **feature** (topic): พัฒนา feature ใหม่ แตกจาก develop
- **release**: เตรียม release ให้ develop รับ feature ต่อได้
- **hotfix**: แก้ bug ด่วนบน production แตกจาก tag บน master

## ★ คำสั่ง Git ที่ควรรู้ (Git cheat sheet)
- git init · git clone [url] · git status · git add [file] · git commit -m "msg" · git branch · git checkout [branch] · git merge [branch] · git log · git diff · git fetch · git pull · git push · git reset · git stash`},

'L12–13':{file:'ITDS261/L12, L13',
sum:`
## ★ QA vs QC
- **QA** = วัดและปรับปรุงคุณภาพทั้ง**กระบวนการ**และผลิตภัณฑ์ · **QC** = ตรวจคุณภาพของ**ผลิตภัณฑ์**และหาข้อผิดพลาด
## ★ Verification vs Validation
- **Verification** = "Are we building the software **right**?" (ตรงกับ spec ของ phase ก่อน)
- **Validation** = "Are we building the **right** software?" (ตรงกับการใช้งานจริง)
## ★ Fault / Error / Failure
- **fault** = defect ในโค้ด (static) · **error** = สถานะภายในผิด · **failure** = พฤติกรรมภายนอกผิด
## ★ Test phases
- **unit** (หน่วยเล็กสุด เร็ว ถูก บ่อย) · **integration** (การเชื่อมต่อ) · **system** (ทั้งระบบเทียบ requirement แพงสุด) · **acceptance** · **regression** (แก้แล้วของเดิมไม่พัง)
- usability 5 อย่าง: **learnability, efficiency, memorability, errors, satisfaction**`,
full:`
## ★ QA, QC และเทคนิคหา error (L12 p.4–11)
- **QA**: กิจกรรมวัดและปรับปรุงคุณภาพของ product และ process · **QC**: ตรวจคุณภาพ product และหา fault · ทั้งคู่ต้องมี process, tool, ทีมที่ดี
- เทคนิคหา error: **code review** (inspection, peer review, walkthrough, static analysis) · **testing** · **static analysis** (ไม่รันโปรแกรม: syntax, ตัวแปรไม่ใช้, unreachable code, code smell, security, null pointer, coding standard) · **dynamic analysis** (ตอนรัน: runtime error, memory leak, performance, coverage, profiling) · **debugging** (reproduce → locate → fix → test again · breakpoint, step, inspect, log, stack trace) · **formal methods** (คณิตศาสตร์: model checking, theorem proving)
- **Walkthrough** = ผู้เขียนอธิบายโค้ดทีละขั้นให้ reviewer ฟัง

## ★ Quality และ V&V (L12 p.12–15)
- คุณภาพ = conforms to requirements + fit to use
- **Verification**: ผลของ phase ตรงกับ requirement ที่กำหนดใน phase ก่อนไหม → **building the software right**
- **Validation**: ประเมินตอนท้ายว่าตรงกับการใช้งานที่ตั้งใจไหม → **building the right software**
@img se-f38 | V-model: ฝั่งพัฒนาคู่กับฝั่งทดสอบ
- **Fault** = static defect · **Error** = internal state ที่ผิดจาก fault · **Failure** = พฤติกรรมภายนอกที่ผิด · ซอฟต์แวร์ไม่เสื่อมตามเวลา

## ★ Testing (L12 p.16–19)
- รันโปรแกรมบนชุด test case จำกัด · **พิสูจน์ไม่ได้ว่าถูก 100%**
- ใคร test: programmer, tester, user · ทดสอบอะไร: unit, functional, integration/system, UI
- ทำไม: acceptance, conformance, configuration, performance/stress · ยังไง: intuition, **black-box**, **white-box**, regression

## ★ Test phases (L13 p.5–18)
- **Unit**: หน่วยเล็กสุด · เล็ก เร็ว ถูก ทำบ่อย · test ดี: เน้นฟังก์ชันเดียว · เร็ว · รันอัตโนมัติใน CI/CD · ผลเหมือนเดิมทุกครั้ง
- **JUnit**: framework unit test ของ Java · @Test · assertEquals, assertTrue, assertNull ฯลฯ · test runner
- **Integration**: การทำงานร่วมกันของ unit · หาปัญหา interface, data flow, dependency (เช่น ฟังก์ชันที่ใช้ database) · ทดแทน unit test ที่ไม่พอไม่ได้
- **System**: ทั้งระบบเทียบ functional และ non-functional · functional, non-functional (performance, usability, reliability), security · แพงสุด รันไม่บ่อย
@img se-u16 | เทียบ unit / integration / system
- **Regression**: ตรวจว่าการแก้ใหม่ไม่ทำของเดิมพัง · ใช้หลังแก้ bug, เพิ่ม feature, ปรับ performance, maintenance
- เอกสาร: **test case** (template) · **test report** · **traceability record** (RTM เชื่อม requirement กับ test)

## ★ Usability (L13 p.26–30)
@img se-f51 | 5 องค์ประกอบของ usability
- **Learnability** (ทำ task ได้ง่ายครั้งแรก) · **Efficiency** (ทำได้เร็ว) · **Memorability** (กลับมาใช้แล้วจำได้) · **Errors** (ผิดน้อย แก้ได้) · **Satisfaction** (ใช้แล้วพอใจ)
- usability testing ทดสอบกับผู้ใช้จริง: **task-based** · **A/B testing** · **survey/questionnaire**
- performance measurement: เวลาทำ task · จำนวน task ต่อเวลา · อัตราสำเร็จต่อ error · เวลาแก้ error · จำนวน error · ฟีเจอร์ที่ไม่ถูกใช้ · การเปิดคู่มือ
- best practices: โค้ด modular · test ใน CI/CD · test บ่อย · mock dependency · ใช้ coverage แบบมีความหมาย ไม่ไล่ 100%`},

'L14':{file:'ITDS261/L14',
sum:`
## ★ ASE
- ใช้ AI coding agent **วางแผน เขียน ทดสอบ วนแก้** · เปลี่ยนวิธีจัดงาน ไม่ใช่แค่เครื่องมือใหม่
- AI-assisted: AI แนะนำ คนรับ/ปฏิเสธ · Agentic: คนกำหนด task → agent วางแผนและเขียน → agent รัน test วนแก้ → คนรีวิวและยืนยัน
- **LLM ≠ agent**: LLM ทำนายข้อความ ไม่มี state ทำอะไรในโลกจริงไม่ได้ · agent ใช้ LLM + tools อ่าน/แก้ไฟล์ รันคำสั่ง
## ★ องค์ประกอบ agent
- **Tools · Skills · Connectors · Memory** (memory 4 แบบ: in-context, external, episodic, semantic)
## ★ Agentic SDLC
- **Spec → Generate → Verify → Refine** (วน)
## ★ Key practices vs failure mode
- specification-first ↔ prompt-and-pray · verification-driven ↔ confidence by plausibility · context file discipline ↔ context starvation · incremental delegation ↔ overlong sessions · commit granularity · ownership (คนยังรับผิดชอบ)`,
full:`
## ★ Agentic SE (L14 p.4–9)
- ใช้ AI coding agent วางแผน implement test และ iterate · เปลี่ยนการจัดงาน ไม่ใช่แค่เครื่องมือ · ยังต้องรักษามาตรฐานและการกำกับ
@img se-g5 | AI-assisted coding เทียบ agentic development
- **LLM**: neural network ทำนายข้อความต่อ · ไม่มี state ข้ามการเรียก · ทำอะไรในโลกจริงเองไม่ได้ · ไม่รู้ว่าโค้ดรันได้จริงไหม
- **AI coding agent**: ใช้ LLM เป็นสมอง + tools · อ่านโค้ด แก้ไฟล์ รันคำสั่ง รัน test · plan → execute → observe → iterate
- taxonomy 6 ระดับ: 0 manual coding · 1 token assistance (autocomplete) · 2 task-agentic (Copilot สร้างบล็อกโค้ด) · ... ไปจนถึงอัตโนมัติมากขึ้น

## ★ ประเภท agent (L14 p.10–14)
- **ใน terminal**: Claude Code, Gemini CLI · ใช้ file system และ shell โดยตรง
- **AI-native IDE**: Cursor (เห็นทั้ง codebase แชตข้าง editor) · Windsurf (สังเกตแล้วเสนอเองเหมือน pair programmer)

## ★ องค์ประกอบ (L14 p.15–19)
- **Tools**: action พื้นฐานที่มี input/output ชัด (read file, run command)
- **Skills**: ความสามารถที่ใช้ซ้ำ ประกอบจากหลาย tool · เช่น /review, /test, security-scan, refactor-rename
- **Connectors**: เชื่อมระบบภายนอกนอก file system (GitHub, database, API, CI/CD)
- **Memory**: ข้อมูลที่อยู่ข้ามขั้น ข้าม session ข้าม agent
@img se-g19 | memory 4 แบบ
- **In-context** (ใน session) · **External** (ไม่มีกำหนด เช่น CLAUDE.md, vector DB) · **Episodic** (สรุปงานที่ทำ) · **Semantic** (ข้อเท็จจริงของ codebase, convention)

## ★ Agentic SDLC (L14 p.20–28)
- **Spec**: บอกว่าต้องได้อะไร · context · inputs/outputs · behavior rules (≥5) · constraints (ห้ามทำอะไร) · examples (ปกติ ขอบ error) · quality attributes
- ตัวอย่าง calculate_average(): รับคะแนน 0–100 · คืนค่าเฉลี่ย · ปฏิเสธ list ว่างและค่านอกช่วง · ห้ามแก้ list เดิม · ห้ามปัดเศษเอง · O(n)
- **Generate**: เลือก model (งานยากใช้ model เก่ง งานง่ายใช้ model เร็ว) · เลือก agent · เลือก context
- **Verify**: ต้องใช้ดุลยพินิจของคนมากที่สุด
@img se-g27 | checklist ตรวจโค้ดจาก AI
- checklist: functional correctness · edge cases · security · error handling · type · test coverage · conventions · no side effects
- **Refine**: เอาผลตรวจไปแก้ spec · test ล้ม → เพิ่มเป็นตัวอย่าง · ใช้ library เก่า → เพิ่ม constraint · เข้าใจผิด → เพิ่มนิยาม · ผิด convention → เพิ่มใน context

## ★ Key practices (Hassan 2025) (L14 p.29–34)
- **Specification-first** ↔ failure **prompt-and-pray** (prompt คลุมเครือ รับผลแล้วส่งเลย)
- **Verification-driven generation** ↔ **confidence by plausibility** (ดูดีแต่ไม่จริง: plausible ≠ correct)
- **Context file discipline** (CLAUDE.md, .cursorrules อัปเดตเสมอ) ↔ **context starvation**
- **Incremental delegation** (เริ่มงานเล็ก) ↔ **overlong agentic sessions** (ผิดตั้งแต่ต้นลามทั้งหมด)
- **Commit granularity** (commit เล็ก บ่อย) · **Ownership transfer** = failure ที่คิดว่าโค้ดเป็นความรับผิดชอบของ AI · คนที่ accept ยังรับผิดชอบ

## ★ Productivity vs risk (L14 p.35–37)
- AI เก่ง: routine code, test scaffolding, documentation, boilerplate, code translation · งาน logic ใหม่ สถาปัตยกรรม การตัดสินใจกับ stakeholder ได้น้อย
- ความเสี่ยง: overreliance & skill loss · responsibility · intellectual property · blast radius ใหญ่ขึ้น · security (prompt injection)
- สรุป: review ทุกอย่าง · ไม่ commit สิ่งที่ไม่เข้าใจ · กำหนดขอบเขตการมอบหมาย · **reversible** (แก้ไฟล์ เขียน test) มอบได้พร้อม review · **irreversible** (database migration, production deploy) ต้องให้คนอนุมัติ`},

'สไลด์ L15':{file:'ITDS261/L15 Final Recap',
sum:`
## ★ รูปแบบสอบ (Final guideline revised)
- Final 40% · **A4 1 แผ่น** เขียนชื่อและรหัส ส่งคืนก่อนออก · เตรียมเครื่องเขียนสำหรับ Part 2 ไม่มีให้ยืม
- **Part 1 (15 คะแนน)**: UI design · design architecture & methodology · implementation & code review · VCS · testing · agentic SE
- **Part 2 (25 คะแนน)**: Detailed DFD · ECP & BVA · path analysis
## ★ หัวข้อที่อาจารย์ใส่ใน recap
- UI process, golden rules, prototype · architecture vs detailed, styles, flow characteristics, structure chart · design principles, cohesion/coupling · implementation, style guide, comments, debugging, refactoring, inspection · CM, VCS, Git branching · QA/QC, V&V, fault/error/failure, black/white-box, path, test phases, regression, test report, traceability, usability · ASE, agent components, agentic SDLC`,
full:`
## สไลด์ Final Recap คือสรุปที่อาจารย์เลือกมา
ทุกหัวข้อใน recap มีรายละเอียดเต็มอยู่ในหัวข้อ L8–L14 และ Part 2 ในแอปนี้แล้ว หน้านี้ไว้เช็กว่าทวนครบ

@img se-f3 | UI design process
@img se-f8 | Architectural styles ที่อยู่ใน recap
@img se-f11 | structure chart (functional decomposition)
@img se-f30 | Subversion (centralized)
@img se-f38 | V&V activities
@img se-f51 | usability 5 components`}
};

CONTENT['261']['ฝึกทำข้อสอบ']={file:'',sum:'',full:'',quiz:[{"l": "DFD", "code": "", "q": "ใน DFD สัญลักษณ์ใดใช้แทนคน องค์กร หรือระบบที่อยู่นอกระบบ", "ch": ["External entity", "Process", "Data store", "Data flow"], "a": 0, "why": "external entity = ผู้ผลิตหรือผู้ใช้ข้อมูลที่อยู่นอกระบบ"}, {"l": "DFD", "code": "", "q": "การเชื่อมต่อใดใน DFD ถูกต้อง", "ch": ["External entity → Data store", "Data store → Process", "Data store → Data store", "External entity → External entity"], "a": 1, "why": "data flow ทุกเส้นต้องเริ่มหรือจบที่ process"}, {"l": "DFD", "code": "", "q": "process ที่มี input แต่ไม่มี output เรียกว่าอะไร", "ch": ["Black hole", "Balancing", "Gray hole", "Miracle"], "a": 0, "why": "process ต้องมี input และ output อย่างน้อยอย่างละ 1 · ไม่มี input = miracle"}, {"l": "DFD", "code": "", "q": "context diagram มีกี่ process และ process นั้นมีเลขอะไร", "ch": ["1 process เลข 1", "2 process เลข 0 และ 1", "1 process เลข 0", "ไม่เกิน 7 process เลข 1–7"], "a": 2, "why": "context = level 0 มี process เดียว เลข 0"}, {"l": "DFD", "code": "", "q": "process ใน level 2 ที่แตกมาจาก process 3 ควรมีเลขใด", "ch": ["31, 32, 33", "3, 4, 5", "3.1, 3.2, 3.3", "2.1, 2.2"], "a": 2, "why": "level 2 มี 1 จุด: เลขแม่.เลขลูก"}, {"l": "DFD", "code": "", "q": "Balancing ใน DFD หมายถึงอะไร", "ch": ["ทุก process ต้องมี input เท่ากับ output", "ทุก level ต้องมีจำนวน process เท่ากัน", "ทุก data store ต้องมีข้อมูลเท่ากัน", "flow เข้าออกของ process แม่ต้องไปปรากฏครบใน diagram ลูก"], "a": 3, "why": "parent-child consistency"}, {"l": "DFD", "code": "", "q": "ลูกศรที่ออกจาก data store ไปยัง process หมายถึงอะไร", "ch": ["การเพิ่มข้อมูลลง store", "การอ่าน (retrieve) ข้อมูลจาก store", "การลบ store", "event ควบคุม"], "a": 1, "why": "ออกจาก store = อ่าน · เข้า store = update/เพิ่ม"}, {"l": "DFD", "code": "", "q": "ชื่อของ data flow ควรเป็นแบบใด", "ch": ["คำกริยาบอกการกระทำ", "ชื่อไฟล์ในฐานข้อมูล", "เว้นว่างได้ถ้าชัดเจน", "คำนามบอกว่าเป็นข้อมูลอะไร ไม่บอกวิธี implement"], "a": 3, "why": "data flow ต้องมีชื่อเสมอ และบอกข้อมูล ไม่ใช่ implementation"}, {"l": "DFD", "code": "", "q": "ใน DFD control flow (event) วาดอย่างไร", "ch": ["ลูกศรเส้นทึบหนา", "วงกลมซ้อน", "เส้นคู่ขนาน", "ลูกศรเส้นประ พร้อมชื่อ event"], "a": 3, "why": "L7: control flow = dotted arrow"}, {"l": "DFD", "code": "", "q": "เครื่องมือใดใช้อธิบายตรรกะภายใน process", "ch": ["Git branch", "Process specification เช่น structured English หรือ decision table", "Use case diagram", "Context diagram"], "a": 1, "why": "PSPEC: narrative, PDL, equations, tables"}, {"l": "DFD", "code": "", "q": "detailed DFD 1 diagram ควรมี process มากที่สุดกี่ตัวตามสไลด์", "ch": ["7", "10", "3", "ไม่จำกัด"], "a": 0, "why": "internal consistency: ไม่เกิน 7 process"}, {"l": "DFD", "code": "", "q": "ในระบบ Zoo Ticketing ข้อใดเหมาะเป็น data store", "ch": ["เจ้าหน้าที่ขายตั๋ว", "ข้อมูลการจองตั๋ว", "คำนวณราคาตั๋ว", "ผู้เยี่ยมชม"], "a": 1, "why": "ผู้เยี่ยมชม/เจ้าหน้าที่ = entity · คำนวณราคา = process"}, {"l": "ECP/BVA", "code": "", "q": "ช่อง Age รับ 18–56 ตาม ECP มีกี่ class", "ch": ["6", "3 (≤17, 18–56, ≥57)", "2", "4"], "a": 1, "why": "invalid ต่ำ, valid, invalid สูง"}, {"l": "ECP/BVA", "code": "", "q": "input รับ 1–1000 ค่าใดเป็น reduced test case ของ BVA ครบทุก class", "ch": ["−1, 0, 1, 2", "0, 500, 1001", "1, 500, 1000", "0, 1, 1000, 1001"], "a": 3, "why": "L12 Ex 4"}, {"l": "ECP/BVA", "code": "", "q": "BVA ของ class 12–17 (All cases) คือข้อใด", "ch": ["12, 17", "11, 12, 13, 16, 17, 18", "12, 13, 16, 17", "11, 18"], "a": 1, "why": "ขอบ−1, ขอบ, ขอบ+1 ทั้งสองฝั่ง"}, {"l": "ECP/BVA", "code": "", "q": "จาก All cases 11,12,13,16,17,18 ของ class 12–17 Belonging cases คือข้อใด", "ch": ["13, 16", "12, 13, 16, 17", "11, 12, 17, 18", "12, 17"], "a": 1, "why": "ตัดค่าที่อยู่นอก class ทิ้ง"}, {"l": "ECP/BVA", "code": "", "q": "Reduced class ของ class 18–60 คือข้อใด", "ch": ["17, 61", "19, 59", "18, 60", "18, 19, 59, 60"], "a": 2, "why": "เหลือขอบล่างกับขอบบน"}, {"l": "ECP/BVA", "code": "", "q": "BVA ใช้ได้กับข้อมูลแบบใด", "ch": ["สีหรือชื่อเท่านั้น", "ข้อมูลที่ไม่มีขอบเขต", "ข้อมูลทุกชนิด", "ค่าที่เรียงลำดับได้ (ordinal)"], "a": 3, "why": "L12 p.27"}, {"l": "ECP/BVA", "code": "", "q": "input รับเฉพาะ 75, 253, 414 ตาม ECP class invalid คืออะไร", "ch": ["ไม่มี class invalid", "ค่าอื่นที่ไม่ใช่ 75, 253, 414", "ค่าที่น้อยกว่า 75", "ค่าระหว่าง 75 ถึง 414"], "a": 1, "why": "L12 Ex 2"}, {"l": "ECP/BVA", "code": "", "q": "ECP จัดเป็นเทคนิคแบบใด", "ch": ["White-box", "Static analysis", "Code inspection", "Black-box (specification-based)"], "a": 3, "why": "ดูจาก spec ไม่ดูโค้ด"}, {"l": "ECP/BVA", "code": "", "q": "อุทยาน: <12 ฟรี · 12–17 100 · 18–60 200 · >60 100 ค่า age = 60 ควรได้ผลใด", "ch": ["Error", "ฟรี", "200 บาท", "100 บาท"], "a": 2, "why": "60 อยู่ใน 18–60"}, {"l": "ECP/BVA", "code": "", "q": "ตัวแทน class invalid ฝั่งต่ำใน BVA ของอุทยาน (<0) คือค่าใด", "ch": ["−1", "1", "0", "12"], "a": 0, "why": "class <0 belonging = −1"}, {"l": "Path", "code": "", "q": "สูตรหาจำนวน independent path (cyclomatic number) ในวิชานี้คืออะไร", "ch": ["จำนวน statement + 1", "2 ยกกำลังจำนวน decision", "จำนวน decision node + 1", "จำนวน segment − 1"], "a": 2, "why": "L12 p.36"}, {"l": "Path", "code": "", "q": "มี decision 3 อันเรียงกัน จำนวน logical path ทั้งหมดคือเท่าใด", "ch": ["6", "8", "4", "3"], "a": 1, "why": "2³ = 8 · independent = 4"}, {"l": "Path", "code": "", "q": "มี decision 3 อันเรียงกัน จำนวน linearly independent path คือเท่าใด", "ch": ["6", "4", "8", "3"], "a": 1, "why": "3 + 1"}, {"l": "Path", "code": "", "q": "เงื่อนไขของ linearly independent set คืออะไร", "ch": ["ทุก path ต้องยาวเท่ากัน", "ทุก path ต้องผ่าน decision ทุกตัว", "path ใหม่แต่ละอันต้องมีเส้นที่ยังไม่เคยผ่านอย่างน้อย 1 เส้น", "ห้ามมี path ซ้ำ statement"], "a": 2, "why": "L12 p.36"}, {"l": "Path", "code": "", "q": "loop 1 ชั้น (1 decision) มี independent path กี่เส้น", "ch": ["ไม่จำกัด", "2", "3", "1"], "a": 1, "why": "ไม่เข้า loop และเข้า 1 รอบ"}, {"l": "Path", "code": "", "q": "โค้ด if/elif 4 ชั้นใน Exercise 8 (zoo ticket price) มี decision 4 จุด จำนวน independent path คือเท่าใด", "ch": ["8", "4", "16", "5"], "a": 3, "why": "4 + 1 = 5"}, {"l": "Path", "code": "", "q": "coverage ใดครอบคลุมมากที่สุด", "ch": ["Statement coverage", "Branch coverage", "Logical paths", "Independent paths"], "a": 2, "why": "logical > independent > branch > statement"}, {"l": "Path", "code": "", "q": "Path analysis จัดเป็นเทคนิคแบบใด", "ch": ["Black-box", "White-box", "Usability testing", "Acceptance testing"], "a": 1, "why": "ดูโครงสร้างควบคุมในโค้ด"}, {"l": "L8", "code": "", "q": "ข้อใดไม่ใช่ golden rule ของ Theo Mandel", "ch": ["Make the interface colorful", "Reduce the user's memory load", "Make the interface consistent", "Place the user in control"], "a": 0, "why": "3 golden rules"}, {"l": "L8", "code": "", "q": "การใช้ไอคอนบ้านแทน \"กลับหน้าแรก\" ตรงกับ golden rule ข้อใด", "ch": ["Design for reuse", "Make the interface consistent", "Place the user in control", "Reduce the user's memory load"], "a": 3, "why": "ใช้ real-world metaphor ลดการจำ"}, {"l": "L8", "code": "", "q": "การให้ผู้ใช้ undo หรือยกเลิกงานกลางคันได้ ตรงกับ golden rule ข้อใด", "ch": ["Make the interface consistent", "Information hiding", "Place the user in control", "Reduce the user's memory load"], "a": 2, "why": "allow interaction to be interruptible and undoable"}, {"l": "L8", "code": "", "q": "ไม่ใช้ Ctrl+S ทำอย่างอื่นนอกจาก save ตรงกับ golden rule ข้อใด", "ch": ["Place the user in control", "Least privilege", "Make the interface consistent", "Reduce the user's memory load"], "a": 2, "why": "อย่าเปลี่ยน interactive model ที่คนคุ้น"}, {"l": "L8", "code": "", "q": "paper prototype จัดเป็น prototype แบบใด", "ch": ["Coded prototype", "Low fidelity", "Production UI", "High fidelity"], "a": 1, "why": "low fidelity: หยาบ ใช้ช่วงแรก"}, {"l": "L8", "code": "", "q": "phase ใดของ UI design process ทดสอบว่าผู้ใช้ทำ task ได้ครบและยอมรับ interface", "ch": ["User, task, environment analysis", "Interface design", "Implementation", "Interface validation"], "a": 3, "why": "phase 4"}, {"l": "L9", "code": "", "q": "\"find() ต้องใช้ binary search\" จัดเป็น design ระดับใด", "ch": ["Requirement", "Detailed design", "Architectural design", "UI design"], "a": 1, "why": "เรื่อง algorithm = detailed"}, {"l": "L9", "code": "", "q": "\"ต้องแยกโค้ด UI ออกจากโค้ดส่วนอื่น\" จัดเป็น design ระดับใด", "ch": ["Architectural design", "Code review", "Detailed design", "Unit test"], "a": 0, "why": "เรื่องการแบ่งส่วนหลักของระบบ"}, {"l": "L9", "code": "", "q": "architectural style ใดที่ทุก subsystem ใช้ repository กลางร่วมกัน", "ch": ["Pipe and filter", "Layered", "Microservice", "Data-centered"], "a": 3, "why": "L9 p.17"}, {"l": "L9", "code": "", "q": "ข้อเสียของ pipe and filter คืออะไร", "ch": ["ทุกชั้นต้องพึ่งชั้นล่าง", "ไม่เหมาะกับ interactive application", "server รับ request เยอะเกิน", "แก้ data model ยาก"], "a": 1, "why": "output ได้หลังผ่านหลาย filter"}, {"l": "L9", "code": "", "q": "microservice architecture มีลักษณะใด", "ch": ["แบ่งเป็นชั้นที่พึ่งชั้นล่างเท่านั้น", "ทุก component อยู่ใน process เดียว", "มี repository กลางเดียว", "แอปเดียวแตกเป็น service เล็กที่ deploy แยกและคุยผ่าน API เบา ๆ"], "a": 3, "why": "L9 p.20"}, {"l": "L9", "code": "", "q": "cohesion ระดับใดดีที่สุด", "ch": ["Functional", "Coincidental", "Temporal", "Logical"], "a": 0, "why": "functional = ทำหน้าที่เดียว"}, {"l": "L9", "code": "", "q": "coupling ระดับใดแย่ที่สุด", "ch": ["Content coupling", "Stamp coupling", "No coupling", "Data coupling"], "a": 0, "why": "content = เข้าถึงข้อมูลภายในของอีก module"}, {"l": "L9", "code": "", "q": "module หนึ่งอ่านไฟล์ แสดงผล และส่งอีเมลรวมกัน แสดงว่า", "ch": ["Low coupling", "Low cohesion", "Data coupling", "High cohesion"], "a": 1, "why": "ทำหลายหน้าที่ที่ไม่เกี่ยวกัน"}, {"l": "L9", "code": "", "q": "หลักการที่ให้ module ซ่อนรายละเอียดภายในจาก module อื่นคืออะไร", "ch": ["Symmetry", "Information hiding", "Design for reuse", "Least privilege"], "a": 1, "why": "modularity principle"}, {"l": "L9", "code": "", "q": "หลีกเลี่ยง \"God class\" ตรงกับ aesthetic principle ข้อใด", "ch": ["Proportion", "Balance", "Beauty", "Symmetry"], "a": 1, "why": "กระจายหน้าที่อย่างสมดุล"}, {"l": "L9", "code": "", "q": "basic principle ใดบอกว่า \"design ใช้ได้ก็ต่อเมื่อสร้างได้จริง\"", "ch": ["Changeability", "Feasibility", "Economy", "Adequacy"], "a": 1, "why": "L9 p.42"}, {"l": "L9", "code": "", "q": "ใน structure chart module ชั้นบนมีหน้าที่หลักอะไร", "ch": ["เก็บข้อมูล", "ตัดสินใจ (decision making)", "รับ input และคำนวณ", "แสดงผลอย่างเดียว"], "a": 1, "why": "ชั้นล่างเป็น worker"}, {"l": "L10", "code": "", "q": "ลำดับ 4 phase ของ debugging คือข้อใด", "ch": ["Localization → Stabilization → Verification → Correction", "Planning → Overview → Inspection → Rework", "Stabilization → Localization → Correction → Verification", "Spec → Generate → Verify → Refine"], "a": 2, "why": "L10 p.36"}, {"l": "L10", "code": "", "q": "refactoring คืออะไร", "ch": ["เพิ่ม feature ใหม่", "เขียนโปรแกรมใหม่ทั้งหมด", "แก้ bug ที่ผู้ใช้แจ้ง", "ปรับโครงสร้างภายในโค้ดโดยไม่เปลี่ยนพฤติกรรมภายนอก"], "a": 3, "why": "Martin Fowler"}, {"l": "L10", "code": "", "q": "ข้อใดเป็น code smell", "ch": ["Duplicated code", "Substitute algorithm", "Move method", "Extract method"], "a": 0, "why": "ที่เหลือเป็น refactoring action"}, {"l": "L10", "code": "", "q": "ขั้นใดของ Fagan inspection ที่ผู้เขียนแก้ defect", "ch": ["Rework", "Follow-up", "Preparation", "Overview"], "a": 0, "why": "follow-up = ตรวจว่าแก้ครบ"}, {"l": "L10", "code": "", "q": "ในขั้น inspection ของ Fagan ไม่ควรทำอะไร", "ch": ["หา defect", "ถกเรื่องวิธีแก้หรือทางเลือกของ design", "ใช้ role ที่ได้รับมอบ", "บันทึก defect"], "a": 1, "why": "solution hunting is discouraged"}, {"l": "L10", "code": "", "q": "ข้อใดไม่อยู่ใน \"Good implementations\" ของสไลด์", "ch": ["Readability", "Traceability", "Maintainability", "Popularity"], "a": 3, "why": "readability, completeness, maintainability, correctness, performance, traceability"}, {"l": "L10", "code": "", "q": "style guide 3 ประเภทคืออะไร", "ch": ["rules for UI, database, network", "rules to avoid dangers, enforce best practices, ensure consistency", "rules for unit, integration, system", "rules for spec, generate, verify"], "a": 1, "why": "Software Engineering at Google"}, {"l": "L10", "code": "", "q": "comment rule ข้อใดถูก", "ch": ["Comment ดีช่วยแก้ตัวให้โค้ดไม่ชัดได้", "ห้ามใช้ TODO", "Comments should not duplicate the code", "ไม่ควรใส่ลิงก์ของโค้ดที่ copy มา"], "a": 2, "why": "rule 1 · rule 6 ให้ใส่ลิงก์ · rule 9 ใช้ comment มาร์คงานไม่เสร็จได้"}, {"l": "L11", "code": "", "q": "ข้อใดไม่ใช่จุดประสงค์ของ VCS ตามสไลด์", "ch": ["Coordinating changes", "Restoring previous configurations", "Identifying versions and components", "Compiling source code"], "a": 3, "why": "L11 p.10"}, {"l": "L11", "code": "", "q": "คำสั่งใดย้ายการเปลี่ยนแปลงจาก working directory ไปยัง staging area", "ch": ["git push", "git add", "git commit", "git pull"], "a": 1, "why": "commit = staging → local repo"}, {"l": "L11", "code": "", "q": "git pull ทำอะไร", "ch": ["ส่ง commit ขึ้น remote", "สร้าง branch ใหม่", "ลบ staging area", "ดึงจาก remote แล้ว merge เข้า branch ปัจจุบัน"], "a": 3, "why": "fetch + merge"}, {"l": "L11", "code": "", "q": "branch ใดแตกจาก master เพื่อแก้ bug บน production ด่วน", "ch": ["Develop branch", "Hotfix branch", "Feature branch", "Release branch"], "a": 1, "why": "nvie branching model"}, {"l": "L11", "code": "", "q": "branch ใดสะท้อนสถานะ production-ready เสมอ", "ch": ["feature", "release", "develop", "master"], "a": 3, "why": "develop = งานล่าสุดสำหรับ release ถัดไป"}, {"l": "L11", "code": "", "q": "ข้อดีของ distributed VCS (Git) ข้อใดถูก", "ch": ["มี repository เดียวที่ server", "ทุก clone เป็น backup และทำงาน offline ได้", "ต้องต่อ server ตลอด", "ไม่มี branch"], "a": 1, "why": "L11 p.16"}, {"l": "L11", "code": "", "q": "การระบุเวอร์ชันด้วย date, creator, status เรียกว่าอะไร", "ch": ["Semantic hashing", "Version numbering", "Branching", "Attribute-based identification"], "a": 3, "why": "L11 p.7"}, {"l": "L12-13", "code": "", "q": "\"Are we building the software right?\" คือ", "ch": ["Verification", "Validation", "Regression", "Quality control"], "a": 0, "why": "validation = building the right software"}, {"l": "L12-13", "code": "", "q": "สถานะภายในที่ผิดซึ่งเกิดจาก fault เรียกว่าอะไร", "ch": ["Fault", "Failure", "Defect seeding", "Error"], "a": 3, "why": "fault static · error internal state · failure external behavior"}, {"l": "L12-13", "code": "", "q": "พฤติกรรมภายนอกที่ผิดจาก requirement เรียกว่าอะไร", "ch": ["Error", "Fault", "Failure", "Smell"], "a": 2, "why": "L12 p.15"}, {"l": "L12-13", "code": "", "q": "กิจกรรมที่วัดและปรับปรุงคุณภาพทั้ง process และ product คือ", "ch": ["Quality control (QC)", "Refactoring", "Quality assurance (QA)", "Debugging"], "a": 2, "why": "QC เน้นตรวจ product และหา fault"}, {"l": "L12-13", "code": "", "q": "test phase ใดเล็กสุด เร็วสุด และถูกที่สุด", "ch": ["Acceptance testing", "System testing", "Integration testing", "Unit testing"], "a": 3, "why": "L13 p.5"}, {"l": "L12-13", "code": "", "q": "ทดสอบฟังก์ชันที่ต้องใช้งานร่วมกับ database เป็น test แบบใด", "ch": ["Unit testing", "Static analysis", "Usability testing", "Integration testing"], "a": 3, "why": "L13 p.15"}, {"l": "L12-13", "code": "", "q": "ทดสอบหลังแก้ bug ว่าส่วนเดิมยังทำงานได้ เรียกว่าอะไร", "ch": ["Alpha testing", "Regression testing", "Smoke testing", "Acceptance testing"], "a": 1, "why": "L13 p.23"}, {"l": "L12-13", "code": "", "q": "เทคนิคใดตรวจหาปัญหาโดยไม่รันโปรแกรม", "ch": ["Profiling", "Dynamic analysis", "Static analysis", "System testing"], "a": 2, "why": "L12 p.8"}, {"l": "L12-13", "code": "", "q": "ข้อใดไม่ใช่ 5 องค์ประกอบของ usability", "ch": ["Memorability", "Satisfaction", "Learnability", "Scalability"], "a": 3, "why": "learnability, efficiency, memorability, errors, satisfaction"}, {"l": "L12-13", "code": "", "q": "การเปรียบเทียบ interface 2 แบบว่าแบบไหนดีกว่า เรียกว่าอะไร", "ch": ["Walkthrough", "A/B testing", "Task-based testing", "Regression testing"], "a": 1, "why": "L13 p.29"}, {"l": "L12-13", "code": "", "q": "ข้อใดถูกเกี่ยวกับ inspection เทียบกับ testing", "ch": ["testing ใช้กับ requirement doc ได้", "inspection ใช้ได้แค่กับโค้ด", "testing เจอ defect ก่อน inspection", "inspection ใช้กับเอกสารระหว่างทางได้และเจอ defect เร็ว"], "a": 3, "why": "L12 p.41"}, {"l": "L14", "code": "", "q": "ลำดับ agentic SDLC คือข้อใด", "ch": ["Planning → Overview → Inspection → Rework", "Plan → Code → Deploy → Monitor", "Generate → Spec → Refine → Verify", "Spec → Generate → Verify → Refine"], "a": 3, "why": "L14 p.20"}, {"l": "L14", "code": "", "q": "ขั้นใดของ agentic SDLC ต้องใช้ดุลยพินิจของคนมากที่สุด", "ch": ["Verify", "Refine", "Spec", "Generate"], "a": 0, "why": "L14 p.26"}, {"l": "L14", "code": "", "q": "ส่วนประกอบใดของ AI coding agent ที่เชื่อมต่อระบบภายนอก เช่น database, GitHub", "ch": ["Skills", "Connectors", "Tools", "Memory"], "a": 1, "why": "L14 p.15"}, {"l": "L14", "code": "", "q": "ความสามารถที่ใช้ซ้ำได้ ประกอบจากหลาย tool call เช่น /review คืออะไร", "ch": ["Memory", "Tools", "Connectors", "Skills"], "a": 3, "why": "L14 p.17"}, {"l": "L14", "code": "", "q": "failure mode \"รับโค้ดเพราะดูเป็นมืออาชีพ\" ตรงข้ามกับ practice ใด", "ch": ["Specification-first", "Context file discipline", "Verification-driven generation", "Incremental delegation"], "a": 2, "why": "failure = confidence by plausibility"}, {"l": "L14", "code": "", "q": "\"prompt-and-pray\" คือ failure mode ของ practice ใด", "ch": ["Ownership", "Incremental delegation", "Commit granularity", "Specification-first"], "a": 3, "why": "L14 p.30"}, {"l": "L14", "code": "", "q": "การกระทำใดต้องให้คนอนุมัติก่อนให้ agent ทำ", "ch": ["สร้าง documentation", "เขียน unit test", "Database migration บน production", "แก้ไฟล์ในโปรเจกต์"], "a": 2, "why": "irreversible action ต้องให้คนอนุมัติ"}, {"l": "L14", "code": "", "q": "ข้อใดถูกเกี่ยวกับ LLM เทียบกับ AI coding agent", "ch": ["LLM รัน test ได้เอง", "agent ไม่มี tool", "LLM ไม่มี state ข้ามการเรียกและรันคำสั่งเองไม่ได้", "agent ไม่ใช้ LLM"], "a": 2, "why": "agent = LLM + tools"}, {"l": "L14", "code": "", "q": "ใครรับผิดชอบโค้ดที่ AI สร้างแล้วนักพัฒนา commit", "ch": ["นักพัฒนาที่ review และ commit", "บริษัทผู้ผลิตโมเดล", "ไม่มีใครรับผิดชอบ", "AI ที่สร้าง"], "a": 0, "why": "ownership transfer เป็น failure mode"}]};
