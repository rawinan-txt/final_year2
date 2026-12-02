window.CONTENT=window.CONTENT||{};
CONTENT['211']={
'OS#1':{file:'ITDS211 OS/Lecture 1 - Introduction.pdf',
sum:`
## OS คืออะไร
- ซอฟต์แวร์ที่อยู่ระหว่าง **ฮาร์ดแวร์** กับ **โปรแกรม** คอยควบคุมและแบ่งทรัพยากรให้ใช้ร่วมกัน (p.12)
- CPU ทำงานวน **Fetch → Decode → Execute** ทีละคำสั่ง (p.15) ส่วน OS ทำให้หลายโปรแกรมรันพร้อมกันได้อย่างราบรื่น

## บทบาทหลัก 3 อย่าง (p.18)
- **Virtualization**: ทำให้ทรัพยากรที่มีจำกัด (CPU, memory) ดูเหมือนมีไม่จำกัด แต่ละโปรแกรมรู้สึกว่ามีเครื่องเป็นของตัวเอง (p.19–22)
- **API / System call**: ช่องทางให้โปรแกรมขอให้ OS ทำงานให้ เช่น รันโปรแกรม เปิดไฟล์ ขอ memory (p.23)
- **Resource manager**: แบ่ง CPU time, memory, disk ให้ **มีประสิทธิภาพและยุติธรรม** (p.25)

## เป้าหมายการออกแบบ (p.26)
- **Abstraction** ใช้ง่าย · **Performance** overhead ต่ำ · **Protection** แยกโปรเซสไม่ให้ทำร้ายกัน · อื่น ๆ: ประหยัดพลังงาน ความปลอดภัย

## ประวัติ OS 5 ยุค (p.28–36)
1. **Human OS**: คนเป็นผู้ควบคุม รันทีละงาน
2. **Batch**: เรียงงานต่อกันอัตโนมัติ
3. **Multiprogramming** (โหลดหลายงานไว้ในหน่วยความจำแล้วสลับ) + **Spooling** (ทำ I/O ของงานหนึ่งซ้อนกับการคำนวณของอีกงาน)
4. **Personal computer**: multitasking, multiprocessing, GUI
5. **Mobile**: เน้นประหยัดพลังงาน UI แบบใหม่ เครือข่ายไร้สาย`,
full:`
## ทำไมต้องเรียน OS (p.4–5)
OS คือซอฟต์แวร์ที่ใหญ่และซับซ้อนที่สุดที่เราใช้ทุกวัน แนวคิดของมัน (abstraction, การจัดการทรัพยากร, การปรับประสิทธิภาพ) เอาไปใช้กับงานอื่นได้อีกมาก วิชานี้ตั้งคำถามหลักไว้ 3 ข้อ
1. จะ **virtualize** ทรัพยากรของเครื่องได้ยังไง
2. จะเขียนโปรแกรมที่ทำงาน **พร้อมกัน (concurrent)** ให้ถูกต้องได้ยังไง
3. จะ **เก็บข้อมูลให้อยู่ถาวร** ได้ยังไง

## ระบบคอมพิวเตอร์มี 4 ชั้น (p.12)
1. **Hardware** ทรัพยากรพื้นฐาน (CPU, memory, I/O)
2. **Operating system** ควบคุมและประสานการใช้ฮาร์ดแวร์ระหว่างโปรแกรมและผู้ใช้หลายคน
3. **Application programs** โปรแกรมที่ใช้ทรัพยากรแก้ปัญหาของผู้ใช้
4. **Users** คน เครื่องจักร หรือคอมพิวเตอร์อื่น

## CPU รันคำสั่งยังไง (p.15)
CPU ทำแค่วนสามขั้นซ้ำไปเรื่อย ๆ: **Fetch** ดึงคำสั่งจาก memory → **Decode** แปลว่าต้องทำอะไร → **Execute** ลงมือทำ ฟังดูง่าย แต่ในความเป็นจริงมีหลายโปรแกรมต้องรันพร้อมกัน ต้องแชร์ memory ต้องแย่งกันใช้อุปกรณ์ OS คือคนที่ทำให้ทั้งหมดนี้ราบรื่นและถูกต้อง (p.17)

## บทบาทที่ 1: Virtualization (p.19–22)
@img os1-20 | OS ทำให้แต่ละโปรแกรมรู้สึกว่ามีทรัพยากรเป็นของตัวเอง (p.20)
@img os1-22 | virtualize memory: แต่ละโปรแกรมเริ่มที่ 0x00000 แต่อยู่คนละที่ใน RAM (p.22)
ทรัพยากรจริงมีจำกัด CPU หนึ่งตัวรันได้ทีละไม่กี่คำสั่ง memory ก็ต้องแบ่งกันใช้ OS ทำให้ทรัพยากรเหล่านี้ **ดูเหมือนมีไม่จำกัด** เทคนิคนี้เรียกว่า **virtualization** และบางครั้งเรียก OS ว่า **virtual machine** หรือ **extended machine**

- **Virtualize CPU**: OS สลับให้แต่ละโปรแกรมได้ใช้ CPU ทีละนิดเร็วมากจนดูเหมือนรันพร้อมกัน คำถามที่ตามมาคือ สลับยังไง และใครควรได้ก่อน → เรื่องนี้อยู่ใน OS#2–3
- **Virtualize memory**: แต่ละโปรแกรมมี **address space** ของตัวเอง เริ่มที่ 0x00000 เหมือนกันหมด แต่ OS จะแปลงไปเป็นตำแหน่งจริงใน RAM คนละที่ คำถามที่ตามมาคือ แปลงยังไง แบ่ง memory ยังไง และทำยังไงถ้า RAM ไม่พอ → เรื่องนี้อยู่ใน OS#4

## บทบาทที่ 2: API (p.23–24)
โปรแกรมไม่ได้คุมฮาร์ดแวร์เองโดยตรง แต่ "ขอ" ให้ OS ทำให้ผ่าน **system call** หรือ standard library เช่น ขอรันโปรแกรม เปิดไฟล์ ขอ memory API พวกนี้ซ่อนความซับซ้อนของฮาร์ดแวร์ไว้

## บทบาทที่ 3: Resource manager (p.25)
หลายโปรแกรมรันพร้อมกันต้องแย่งใช้ CPU time, memory, disk และอุปกรณ์ I/O OS ทำหน้าที่แบ่งให้ โดยมีเป้าหมายสองอย่างคือ **ประสิทธิภาพสูง** และ **ยุติธรรม**

## เป้าหมายในการออกแบบ OS (p.26)
- **Abstraction**: ทำให้ใช้ง่าย สะดวก
- **Performance**: overhead จากการ virtualize และจัดการทรัพยากรต้องน้อย
- **Protection**: แยกโปรเซสออกจากกัน ไม่ให้โปรเซสหนึ่งไปทำร้ายอีกโปรเซส
- อื่น ๆ: ประหยัดพลังงาน ความปลอดภัย การใช้บนอุปกรณ์พกพา

## ประวัติ OS (p.28–37)
- **ยุคที่ 1 Human OS**: เครื่อง mainframe มีคนเป็น operator คอยใส่งานทีละงาน เสียเวลาเครื่องตอนคนเดินไปมา
- **ยุคที่ 2 Batch system**: OS ตัวแรกทำ **automatic job sequencing** ส่งงานต่อกันอัตโนมัติ จัดกลุ่มงานที่คล้ายกันเพื่อลดเวลาเตรียมเครื่อง ใช้กับงานคำนวณวิทยาศาสตร์
- **ยุคที่ 3 Multiprogramming**: ฮาร์ดแวร์ถูกลงแต่คนแพง OS โหลดหลายงานไว้ใน memory แล้วสลับไปมาอย่างรวดเร็ว ทำให้ CPU ไม่ว่าง และมี **Spooling** คือทำ I/O ของงานหนึ่ง (อ่านการ์ด/พิมพ์ผล) ซ้อนกับการคำนวณของอีกงาน
- **ยุคที่ 4 Personal computer**: **multitasking** (รันหลายโปรแกรมพร้อมกัน) **multiprocessing** (ใช้หลาย CPU) และ GUI
- **ยุคที่ 5 Mobile**: เพิ่มความต้องการเรื่องประหยัดพลังงาน UI แบบใหม่ และเครือข่ายไร้สาย ตั้งแต่ปี 2017 mobile OS คือ OS ที่ใช้มากที่สุด

## ประเภทของ OS (p.39)
Mainframe (OS/360) · Server (UNIX, Linux, Windows Server) · Personal (Windows, macOS, Linux) · Real-time (VxWorks, QNX) · Mobile (Android, iOS)`},

'OS#2':{file:'ITDS211 OS/Lecture 2 - Process.pdf',
sum:`
## Process คืออะไร
- **Program** = ชุดคำสั่งที่อยู่นิ่ง ๆ (สูตรอาหาร) · **Process** = โปรแกรมที่กำลังรัน (การทำอาหาร) (p.5–6)
- Address space ของ process: **code, data (global), heap (malloc), stack (ตัวแปร local/ค่าคืน)** (p.7)

## ★ สถานะของ process (p.14)
- **Running** กำลังใช้ CPU · **Ready** พร้อมแต่ยังไม่ได้ CPU · **Blocked** รอเหตุการณ์ (มักเป็น I/O)
- Ready → Running (ถูกเลือก) · Running → Ready (หมดเวลา) · Running → Blocked (สั่ง I/O) · Blocked → Ready (I/O เสร็จ)

## PCB (p.16–19)
- **Process Control Block** = struct ที่ OS เก็บข้อมูลของแต่ละ process เช่น สถานะ, PID, ค่า register, ข้อมูล memory, ไฟล์ที่เปิด

## System call ของ UNIX (p.22–28)
- **fork()** สร้าง process ลูก (สำเนาของแม่) · คืนค่า 0 ในลูก, คืน PID ของลูกในแม่
- **wait()** ให้แม่รอลูกจบ
- **exec()** เปลี่ยน process ให้รันโปรแกรมอื่น **ไม่ได้สร้าง process ใหม่** และถ้าสำเร็จจะไม่ return

## Dual mode และ system call (p.30–36)
- **User mode** ทำได้จำกัด · **Kernel mode** ทำได้ทุกอย่าง
- โปรแกรมเรียก system call → **trap** เข้า kernel → OS ทำงาน → **return-from-trap** กลับ user mode
- **Trap table** บอกฮาร์ดแวร์ว่าแต่ละเหตุการณ์ต้องไปรันโค้ดไหน (ตั้งตอน boot)

## Context switch (p.38–41)
- OS ได้ CPU คืนเมื่อ process yield, block, จบ หรือเมื่อ **timer interrupt** (กันโปรแกรมวนลูปไม่จบ)
- Context switch = **บันทึก register ของตัวเก่า → โหลด register ของตัวใหม่**`,
full:`
## Program กับ Process ต่างกันยังไง (p.4–6)
สไลด์เปรียบเทียบไว้ดีมาก (p.5): **โปรแกรม** คือ **สูตรอาหาร** ข้อมูลที่ใส่คือ **วัตถุดิบ** ทรัพยากรเครื่องคือ **เตาอบ** OS คือ **คนทำ** และ **process** คือ **การอบขนมที่กำลังเกิดขึ้น**

ดังนั้นโปรแกรมคือไฟล์ที่นอนอยู่บนดิสก์ ส่วน process คือโปรแกรมนั้นตอนที่ถูกโหลดขึ้นมารันจริง โปรแกรมเดียวรันได้หลาย process พร้อมกัน (เช่น เปิด Chrome หลายหน้าต่าง)

## ข้างใน process มีอะไร (p.7–8)
@img os2-7 | address space ของ process (p.7)
แต่ละ process มี **address space** ของตัวเอง แบ่งเป็น
- **Code**: คำสั่งของโปรแกรม
- **Data**: ตัวแปร global
- **Heap**: memory ที่ขอเพิ่มตอนรัน (malloc/new) โตขึ้นด้านบน
- **Stack**: ตัวแปร local, parameter, return address ตอนเรียกฟังก์ชัน
นอกจาก memory แล้ว process ยังมี **ค่าใน register** เช่น program counter (คำสั่งถัดไปอยู่ไหน) และ stack pointer รวมถึงไฟล์ที่เปิดอยู่

## OS สร้าง process ยังไง (p.13)
1. โหลด code และข้อมูลจากดิสก์ขึ้น memory (เตรียม code, data, heap, stack)
2. เตรียม I/O มาตรฐาน: standard input, standard output, standard error
3. ตั้งให้เริ่มที่คำสั่งแรก (main())
4. ยก CPU ให้ process เริ่มรัน

## ★ สถานะของ process (p.14–15)
@img os2-14 | 3 สถานะและการเปลี่ยนสถานะ (p.14)
process แต่ละตัวอยู่ใน 3 สถานะ
- **Running**: CPU กำลังรันคำสั่งของมันอยู่
- **Ready**: พร้อมรัน แต่ OS ยังไม่เลือก
- **Blocked**: กำลังรออะไรบางอย่าง ส่วนใหญ่คือรอ I/O เสร็จ

การเปลี่ยนสถานะ
- Ready → Running: OS เลือกให้รัน (scheduled)
- Running → Ready: OS เอา CPU คืน (descheduled) เช่น หมดเวลา
- Running → Blocked: process สั่ง I/O แล้วต้องรอ
- Blocked → Ready: I/O เสร็จแล้ว กลับไปต่อคิว

! process ที่ blocked **ไม่ได้กลับไป running ทันที** เมื่อ I/O เสร็จ แต่ไปที่ ready ก่อน แล้วรอ OS เลือก

## PCB: บัตรประจำตัวของ process (p.16–19)
@img os2-17 | โครงสร้างของ PCB (p.17)
OS ต้องจำข้อมูลของทุก process เพื่อสลับได้ถูก เลยเก็บไว้ใน struct ภาษา C ที่เรียกว่า **Process Control Block (PCB)** ข้อมูลในนั้นเช่น สถานะ, PID, ค่า register ที่บันทึกไว้, ข้อมูลการใช้ memory, ไฟล์ที่เปิด, ข้อมูลสำหรับการ schedule ทั้งหมดรวมกันเป็น **process list**

## ★ API ของ process ใน UNIX (p.12, 22–28)
@img os2-26 | หลัง fork() parent และ child มี address space ของตัวเอง (p.26)
พื้นฐานคือ Create, Destroy, Wait, Suspend/Resume, Status ใน UNIX ใช้ system call 3 ตัวนี้บ่อยที่สุด

**fork()** สร้าง process ใหม่ (p.22–23)
- process ที่เรียก fork() คือ **parent** ตัวที่ถูกสร้างคือ **child**
- child เกิดมาเป็น **สำเนาของ parent เป๊ะ ๆ** ทั้ง memory และตำแหน่งโค้ด แต่มี address space และ PCB **ของตัวเอง** (p.26)
- fork() คืนค่าต่างกันในสองฝั่ง: ฝั่ง child ได้ **0** ฝั่ง parent ได้ **PID ของ child** (ถ้าล้มเหลวได้ค่าติดลบ) เราใช้ค่านี้แยกว่าโค้ดตอนนี้กำลังรันอยู่ในฝั่งไหน

**wait()** ให้ process หนึ่งรออีก process (p.24–25) ใช้บ่อยเพื่อให้ parent รอ child ทำงานเสร็จก่อน ผลลัพธ์จึงออกมาเป็นลำดับที่แน่นอน

**exec()** เปลี่ยน process ปัจจุบันให้กลายเป็นอีกโปรแกรม (p.27–28)
- **ไม่ได้สร้าง process ใหม่** แค่เอาโปรแกรมใหม่มาทับ
- ถ้าเรียกสำเร็จ **จะไม่ return กลับมา** เพราะโค้ดเดิมถูกแทนที่ไปแล้ว
- มี 6 แบบ เช่น execl, execv, execlp, execvp, execle, execvpe

รูปแบบที่ shell ใช้รันคำสั่ง: fork() ออกมาเป็น child → child เรียก exec() เป็นโปรแกรมที่สั่ง → parent เรียก wait() รอจนเสร็จ

## process ขอใช้ทรัพยากรยังไง: Dual mode (p.30–36)
@img os2-36 | ขั้นตอนของ system call (p.36)
OS ปล่อยให้ process รันบน CPU ตรง ๆ เพื่อความเร็ว เรียกว่า **direct execution** แต่ต้อง "จำกัด" ไม่ให้ process แตะทรัพยากรสำคัญเอง (limited direct execution) จึงมีสองโหมด
- **User mode**: โปรแกรมทั่วไปรันที่นี่ ทำได้จำกัด
- **Kernel mode**: OS รันที่นี่ ทำคำสั่งพิเศษได้ทุกอย่าง

ถ้า process อยากทำสิ่งที่ต้องใช้สิทธิ์ (เช่น อ่านไฟล์) ต้องเรียก **system call** เช่น open(), read(), write(), fork(), exec() (p.32)

ขั้นตอนของ system call (p.34–36)
1. **ตอน boot** OS ตั้ง **trap table** บอกฮาร์ดแวร์ว่าแต่ละเหตุการณ์ (system call, คีย์บอร์ด interrupt ฯลฯ) ต้องไปรัน **trap handler** ตัวไหน
2. **ตอนเรียก** โปรแกรมสั่ง **trap** → CPU สลับเป็น kernel mode และกระโดดไป handler โดยเก็บข้อมูลของผู้เรียกไว้ใน **kernel stack**
3. OS ทำงานที่ขอจนเสร็จ
4. สั่ง **return-from-trap** → กลับ user mode ไปทำงานต่อ

## OS ได้ CPU คืนยังไง: Context switch (p.38–41)
@img os2-40 | context switch: บันทึกและโหลด register (p.40)
OS ได้ CPU คืนเมื่อ process ยอมคืนเอง (yield), ถูก block เพราะ I/O, รอ child, หรือจบการทำงาน แต่ถ้า process **วนลูปไม่จบ** ล่ะ? คำตอบคือ **timer interrupt** (p.39) ฮาร์ดแวร์มีตัวจับเวลาที่ส่ง interrupt ทุก ๆ ไม่กี่มิลลิวินาที เมื่อเกิด interrupt OS ก็ได้ CPU คืนมาเสมอ

เมื่อ OS ตัดสินใจเปลี่ยนไปรัน process อื่น จะทำ **context switch** (p.40)
1. **บันทึก** ค่า register ของ process ที่กำลังรัน (ลง PCB / kernel stack)
2. **โหลด** ค่า register ของ process ที่จะรันต่อ
แล้ว return-from-trap ไปรัน process ใหม่ เหมือนมันไม่เคยหยุด`},

'OS#3':{file:'ITDS211 OS/Lecture 3 - Process Scheduling.pdf',
sum:`
## ทำไมต้อง schedule (p.5–8)
- process สลับระหว่าง **CPU burst** กับ **I/O burst** ตอนรอ I/O ถ้าไม่สลับไปงานอื่น CPU จะว่างเปล่า
- CPU-bound = คำนวณนาน · I/O-bound = รอ I/O บ่อย CPU burst สั้น

## ตัวชี้วัด (p.13)
- **Turnaround time** = เวลาเสร็จ − เวลามาถึง (= CPU time + waiting time)
- **Waiting time** = เวลาที่รออยู่ใน ready queue
- **Response time** = เวลาที่ได้รันครั้งแรก − เวลามาถึง
- อยากได้: CPU utilization สูง, throughput สูง, turnaround/waiting/response ต่ำ

## ★ อัลกอริทึม (p.18–29)
- **FIFO/FCFS**: มาก่อนได้ก่อน · ปัญหา **convoy effect** งานสั้นรองานยาว
- **SJF**: งานสั้นสุดก่อน (non-preemptive) · ดีที่สุดเรื่อง turnaround ถ้ามาพร้อมกัน
- **STCF**: SJF แบบ preemptive งานใหม่ที่เหลือเวลาน้อยกว่าแย่ง CPU ได้
- **Priority**: เลขน้อย = สำคัญกว่า · ปัญหา **starvation**
- **Round Robin**: รันคนละ quantum (q) วนไป · response time ดี turnaround แย่ · q ใหญ่ไป = FIFO, q เล็กไป = context switch เยอะ
- **Non-preemptive**: ได้ CPU แล้วถือจนเสร็จหรือ block · **Preemptive**: ถูกแย่งได้

## MLFQ (p.35–42)
- หลายคิว ลำดับความสำคัญต่างกัน แต่ละคิวใช้ RR
- งานใหม่เริ่มที่คิวบนสุด ใช้เวลาหมดโควตาแล้วถูก **ลดชั้น**
- **Rule 4**: นับเวลาสะสมในแต่ละชั้น กันการโกง · **Rule 5**: **priority boost** ยกทุกงานขึ้นบนสุดเป็นระยะ กัน starvation

## ระบบจริง (p.44–48)
- Linux: real-time (SCHED_FIFO, SCHED_RR) + **CFS** ใช้ virtual runtime, nice −20 ถึง +19
- Windows: priority-based preemptive 32 ระดับ (1–15 ปกติ, 16–31 real-time)`,
full:`
## ทำไมต้องมีการ schedule (p.5–8)
@img os3-5 | CPU burst สลับกับ I/O burst (p.5)
การทำงานของ process สลับไปมาระหว่าง **CPU burst** (ช่วงคำนวณ) กับ **I/O burst** (ช่วงรออุปกรณ์) ถ้าระหว่างที่ process รอ I/O แล้ว CPU นั่งเฉย ๆ ก็เสียของมาก OS จึงสลับไปให้ process อื่นใช้ CPU แทน (p.5)

process มีสองนิสัย (p.6)
- **CPU-bound**: คำนวณเยอะ มี CPU burst ยาว ๆ ไม่กี่ครั้ง
- **I/O-bound**: รอ I/O บ่อย มี CPU burst สั้น ๆ หลายครั้ง

ทุกครั้งที่ process yield, ถูก block, รอ child, จบ หรือโดน timer interrupt OS ต้องตัดสินใจว่าจะให้ใครรันต่อ กฎที่ใช้ตัดสินใจเรียกว่า **scheduling policy** (p.8–10)

## เป้าหมายขึ้นกับชนิดของระบบ (p.11–12)
- ทุกระบบ: ยุติธรรม, บังคับใช้นโยบายได้, ทุกส่วนของระบบไม่ว่าง
- Batch: throughput สูง, turnaround ต่ำ, CPU ไม่ว่าง
- Interactive: response time เร็ว
- Real-time: ทันเส้นตาย, คาดเดาได้

## ★ ตัวชี้วัดที่ต้องคำนวณเป็น (p.13–15)
- **Turnaround time** = เวลาที่ทำเสร็จ − เวลาที่มาถึง (หรือ CPU time + waiting time)
- **Waiting time** = เวลาที่นั่งรอใน ready queue
- **Response time** = เวลาที่ได้ CPU ครั้งแรก − เวลาที่มาถึง
- **Throughput** = จำนวนงานที่เสร็จต่อหน่วยเวลา
- **CPU utilization** = สัดส่วนเวลาที่ CPU ทำงาน

ตัวอย่าง (p.14): P1 = 24, P2 = 3, P3 = 3 มาพร้อมกันที่ 0 แบบ FIFO → P1 รอ 0 เสร็จ 24, P2 รอ 24 เสร็จ 27, P3 รอ 27 เสร็จ **30**

! วิธีคิดที่ใช้ได้ทุกข้อ: **วาด Gantt chart ก่อน** (แถบเวลาว่าใครรันช่วงไหน) แล้วค่อยอ่านเวลาเสร็จของแต่ละตัวจากแถบ

## ★ FIFO / FCFS (p.18–19)
@svg convoy | convoy effect: FIFO เฉลี่ย 110 เทียบกับ SJF เฉลี่ย 50
มาก่อนได้ก่อน เข้าใจง่ายที่สุด
- A, B, C มาพร้อมกัน ใช้เวลาคนละ 10 → turnaround เฉลี่ย (10+20+30)/3 = **20**
- ถ้า A ใช้ 100 ส่วน B, C ใช้ 10 → (100+110+120)/3 = **110** แย่มาก
ปัญหานี้เรียกว่า **convoy effect** คืองานสั้นต้องต่อคิวหลังงานยาว เหมือนเราซื้อของชิ้นเดียวแต่ต้องต่อคิวหลังคนที่รถเข็นเต็มคัน

## ★ SJF: Shortest Job First (p.20–21)
ให้งานที่สั้นที่สุดรันก่อน กรณีเดิม (A=100, B=C=10) → B, C, A → (10+20+120)/3 = **50** ดีขึ้นมาก

แต่ถ้า B, C **มาทีหลัง** (ที่เวลา 10) ขณะที่ A เริ่มรันไปแล้ว SJF แบบนี้ **แย่ง CPU ไม่ได้** ต้องรอ A จบ → (100 + (110−10) + (120−10))/3 = **103.3** แก้ได้ด้วยการอนุญาตให้แย่ง (preempt)

## Preemptive vs Non-preemptive (p.22)
- **Non-preemptive**: ได้ CPU แล้วถือไว้จนจบหรือ block เอง เช่น FIFO, SJF
- **Preemptive**: OS แย่ง CPU กลางทางได้ เช่น เมื่อมีงานที่สำคัญกว่ามา หรือหมดเวลา

## ★ STCF: Shortest Time-to-Completion First (p.23)
@img os3-23 | STCF แย่ง CPU เมื่อ B, C มาถึง (p.23)
คือ SJF ที่แย่งได้ ทุกครั้งที่มีงานใหม่มา ให้เทียบ **เวลาที่เหลือ** ของทุกงาน ใครเหลือน้อยสุดได้รัน
กรณีเดิม: A เริ่มที่ 0, B และ C มาที่ 10 → A ถูกพัก B รัน 10–20, C รัน 20–30, A รันต่อจนเสร็จที่ 120 → turnaround เฉลี่ย = ((120−0) + (20−10) + (30−10))/3 = **50**

## ★ Priority (p.24–25)
@svg priority | Gantt chart ของตัวอย่าง p.25 (ผมวาดจากการคำนวณ)
แต่ละงานมีเลขความสำคัญ **เลขน้อย = สำคัญกว่า** ปัญหาคือ **starvation** งานความสำคัญต่ำอาจไม่ได้รันเลยถ้ามีงานสำคัญเข้ามาเรื่อย ๆ

ลองคิดตัวอย่างใน p.25 (มาพร้อมกันที่ 0): P1(burst 10, pri 3), P2(1, 1), P3(2, 4), P4(1, 5), P5(5, 2)
- ลำดับตาม priority: P2 → P5 → P1 → P3 → P4
- เวลาเสร็จ: P2 = 1, P5 = 6, P1 = 16, P3 = 18, P4 = 19
- turnaround เฉลี่ย = (1+6+16+18+19)/5 = **12** (ผมคำนวณเอง ลองเช็กเทียบดู)

## ★ Round Robin (p.26–29)
@img os3-27 | RR ด้วย q = 1 (p.27)
ให้แต่ละงานรันได้คนละ **time slice / quantum (q)** หมดแล้วสลับไปคิวถัดไป วนเรื่อย ๆ
- A, B, C ต้องการคนละ 15 วินาที, q = 1 → response เฉลี่ย (0+1+2)/3 = **1** ดีมาก แต่ turnaround (13+14+15)/3 = **14** แย่ (p.27)
- เทียบกับ SJF กรณีเดียวกัน (p.28; สไลด์ใช้ burst 5) → response 5, turnaround 10

การเลือก q
- **q ใหญ่ไป** → กลายเป็น FIFO
- **q เล็กไป** → เสียเวลาไปกับ context switch เช่น q = 10ms, context switch 1ms → เสียไปราว 10% (p.29)
- RR **ยุติธรรมมาก** และดีเรื่อง response time แต่แย่เรื่อง turnaround

## ใส่เรื่อง I/O เข้าไป (p.31–33)
@img os3-33 | ให้ B รันตอน A รอ I/O (p.33)
ตอนที่ process หนึ่งถูก block เพราะ I/O ให้ OS เอางานอื่นมารันซ้อน ตัวอย่าง: A กับ B ใช้ CPU คนละ 50 แต่ A ต้องทำ I/O 10ms ทุก ๆ 10ms
- ไม่ซ้อนกัน → turnaround เฉลี่ย (90+140)/2 = **115**
- ใช้ STCF โดยมองว่า CPU burst ย่อย ๆ ของ A แต่ละช่วงเป็นงานสั้นหนึ่งงาน แล้วให้ B รันตอน A รอ I/O → (90+100)/2 = **95**

## MLFQ: Multi-level Feedback Queue (p.35–42)
@img os3-36 | MLFQ มีหลายคิว ลำดับความสำคัญต่างกัน (p.36)
@img os3-41 | ก่อนและหลังมี priority boost (p.41)
**ปัญหา**: SJF/STCF ดีเรื่อง turnaround แต่ OS **ไม่รู้ล่วงหน้า** ว่างานไหนยาวแค่ไหน ส่วน RR ดีเรื่อง response แต่ turnaround แย่ MLFQ พยายามได้ทั้งสองอย่างโดย **เรียนรู้จากพฤติกรรม**

แนวคิด: มีหลายคิว แต่ละคิวมีความสำคัญไม่เท่ากัน ในคิวเดียวกันใช้ RR (p.36)
- **Rule 1**: priority A > B → A ได้รัน
- **Rule 2**: priority เท่ากัน → ใช้ RR ตาม quantum ของคิวนั้น
- **Rule 3**: งานเข้ามาใหม่ไปอยู่คิว **บนสุด**
- **Rule 4**: ใช้เวลาครบโควตาของชั้นนั้นเมื่อไหร่ (นับสะสม ไม่ว่าจะคืน CPU กี่ครั้ง) → **ถูกลดชั้น** (กันโปรแกรมที่โกงด้วยการคืน CPU ก่อนหมดเวลานิดเดียวเพื่ออยู่ชั้นบนตลอด; p.40)
- **Rule 5**: ทุก ๆ ช่วงเวลา S ยกทุกงานกลับไปคิวบนสุด (**priority boost**) กัน starvation และรองรับงานที่เปลี่ยนนิสัย (p.41)

ผลลัพธ์: งานสั้นหรืองาน interactive จะจบในคิวบน ๆ ได้ response เร็ว ส่วนงานยาวจะค่อย ๆ จมลงไปคิวล่าง

ตัวอย่างการตั้งค่า (p.42): Q0 = RR q 8ms, Q1 = RR q 16ms, Q2 = FCFS งานใหม่เข้า Q0 ถ้าไม่เสร็จใน 8ms ลงไป Q1 ถ้ายังไม่เสร็จอีกใน 16ms ลงไป Q2

## ระบบจริงใช้อะไร (p.44–48)
- **Linux**: งาน real-time ใช้ SCHED_FIFO / SCHED_RR (preemptive priority) สำคัญกว่างานปกติ งานปกติใช้ **CFS (Completely Fair Scheduler)** เลือกงานที่มี **virtual runtime น้อยสุด** มารัน ค่า **nice** −20 (สำคัญสุด) ถึง +19 (สำคัญน้อยสุด) nice ต่ำทำให้ virtual runtime โตช้ากว่าเวลาจริง จึงได้ CPU บ่อยกว่า
- **Windows**: priority-based preemptive มี 32 ระดับ (1–15 variable, 16–31 real-time, 0 สำหรับ memory management) ถ้าใช้ quantum หมดจะถูกลด priority (ไม่ต่ำกว่า base) ถ้ารอ I/O จะได้ boost และหน้าต่างที่อยู่ด้านหน้าได้ boost 3 เท่า`},

'OS#4':{file:'ITDS211 OS/Lecture 4 - Memory Management.pdf',
sum:`
## Memory hierarchy (p.5)
- Cache: ไม่กี่ MB เร็วสุด แพง หายเมื่อปิดเครื่อง → RAM: หลาย GB → Disk/SSD: หลาย TB ช้า ถูก ข้อมูลอยู่ถาวร

## ไม่มี abstraction (p.8–9)
- โปรแกรมใช้ address จริงตรง ๆ → รันหลายโปรแกรมยาก และเขียนทับ OS ได้

## Address space (p.10–22)
- **Base & Limit register**: address จริง = base + address ของโปรแกรม และเช็กว่าไม่เกิน limit
- **Swapping**: ย้ายทั้ง process เข้าออกระหว่าง RAM กับ disk → เกิด **รู (hole)** แก้ด้วย compaction (ช้า)
- ติดตามที่ว่างด้วย **bitmap** หรือ **linked list**
- เลือกรู: **First fit** (รูแรกที่พอ) · **Next fit** (ต่อจากที่เดิม) · **Best fit** (เล็กสุดที่พอ) · **Worst fit** (ใหญ่สุด) · **Quick fit** (แยกลิสต์ตามขนาด)

## Virtual memory & Paging (p.23–33)
- address space แบ่งเป็น **page** ขนาดเท่ากัน RAM แบ่งเป็น **page frame** ขนาดเท่ากัน
- **MMU** แปลง virtual address → physical address ด้วย **page table**
- ถ้า page ไม่อยู่ใน RAM → **page fault** → OS ไล่ page หนึ่งออกแล้วโหลด page ที่ต้องการเข้ามา
- Page table entry: frame number, **present/absent**, protection, **modified (dirty)**, **referenced**, caching disabled
- **TLB**: cache ของการแปลง address อยู่ใน MMU ทำให้ไม่ต้องอ่าน page table ทุกครั้ง
- ตารางใหญ่เกิน → **multilevel page table** หรือ **inverted page table**

## ★ Page replacement (p.39–54)
- **Optimal**: ไล่ page ที่จะถูกใช้อีกช้าสุด (ทำจริงไม่ได้ ใช้เป็นตัวเทียบ)
- **NRU**: แบ่ง 4 กลุ่มตามบิต R, M แล้วไล่กลุ่มต่ำสุด
- **FIFO**: ไล่ page ที่อยู่นานสุด · **Second chance / Clock**: FIFO แต่ถ้า R = 1 ให้โอกาสอีกรอบ
- **LRU**: ไล่ page ที่ไม่ได้ใช้นานที่สุด (ดีแต่ทำยาก) · **NFU / Aging**: ประมาณ LRU ด้วยตัวนับ
- **Working set**: ชุด page ที่ process กำลังใช้ ถ้าไม่ได้อยู่ใน RAM → **thrashing**`,
full:`
## ลำดับชั้นของหน่วยความจำ (p.5–6)
@img os4-5 | memory hierarchy (p.5)
- **Cache**: ไม่กี่ MB เร็วมาก แพง ข้อมูลหายเมื่อปิดเครื่อง
- **RAM (main memory)**: หลาย GB ความเร็วและราคาปานกลาง ข้อมูลหายเมื่อปิดเครื่อง
- **Disk / SSD**: หลาย TB ช้า ถูก ข้อมูลอยู่ถาวร

ส่วนของ OS ที่ดูแลเรื่องนี้เรียกว่า **memory manager** มีหน้าที่ จำว่าส่วนไหนของ memory ถูกใช้อยู่ แจก memory ให้ process ที่ขอ และเก็บคืนเมื่อใช้เสร็จ

## ถ้าไม่มี memory abstraction (p.7–9)
abstraction คือชั้นที่คั่นกลางให้สองฝั่งคุยกันได้โดยไม่ต้องรู้รายละเอียดของอีกฝั่ง ถ้าไม่มีชั้นนี้ โปรแกรมจะใช้ **address จริง** ใน RAM ตรง ๆ ปัญหาคือ
- รันหลายโปรแกรมพร้อมกันยาก เพราะทุกโปรแกรมอยากใช้ address เดียวกัน
- โปรแกรมเขียนทับ memory ของ OS ได้ ไม่ว่าจะตั้งใจหรือพลาด

## Address space: ให้แต่ละโปรแกรมมีพื้นที่ของตัวเอง (p.10)
**address space** คือชุด address ที่ process หนึ่งใช้ได้ เป้าหมายคือ address 28 ของโปรแกรม A ต้องเป็นคนละตำแหน่งกับ address 28 ของโปรแกรม B และ process หนึ่งเข้าไปใน address space ของอีกตัวไม่ได้

### วิธีที่ 1: Base และ Limit register (p.11–12)
@img os4-11 | base และ limit register (p.11)
- **Base** เก็บตำแหน่งจริงที่โปรแกรมเริ่มต้น **Limit** เก็บความยาวของโปรแกรม
- ทุกครั้งที่ process อ้างถึง memory CPU จะ **บวก base** เข้าไปให้อัตโนมัติ และ **เช็กว่าไม่เกิน limit** ถ้าเกินจะเกิด fault
- ข้อเสีย: ต้องบวกและเปรียบเทียบทุกครั้งที่เข้าถึง memory (การบวกช้ากว่าเพราะต้องรอทดเลข)

### ★ วิธีที่ 2: Swapping (p.13–22)
@img os4-13 | swapping ทำให้เกิดรูใน memory (p.13)
@img os4-16 | bitmap เทียบกับ linked list (p.16)
ถ้า RAM ไม่พอใส่ทุก process ก็ย้าย process ที่ไม่ได้รันไปพักไว้บน disk แล้วย้ายกลับมาตอนจะรัน
- ปัญหา: ย้ายเข้าออกไปเรื่อย ๆ จะเกิด **รู (hole)** เล็ก ๆ กระจายทั่ว RAM
- แก้ได้ด้วย **memory compaction** (เลื่อนทุก process ไปชิดกันให้เหลือรูใหญ่รูเดียว) แต่ใช้ CPU มากจึงไม่ค่อยทำ
- process อาจขยายตัวได้ (data segment และ stack โตขึ้น) จึงควรเผื่อที่ว่างไว้ (p.15)

ติดตามว่าส่วนไหนว่าง (p.16–17)
- **Bitmap**: แบ่ง memory เป็นหน่วยย่อย หน่วยละ 1 บิต (1 = ใช้อยู่, 0 = ว่าง) ข้อเสีย: หาที่ว่างติดกัน k หน่วยต้องไล่หา 0 ติดกัน k ตัว ซึ่งช้า
- **Linked list**: เก็บรายการช่วงที่เป็น process หรือ hole ต่อกัน

อัลกอริทึมเลือกรูให้ process ใหม่ (p.18–22)
- **First fit**: ไล่จากต้นลิสต์ เจอรูแรกที่ใหญ่พอก็ใช้เลย แล้วแบ่งส่วนที่เหลือเป็นรูใหม่ เร็ว
- **Next fit**: เหมือน first fit แต่เริ่มหาจากจุดที่หยุดครั้งก่อน
- **Best fit**: ไล่ทั้งลิสต์ หารูที่ **เล็กที่สุดที่ยังพอ** ช้ากว่าและมักทิ้งรูจิ๋วที่ใช้ไม่ได้ไว้เยอะ
- **Worst fit**: เลือกรู **ใหญ่ที่สุด** เพื่อให้ส่วนที่เหลือยังใหญ่พอใช้
- **Quick fit**: มีลิสต์แยกตามขนาดที่ขอบ่อย (4KB, 8KB, …) หาเร็วมาก แต่ตอนคืนหน่วยความจำต้องรวมรูข้างเคียง ซึ่งยาก

## Virtual memory (p.23–25)
base/limit กับ swapping ไม่พอเมื่อโปรแกรมใหญ่ขึ้นเรื่อย ๆ (bloatware) ทางแก้คือ **virtual memory**
- address space ของแต่ละโปรแกรมแบ่งเป็นก้อนเรียกว่า **page**
- **ไม่จำเป็นต้องมีทุก page อยู่ใน RAM พร้อมกัน** page ที่ยังไม่ใช้อยู่บน disk ได้
- โปรแกรมสร้าง **virtual address** ซึ่งไม่ได้วิ่งไปที่ memory bus ตรง ๆ แต่ผ่าน **MMU (Memory Management Unit)** ที่แปลงเป็น **physical address** ก่อน

## ★ Paging (p.26–30)
@img os4-26 | page กับ page frame (p.26)
@img os4-28 | page table และบิต present/absent (p.28)
- **Page** = ก้อนขนาดคงที่ใน virtual address space · **Page frame** = ก้อนขนาดเท่ากันใน RAM
- จำนวน page กับจำนวน frame ไม่จำเป็นต้องเท่ากัน (ปกติ virtual ใหญ่กว่า)
- MMU ใช้ **page table** เก็บว่า page ไหนอยู่ frame ไหน และมีบิต **present/absent** บอกว่า page นั้นอยู่ใน RAM ไหม (p.28)

**Page fault** (p.27): ถ้าโปรแกรมอ้าง page ที่ยังไม่อยู่ใน RAM MMU จะ trap เข้า OS → OS เลือก frame ที่ไม่ค่อยใช้ เขียนเนื้อหาเดิมกลับ disk (ถ้าถูกแก้) → โหลด page ที่ต้องการเข้า frame นั้น → แก้ page table → รันคำสั่งเดิมใหม่

ข้อมูลใน page table entry (p.29)
- **Page frame number**: อยู่ frame ไหน
- **Present/absent**: 1 = อยู่ใน RAM, 0 = ไม่อยู่
- **Protection**: อ่านอย่างเดียว หรืออ่าน/เขียนได้
- **Modified (dirty)**: 1 = ถูกแก้แล้ว ถ้าจะไล่ออกต้องเขียนกลับ disk
- **Referenced**: 1 = เพิ่งถูกใช้
- **Caching disabled**

ขั้นตอนแปลง address (p.30): แยกบิตต้นของ virtual address เป็น **page number** (ในตัวอย่างสไลด์คือ 4 บิตแรก) ที่เหลือเป็น **offset** → เปิด page table แถวของ page นั้น → ถ้า present = 0 เกิด page fault → ถ้า present = 1 เอา frame number มาต่อกับ offset ได้เป็น physical address

## ทำให้เร็วและรองรับตารางใหญ่ (p.31–38)
@img os4-36 | multilevel page table (p.36)
ปัญหาสองข้อ: การแปลงต้อง **เร็ว** และถ้า address space ใหญ่ **page table จะใหญ่มาก**
- **TLB (Translation Lookaside Buffer)** (p.32–33): ฮาร์ดแวร์เล็ก ๆ ใน MMU ที่จำการแปลงล่าสุดไว้ ตรวจทุก entry พร้อมกัน ถ้าเจอ (hit) ได้ frame ทันทีโดยไม่ต้องอ่าน page table ใน memory ถ้าเจอแต่ผิดสิทธิ์ → protection fault ถ้าไม่เจอ (miss) ค่อยไปดู page table แล้วเอาผลมาเก็บใน TLB
- **Multilevel page table** (p.35–37): แบ่ง virtual address 32 บิตเป็น PT1 (10 บิต) + PT2 (10 บิต) + offset (12 บิต) ตารางชั้นบนชี้ไปตารางชั้นล่าง ข้อดีคือ ส่วนที่โปรแกรมไม่ได้ใช้ไม่ต้องสร้างตารางชั้นล่าง ประหยัดมาก
- **Inverted page table** (p.38): มีหนึ่ง entry ต่อ **frame จริง** แทนที่จะต่อ page ตารางเล็กลงมาก แต่แปลงยาก เพราะต้องค้นทั้งตาราง

## ★ Page replacement: ไล่ใครออก (p.39–54)
@img os4-46 | Clock algorithm (p.46)
@img os4-54 | ตารางสรุปอัลกอริทึม (p.54)
เมื่อเกิด page fault และ RAM เต็ม OS ต้องเลือก page หนึ่งไล่ออก เป้าหมายคือ **page fault ให้น้อยที่สุด** ถ้า page ที่ถูกไล่เคยถูกแก้ ต้องเขียนกลับ disk ก่อน

- **Optimal** (p.41): ไล่ page ที่จะถูกใช้อีก **ช้าที่สุดในอนาคต** ดีที่สุดในทางทฤษฎี แต่ทำจริงไม่ได้เพราะ OS ไม่รู้อนาคต ใช้เป็นมาตรฐานเทียบ
- **NRU (Not Recently Used)** (p.42–43): ใช้บิต R (ถูกอ้าง) และ M (ถูกแก้) แบ่ง 4 กลุ่ม: (0) ไม่อ้าง ไม่แก้ (1) ไม่อ้าง แก้ (2) อ้าง ไม่แก้ (3) อ้าง แก้ แล้วสุ่มไล่จากกลุ่มเลขน้อยสุด เข้าใจง่าย ประสิทธิภาพพอใช้
- **FIFO** (p.44): ไล่ page ที่อยู่ในหน่วยความจำ **นานที่สุด** ทำง่ายมาก แต่ page ที่อยู่นานอาจเป็นตัวที่ใช้บ่อยที่สุดก็ได้
- **Second chance** (p.45): FIFO ที่ดูบิต R ก่อน ถ้า R = 0 (เก่าและไม่ได้ใช้) ไล่เลย ถ้า R = 1 ล้าง R เป็น 0 แล้วย้ายไปท้ายคิวเหมือนเพิ่งโหลด
- **Clock** (p.46): second chance แบบจัดเป็นวงกลม มีเข็มชี้ เจอ R = 0 ไล่ออก เจอ R = 1 ล้างแล้วเลื่อนเข็ม ไม่ต้องย้าย page ไปมาจึงเร็วกว่า
- **LRU (Least Recently Used)** (p.47): ไล่ page ที่ **ไม่ได้ใช้มานานที่สุด** หลักคิดคือ page ที่เพิ่งใช้น่าจะถูกใช้อีกเร็ว ๆ นี้ ใกล้เคียง optimal แต่ทำจริงยาก เพราะต้องอัปเดตลำดับทุกครั้งที่อ้าง memory
- **NFU** (p.48): ประมาณ LRU ด้วยซอฟต์แวร์ ทุก clock interrupt บวกบิต R ลงตัวนับของแต่ละ page แล้วไล่ตัวที่นับน้อยสุด ข้อเสียคือไม่ลืมอดีต
- **Aging** (p.49): แก้ NFU โดยเลื่อนตัวนับไปทางขวา 1 บิตก่อน แล้วใส่บิต R ที่ **บิตซ้ายสุด** การใช้งานล่าสุดจึงมีน้ำหนักมากกว่าอดีต
- **Working set** (p.50–53): ชุด page ที่ process **กำลังใช้อยู่** ถ้า working set ไม่อยู่ใน RAM จะเกิด page fault ถี่มากจนไม่ได้ทำงานจริง เรียกว่า **thrashing** แนวคิดคือรักษา working set ไว้ใน RAM และโหลดล่วงหน้าก่อนให้ process รัน (**prepaging**) ส่วนการโหลดเฉพาะตอนต้องใช้เรียกว่า **demand paging**

? สไลด์ p.54 มีตารางสรุปข้อดีข้อเสียของทุกอัลกอริทึม ปริ้นหน้านี้ติดไว้ด้านหน้า (สอบ open book)`},

'OS#5':{file:'ITDS211 OS/Lecture 5 - File Systems.pdf',
sum:`
## ทำไมต้องมีไฟล์ (p.5–7)
- memory เก็บได้จำกัด หายเมื่อ process จบ แชร์ยาก · disk เก็บถาวรแต่ใช้ตรง ๆ ยาก
- **File** = abstraction ของ storage (เหมือน process = abstraction ของ CPU, address space = ของ memory)

## มุมผู้ใช้ (p.9–33)
- โครงสร้างไฟล์: **byte sequence** (UNIX/Windows), record sequence, tree (p.10–12)
- ชนิด: regular (ASCII/binary), directory, character special, block special (p.13)
- **Attributes / metadata**: วันที่ ขนาด เจ้าของ สิทธิ์ (p.15)
- การเข้าถึง: **sequential** vs **random** (seek) (p.21)
- ล็อกไฟล์: shared (อ่าน) / exclusive (เขียน) · mandatory (Windows) / advisory (p.20)
- Directory: single-level, **tree**, **acyclic graph** (มี link) (p.22–25)
- Path: **absolute** (เริ่ม /) vs **relative** (เริ่มจาก working directory) · "." และ ".." (p.27)
- **Mount**: เอา file system อื่นมาต่อที่จุดหนึ่ง (p.29–30)
- สิทธิ์ UNIX **rwx** ของ owner/group/others เช่น 764 (p.32)

## ★ มุมผู้สร้าง OS (p.35–71)
- Layout: **boot block, superblock, free space mgmt, i-nodes, root dir, files** (p.37)
- **FCB** = ข้อมูลประจำไฟล์ (attributes + ตำแหน่งบน disk) (p.40)
- **Allocation**
  - **Contiguous**: เร็ว ง่าย แต่เกิด fragmentation ต้องรู้ขนาดล่วงหน้า (CD/DVD)
  - **Linked list**: ไม่มี fragmentation แต่ random access ช้า
  - **FAT**: ย้าย pointer ไปไว้ในตารางใน RAM · 1TB / 1KB block × 4 bytes = **4 GB** (p.51)
  - **I-node**: แต่ละไฟล์มีตาราง index ของตัวเอง โหลดเฉพาะไฟล์ที่เปิด (UNIX, NTFS)
- **Hard link** ชี้ i-node เดียวกัน นับจำนวน link · **Symbolic link** เป็นไฟล์เก็บ path (link ไป directory ได้) (p.67–68)`,
full:`
## ทำไมต้องมีไฟล์ (p.5–7)
process เก็บข้อมูลไว้ใน memory ของตัวเองได้ แต่มีปัญหา 3 ข้อ
1. พื้นที่จำกัด
2. ข้อมูล **หายเมื่อ process จบ**
3. หลาย process ใช้ข้อมูลร่วมกันได้ยาก

disk แก้ปัญหาเหล่านี้ได้ แต่ถ้าใช้ disk ตรง ๆ จะลำบากมาก ต้องรู้เองว่าข้อมูลอยู่ตรงไหน จะกันไม่ให้คนอื่นอ่านยังไง และส่วนไหนว่าง (p.6)

OS จึงสร้าง abstraction ใหม่ชื่อ **file** (p.7) เหมือนกับที่
- **process** ซ่อนรายละเอียดของ CPU
- **address space** ซ่อนรายละเอียดของ memory
- **file** ซ่อนรายละเอียดของ storage

ส่วนที่จัดการไฟล์คือ **file system** มองได้สองมุม: มุมผู้ใช้ (ไฟล์ โฟลเดอร์ การแชร์) และมุมผู้สร้าง OS (จะเก็บลง disk ยังไง จัดการที่ว่างยังไง) (p.8)

## มุมผู้ใช้: ไฟล์
@img os5-10 | โครงสร้างไฟล์ 3 แบบ (p.10)

**ชื่อไฟล์** (p.9): แต่ละระบบมีกฎต่างกัน เช่น ตัวอักษรที่ใช้ได้ ความยาวสูงสุด และนามสกุลไฟล์ (.txt, .pdf)

**โครงสร้างไฟล์** (p.10–12)
- **Byte sequence**: ไฟล์คือลำดับ byte เฉย ๆ โปรแกรมเป็นคนตีความเอง ยืดหยุ่นที่สุด UNIX และ Windows ใช้แบบนี้
- **Record sequence**: ไฟล์คือลำดับของ record ขนาดคงที่ (เช่น 80 bytes)
- **Tree**: record จัดเป็นต้นไม้เรียงตาม key ค้นหาเร็ว ใช้ใน mainframe และฐานข้อมูล

**ชนิดไฟล์** (p.13): regular file (ข้อมูลผู้ใช้ แบ่งเป็น ASCII ที่เป็นข้อความ กับ binary), directory, character special file (อุปกรณ์ serial), block special file (disk)

**Attributes หรือ metadata** (p.15): ข้อมูลประกอบไฟล์ เช่น วันเวลาที่สร้าง/แก้/เปิดล่าสุด ขนาด สิทธิ์ เจ้าของ ปกติไม่ได้เก็บไว้ในตัวไฟล์

**การทำงานกับไฟล์** (p.18): Create, Delete, Open, Close, Read, Write, Append (เขียนต่อท้าย), Seek (ย้ายตำแหน่ง), Get/Set attributes, Rename, Lock

**ไฟล์ที่เปิดอยู่** (p.19): OS เก็บ **open-file table**, **file pointer** ของแต่ละ process, **open count** (นับว่ามีกี่ process เปิดอยู่ เป็น 0 เมื่อไหร่จึงลบออกจากตาราง) และตำแหน่งของไฟล์บน disk

**การล็อกไฟล์** (p.20)
- **Shared lock**: หลาย process เปิดอ่านพร้อมกันได้
- **Exclusive lock**: ได้แค่ process เดียว (สำหรับเขียน)
- **Mandatory**: OS บังคับ ปฏิเสธการเข้าถึงที่ขัดกับ lock (Windows)
- **Advisory**: แค่แจ้งให้รู้ โปรแกรมต้องเช็กเอง (UNIX)

**การเข้าถึง** (p.21)
- **Sequential**: อ่านจากต้นไปท้าย กระโดดไม่ได้ (สมัยเทป)
- **Random**: อ่านตรงไหนก่อนก็ได้ โดย **seek** ไปตำแหน่งแล้วอ่าน จำเป็นมากสำหรับฐานข้อมูล

## มุมผู้ใช้: Directory
@img os5-25 | acyclic graph กับ link (p.25)
directory ก็เป็นไฟล์ชนิดหนึ่ง ที่เก็บรายชื่อไฟล์อื่น (p.22)
- **Single-level** (p.23): มีโฟลเดอร์เดียว (root) เก็บทุกไฟล์ ง่ายแต่ขยายไม่ได้ ยังใช้ในอุปกรณ์ฝังตัวง่าย ๆ
- **Tree** (p.24): จัดเป็นโฟลเดอร์ซ้อนกันแบบที่เราใช้ทุกวัน
- **Acyclic graph** (p.25): ไฟล์เดียวอยู่ได้หลายโฟลเดอร์ผ่าน **link** มีสองแบบ
  - **Symbolic link (shortcut)**: แค่ชี้ไปหาไฟล์ ถ้าไฟล์จริงถูกลบ link จะ **ห้อยค้าง (dangling)**
  - **Hard link**: ชี้ไปที่ไฟล์และนับจำนวน link ไฟล์จะถูกลบจริงก็ต่อเมื่อจำนวน link เหลือ 0

**Path** (p.26–27)
- **Absolute**: เริ่มจาก root เช่น /usr/marvin/answers/fortytwo.txt
- **Relative**: เริ่มจาก **working directory** ปัจจุบัน เช่น ถ้าอยู่ที่ /usr/marvin พิมพ์แค่ answers/fortytwo.txt
- **.** = โฟลเดอร์ปัจจุบัน · **..** = โฟลเดอร์แม่

**Mount** (p.29–30): รวมหลาย file system ให้อยู่ในต้นไม้เดียวกัน โดยเอาไปต่อที่จุดหนึ่ง (mount point) เช่น [[sudo mount /dev/sdb1 /media/newhd]] แล้วไฟล์ใน disk ใหม่จะโผล่ใต้ /media/newhd

**สิทธิ์การเข้าถึง** (p.31–32): ผู้ใช้แบ่งเป็น owner, group, others และสิทธิ์เช่น read, write, execute UNIX ใช้บิต **rwx** เช่น [[drwxrw-r--]] อ่านว่า owner = rwx = 111 = **7**, group = rw- = 110 = **6**, others = r-- = 100 = **4** รวมเป็น **764** ส่วนระบบที่ละเอียดกว่าใช้ **Access Control List (ACL)** ระบุรายคน

## ★ มุมผู้สร้าง OS: การจัดวางบน disk
@img os5-37 | layout ของ file system (p.37)
**Disk structure** (p.35): disk แบ่งเป็น **partition** แต่ละ partition เป็นแบบ raw (ไม่มี file system) หรือ format แล้วก็ได้ ส่วนต้นของ disk มี boot block ไว้เริ่ม OS ตอน boot จะ mount root partition แล้วค่อย mount partition อื่นตามมา

**Layout ของ file system แบบ UNIX** (p.37)
- **Boot block**: ข้อมูลสำหรับเริ่มระบบ
- **Superblock**: ข้อมูลสำคัญของ file system ทั้งก้อน
- **Free space management**: ข้อมูลว่า block ไหนว่าง
- **I-nodes**: ข้อมูลของแต่ละไฟล์ (รวมถึง directory)
- **Root directory**: จุดเริ่มของต้นไม้
- ที่เหลือคือไฟล์และโฟลเดอร์จริง

**ชั้นของ file system** (p.38): I/O control (driver) → basic file system (อ่านเขียน block) → file organization module (แปลง logical block เป็น physical block) → logical file system (จัดการ metadata/FCB)

**FCB (File Control Block)** (p.40–41): ข้อมูลประจำไฟล์ ทั้ง attributes และตำแหน่งบน disk สร้างไฟล์ = สร้าง FCB ใหม่ · เปิดไฟล์ = ค้นชื่อใน directory เพื่อหา FCB · อ่านไฟล์ = ใช้ FCB หาว่าข้อมูลอยู่ block ไหน

## ★ มุมผู้สร้าง OS: วิธีจัดสรร block ให้ไฟล์ (p.43–57)
@img os5-44 | contiguous allocation (p.44)
@img os5-47 | linked-list allocation (p.47)
@img os5-49 | FAT (p.49)
@img os5-53 | i-node (p.53)
**1. Contiguous allocation** (p.44–46) เก็บไฟล์เป็น block ติดกันยาวเหยียด
- ข้อดี: ง่าย อ่านเร็วมาก (อ่านรวดเดียว)
- ข้อเสีย: disk แหว่งเป็นรู (fragmentation) และต้องรู้ขนาดไฟล์ล่วงหน้า
- เหมาะกับสื่อที่เขียนครั้งเดียว เช่น CD-ROM, DVD ถ้าไฟล์ใหญ่เกินช่วงที่ address ได้ ใช้หลายช่วงต่อกันเรียกว่า **extent**

**2. Linked-list allocation** (p.47–48) แต่ละ block มี pointer ชี้ไป block ถัดไป
- ข้อดี: ไม่มี fragmentation และไม่ต้องรู้ขนาดล่วงหน้า
- ข้อเสีย: **random access ช้า** (อยากอ่าน block ที่ 100 ต้องไล่ 99 block ก่อน) และ pointer กินที่ในแต่ละ block ทำให้ข้อมูลต่อ block ไม่เป็นเลขยกกำลัง 2

**3. FAT (Linked list using table)** (p.49–52) ดึง pointer ทั้งหมดออกมาเก็บในตารางชื่อ **File Allocation Table** ใน RAM
- ข้อดี: block ใช้เก็บข้อมูลได้เต็ม และ random access เร็วขึ้น (ไล่ในตารางใน RAM)
- ข้อเสีย: **ตารางกิน RAM เยอะ** ตัวอย่าง (p.51): disk 1 TB, block 1 KB → มี 2^40 / 2^10 = 2^30 block, entry ละ 4 bytes → 2^30 × 2^2 = 2^32 bytes = **4 GB**
- ใช้ใน MS-DOS และ Windows ยังรองรับอยู่

**4. I-node (index node)** (p.53–57) แต่ละไฟล์มี i-node ที่เก็บ attributes และรายการ address ของ block ทั้งหมดของไฟล์
- ข้อดี: โหลดเข้า RAM **เฉพาะ i-node ของไฟล์ที่เปิดอยู่** จึงใช้ RAM น้อยกว่า FAT มาก และ attributes อยู่ที่เดียวกับข้อมูลตำแหน่ง
- ข้อเสีย: i-node มีขนาดคงที่ จำนวน block ที่ชี้ได้จำกัด
- ขยายได้ด้วย linked scheme (ต่อ index block เพิ่ม), multi-level index (index ชี้ไป index อีกชั้น) หรือแบบผสม (UNIX ใช้แบบผสม)
- ใช้ใน UNIX และ NTFS

## Directory เก็บอะไร (p.58–65)
หน้าที่ของ directory คือ **แปลงชื่อไฟล์เป็นข้อมูลที่ใช้หาไฟล์** (FCB) ค้นชื่อได้แบบ linear list (ง่าย พอสำหรับส่วนใหญ่) หรือ hash table (เร็วแต่ซับซ้อน)

ข้อมูลตำแหน่งที่เก็บใน directory ขึ้นกับวิธีจัดสรร (p.60): contiguous เก็บ block เริ่มต้นและความยาว · linked list เก็บ block แรก · i-node เก็บแค่ **หมายเลข i-node**

## ★ Hard link กับ Symbolic link ในรายละเอียด (p.66–68)
@img os5-71 | ขั้นตอนหา /usr/ast/mbox (p.71)
- **Hard link**: ชี้ไปที่ **i-node เดียวกัน** และ i-node นับจำนวน link เจ้าของไฟล์อาจต่างจากคนสร้าง link และ **link ไป directory ไม่ได้**
- **Symbolic link**: เป็นไฟล์พิเศษที่เก็บ **path** ของไฟล์ปลายทาง ต้องใช้ i-node เพิ่มอีกหนึ่งตัวต่อ link **link ไป directory ได้** แต่ต้องเสียเวลาแปลง path ทุกครั้ง

ตัวอย่างการหา /usr/ast/mbox ใน UNIX V7 (p.71): เริ่มจาก root directory หาชื่อ usr ได้หมายเลข i-node → เปิด i-node นั้นได้ block ของโฟลเดอร์ usr → ในนั้นหาชื่อ ast → ทำซ้ำจนเจอ mbox`},

'OS#6':{file:'ITDS211 OS/Lecture 6 - Disk and IO Management.pdf',
sum:`
## Disk hardware (p.5–11)
- จานแม่เหล็กแบ่งเป็น **cylinder → track → sector** · ระบุตำแหน่งแบบ CHS (cylinder-head-sector)
- Controller (IDE, SATA) มี overlapped seek, virtual geometry, **LBA** (เลข block เรียงเส้นเดียวแทน CHS)
- **RAID**: เก็บข้อมูลกระจายหลาย disk → เร็วขึ้น (ขนาน) และทนขึ้น (สำรอง)

## Formatting (p.12–16)
- Sector = preamble + data (ปกติ 512 bytes) + ECC · ความจุหลัง format น้อยกว่าความจุดิบ
- **Cylinder skew** ลดเวลา seek ข้าม track · **Interleaving** ให้ controller มีเวลาโอนข้อมูลก่อน sector ถัดไปมาถึง
- Partition table (เช่น GPT) → high-level format

## เวลาอ่าน/เขียน (p.17)
- = **Seek time** (เลื่อนหัวอ่าน) + **Rotational delay** (รอจานหมุน) + **Transfer** · seek กินเวลามากสุด

## ★ Disk arm scheduling (p.19–23) ตัวอย่างเริ่มที่ 11, คิว 1, 36, 16, 34, 9, 12
- **FCFS**: ตามลำดับที่มา → รวม **111** cylinder
- **SSF (Shortest Seek First)**: ไปตัวที่ใกล้สุด → 11,12,9,16,1,34,36 = **61** · ปัญหา starvation ของ cylinder ริม ๆ
- **Elevator (SCAN)**: วิ่งทางเดียวจนสุดแล้วกลับ → 11,12,16,34,36,9,1 = **60** · ไม่มี starvation

## จัดการที่ว่าง (p.25–29)
- block ใหญ่เปลืองที่ เล็กเปลืองเวลา · ติดตาม block ว่างด้วย **bitmap** (ขนาดคงที่ เล็ก) หรือ **linked list** ของ block ว่าง

## I/O (p.31–63)
- **Block device** (disk) vs **Character device** (keyboard, mouse) · clock ไม่ใช่ทั้งสองแบบ
- Controller มี register: control, status, data · CPU คุยด้วย **port-mapped I/O** (IN/OUT) หรือ **memory-mapped I/O**
- **DMA**: ให้ตัวควบคุม DMA โอนข้อมูลระหว่างอุปกรณ์กับ RAM เอง CPU ว่างไปทำอย่างอื่น
- **Interrupt**: อุปกรณ์ส่งสัญญาณ → interrupt vector → interrupt service routine
- I/O 3 แบบ: **Programmed I/O (polling/busy waiting)** · **Interrupt-driven** · **DMA**
- เป้าหมาย I/O software: device independence, uniform naming, error handling, buffering ฯลฯ`,
full:`
## Disk hardware (p.5–9)
@img os6-6 | cylinder, track, sector (p.6)
storage มีหลายแบบ: จานแม่เหล็ก (HDD), แผ่นออปติคัล (DVD, Blu-ray), SSD วิชานี้เน้น HDD

**โครงสร้าง** (p.6): HDD มีจานหลายแผ่นซ้อนกัน แต่ละผิวมีวงกลมซ้อนกันเรียกว่า **track** แต่ละ track แบ่งเป็น **sector** และ track ที่อยู่ตำแหน่งเดียวกันในทุกจานรวมกันเป็น **cylinder** การระบุ sector แบบดั้งเดิมใช้ 3 ค่า **cylinder-head-sector (CHS)** ส่วน track ด้านนอกยาวกว่า จึงแบ่งเป็น **zone** ที่มีจำนวน sector ต่อ track ไม่เท่ากัน

**Controller** (p.7–9): HDD ปัจจุบันมี controller ในตัว (IDE, SATA) ทำให้ได้ความสามารถเพิ่ม
- **Overlapped seek**: สั่งหลาย drive ให้เลื่อนหัวอ่านพร้อมกันได้ (แต่ส่งข้อมูลเข้า RAM ได้ทีละตัว)
- **Virtual geometry**: ซ่อนเรื่อง zone ไม่ให้ OS ต้องรู้
- **LBA (Logical Block Addressing)**: เลิกใช้ CHS เปลี่ยนเป็นเลข block เรียงต่อกันเส้นเดียว 0, 1, 2, … ง่ายกว่ามาก

**RAID** (p.10–11): Redundant Array of Independent Disks เก็บข้อมูลกระจายบนหลาย disk เพื่อให้ **เร็วขึ้น** (อ่านเขียนหลาย disk ขนานกัน) และ **ทนขึ้น** (มีข้อมูลสำรองไว้กู้) โดย RAID controller ซ่อนความซับซ้อนไว้ (p.11 มีรูป RAID แต่ละระดับ)

## Formatting (p.12–16)
- **Low-level format**: แบ่งจานเป็น sector แต่ละ sector มี **preamble** (บอกจุดเริ่ม) + **data** (ปกติ 512 bytes) + **ECC** (รหัสแก้ข้อผิดพลาด) จึงทำให้ความจุหลัง format น้อยกว่าความจุดิบเสมอ และมี sector สำรองไว้แทน sector เสีย (p.12)
- **Cylinder skew** (p.13): เลื่อนตำแหน่ง sector 0 ของแต่ละ track ให้เหลื่อมกัน เพราะตอนหัวอ่านเลื่อนไป track ถัดไป จานหมุนไปแล้วนิดหนึ่ง จะได้อ่านต่อได้ทันทีไม่ต้องรอหมุนรอบใหม่
- **Interleaving** (p.14): ข้ามเลข sector สลับกัน ให้ controller มีเวลาโอนข้อมูล sector หนึ่งเข้า RAM ก่อนที่ sector ถัดไปจะหมุนมาถึง
- **Partitioning** (p.15): แบ่ง disk เป็นหลายส่วน แต่ละส่วนทำตัวเหมือน disk แยก ข้อมูลอยู่ใน partition table เช่น **GPT** (รองรับถึง 9.4 ZB)
- **High-level format**: สร้าง file system ลงใน partition (เชื่อมกับ OS#5)

## เวลาอ่านเขียน (p.17–18)
เวลาที่ใช้อ่านหรือเขียนหนึ่งครั้งมาจาก 3 ส่วน
1. **Seek time**: เวลาเลื่อนแขนไปที่ cylinder ที่ต้องการ
2. **Rotational delay**: เวลารอให้ sector ที่ต้องการหมุนมาอยู่ใต้หัวอ่าน
3. **Transfer time**: เวลาโอนข้อมูล

**seek time กินเวลามากที่สุด** การปรับปรุงจึงเน้นลด seek เมื่อมีคำขอหลายรายการรออยู่ driver ต้องเลือกลำดับให้แขนเลื่อนน้อยที่สุด เรียกว่า **disk arm scheduling**

## ★ Disk arm scheduling (p.19–23)
@svg disk | การเลื่อนแขนของ 3 อัลกอริทึม เริ่มที่ 11 (แนวนอนคือ cylinder ลงล่างคือลำดับ)
@img os6-19 | FCFS ในสไลด์ (p.19)
ตัวอย่างในสไลด์: หัวอ่านอยู่ที่ cylinder **11** คำขอมาตามลำดับ **1, 36, 16, 34, 9, 12**

**FCFS (First Come First Served)** (p.19): ทำตามลำดับที่มา
- 11→1 (10) →36 (35) →16 (20) →34 (18) →9 (25) →12 (3)
- รวม **111** cylinder

**SSF (Shortest Seek First)** (p.20–21): ไปหาคำขอที่ **ใกล้ที่สุด** จากตำแหน่งปัจจุบันเสมอ
- ลำดับ: 11 → 12 → 9 → 16 → 1 → 34 → 36
- ระยะ: 1 + 3 + 7 + 15 + 33 + 2 = **61** (สไลด์ให้คำนวณเอง ตัวเลขนี้ผมคำนวณ)
- ปัญหา: **starvation** ถ้ามีคำขอใหม่แถวกลาง ๆ เข้ามาเรื่อย ๆ คำขอที่อยู่ริม ๆ (cylinder ต่ำสุดหรือสูงสุด) จะไม่ได้รับบริการสักที

**Elevator (SCAN)** (p.22–23): ทำเหมือนลิฟต์ วิ่งทางเดียวรับทุกคำขอจนไม่เหลือในทิศนั้น แล้วค่อยกลับทิศ
- สมมติขึ้นก่อน: 11 → 12 → 16 → 34 → 36 แล้วกลับลง → 9 → 1
- ระยะ: 1 + 4 + 18 + 2 + 27 + 8 = **60** (ผมคำนวณ)
- มักเลื่อนแขนมากกว่า SSF เล็กน้อย แต่ **ไม่มี starvation** และระยะสูงสุดไม่เกิน 2 เท่าของจำนวน cylinder

! วิธีทำโจทย์: เขียนลำดับที่หัวอ่านไป แล้วหาผลต่างทีละคู่มาบวกกัน

**อีกเรื่อง** (p.24): ถ้ามีหลายคำขอใน cylinder เดียวกัน ควรทำในครั้งเดียว และ controller มักอ่าน sector เกินที่ขอแล้วเก็บไว้ใน cache เผื่อใช้ (ต่างจาก cache ของ OS)

## ★ การจัดการพื้นที่บน disk (p.25–29)
**ขนาด block** (p.25): file system แบ่งไฟล์เป็น block ขนาดคงที่ ถ้า **block ใหญ่ไป** จะเปลืองพื้นที่ (ไฟล์เล็กกินทั้ง block) ถ้า **block เล็กไป** จะเปลืองเวลา (ต้องอ่านหลาย block)

**ติดตาม block ว่าง** (p.26–29)
- **Bitmap**: 1 บิตต่อ 1 block ขนาดคงที่และเล็กกว่ามาก
- **Linked list ของ block ว่าง**: เก็บรายการไว้ใน block ว่างเอง จึงไม่เปลืองที่ (เมื่อ disk เต็มขึ้น ลิสต์ก็เล็กลง) แต่หาพื้นที่ติดกันยาก

## I/O devices (p.31–35)
อุปกรณ์แบ่งคร่าว ๆ เป็นสองแบบ (p.31)
- **Block device**: เก็บข้อมูลเป็น block ขนาดคงที่ แต่ละ block มี address อ่านเขียนแยกกันได้ เช่น HDD, Blu-ray, แฟลชไดรฟ์
- **Character device**: ส่งรับข้อมูลเป็นสายตัวอักษร ไม่มี address เช่น คีย์บอร์ด เมาส์ เครื่องพิมพ์
- บางอุปกรณ์ไม่ใช่ทั้งสองแบบ เช่น **clock**

อุปกรณ์ส่วนใหญ่มีสองส่วนคือ **ตัวอุปกรณ์** (กลไก) กับ **device controller** (อิเล็กทรอนิกส์) (p.33) controller ของ disk เช่น แปลงสายบิตที่อ่านได้เป็น block ของ byte พร้อมตรวจ ECC (p.34) และ controller มี register ให้ CPU ติดต่อ: **control** (สั่งงาน), **status** (สถานะ), **data** (ข้อมูล) (p.35)

## CPU คุยกับ controller ยังไง (p.36–41)
**Port-mapped I/O** (p.37–38): register แต่ละตัวมีหมายเลข port แยกจาก memory ใช้คำสั่งพิเศษ [[IN REG, PORT]] และ [[OUT PORT, REG]] เช่น [[IN R0, 4]] คนละอย่างกับ [[MOV R0, 4]]
- ข้อดี: ไม่กิน address space ของ memory
- ข้อเสีย: ต้องมีคำสั่งพิเศษ และ abstraction ไม่ดี (memory กับอุปกรณ์ใช้ต่างกัน)

**Memory-mapped I/O** (p.39–40): ให้ register ของอุปกรณ์มี address อยู่ใน memory space เลย อ่านเขียนเหมือนอ่านเขียน memory
- ข้อดี: ไม่ต้องมีคำสั่งพิเศษ คำสั่งทุกตัวที่ใช้กับ memory ใช้กับอุปกรณ์ได้
- ข้อเสีย: ต้องเลือก cache ให้ดี (ห้าม cache register ของอุปกรณ์) และถ้ามีหลาย bus จะซับซ้อน

**Hybrid**: ใช้ทั้งสองแบบผสม

## DMA: Direct Memory Access (p.42–46)
@img os6-44 | การอ่าน disk ด้วย DMA (p.44)
**ถ้าไม่มี DMA** (p.43): controller อ่านข้อมูลเข้า buffer ของตัวเอง → ส่ง interrupt → CPU ต้องคัดลอกจาก buffer เข้า RAM **ทีละ byte/word** เอง เรียกว่า **programmed I/O** CPU ไม่ว่างทำอย่างอื่นเลยตลอดการโอน

**ถ้ามี DMA** (p.44): CPU แค่สั่งงานผ่าน DMA controller → DMA controller โอนข้อมูลระหว่าง controller กับ RAM เอง → เสร็จทั้งหมดแล้วค่อย **interrupt CPU ครั้งเดียว**

DMA ทำงานได้สองโหมด (p.45)
- **Word-at-a-time (cycle stealing)**: ขอใช้ bus ทีละนิด ช้ากว่าแต่ CPU แทบไม่สะดุด
- **Block (burst) mode**: ยึด bus โอนทีเดียวเป็นชุด เร็วกว่าแต่ CPU อาจต้องรอนาน

ข้อดี: CPU ว่างไปทำงานอื่น · ข้อเสีย: ต้องมีฮาร์ดแวร์เพิ่ม และมีปัญหา **cache coherence** (p.46)

## Interrupt (p.48–50)
@img os6-49 | interrupt vector (p.49)
อุปกรณ์ส่งสัญญาณบนสาย bus → **interrupt controller** รับแล้วแจ้ง CPU พร้อมหมายเลขอุปกรณ์ → CPU ใช้หมายเลขนั้นเปิด **interrupt vector** ซึ่งชี้ไปที่ **interrupt service routine (ISR)** ที่รับผิดชอบ → รัน ISR → แจ้ง interrupt controller ว่าพร้อมรับ interrupt ถัดไป

## เป้าหมายของ I/O software (p.51–52)
- **Device independence**: เขียนโปรแกรมเดียวใช้กับอุปกรณ์ไหนก็ได้
- **Uniform naming**: ชื่ออุปกรณ์เป็นสตริงหรือตัวเลขธรรมดา เช่น /dev/disk0
- **Error handling**: จัดการข้อผิดพลาดให้ใกล้ฮาร์ดแวร์ที่สุด
- **Synchronous และ asynchronous**: รองรับทั้งแบบรอผลและไม่รอ
- **Buffering**: พักข้อมูลอย่างเหมาะสม
- **Sharable และ dedicated device**: รองรับทั้งอุปกรณ์ที่ใช้ร่วมกันได้ (disk) และที่ต้องใช้ทีละคน (เครื่องพิมพ์)

## ★ การทำ I/O 3 แบบ (p.53–56)
1. **Programmed I/O** (p.54): CPU วนถามอุปกรณ์ซ้ำ ๆ ว่าพร้อมหรือยัง (**polling / busy waiting**) แล้วส่งข้อมูลทีละชิ้น ไม่มีประสิทธิภาพถ้า CPU มีงานอื่นต้องทำ
2. **Interrupt-driven I/O** (p.55): CPU สั่งงานแล้ว block process ไว้ ไปรันอย่างอื่น เมื่ออุปกรณ์พร้อมรับ/ส่งข้อมูลชิ้นถัดไปจะส่ง interrupt มา แต่ยังต้อง interrupt ทุกตัวอักษร
3. **I/O using DMA** (p.56): ให้ DMA controller ทำแทน CPU ทั้งหมด interrupt แค่ตอนเสร็จ

## ชั้นของ I/O software (p.57–63)
@img os6-57 | ชั้นของ I/O software (p.57)
จากล่างขึ้นบน: interrupt handler → **device driver** (โค้ดเฉพาะอุปกรณ์ ส่วนใหญ่ผู้ผลิตเขียนให้) → **device-independent I/O software** → user-level I/O software

ชั้น device-independent ทำหน้าที่ (p.59–62)
- ให้ driver ทุกตัวมี interface แบบเดียวกัน แล้ว map อุปกรณ์กับ driver ด้วยชื่อ (p.60)
- **Buffering** (p.61): ไม่มี buffer, buffer ใน user space, buffer ใน kernel แล้วคัดลอกไป user, **double buffering**, **circular buffer** ถ้า buffer หลายทอดเกินไปจะช้า
- **รายงานข้อผิดพลาด** (p.62): แสดงให้ผู้ใช้เห็น, ให้ system call คืน error code, ลองใหม่ไม่กี่ครั้ง, เมิน หรือ kill process
- จัดสรรอุปกรณ์ที่ใช้ทีละคน และทำให้ขนาด block เหมือนกันทุกอุปกรณ์`},

'OS#7':{file:'ITDS211 OS/Lecture 7 - Synchronization and Deadlocks.pdf',
sum:`
## ★ Race condition (p.6–11)
- หลาย process อ่าน/เขียนข้อมูลร่วมกัน แล้วผลลัพธ์ขึ้นกับว่า **ใครรันก่อน-หลังพอดี**
- ตัวอย่าง printer spooler: A และ B อ่าน in = 7 พร้อมกัน → เขียนทับช่อง 7 ไฟล์ของ B หาย

## Critical region (p.12–14)
- ส่วนของโปรแกรมที่แตะข้อมูลร่วม · ต้องใช้ **mutual exclusion**
- 4 เงื่อนไข: ห้ามสองตัวอยู่ข้างในพร้อมกัน · ห้ามสมมติความเร็ว/จำนวน CPU · ตัวที่อยู่ข้างนอกห้าม block คนอื่น · ห้ามมีใครรอตลอดไป

## วิธีแบบ busy waiting (p.15–25)
- **Disable interrupts**: อันตรายถ้าให้โปรแกรมผู้ใช้ทำ ใช้กับหลาย CPU ไม่ได้
- **Lock variable**: ยังมี race ตอนอ่านแล้วเขียน lock
- **Strict alternation**: ผลัดกันตามตา ผิดเงื่อนไขข้อ 3
- **Peterson's solution**: ถูกต้องครบ แต่ยัง busy waiting
- **TSL**: คำสั่งฮาร์ดแวร์ อ่านและตั้งค่า lock ในขั้นเดียว (atomic)
- busy waiting เปลือง CPU และเกิด **priority inversion**

## Sleep/Wakeup, Semaphore, Mutex (p.26–39)
- **Producer–consumer**: ถ้าใช้ sleep/wakeup ตรง ๆ wakeup อาจหายไป → หลับทั้งคู่ตลอดไป
- **Semaphore**: ตัวนับ wakeup · **down** (ถ้า > 0 ลด, ถ้า 0 หลับ) · **up** (เพิ่ม/ปลุก) · ทำแบบ atomic · binary vs counting
- **Mutex**: ล็อก 2 สถานะ (locked/unlocked) ใช้ป้องกัน critical region

## ★ Deadlock (p.40–48)
- กลุ่ม process ที่ต่างคนต่างรอเหตุการณ์ที่ **มีแต่อีกคนในกลุ่มทำได้**
- **4 เงื่อนไข (ต้องครบทุกข้อ)**: Mutual exclusion · Hold and wait · No preemption · **Circular wait**
- Resource graph: process (วงกลม) ↔ resource (สี่เหลี่ยม) · **มีวงวน = deadlock** (กรณี 1 instance ต่อ resource)

## ★ รับมือ deadlock 4 แบบ (p.49–79)
1. **Ostrich**: เมิน
2. **Detect & recover**: หาวงวน หรือใช้เมทริกซ์ E, A, C, R · กู้ด้วย preemption, rollback, kill
3. **Avoidance**: **Banker's algorithm** อนุญาตเฉพาะคำขอที่ทำให้ยังอยู่ใน **safe state** (unsafe ≠ deadlock)
4. **Prevention**: ทำลายเงื่อนไขข้อใดข้อหนึ่ง (ที่ใช้ได้จริงคือเรียงลำดับ resource กัน circular wait)`,
full:`
## ทำไม process ต้องประสานงานกัน (p.5)
process มักต้องส่งข้อมูลให้กัน (เช่น ผลจากตัวแรกส่งให้ตัวที่สอง) ปัญหาหลักมี 3 ข้อ: จะส่งข้อมูลกันยังไง จะกันไม่ให้แย่งกันจนพังยังไง และจะเรียงลำดับให้ถูกยังไง บทนี้ครึ่งแรกพูดเรื่องข้อ 2–3 ครึ่งหลังพูดเรื่อง deadlock

## ★ Race condition (p.6–11)
@img os7-9 | A และ B อ่านช่อง 7 พร้อมกัน (p.9)
**race condition** คือสถานการณ์ที่หลาย process อ่าน/เขียนข้อมูลร่วมกัน แล้ว **ผลลัพธ์ขึ้นกับจังหวะว่าใครรันก่อนหลังพอดี** ข้อมูลร่วมอาจเป็นตัวแปรใน memory หรือไฟล์ก็ได้

**ตัวอย่าง printer spooler** (p.7–10)
- มี spooler directory เก็บรายชื่อไฟล์ที่รอพิมพ์ และตัวแปรร่วมสองตัว: **out** (ไฟล์ถัดไปที่จะพิมพ์) และ **in** (ช่องว่างถัดไป) ตอนนี้ in = 7
- Process A อ่าน in ได้ 7 เก็บไว้ในตัวแปร local แต่ **ยังไม่ทันเขียนชื่อไฟล์** ก็โดน timer interrupt สลับไป B
- B อ่าน in ได้ 7 เหมือนกัน เขียนชื่อไฟล์ลงช่อง 7 แล้วตั้ง in = 8
- A กลับมารันต่อ ใช้ค่า 7 ที่จำไว้ เขียนชื่อไฟล์ของตัวเองทับช่อง 7 แล้วตั้ง in = 8
- ผล: **ไฟล์ของ B หายไปเฉย ๆ** ไม่มีใครรู้ตัว

อีกตัวอย่างที่เห็นภาพง่าย: โอนเงินจากบัญชีเดียวกันพร้อมกันสองรายการ (p.11)

## Critical region และ mutual exclusion (p.12–14)
@img os7-14 | mutual exclusion ด้วย critical region (p.14)
**critical region (critical section)** คือส่วนของโปรแกรมที่เข้าถึงข้อมูลร่วม ถ้าเราทำให้ **ไม่มีสอง process อยู่ใน critical region พร้อมกัน** (เรียกว่า **mutual exclusion**) ก็จะไม่เกิด race condition

ทางแก้ที่ดีต้องผ่าน 4 เงื่อนไข (p.13)
1. ห้ามมีสอง process อยู่ใน critical region พร้อมกัน
2. ห้ามสมมติเรื่องความเร็วหรือจำนวน CPU
3. process ที่อยู่ **นอก** critical region ห้าม block process อื่น
4. ห้ามมี process ไหนต้องรอเข้า critical region ตลอดไป

## วิธีที่ใช้ busy waiting (p.15–25)
**1. Disable interrupts** (p.16): ปิด interrupt ตอนเข้า critical region เปิดตอนออก เมื่อไม่มี timer interrupt ก็ไม่มีการสลับ process ข้อเสีย: อันตรายมากถ้าให้โปรแกรมผู้ใช้ปิด interrupt (ถ้าลืมเปิดเครื่องค้าง) และใช้ไม่ได้กับเครื่องหลาย CPU (ปิดได้แค่ CPU ตัวเอง)

**2. Lock variable** (p.17): ใช้ตัวแปร lock เริ่มที่ 0 ถ้าเป็น 0 ก็ตั้งเป็น 1 แล้วเข้า ถ้าเป็น 1 ก็รอ **ไม่ได้ผล** เพราะเกิด race แบบเดียวกับ spooler: สอง process อาจอ่านได้ 0 พร้อมกันก่อนที่ใครจะทันตั้งเป็น 1

**3. Strict alternation** (p.18–20): ใช้ตัวแปร turn บอกว่าเป็นตาใคร ถ้าไม่ใช่ตาตัวเองก็วนรอ การวนเช็กตัวแปรซ้ำ ๆ แบบนี้เรียกว่า **busy waiting** และ lock แบบนี้เรียกว่า **spin lock** ข้อเสีย: ผิดเงื่อนไขข้อ 3 เพราะถ้าตาเป็นของ process ที่ยังไม่อยากเข้า อีกตัวก็เข้าไม่ได้ทั้งที่ไม่มีใครอยู่ข้างใน

**4. Peterson's solution** (p.21–23): ใช้ตัวแปร turn ร่วมกับ array ที่บอกว่าใครสนใจจะเข้า ก่อนเข้าเรียก enter_region(ตัวเอง) ออกแล้วเรียก leave_region ผ่านเงื่อนไขครบ: mutual exclusion, progress, bounded waiting แต่ **ยังเป็น busy waiting**

**5. TSL (Test and Set Lock)** (p.24–25): ใช้คำสั่งพิเศษของฮาร์ดแวร์ [[TSL RX, LOCK]] ที่ **อ่านค่า LOCK ใส่ register แล้วตั้ง LOCK เป็นค่าไม่ใช่ 0 ในขั้นเดียวที่แบ่งแยกไม่ได้ (atomic)** ระหว่างนั้น CPU จะล็อก bus ไม่ให้ CPU อื่นแตะ memory ปัญหาของ lock variable จึงหายไป

**ปัญหาของ busy waiting ทั้งหมด** (p.26): เปลือง CPU และเกิด **priority inversion** เช่น process ความสำคัญสูง H วนรอ lock ที่ process ความสำคัญต่ำ L ถืออยู่ แต่ L ไม่เคยได้รันเพราะ H สำคัญกว่า → H วนรอตลอดไป

## Sleep และ Wakeup (p.26–31)
แทนที่จะวนรอ ให้ process **หลับ (sleep)** แล้วให้อีกตัว **ปลุก (wakeup)**

**ปัญหา producer–consumer** (p.27–31): มี buffer ขนาดจำกัดที่ใช้ร่วมกัน producer ใส่ของ consumer หยิบของ ถ้า buffer เต็ม producer หลับ ถ้าว่าง consumer หลับ และใช้ตัวแปร count นับของใน buffer

แต่ยังมี race ซ่อนอยู่ (p.30–31): buffer ว่าง consumer อ่าน count ได้ 0 **แต่ยังไม่ทันหลับ** ก็ถูกสลับไป producer → producer ใส่ของ count = 1 แล้วส่ง wakeup ให้ consumer ซึ่งยังไม่ได้หลับ **wakeup จึงหายไป** → consumer กลับมาหลับเพราะเห็นค่า 0 ที่อ่านไว้ → producer ใส่ของจนเต็มแล้วหลับเหมือนกัน → **หลับทั้งคู่ตลอดไป**

## ★ Semaphore (p.32–36)
@img os7-36 | producer-consumer ด้วย semaphore (p.36)
**semaphore** คือตัวแปรที่ **นับจำนวน wakeup ที่เก็บไว้ใช้ทีหลัง** จึงไม่มี wakeup หาย มีสองคำสั่ง
- **down** (บางที่เรียก wait/P): ถ้าค่า > 0 ให้ลดลง 1 แล้วทำต่อ ถ้าค่าเป็น 0 ให้หลับ
- **up** (signal/V): เพิ่มค่าขึ้น 1 ถ้ามีคนหลับรออยู่ ให้ปลุกหนึ่งตัว
- การเช็ก การเปลี่ยนค่า และการหลับ ทำเป็น **atomic** ทั้งหมด ไม่มีจังหวะให้แทรก

สองแบบ (p.35)
- **Binary semaphore**: มีแค่ 0 หรือ 1
- **Counting semaphore**: เป็นค่าอะไรก็ได้ ใช้คุม resource ที่มีหลายชิ้น

แก้ producer–consumer ด้วย semaphore 3 ตัว (p.36): **mutex** (เริ่ม 1) ป้องกัน buffer ไม่ให้แตะพร้อมกัน, **empty** (เริ่ม = ขนาด buffer) นับช่องว่าง, **full** (เริ่ม 0) นับช่องที่มีของ

## Mutex (p.37–39)
**mutex** คือ **กลไกการล็อก** มีสองสถานะคือ unlocked (0) กับ locked (ค่าอื่น) ใช้ให้หลาย thread ใช้ resource เดียวกันได้ **ทีละตัว**
- จะเข้า critical region เรียก **mutex_lock** ถ้าว่างก็เข้าได้ ถ้าถูกล็อกอยู่จะถูก block จนกว่าเจ้าของจะเรียก **mutex_unlock**

! ความต่างที่ชอบออกสอบ: **semaphore เป็นกลไกส่งสัญญาณ (signaling)** ส่วน **mutex เป็นกลไกล็อก (locking)**

## ★ Deadlock คืออะไร (p.40–41)
"กลุ่มของ process จะ **deadlock** เมื่อทุกตัวในกลุ่มกำลังรอเหตุการณ์ที่ **มีแต่ process อื่นในกลุ่มเดียวกันเท่านั้นที่ทำให้เกิดได้**" (p.40) ส่วนใหญ่คือ **resource deadlock**: ต่างคนต่างถือ resource ไว้ และรอ resource ที่อีกคนถืออยู่ เช่น A ถือเครื่องพิมพ์รอสแกนเนอร์ B ถือสแกนเนอร์รอเครื่องพิมพ์

## ★ 4 เงื่อนไขของ deadlock (p.42–43)
**ต้องเกิดครบทั้ง 4 ข้อ** ถึงจะเกิด deadlock
1. **Mutual exclusion**: resource แต่ละชิ้นให้ได้ทีละ process
2. **Hold and wait**: ถือ resource เดิมไว้แล้วขอ resource ใหม่เพิ่มได้
3. **No preemption**: ยึด resource คืนจาก process ไม่ได้ ต้องรอให้ปล่อยเอง
4. **Circular wait**: มีวงของการรอ A รอ B, B รอ C, …, C รอ A

## Resource allocation graph (p.44–48)
@img os7-45 | วงวน = deadlock (p.45)
@img os7-47 | ตัวอย่างที่เกิด deadlock (p.47)
- วงกลม = process · สี่เหลี่ยม = resource
- ลูกศร **process → resource** = process **กำลังรอ** resource นั้น
- ลูกศร **resource → process** = resource **ถูกถือโดย** process นั้น
- ถ้า resource แต่ละชนิดมีชิ้นเดียว: **มีวงวนในกราฟ = deadlock** เช่น C → T → D → U → C (p.45)
- p.46–48 มีตัวอย่าง A, B, C แย่ง R, S, T ทีละขั้น จะเห็นว่าลำดับการขอแบบหนึ่งเกิด deadlock แต่ถ้าสลับลำดับ (เช่นให้ B รอก่อน) จะเลี่ยงได้

## ★ รับมือ deadlock 4 แบบ (p.49)
1. **เมินไปเลย** (Ostrich algorithm) ถ้า deadlock เกิดยากและแก้แพง
2. **ตรวจจับแล้วกู้**
3. **หลีกเลี่ยงแบบไดนามิก** โดยจัดสรร resource อย่างระมัดระวัง
4. **ป้องกัน** โดยทำลายเงื่อนไขข้อใดข้อหนึ่งในสี่ข้อ

## ★ 2. ตรวจจับ (p.50–59)
@img os7-56 | เมทริกซ์ E, A, C, R (p.56)
**กรณี resource มีชนิดละชิ้นเดียว** (p.50–54): สร้างกราฟแล้วหาวงวนด้วย depth-first traversal เดินไปตามลูกศร ถ้าเจอโหนดซ้ำในเส้นทางแปลว่ามีวงวน ถ้าเจอทางตันให้ย้อนกลับ ทำจนครบทุกโหนด

**กรณีมีหลายชิ้น** (p.55–59): ใช้เมทริกซ์ 4 ตัว
- **E** (existing): จำนวน resource แต่ละชนิดทั้งหมด
- **A** (available): จำนวนที่ยังว่าง
- **C** (current allocation): แต่ละ process ถืออยู่เท่าไหร่
- **R** (request): แต่ละ process ยังขออีกเท่าไหร่
- ความสัมพันธ์: ผลรวมของที่ถืออยู่ + ที่ว่าง = ที่มีทั้งหมด

อัลกอริทึม (p.57)
1. ทุก process เริ่มต้นแบบยังไม่มีเครื่องหมาย
2. หา process ที่ยังไม่มีเครื่องหมาย และแถว R ของมัน **≤ A ทุกช่อง** (ขอได้ครบ)
3. ถ้าเจอ ให้สมมติว่ามันรันจบแล้วคืนของ: **A = A + แถว C ของมัน** ทำเครื่องหมาย แล้วกลับไปข้อ 2
4. ถ้าหาไม่เจอแล้ว ให้หยุด **process ที่ยังไม่มีเครื่องหมายคือตัวที่ deadlock**

ตรวจเมื่อไหร่ดี: ทุกครั้งที่มีการขอ (แพง), ทุก ๆ ไม่กี่นาที, หรือเมื่อ CPU utilization ตกผิดปกติ (p.51)

**กู้คืน** (p.60–63)
- **Preemption**: ยึด resource จากเจ้าของชั่วคราวไปให้คนอื่น ทำได้ยากหรือทำไม่ได้กับ resource ส่วนใหญ่
- **Rollback**: บันทึก **checkpoint** (memory image + สถานะ resource) ไว้เป็นระยะ เมื่อ deadlock ก็ย้อน process ไปจุดก่อนได้ resource
- **Kill**: ฆ่า process ในวงวน หรือตัวที่ถือ resource ที่ต้องการ ควรเลือกตัวที่รันใหม่ตั้งแต่ต้นได้โดยไม่เสียหาย เช่น งาน compile

## ★ 3. หลีกเลี่ยง: Banker's algorithm (p.64–74)
@img os7-67 | safe state (p.67)
แนวคิด: ก่อนให้ resource ตามที่ขอ ตรวจก่อนว่าให้แล้ว **ยังปลอดภัยไหม** ต้องรู้ข้อมูลล่วงหน้าว่าแต่ละ process ต้องการสูงสุดเท่าไหร่

- **Safe state** (p.66–67): มีลำดับการจัดสรรที่ทำให้ทุก process รันจนจบได้
- **Unsafe state** (p.68): ไม่มีลำดับแบบนั้นรับประกัน **แต่ unsafe ยังไม่ใช่ deadlock** แค่เสี่ยงที่จะเกิด

Banker's algorithm เลียนแบบนายธนาคารที่ให้วงเงินลูกค้า (p.69): ทุกคำขอ ให้ทดลองคิดว่าถ้าให้ไป ระบบยังอยู่ใน safe state ไหม ถ้ายังปลอดภัยก็ให้ ถ้าไม่ปลอดภัยก็ให้รอ

วิธีเช็กว่า safe ไหม (p.72)
1. หาแถวที่ **ความต้องการที่เหลือ ≤ A** ทุกช่อง ถ้าไม่มีเลย ระบบจะ deadlock ในที่สุด
2. สมมติว่า process นั้นได้ครบ รันจบ แล้วคืน resource ทั้งหมด: เพิ่มของมันเข้า A และทำเครื่องหมายว่าจบแล้ว
3. ทำซ้ำจนทุก process จบ (safe) หรือจนติด (unsafe)

ข้อจำกัด (p.74): ในทางปฏิบัติแทบใช้ไม่ได้ เพราะ process มักไม่รู้ล่วงหน้าว่าต้องการสูงสุดเท่าไหร่ จำนวน process เปลี่ยนตลอด และ resource อาจหายไปกะทันหัน (เช่น อุปกรณ์เสีย)

## ★ 4. ป้องกัน: ทำลายเงื่อนไข (p.75–79)
@img os7-80 | สรุปวิธีป้องกัน (p.80)
- **Mutual exclusion** (p.76–77): resource หลายอย่างแชร์ไม่ได้ เช่น เครื่องพิมพ์ แต่ใช้ **spooling** ได้ คือให้ daemon ตัวเดียวคุมเครื่องพิมพ์ process อื่นแค่ส่งไฟล์เข้าคิว หลักทั่วไป: อย่าให้ resource ถ้าไม่จำเป็นจริง และให้มีน้อย process ที่สุดที่ขอ resource นั้นได้
- **Hold and wait**: ให้ process ขอ resource ทั้งหมดที่ต้องใช้ตั้งแต่เริ่ม (ปัญหาคือมักไม่รู้ล่วงหน้า และกัก resource ไว้นานเกินจำเป็น)
- **No preemption** (p.78): ยึด resource กลางทางมักทำไม่ได้ เช่น record ในฐานข้อมูล ตารางใน OS ไม่มีทางแก้ที่ดี
- **Circular wait** (p.79): **เรียงลำดับ resource** แล้วบังคับให้ขอตามลำดับเท่านั้น เช่น ขอเครื่องพิมพ์แล้วขอเทปได้ แต่ห้ามขอย้อนลำดับ วงวนจึงเกิดไม่ได้ เป็นวิธีที่ใช้ได้จริงที่สุด`}
};
CONTENT['211']['แนวข้อสอบ']={file:'ITDS211 OS/การบ้าน/Homework1–5.pdf',
sum:`
## ข้อมูลที่ใช้คาด
- ข้อสอบเป็น **ข้อเขียน + open book (กระดาษเท่านั้น) + ไม่ต้องใช้เครื่องคิดเลข**
- การบ้านทั้ง 5 ชุดเป็นโจทย์คำนวณเกือบทั้งหมด → ข้อสอบน่าจะ **หน้าตาคล้ายการบ้าน แค่เปลี่ยนตัวเลข** (เป็นการคาดเดา)

## 🔴 น่าจะออกแน่ ๆ (มีในการบ้าน)
- **HW2 · Scheduling**: วาด Gantt chart + หา avg turnaround, avg waiting ของ **FCFS, SJF, Priority, RR (q=1)**
- **HW3 · Paging**: จากรูป page table หา **page size, ขนาด physical/virtual memory, แปลง virtual → physical address** และรู้ว่าเมื่อไหร่เกิด page fault
- **HW3 · Page replacement**: วาดตารางเฟรมทีละ reference แล้วนับ fault ของ **FIFO, LRU, Second Chance, NRU**
- **HW4 · File system**: คำนวณ **จำนวน block, ขนาด FAT** และ **ขนาดไฟล์สูงสุดจาก i-node** (direct + single indirect)
- **HW5 · Disk**: arm movement ของ **FIFO, SSF, Elevator** และ **จำนวน block ที่ใช้เก็บ free list แบบ linked list กับ bitmap**
- **HW1 · Process**: สถานะ process ใน Linux (R, D, S, T, Z) และอ่านโค้ด **fork() / exec()** ว่าพิมพ์อะไร

## 🟠 ไม่มีการบ้าน แต่มีสไลด์เต็มบท → น่าจะออกข้อเขียนอธิบาย
- **OS#7**: race condition, critical region 4 เงื่อนไข, semaphore vs mutex, **deadlock 4 เงื่อนไข, detection (เมทริกซ์), Banker's safe state**
- **OS#6**: DMA, programmed vs interrupt-driven I/O
- **OS#2**: dual mode, system call, context switch

## สูตรที่ต้องจำ (เปิดหนังสือได้ แต่จดไว้หน้าเดียวจะเร็วกว่า)
- Turnaround = เสร็จ − มาถึง · Waiting = Turnaround − burst
- Page size = 2^(บิต offset) · Virtual = จำนวน page × page size · Physical = จำนวน frame × page size
- Physical address = frame × page size + offset
- จำนวน block = ขนาด disk ÷ block size · ขนาด FAT = จำนวน block × ขนาด address
- i-node: pointer ต่อ block = block size ÷ ขนาด address · ไฟล์สูงสุด = (direct + pointer ต่อ block) × block size
- Bitmap = จำนวน block บิต ÷ (block size × 8) block`,
full:`
## อ่านก่อน: คาดจากอะไร
ผมเปิดการบ้าน OS ทั้ง 5 ชุดดูแล้ว ทุกชุดเป็นโจทย์ให้ลงมือทำ และอาจารย์ประกาศว่าข้อสอบ **ไม่ต้องใช้เครื่องคิดเลข** จึงคาดว่าข้อสอบจะหน้าตาคล้ายการบ้าน แต่ตัวเลขเปลี่ยนและคิดในหัวได้ ส่วนบท OS#7 ไม่มีการบ้านเลย แต่สอนเต็มบท จึงน่าจะออกเป็นข้อเขียนอธิบายหรือโจทย์ deadlock ทั้งหมดนี้เป็นการคาดเดา ไม่ใช่ข้อมูลจากอาจารย์

ด้านล่างคือการบ้านแต่ละชุด พร้อมวิธีทำทีละขั้น (ชุดที่ส่งไปแล้วมีเฉลยให้เทียบ ส่วน HW5 ที่ยังไม่ถึงกำหนดส่ง ผมให้แค่วิธีทำ)

## HW1 · Process (OS#2)
**สถานะ process ใน Linux** (ต่างจากสไลด์ที่มี 3 สถานะ)
- **R (Running/Runnable)**: กำลังรัน หรือพร้อมรันอยู่ในคิว
- **D (Uninterruptible sleep)**: รอ I/O แบบที่ signal ปลุกไม่ได้ (เช่นรอ disk)
- **S (Interruptible sleep)**: หลับรอเหตุการณ์ signal ปลุกได้
- **T (Stopped)**: ถูกหยุดไว้ (เช่นกด Ctrl+Z)
- **Z (Zombie)**: จบแล้ว แต่ parent ยังไม่ได้ wait() มาเก็บสถานะ

**โจทย์อ่านโค้ด fork/exec** (โปรแกรมจากสไลด์ p.21, 23, 25, 28) จำหลักไว้ 4 ข้อ
1. fork() ครั้งเดียว → มี process เพิ่ม 1 ตัว โค้ดหลัง fork รัน **ทั้งสองฝั่ง**
2. ฝั่ง child fork() คืน **0** ฝั่ง parent คืน **PID ของ child**
3. ถ้า parent เรียก wait() ข้อความของ child จะออกก่อนข้อความที่อยู่หลัง wait() ของ parent
4. exec() สำเร็จแล้ว **บรรทัดหลัง exec จะไม่ถูกรัน** เพราะโปรแกรมถูกแทนที่
! fork() n ครั้งต่อกันโดยไม่มีเงื่อนไข → ได้ 2^n process

## HW2 · CPU Scheduling (OS#3)
@img hw2 | โจทย์ HW2: มาพร้อมกันที่ 0 ตามลำดับ P1–P5
burst: P1 = 5, P2 = 1, P3 = 3, P4 = 4, P5 = 2 · priority: P1 = 2, P2 = 1, P3 = 4, P4 = 5, P5 = 3 (เลขน้อยสำคัญกว่า) · ทุกตัวมาที่ 0 ดังนั้น turnaround = เวลาเสร็จ และ waiting = turnaround − burst

**FCFS**: P1 0–5 · P2 5–6 · P3 6–9 · P4 9–13 · P5 13–15
- turnaround: 5, 6, 9, 13, 15 → เฉลี่ย **9.6** · waiting: 0, 5, 6, 9, 13 → เฉลี่ย **6.6**

**SJF**: P2 0–1 · P5 1–3 · P3 3–6 · P4 6–10 · P1 10–15
- turnaround (P1–P5): 15, 1, 6, 10, 3 → **7** · waiting: 10, 0, 3, 6, 1 → **4**

**Priority**: P2 0–1 · P1 1–6 · P5 6–8 · P3 8–11 · P4 11–15
- turnaround: 6, 1, 11, 15, 8 → **8.2** · waiting: 1, 0, 8, 11, 6 → **5.2**

**RR q = 1**: ลำดับ P1 P2 P3 P4 P5 | P1 P3 P4 P5 | P1 P3 P4 | P1 P4 | P1
- เสร็จ: P2 = 2, P5 = 9, P3 = 11, P4 = 14, P1 = 15
- turnaround → **10.2** · waiting: 10, 1, 8, 10, 7 → **7.2**

! SJF ได้ค่าเฉลี่ยต่ำที่สุดเสมอเมื่อทุกงานมาพร้อมกัน ใช้ตรวจคำตอบตัวเองได้ · ทุกตัวเลขข้างบนผมคำนวณเอง เทียบกับที่คุณส่งไปได้

## HW3 · Paging (OS#4)
@img hw3a | โจทย์ HW3 ข้อ 1 (รูปเดียวกับสไลด์ OS#4)
อ่านรูป: virtual address 16 บิต = **4 บิต page number + 12 บิต offset** · page table มี 16 แถว · frame number 3 บิต
1. **Page size** = 2^12 = **4 KB** (เพราะ offset 12 บิต)
2. **Physical memory** = 2^3 frame × 4 KB = **32 KB**
3. **Virtual memory** = 2^4 page × 4 KB = **64 KB**
4. **VA 1000** → 1000 ÷ 4096 = page **0** offset 1000 → page 0 อยู่ frame 010 = **2** → PA = 2 × 4096 + 1000 = **9192**
5. **VA 30000** → 30000 ÷ 4096 = page **7** (7 × 4096 = 28672, offset 1328) → page 7 มี present bit = **0** → **page fault** ไม่มี physical address จนกว่า OS จะโหลด page เข้ามา
! วิธีเดียวกับตัวอย่างในรูป: VA 8196 = page 2 offset 4 → frame 110 = 6 → 6 × 4096 + 4 = 24580

## HW3 · Page replacement (OS#4)
@img hw3b | โจทย์ HW3 ข้อ 2: 3 frame, reference 0 1 2 3 0 4 3 7 0 1 2 3
วิธีวาด: เขียน reference เรียงแนวนอน ใต้แต่ละตัววาดกล่อง 3 ช่องแสดงว่าตอนนั้นมี page อะไรในเฟรม ถ้า page อยู่แล้วเขียน HIT ถ้าไม่อยู่เป็น fault แล้วเลือกตัวที่ถูกไล่ตามกฎของอัลกอริทึม
- **FIFO**: ไล่ตัวที่เข้ามานานสุด → ผมนับได้ **10 fault**
- **LRU**: ไล่ตัวที่ไม่ได้ใช้นานสุด → **11 fault**
- **Optimal** (ไว้เทียบ): **8 fault**
- **Second Chance** และ **NRU**: ผลขึ้นกับว่าตั้งบิต R/M ยังไง (ตอนโหลดเข้ามา R = 1 หรือ 0, เคลียร์ R เมื่อไหร่) ให้ใช้กติกาตามสไลด์ p.42 และ p.45 แล้วเขียนสมมติฐานไว้ในคำตอบ
! ในข้อสอบ ให้เขียนสมมติฐานกำกับทุกครั้งที่โจทย์ไม่บอก เช่น "สมมติว่าโหลด page เข้ามาพร้อม R = 1"

## HW4 · File system (OS#5)
**ข้อ 1**: block 4 KB, disk address 32 บิต (= 4 bytes), disk 128 GB
- จำนวน block = 128 GB ÷ 4 KB = 2^37 ÷ 2^12 = 2^25 = **33,554,432 block**
- ขนาด FAT = 2^25 × 4 bytes = 2^27 bytes = **128 MB**

@img hw4 | โจทย์ HW4 ข้อ 2: i-node มี direct 10 ช่อง + single indirect
**ข้อ 2**: (สมมติ block 4 KB และ address 4 bytes เหมือนข้อ 1)
- 1 block เก็บ pointer ได้ 4 KB ÷ 4 bytes = **1024 ตัว**
- ไฟล์สูงสุด = (10 + 1024) × 4 KB = 4136 KB ≈ **4.04 MB**
! ถ้ามี double indirect ด้วย ให้บวกเพิ่ม 1024 × 1024 block

## HW5 · Disk (OS#6) · ยังไม่ถึงกำหนดส่ง (5 ธ.ค.) ผมให้แค่วิธีทำ
**ข้อ 1**: เริ่มที่ 8, คำขอ 8, 1, 33, 16, 28, 9, 12
- **FIFO**: เดินตามลำดับที่ให้มา แล้วบวกผลต่างทีละคู่
- **SSF**: จากตำแหน่งปัจจุบัน เลือกตัวที่ **ใกล้ที่สุด** ทุกครั้ง (ระวังกรณีระยะเท่ากัน ให้เขียนว่าเลือกทางไหน)
- **Elevator**: วิ่งทิศเดียวรับทุกคำขอจนสุด แล้วกลับ · สไลด์ใช้ **"assuming up first"** ถ้าโจทย์ไม่บอก ให้เขียนสมมติฐานกำกับ
- ดูตัวอย่างเต็มในบท OS#6 (เริ่มที่ 11 ได้ 111 / 61 / 60) แล้วทำแบบเดียวกัน

**ข้อ 2**: block 4 KB, block number 32 บิต, disk 256 GB
- หาจำนวน block ก่อน: ขนาด disk ÷ block size (ใช้เลขยกกำลัง 2)
- **Bitmap**: 1 บิตต่อ 1 block → จำนวนบิต ÷ 8 = bytes → ÷ 4 KB = จำนวน block
- **Linked list**: 1 block เก็บเลข block ว่างได้ 4 KB ÷ 4 bytes = 1024 ตัว (ตำราของ Tanenbaum ใช้ 1023 เพราะเหลือ 1 ช่องไว้ชี้ block ถัดไป) → จำนวน block ว่างทั้งหมด ÷ จำนวนต่อ block (กรณีแย่สุดคือทุก block ว่าง)
- สไลด์ p.27–29 อธิบายสองวิธีนี้
! ทำเสร็จแล้วส่งคำตอบมาให้ผมช่วยเช็กได้

## บทที่ไม่มีการบ้าน: เตรียมแบบเขียนอธิบาย
- **OS#7 Deadlock**: ฝึกเขียนลำดับ safe sequence ของ Banker's และ detection algorithm จากตัวอย่าง p.58–59 และ p.67–73 · อธิบาย 4 เงื่อนไขกับวิธีป้องกันแต่ละข้อ
- **OS#7 Synchronization**: เล่าตัวอย่าง printer spooler เป็นคำพูดตัวเอง · บอกได้ว่าทำไม lock variable กับ strict alternation ใช้ไม่ได้ · semaphore ต่างจาก mutex ยังไง
- **OS#6 I/O**: เปรียบเทียบ programmed / interrupt-driven / DMA
- **OS#4**: first/next/best/worst fit (ไม่มีการบ้านแต่เป็นโจทย์คำนวณง่าย อาจโผล่)

## สิ่งที่ควรปริ้นเข้าห้องสอบ
1. สไลด์ OS#1–7 ติดแท็บที่หน้าตัวอย่างคำนวณ
2. การบ้าน 1–5 ที่ทำแล้ว (มีวิธีทำของตัวเองอยู่แล้ว)
3. หน้าเดียวรวมสูตร (ดูโหมดสรุปของหน้านี้)`};

CONTENT['211']['ควิซฝึก']={file:'ITDS211 OS/ควิซฝึก (Quiz for Testing)/',
sum:`
## ★ ควิซฝึกบอกอะไร
- ควิซ 1–5 ตรงกับบท **OS#1–5** บทละชุด · **OS#6** ไม่มีควิซ แต่มี **HW5** · **OS#7** ไม่มีทั้งคู่ → น่าจะออกเป็นข้อเขียนอธิบาย
- แนวคำถาม: **นิยาม/จับคู่ศัพท์** · **เลือก mode/state/bit** · **คำนวณ** (turnaround, จำนวน page/frame/บิต, hits, block address)
- ข้อสอบจริงเป็นกระดาษ เขียนเป็นหลัก → เตรียมตอบแบบ **นิยาม → เหตุผล → ตัวอย่าง** และโจทย์คำนวณให้ **เขียนสูตร + ขั้นตอน**

## เฉลยควิซ #1 (จับคู่)
- คำนวณ = **ALU** · คุมการย้ายข้อมูล = **Control Unit** · เก็บ address คำสั่งถัดไป = **Program Counter**
- memory → instruction register = **Fetch** · เล็กสุดเร็วสุด = **Register** · นำข้อมูลมาใกล้ CPU = **Cache**
- เข้าคิวแล้วเลือกงาน = **Spooling** · เรียงงานอัตโนมัติ = **Batch system**
- ทำให้ทรัพยากรดูไม่จำกัด = **Virtualization** · บทบาทของ OS = **Resource manager**

## เฉลยควิซ #2
- เก็บข้อมูล process = **PCB** · fork() = **สร้าง process ใหม่** · ใครเลือก process = **Process scheduler**
- printf() = **User mode** · system call = **Kernel mode** · ข้อมูลชั่วคราว = **Stack**
- ไม่ต้องเลือก process ใหม่ = **process ยังทำงานไม่เสร็จ** · process = **Running program** · พร้อมรันแต่ CPU ไม่ว่าง = **Ready**
- top ไม่แสดง = **ขนาดของ process** (ไม่ชัวร์ 100% เพราะ top มีคอลัมน์ VIRT/RES)

## เฉลยควิซ #3
- CPU utilization = **เวลาที่ CPU ทำงาน ÷ เวลาทั้งหมด**
- burst [[5 1 3 4 1]] priority [[2 1 4 2 3]] มาพร้อมกันที่ 0 → TAT ของ P4: **FCFS 13 · Priority 10 · SJF 9**

## เฉลยควิซ #4
- present bit = อยู่ใน memory · referenced bit = ถูกเข้าถึง · dirty bit = ถูกแก้
- 128 MB ÷ 8 KB = **16 K pages** · memory 128 MB = **27 bits** · 1 GB ÷ 8 KB = **128 × 1024 frames**
- ref [[0 1 2 3 0 1 3 2 1 0]] 3 frames: **FIFO 3 hits · Optimal 5 hits** (LRU 2 hits)

## เฉลยควิซ #5
- เก็บข้อมูลไฟล์ = **Inode** · Windows มีแต่ Unix ไม่มี = **Full control** · absolute path = **/usr/tmp**
- update ไฟล์แชร์ = **Exclusive lock** · FAT = **linked list + table in memory** · UNIX = **Inodes**
- ไม่ใช่ attribute = **Symbolic link** · เลขหลัง permission ใน ls -l = **จำนวน hard links**
- single indirect (block 4 KB, addr 32 bit) = 4096 ÷ 4 = **1024** (ช้อยส์ในควิซไม่มี 1024 · ถ้าคิด 32 bytes ได้ 128)
- ข้อ "ไฟล์ test มีกี่ block" รูปไม่ขึ้นในควิซ ตอบไม่ได้`,
full:`
## อ่านก่อน
ผมเข้าไปเปิดควิซฝึก (OS Quizzes for Testing) ครบ 5 ชุด แคปทุกข้อเก็บไว้ในโฟลเดอร์ **สไลด์สอบ/ITDS211 OS/ควิซฝึก (Quiz for Testing)** แล้วเฉลยเองทุกข้อ (ควิซไม่เปิดให้ดูเฉลย) ควิซแต่ละชุดตรงกับบท OS#1–5 บทละชุด บท OS#6 ไม่มีควิซแต่มี HW5 ส่วน OS#7 ไม่มีทั้งควิซและการบ้าน

ข้อสอบจริงเป็นกระดาษและน่าจะเขียนเป็นหลัก ผมเลยคาดว่าอาจารย์จะเอาคำถามสไตล์ควิซมาถามให้ **อธิบาย** หรือ **คำนวณแสดงวิธีทำ** แทนการเลือกช้อยส์ ใต้แต่ละชุดจึงมีหัวข้อ "ถ้าออกเขียน" ไว้ให้ซ้อมตอบในหัว (เป็นการคาดเดา ไม่ใช่ข้อมูลจากอาจารย์)

## ★ ควิซ #1 · Introduction (จับคู่ศัพท์)
@img qz-q1-1a | ควิซ #1: จับคู่คำบรรยายกับศัพท์ 10 ข้อ (คำตอบในรูปคือที่ผมเลือก)
- **ALU** ส่วนที่คำนวณ · **Control Unit** คุมว่าข้อมูลย้ายจากไหนไปไหน · **Program Counter** เก็บ address ของคำสั่งถัดไป
- **Fetch** ขั้นดึงคำสั่งจาก memory ไปใส่ instruction register (รอบ fetch → decode → execute)
- **Register** เล็กสุดเร็วสุด · **Cache** นำข้อมูลจาก main memory มาไว้ใกล้ CPU
- **Spooling** เอางานหลายงานพักไว้บน disk เป็นคิว แล้ว OS **เลือก** ได้ว่าจะรันงานไหน · **Batch system** เรียงงานรันตามลำดับอัตโนมัติ
- **Virtualization** ทำให้ทรัพยากรที่มีจำกัดดูเหมือนมีไม่จำกัด (เช่น CPU ตัวเดียวแต่ทุกโปรแกรมรู้สึกว่ามี CPU ของตัวเอง)
- **Resource manager** บทบาทหลักของ OS: จัดสรร CPU, memory, I/O ให้โปรแกรมใช้ร่วมกัน
! ถ้าออกเขียน: "OS ทำหน้าที่อะไร" → resource manager + extended machine (ซ่อนความยุ่งยากของฮาร์ดแวร์) · "อธิบาย instruction cycle" → fetch (PC → IR, PC เพิ่ม) → decode → execute

## ★ ควิซ #2 · Processes
- **PCB (Process Control Block)** โครงสร้างที่ OS เก็บข้อมูลของแต่ละ process: state, PC, registers, ข้อมูล memory, ไฟล์ที่เปิด
- **fork()** สร้าง process ใหม่ (child เป็นสำเนา parent) · ฝั่ง child ได้ค่า 0 ฝั่ง parent ได้ PID ของ child
- **printf()** ทำงานใน **user mode** (เป็น library ธรรมดา ข้างในค่อยเรียก system call write()) · **system call ทุกตัว** ทำงานใน **kernel mode**
- **Process scheduler** (ส่วนหนึ่งของ OS) เป็นคนเลือก process ให้ CPU ไม่ใช่ CPU หรือ user เลือกเอง
- โครงสร้าง process ใน memory: **text** = code · **data** = ตัวแปร global · **heap** = malloc · **stack** = ข้อมูลชั่วคราว (local variable, parameter, return address)
- OS ต้องเลือก process ใหม่เมื่อ process เดิม **จบ / ถูก block รอ I/O / รอ child** · ถ้า **ยังทำงานไม่เสร็จ** ก็รันต่อได้ ไม่ต้องเลือกใหม่
- **Process = running program** (program คือไฟล์บน disk ที่ยังไม่รัน)
- **Ready** = พร้อมรันแต่ CPU ยังไม่ว่าง · Running = กำลังใช้ CPU · Blocked = รอ event เช่น I/O
- ข้อ "top ไม่แสดงอะไร": top แสดง Tasks (จำนวน process), Mem (ขนาด memory), TIME+ (เวลา CPU) ชัด ๆ จึงน่าจะตอบ **ขนาดของ process** แต่จริง ๆ top ก็มีคอลัมน์ VIRT/RES
! ถ้าออกเขียน: วาด state diagram 3 สถานะพร้อมลูกศร (scheduled, timeout, I/O wait, I/O done) · program ต่างจาก process ยังไง · ทำไม system call ต้องเข้า kernel mode (ป้องกันไม่ให้โปรแกรมแตะฮาร์ดแวร์ตรง ๆ)

## ★ ควิซ #3 · Scheduling (คำนวณ)
@img qz-q3-02 | ควิซ #3: ตารางเดียวกัน 3 ข้อ ถาม turnaround ของ P4 ด้วย FCFS / Priority / SJF
- CPU utilization = สัดส่วน **เวลาที่ CPU ทำงาน ต่อเวลาทั้งหมด**
- ทุกตัวมาที่เวลา 0 ดังนั้น **turnaround = เวลาเสร็จ** · waiting = turnaround − burst
> FCFS     : P1 0-5 | P2 5-6 | P3 6-9 | P4 9-13 | P5 13-14   → P4 = 13
> Priority : P2 0-1 | P1 1-6 | P4 6-10 | P5 10-11 | P3 11-14  → P4 = 10
> SJF      : P2 0-1 | P5 1-2 | P3 2-5 | P4 5-9 | P1 9-14     → P4 = 9
- Priority: เลขน้อยสำคัญกว่า · P1 กับ P4 priority 2 เท่ากัน ใช้ลำดับมาถึง (P1 ก่อน)
- เผื่อถามค่าเฉลี่ย: avg TAT FCFS 9.4 · SJF 6.2 · Priority 8.4 · RR(q=1) 8.8 · RR(q=2) 9.8
! ถ้าออกเขียน: ให้วาด Gantt chart ทุกครั้งแม้โจทย์ไม่สั่ง เพราะเป็นวิธีแสดงที่มาของคำตอบ · ตรวจตัวเอง: SJF ต้องได้ค่าเฉลี่ยต่ำสุด

## ★ ควิซ #4 · Memory
- **present bit** บอกว่า page อยู่ใน memory ไหม (0 = page fault) · **referenced bit** ถูกเข้าถึงแล้ว · **dirty bit** ถูกแก้ไข (ต้องเขียนกลับ disk ก่อนไล่ออก)
- process ไม่เกิน 128 MB, page 8 KB → 2^27 ÷ 2^13 = 2^14 = **16 K pages**
- memory 128 MB → physical address ต้องใช้ **27 บิต** (2^27 = 128 MB · page size ไม่เกี่ยว)
- memory 1 GB, page 8 KB → 2^30 ÷ 2^13 = 2^17 = **128 × 1024 frames**
@img qz-q4-04 | ควิซ #4: ลำดับเดียวกันถามจำนวน hits ของ FIFO และ Optimal
> ref : 0  1  2  3  0  1  3  2  1  0
> FIFO: F  F  F  F  F  F  H  F  H  H   = 3 hits
> OPT : F  F  F  F  H  H  H  F  H  H   = 5 hits
> LRU : F  F  F  F  F  F  H  F  H  F   = 2 hits
- FIFO: ไล่ตัวที่เข้ามานานสุด (ตอน 3 มาไล่ 0, ตอน 0 มาไล่ 1 ...)
- Optimal: ไล่ตัวที่จะถูกใช้อีกไกลสุด → ตอน 3 มา ไล่ 2 (ใช้อีกทีลำดับที่ 8) · ตอน 2 มา ไล่ 3 (ไม่ใช้อีกเลย)
! ถ้าออกเขียน: ขั้นตอนเมื่อเกิด page fault · หน้าที่ของแต่ละบิตใน page table entry · คำนวณจำนวน page/frame/บิต (แสดงเป็นเลขยกกำลังของ 2)

## ★ ควิซ #5 · File systems
- Unix เก็บข้อมูลไฟล์และไดเรกทอรีใน **inode** (superblock คือข้อมูลภาพรวมของทั้ง file system)
- สิทธิ์ที่ Windows มีแต่ Unix ไม่มี = **Full control** (Unix มีแค่ r, w, x)
@img qz-q5-04 | ควิซ #5 ข้อ 4: absolute path เริ่มที่ / เสมอ → /usr/tmp
- update ไฟล์ที่แชร์ต้องใช้ **exclusive lock** (writer ได้ทีละคน) · shared lock ใช้กับคนอ่าน
- FAT ของ DOS = **linked list allocation using table in memory** · UNIX = **inodes**
- ไม่ใช่ file attribute = **symbolic link** (เป็นชนิดไฟล์แบบทางลัด ไม่ใช่ metadata)
@img qz-q5-09 | ควิซ #5 ข้อ 9: เลข 2 หน้า dan = จำนวน hard links
@img qz-q5-10 | ควิซ #5 ข้อ 10: block 4 KB, block address 32 บิต
- single indirect block เก็บ address ได้ = 4096 ÷ 4 = **1024** ตัว · ช้อยส์ในควิซมีแค่ 32/128/256/64 ถ้าอาจารย์คิดเป็น 32 **bytes** จะได้ 128 · ถ้าออกเขียนให้เขียนสูตรไว้
- ข้อ 2 "ไฟล์ test มีกี่ block" ในควิซไม่มีรูปขึ้นมา ตอบไม่ได้ · วิธีนับ: contiguous ดู length · linked list/FAT ไล่ next ไปจนเจอจุดจบ
! ถ้าออกเขียน: hard link vs symbolic link · FAT vs i-node (ข้อดีข้อเสีย) · ไฟล์ใหญ่สุดของ i-node = (direct + n + n² + n³) × block size

## OS#6 · ไม่มีควิซ ใช้ HW5 แทน
request [[8, 1, 33, 16, 28, 9, 12]] arm เริ่มที่ 8
- **FIFO**: 0 + 7 + 32 + 17 + 12 + 19 + 3 = **90**
- **SSF**: 8 → 9 → 12 → 16 → 28 → 33 → 1 = 1 + 3 + 4 + 12 + 5 + 32 = **57**
- **Elevator (ขึ้นก่อน ตามสไลด์)**: 8 → 9 → 12 → 16 → 28 → 33 แล้วลงไป 1 = 25 + 32 = **57**
- disk 256 GB, block 4 KB → 2^26 block · **bitmap** = 2^26 บิต = 8 MB = **2,048 blocks** · **linked list** 1 block เก็บได้ 1023 address (+1 ช่องชี้ block ถัดไป) → ประมาณ **65,601 blocks**

## OS#7 · ไม่มีควิซ/การบ้าน → เตรียมตอบเขียน
- **Race condition**: หลาย process อ่าน/เขียนข้อมูลแชร์ ผลลัพธ์ขึ้นกับลำดับที่รัน (ตัวอย่าง printer spooler)
- **4 เงื่อนไขของ critical region** และวิธี mutual exclusion (Peterson, TSL, semaphore, mutex)
- **Semaphore vs Mutex**: semaphore = ตัวนับ ใช้ส่งสัญญาณ · mutex = lock 2 สถานะ ใช้ทีละคน
- **Deadlock 4 เงื่อนไข**: mutual exclusion, hold and wait, no preemption, circular wait + วิธีทำลายแต่ละข้อ
- **Detection / Banker's** จากเมทริกซ์: หาแถวที่ขอ ≤ A → คืนของเข้า A → ทำซ้ำ (ดูบท OS#7 และชีท PDF ข้อ 15)

## ใช้คู่กับ
- ชีท PDF **ITDS211_OS_Final_Sheet.pdf** (3 หน้า ปริ้นเข้าห้องสอบ) อยู่ในโฟลเดอร์ ITDS211 OS
- หน้า "แนวข้อสอบ OS" (วิธีทำการบ้าน 1–5) และบท OS#7 ในแอปนี้`};

CONTENT['211']['Homework']={file:'ITDS211 OS/การบ้าน/Homework1–5.pdf',
sum:`
## การบ้านแต่ละชุดอยู่บทไหน
- **HW1 → OS#2 Processes**: สถานะ process ใน Linux + อ่านผลของ fork()
- **HW2 → OS#3 Scheduling**: วาด Gantt chart หา avg turnaround / waiting ของ FCFS, SJF, Priority, RR
- **HW3 → OS#4 Memory**: อ่านรูป page table แปลง VA → PA + วาดตาราง page replacement
- **HW4 → OS#5 File systems**: นับ block, ขนาด FAT, ไฟล์ใหญ่สุดของ inode
- **HW5 → OS#6 Disk**: ระยะ disk arm (FIFO, SSF, Elevator) + bitmap vs linked list

@img hwd-hw2g | HW2 ทั้ง 4 วิธีในรูปเดียว

## คำตอบสั้น
- **HW1**: R รัน/พร้อมรัน · S หลับปลุกได้ · D รอ I/O ปลุกไม่ได้ · T ถูกหยุด · Z จบแล้วรอ wait() · fork 3 ชั้น = 8 process
- **HW2** (avg TAT / WT): FCFS 9.6 / 6.6 · SJF 7 / 4 · Priority 8.2 / 5.2 · RR 10.2 / 7.2
- **HW3**: page 4 KB · physical 32 KB · virtual 64 KB · VA 1000 → **9192** · VA 30000 → **page fault** · FIFO 10 fault · LRU 11 fault
- **HW4**: 2^25 = 33,554,432 block · FAT 128 MB · ไฟล์ใหญ่สุด (10 + 1024) × 4 KB = **4136 KB**
- **HW5**: FIFO 90 · SSF 57 · Elevator 57 · bitmap 2,048 block · linked list ≈ 65,601 block

! ชุดที่สำคัญสุดคือ HW2 กับ HW3 เพราะ Quiz 3 และ Quiz 4 ถามเรื่องเดียวกัน`,
full:`
## อ่านก่อน
การบ้าน 5 ชุดเรียงตามบท OS#2 ถึง OS#6 ชุดละบท หน้านี้สอนทีละชุดว่าโจทย์ถามอะไร ใช้ความรู้เรื่องไหน และทำทีละขั้นยังไง มีรูปโจทย์จริงกับรูปวิธีทำประกอบ ถ้าข้อสอบออกแบบเดียวกันแต่เปลี่ยนตัวเลข ให้ทำตามขั้นเดิม

## ★ HW1 · Processes (OS#2)
@img hwq-hw1a | โจทย์ HW1 ข้อ 1: อธิบายสถานะ process ใน Linux
**ข้อ 1 สถานะ process ใน Linux** สไลด์สอนแค่ 3 สถานะ (Running, Ready, Blocked) แต่ Linux แตกละเอียดกว่า
@img hwd-hw1state | R เป็นศูนย์กลาง แล้วแยกไปหลับ หยุด หรือจบ
- **R (Running / Runnable)**: กำลังใช้ CPU หรือพร้อมรันอยู่ในคิว (รวม Running กับ Ready ของสไลด์)
- **S (Interruptible sleep)**: หลับรอเหตุการณ์ เช่นรอผู้ใช้พิมพ์ signal ปลุกได้
- **D (Uninterruptible sleep)**: รอ I/O ของฮาร์ดแวร์ เช่น disk ปลุกด้วย signal ไม่ได้ (kill ก็ไม่ตาย)
- **T (Stopped)**: ถูกสั่งหยุด เช่นกด Ctrl+Z สั่ง fg ให้รันต่อได้
- **Z (Zombie)**: รันจบแล้วแต่ parent ยังไม่เรียก wait() มาเก็บสถานะ เลยค้างชื่ออยู่ใน process table

@img hwq-hw1b | โจทย์ HW1 ข้อ 2: รันโปรแกรมจากสไลด์แล้วดูผล
**ข้อ 2 อ่านผลของ fork / exec** ใช้กฎ 4 ข้อ
1. fork() หนึ่งครั้ง process แตกเป็น 2 ตัว โค้ดที่อยู่หลัง fork ทำงานทั้งสองตัว
2. ฝั่ง child fork() คืนค่า **0** ฝั่ง parent ได้ **PID ของ child** โค้ดจึงใช้ if (pid == 0) แยกว่าใครเป็นลูก
3. fork ต่อกัน n ชั้น ได้ **2^n** process
4. exec() เอาโปรแกรมใหม่มาแทนที่ ถ้าสำเร็จบรรทัดหลัง exec ไม่ทำงาน

@img os2-23 | fork1.c (สไลด์ p.23): parent พิมพ์ PID ลูก ส่วนลูกพิมพ์ PID ตัวเองกับ PID พ่อ
@img os2-25 | fork2.c (สไลด์ p.25): fork นอก loop 1 ครั้ง + ใน loop 2 รอบ
@img hwd-hw1tree | fork 3 ชั้น → 2 → 4 → 8 process ทุกตัวพิมพ์ "42" จึงเห็น 8 บรรทัด
- "main process id" พิมพ์ 2 ครั้ง (หลัง fork แรกมี 2 ตัว)
- "process id in loop" พิมพ์ 4 + 8 = 12 ครั้ง ตัวที่เพิ่งเกิดพิมพ์ค่า 0
- ลำดับบรรทัดไม่แน่นอน ขึ้นกับว่า scheduler ให้ตัวไหนรันก่อน
! ถ้าเจอโค้ด fork ในข้อสอบ: วาดต้นไม้แบบรูปข้างบน นับว่าบรรทัดนั้นอยู่หลัง fork กี่ชั้น แล้วยกกำลังสอง

## ★ HW2 · CPU Scheduling (OS#3)
@img hw2 | โจทย์ HW2: มาพร้อมกันที่เวลา 0 เรียง P1 ถึง P5
โจทย์ให้ burst [[5 1 3 4 2]] priority [[2 1 4 5 3]] ให้วาด Gantt chart และหาค่าเฉลี่ยของ turnaround กับ waiting ทั้ง 4 วิธี

**ทำ 3 ขั้นเหมือนกันทุกวิธี**
1. เรียงลำดับตามกฎของวิธีนั้น แล้ววาดเป็นแถบเวลา
2. อ่านเวลาเสร็จของแต่ละตัว ซึ่งเท่ากับ turnaround เพราะทุกตัวมาที่ 0
3. waiting = turnaround − burst แล้วรวม 5 ตัวหาร 5

- **FCFS**: ตามลำดับที่มา P1 → P2 → P3 → P4 → P5
- **SJF**: burst สั้นก่อน P2(1) → P5(2) → P3(3) → P4(4) → P1(5)
- **Priority**: เลขน้อยได้ก่อน P2(1) → P1(2) → P5(3) → P3(4) → P4(5)
- **RR q = 1**: วนให้ทีละ 1 หน่วย ตัวที่ยังไม่เสร็จไปต่อท้ายคิว

@img hwd-hw2g | Gantt chart ทั้ง 4 วิธี ตัวเลขใต้แถบคือเวลาที่แต่ละตัวเสร็จ
@img hwd-hw2t | แปลง Gantt ของ FCFS เป็นตาราง แล้วหาค่าเฉลี่ย
- **SJF**: TAT 15, 1, 6, 10, 3 → 35 ÷ 5 = **7** · WT 10, 0, 3, 6, 1 → **4**
- **Priority**: TAT 6, 1, 11, 15, 8 → **8.2** · WT 1, 0, 8, 11, 6 → **5.2**
- **RR**: P2 เสร็จ 2, P5 เสร็จ 9, P3 เสร็จ 11, P4 เสร็จ 14, P1 เสร็จ 15 → TAT **10.2** · WT 10, 1, 8, 10, 7 → **7.2**
! ตรวจคำตอบ: SJF ต้องได้ค่าเฉลี่ยต่ำสุดเสมอเมื่อทุกตัวมาพร้อมกัน · RR ใช้เวลาเฉลี่ยมากที่สุดแต่ทุกตัวได้รันเร็ว

## ★ HW3 · Memory (OS#4)
@img hw3a | โจทย์ HW3 ข้อ 1 (รูปเดียวกับในสไลด์)
**ข้อ 1 อ่านรูป page table** รูปบอกว่า virtual address ยาว 16 บิต แบ่งเป็น page number 4 บิต กับ offset 12 บิต ส่วน frame number ในตารางยาว 3 บิต
- **page size** = 2^12 = **4 KB** (ดูจากจำนวนบิต offset)
- **physical memory** = จำนวน frame × page size = 2^3 × 4 KB = **32 KB**
- **virtual memory** = จำนวน page × page size = 2^4 × 4 KB = **64 KB**

@img hwd-hw3addr | VA 1000: หาร 4096 ได้ page กับ offset แล้วเปิดตารางหา frame
- **VA 1000**: 1000 ÷ 4096 ได้ 0 เศษ 1000 → page 0 อยู่ frame 2 → PA = 2 × 4096 + 1000 = **9192**
- **VA 30000**: 30000 ÷ 4096 ได้ 7 เศษ 1328 → page 7 มี present = 0 → **page fault** ไม่มี PA จนกว่า OS จะโหลด page เข้ามา
! หาร 4096 ในหัวให้ท่องผลคูณไว้: 4096, 8192, 12288, 16384, 20480, 24576, 28672, 32768

@img hw3b | โจทย์ HW3 ข้อ 2: 3 frame ลำดับ 0 1 2 3 0 4 3 7 0 1 2 3
**ข้อ 2 page replacement** เขียนลำดับ page แนวนอน ใต้แต่ละตัวเขียนว่าตอนนั้นในเฟรมมีอะไร ถ้ามีแล้วเป็น hit ถ้าไม่มีเป็น fault แล้วเลือกตัวที่จะไล่ตามกฎ
@img hwd-hw3fifo | FIFO: ไล่ตัวที่เข้ามาก่อนสุด ได้ 10 fault
@img hwd-hw3lru | LRU: ไล่ตัวที่ไม่ได้ใช้นานที่สุด ได้ 11 fault
- **Second chance**: เหมือน FIFO แต่ก่อนไล่ดูบิต R ถ้า R = 1 ให้รอดหนึ่งรอบ (ตั้ง R = 0 แล้วส่งไปท้ายคิว)
- **NRU**: แบ่ง page เป็น 4 กลุ่มตามบิต R และ M แล้วไล่จากกลุ่มต่ำสุด (R = 0, M = 0 ก่อน)
- สองวิธีนี้คำตอบขึ้นกับว่าเคลียร์บิต R เมื่อไหร่ ต้องเขียนสมมติฐานกำกับ (ในชีทผมใช้สมมติฐานแล้วได้ 10 fault ทั้งคู่)

## ★ HW4 · File systems (OS#5)
**ข้อ 1 นับ block กับขนาด FAT** (block 4 KB, address 32 บิต, disk 128 GB)
@img hwd-hw4fat | แปลงเป็นเลขยกกำลังของ 2 ก่อน แล้วค่อยหาร/คูณ
- FAT มีหนึ่งช่องต่อหนึ่ง block แต่ละช่องเก็บเลข block ถัดไปของไฟล์ ขนาดช่องเท่ากับขนาด address (4 byte)

@img hw4 | โจทย์ HW4 ข้อ 2: inode ที่มี direct 10 ช่อง + single indirect
**ข้อ 2 ไฟล์ใหญ่สุดของ inode**
@img hwd-hw4inode | single indirect คือ block ที่เก็บ address อย่างเดียว ได้ 1024 ช่อง
- 1 block เก็บ address ได้ 4096 ÷ 4 = 1024 ตัว
- ไฟล์มีได้สูงสุด 10 + 1024 = 1034 block → 1034 × 4 KB = **4136 KB**
! ถ้าโจทย์มี double indirect ให้บวก 1024² block เพิ่ม (= 4 GB) · ตัวเลข 1024 นี้คือคำตอบของ Quiz 5 ข้อ 10 ด้วย

## ★ HW5 · Disk (OS#6)
@img hwq-hw5a | โจทย์ HW5 ข้อ 1: request 8, 1, 33, 16, 28, 9, 12 เริ่มที่ 8
**ข้อ 1 ระยะเลื่อนของหัวอ่าน** เรียงลำดับตามกฎ แล้วบวกระยะห่างแต่ละช่วง
@img hwd-hw5arm | เส้นซิกแซกยิ่งยาว หัวอ่านยิ่งเลื่อนไกล
- **FIFO**: ตามลำดับที่ขอ 8 → 1 → 33 → 16 → 28 → 9 → 12 = 7 + 32 + 17 + 12 + 19 + 3 = **90**
- **SSF**: ไปตัวที่ใกล้ที่สุดเสมอ 8 → 9 → 12 → 16 → 28 → 33 → 1 = **57** (ตอนอยู่ 28 ไป 33 ใกล้กว่าไป 1)
- **Elevator**: วิ่งขึ้นจนสุดแล้วค่อยกลับ 8 → … → 33 แล้วลงไป 1 = 25 + 32 = **57** (สไลด์สมมติว่าขึ้นก่อน)

@img hwq-hw5b | โจทย์ HW5 ข้อ 2: disk 256 GB, block 4 KB, address 32 บิต
**ข้อ 2 ใช้กี่ block เก็บรายการ block ว่าง**
@img hwd-hw5free | bitmap ใช้ 1 บิตต่อ block · linked list ใช้ block ว่างเก็บเลข block ว่างอื่น ๆ
- จำนวน block = 2^38 ÷ 2^12 = 2^26 = 67,108,864
- **Bitmap**: 2^26 บิต = 2^23 byte = 8 MB → ÷ 4 KB = **2,048 block**
- **Linked list**: 1 block เก็บเลขได้ 1024 ช่อง ใช้ 1 ช่องชี้ block ถัดไป เหลือ 1023 → 2^26 ÷ 1023 ≈ **65,601 block**
! HW5 ยังไม่ถึงกำหนดส่ง (6 ธ.ค.) ถ้าจะส่ง เขียนวิธีทำด้วยตัวเองนะครับ`};
