window.CONTENT=window.CONTENT||{};
CONTENT['232']={
'Lab 9':{file:'ITDS232 Net Lab/Lab 09 - Wireshark_IP.pdf',
sum:`
## ภาพรวม
- แลปนี้ใช้ Wireshark ส่อง **IPv4 datagram** ที่เกิดจากคำสั่ง traceroute / tracert (p.1)
- traceroute ส่งแพ็กเก็ตโดยตั้ง **TTL = 1, 2, 3, …** ไปเรื่อย ๆ router ทุกตัวจะลด TTL ลง 1 ถ้า TTL เหลือ 0 router จะส่ง **ICMP Type 11 (TTL exceeded)** กลับมา เราเลยรู้ว่า hop ที่ 1, 2, 3 คือ router ไหน (p.1)
- Linux/Mac ส่งเป็น **UDP** ส่วน Windows tracert ส่งเป็น **ICMP Echo Request** และกำหนดขนาดไม่ได้ (p.2)

## ค่าในหัว IP ที่ต้องรู้
- **Header ปกติยาว 20 bytes** · Payload = Total Length − Header Length
- **Protocol field**: ICMP = 1, TCP = 6, UDP = 17
- **Fragment ไหม?** ดู flag **MF (More Fragments)** กับ **Fragment Offset** ถ้า MF = 0 และ offset = 0 แปลว่าไม่ได้ถูกแบ่ง
- ในชุดแพ็กเก็ตที่ traceroute ส่ง: ค่าที่ **เปลี่ยนทุกตัว** = Identification, TTL, Header checksum · ค่าที่ **คงที่** = Version, Header length, Source/Destination IP, Protocol (p.4)
- **Identification เพิ่มทีละ 1** ในแต่ละแพ็กเก็ตที่เครื่องเราส่ง

## Display filter ที่ใช้
> udp || icmp
> ip.src==192.168.86.61 and ip.dst==128.119.245.12 and udp and !icmp
> ip.dst==192.168.86.61 and icmp`,
full:`
## แลปนี้ทำอะไร
แลปนี้ไม่ได้ให้ตั้งค่าอุปกรณ์ แต่ให้ "ส่อง" แพ็กเก็ต IP จริงด้วย Wireshark เพื่อเข้าใจว่าในหัว (header) ของ IPv4 มีอะไรบ้าง และแต่ละช่องมีไว้ทำไม (p.1)

## traceroute ทำงานยังไง (เรื่องนี้สำคัญที่สุดของแลป)
@svg traceroute | traceroute ไล่เพิ่ม TTL ทีละ 1 แต่ละ router ที่ TTL หมดจะส่ง ICMP กลับมา
ลองนึกว่าเราอยากรู้ว่าจากเครื่องเราไปถึงเว็บปลายทางต้องผ่าน router กี่ตัว ตัวไหนบ้าง

ทุกแพ็กเก็ต IP มีช่องชื่อ **TTL (Time To Live)** เหมือน "จำนวนครั้งที่ยังเดินทางต่อได้" router ทุกตัวที่แพ็กเก็ตผ่านจะลด TTL ลง 1 ถ้าลดจนเหลือ 0 router จะทิ้งแพ็กเก็ตนั้น แล้วส่งข้อความ **ICMP Type 11 "TTL exceeded"** กลับไปบอกผู้ส่ง (p.1)

traceroute ใช้ข้อนี้อย่างฉลาด
- ส่งแพ็กเก็ตแรกด้วย TTL = 1 → router ตัวที่ 1 ลดเหลือ 0 แล้วส่ง ICMP กลับ → เรารู้ IP ของ router ตัวที่ 1
- ส่งด้วย TTL = 2 → ไปตายที่ router ตัวที่ 2 → รู้ IP ตัวที่ 2
- ทำไปเรื่อย ๆ จนถึงปลายทาง

ดังนั้นใน Wireshark จะเห็นแพ็กเก็ตขาออกที่ TTL ค่อย ๆ เพิ่ม และ ICMP ที่ตอบกลับมาจาก router แต่ละตัว

! Linux/Mac ใช้ **UDP** ส่งออกไปและกำหนดขนาดแพ็กเก็ตได้ ส่วน Windows ใช้ [[tracert]] ซึ่งส่งเป็น **ICMP Echo Request** และกำหนดขนาดไม่ได้ จึงทำส่วน fragmentation บน Windows ไม่ได้ (p.2)

## วิธีทำในแลป (p.2)
- เปิด Wireshark แล้วกดเริ่ม capture
- รัน traceroute ไป gaia.cs.umass.edu สองครั้ง ครั้งแรกขนาด 56 bytes ครั้งที่สองขนาด 3000 bytes (ใหญ่จนต้องแบ่ง fragment)
- หยุด capture · ถ้าทำสดไม่ได้ ใช้ไฟล์ ip-wireshark-trace1-1.pcapng ที่อาจารย์ให้มา
- ใส่ display filter [[udp || icmp]] ให้เหลือแค่แพ็กเก็ตที่เกี่ยวข้อง

## อ่านค่าในหัว IP (คำถามข้อ 1–6, p.3)
@img w9-3 | Wireshark จับ UDP และ ICMP จาก traceroute (Figure 2 ในใบแลป)
เลือกแพ็กเก็ต UDP แรกที่เครื่องเราส่ง แล้วกางส่วน "Internet Protocol" ดู
- **Source IP** = IP เครื่องเรา
- **TTL** ของแพ็กเก็ตแรกคือ 1 (เพราะ traceroute เริ่มที่ 1)
- **Protocol** บอกว่าข้างในห่อโปรโตคอลอะไร: UDP = 17 (Linux/Mac), ICMP = 1 (Windows)
- **Header Length** ปกติ 20 bytes (ถ้าไม่มี option)
- **Payload** = Total Length − Header Length เช่น Total Length 56 → payload 36 bytes
- **ถูก fragment ไหม** ดูที่ Flags: ถ้า **More Fragments = 0** และ **Fragment Offset = 0** แปลว่าเป็นแพ็กเก็ตเดียวจบ ไม่ถูกแบ่ง

## ดูทั้งชุดที่เครื่องเราส่ง (คำถามข้อ 7–9, p.4)
@img w9-4 | กรองเฉพาะ UDP ที่ส่งจากเครื่องเรา (Figure 3)
ใช้ filter [[ip.src==192.168.86.61 and ip.dst==128.119.245.12 and udp and !icmp]] แล้วเลื่อนดูทีละแพ็กเก็ต
- ช่องที่ **เปลี่ยนทุกครั้ง**: **Identification** (แต่ละแพ็กเก็ตต้องมีเลขไม่ซ้ำ), **TTL** (traceroute ตั้งใจเพิ่มทีละขั้น), **Header checksum** (เพราะค่าในหัวเปลี่ยน checksum ก็ต้องคำนวณใหม่)
- ช่องที่ **คงที่**: Version (4), Header length, Source/Destination IP, Protocol (UDP) เพราะยังส่งจากเครื่องเดิมไปที่เดิมด้วยโปรโตคอลเดิม
- **Identification เพิ่มขึ้นทีละ 1** ทุกแพ็กเก็ต

## ดู ICMP ที่ router ตอบกลับ (คำถามข้อ 10–12, p.4)
ใช้ filter [[ip.dst==192.168.86.61 and icmp]]
- Protocol ของแพ็กเก็ตที่ตอบกลับคือ **ICMP (1)**
- Identification ของ ICMP จาก router **ไม่ได้เรียงกันแบบข้อ 9** เพราะแต่ละ router ตั้งเลขของตัวเอง
- TTL ของแพ็กเก็ตที่ตอบกลับ **ไม่เท่ากัน** เพราะแต่ละ router ตั้งค่า TTL เริ่มต้นเอง และอยู่ห่างจากเราไม่เท่ากัน

## เรื่อง fragmentation (แพ็กเก็ต 3000 bytes)
ลิงก์ส่วนใหญ่รับได้ไม่เกินประมาณ 1500 bytes (MTU) แพ็กเก็ต 3000 bytes จึงถูกแบ่งเป็นหลายชิ้น ทุกชิ้นมี **Identification เดียวกัน** (เพื่อให้ปลายทางรู้ว่าเป็นชุดเดียวกัน) ชิ้นที่ยังไม่ใช่ชิ้นสุดท้ายจะมี **MF = 1** และ **Fragment Offset** บอกว่าชิ้นนี้อยู่ตำแหน่งไหนของข้อมูลเดิม

? ถ้าข้อเขียนถาม "รู้ได้ยังไงว่าถูก fragment" ให้ตอบโดยอ้าง MF flag กับ Fragment Offset`},

'Lab 10':{file:'ITDS232 Net Lab/Lab 10 - Routing Concept.pdf + Lab 10 - Basic routing (Student).pdf',
sum:`
## Router ทำ 2 อย่าง (p.4)
- **หาเส้นทางที่ดีที่สุด** จาก routing table แล้ว **ส่งต่อ (forward)** ออก interface ที่ถูกต้อง
- **Longest match**: ถ้าหลายเส้นทางตรงกับ IP ปลายทาง เลือกอันที่ **prefix ยาวที่สุด** เช่น /26 ชนะ /18 ชนะ /12 (p.6–7)
- ถ้าไม่ตรงอะไรเลยและไม่มี default route → **ทิ้งแพ็กเก็ต** (p.14)

## Routing table (p.22–34)
- โค้ด: **L** = IP ของ interface ตัวเอง (/32), **C** = เครือข่ายที่ต่อตรง, **S** = static, **O** = OSPF, **\*** = default route
- **[110/50]** = [Administrative Distance / Metric] · ค่าน้อยกว่าดีกว่า
- AD: Connected 0, Static 1, EIGRP 90, OSPF 110, RIP 120 (p.34)
- Default route: [[ip route 0.0.0.0 0.0.0.0 <next-hop>]] และ [[ipv6 route ::/0 <next-hop>]]

## ★ คำสั่งตั้งค่าพื้นฐาน (worksheet p.3–4)
> hostname R2 / enable secret class / no ip domain-lookup
> service password-encryption / username SSHadmin secret 55Hadm!n
> crypto key generate rsa (1024) / banner motd # ... #
> line console 0 → password, exec-timeout 6 0, login, logging synchronous
> line vty 0 4 → transport input ssh, login local
> ipv6 unicast-routing
> interface g0/0/0 → description, ip address, ipv6 address, no shutdown

## คำสั่งตรวจสอบ (p.18)
- [[show ip interface brief]] · [[show ip route]] · [[show running-config]] · [[show interfaces]] · [[ping]]
- ใช้ [[| include]] [[| section]] [[| begin]] [[| exclude]] กรองผลได้ (p.19)
- อยู่ใน config mode แล้วอยากใช้ show ให้พิมพ์ [[do show ...]]

## ★ Troubleshooting (Part 4)
- interface **administratively down** → [[no shutdown]]
- SSH ไม่ได้เพราะ [[transport input telnet]] → เปลี่ยนเป็น [[transport input ssh]] + [[login local]]
- IPv6 ping ไม่ได้ เพราะ link-local ซ้ำ [DUP] → แก้ link-local ให้ไม่ซ้ำ
- default route ชี้ next-hop เป็น IP ตัวเอง → ต้องชี้ไป IP ของ ISP
- OSPF ใช้ subnet mask แทน wildcard → ต้องเป็น [[0.0.0.255]]`,
full:`
## Router มีหน้าที่อะไร
@img r10-5 | R1 และ R2 ใช้ routing table หาเส้นทางก่อนส่งต่อ (p.5)
ลองนึกว่า router คือ "ไปรษณีย์ประจำซอย" ทุกครั้งที่จดหมาย (แพ็กเก็ต) เข้ามา มันจะดูที่อยู่ปลายทาง (IP ปลายทาง) แล้วเปิดสมุด (routing table) ดูว่าต้องส่งออกทางไหน หน้าที่หลักของ router จึงมี 2 อย่าง คือ **หาเส้นทางที่ดีที่สุด** และ **ส่งต่อแพ็กเก็ตไปตามเส้นทางนั้น** (p.4–5)

## Longest match: เลือกเส้นทางยังไง
@img r10-7 | ตัวอย่าง longest match ของ IPv4 (p.7)
ใน routing table แต่ละบรรทัดคือ "เครือข่ายปลายทาง + ความยาว prefix" เช่น 172.16.0.0/18 ถ้า IP ปลายทางของแพ็กเก็ตตรงกับหลายบรรทัด router จะเลือกบรรทัดที่ **prefix ยาวที่สุด** เพราะเจาะจงที่สุด (p.6)

ตัวอย่างจากสไลด์ (p.7): ปลายทาง 172.16.0.10 ตรงกับ 172.16.0.0/12, /18 และ /26 ทั้งสามอัน แต่ router เลือก **/26** เพราะบิตซ้ายสุดที่ตรงกันมีมากที่สุด

! IPv6 ก็ใช้หลักเดียวกัน แต่ต้องเช็กด้วยว่าบิตตรงครบตามความยาว prefix จริงไหม เช่น /64 ต้องตรงครบ 64 บิต ถ้าไม่ครบถือว่าไม่ match (p.8)

## Router รู้จักเครือข่ายได้ยังไง (p.9)
- **Directly connected**: เครือข่ายที่ต่อกับ interface ของ router ตรง ๆ จะขึ้นในตารางเองเมื่อเราตั้ง IP และ interface **up/up**
- **Remote network**: เครือข่ายที่ไกลออกไป router ต้องเรียนรู้จาก **static route** (เราพิมพ์เอง) หรือ **dynamic routing protocol** เช่น OSPF (router คุยกันเอง)
- **Default route** (0.0.0.0/0): "ถ้าไม่รู้จะไปไหน ให้ส่งทางนี้" ปกติชี้ไปทาง ISP

## Router ตัดสินใจส่งต่อ 5 ขั้น (p.11–14)
@img r10-11 | ขั้นตอนตัดสินใจส่งต่อแพ็กเก็ต (p.11)
1. รับ frame เข้ามา แกะออกมาเป็น IP packet
2. ดู IP ปลายทาง แล้วเปิด routing table
3. หา longest match
4. ห่อ packet ใส่ frame ใหม่ แล้วส่งออก interface ขาออก ถ้าปลายทางอยู่ในเครือข่ายที่ต่อตรง ก็ส่งให้เครื่องนั้นเลย (ใช้ ARP หา MAC ของเครื่องปลายทาง) ถ้าอยู่ไกล ก็ส่งให้ **next-hop router** (ใช้ ARP หา MAC ของ next-hop)
5. ถ้าไม่ตรงกับอะไรเลยและไม่มี default route → **ทิ้ง**

## อ่าน routing table ให้เป็น (p.22–34)
@img r10-23 | ส่วนประกอบของแต่ละบรรทัดใน routing table (p.23)
ตัวอักษรหน้าบรรทัดบอกว่าเส้นทางนี้มาจากไหน
- **L (Local)** = IP ของ interface ตัว router เอง มี prefix เป็น /32 (IPv6 เป็น /128)
- **C (Connected)** = เครือข่ายที่ต่อตรง
- **S (Static)** = เราพิมพ์เอง
- **O (OSPF)** = เรียนรู้จาก OSPF
- **\*** = เป็นตัวเลือกของ default route

ตัวอย่าง [[O 10.0.4.0/24 [110/50] via 10.0.3.2, 00:24:22, Serial0/1/1]] (p.28) อ่านว่า เส้นทางไป 10.0.4.0/24 เรียนรู้จาก OSPF, **110 = Administrative Distance**, **50 = metric**, next-hop คือ 10.0.3.2 ออกทาง Serial0/1/1

**Administrative Distance (AD)** คือ "ความน่าเชื่อถือของแหล่งข้อมูล" ถ้ารู้เส้นทางเดียวกันจากหลายแหล่ง router เชื่อแหล่งที่ AD ต่ำกว่า (p.33–34)
- Connected 0 · Static 1 · EIGRP 90 · OSPF 110 · RIP 120

**Metric** ใช้เทียบเส้นทางภายในโปรโตคอลเดียวกัน ค่าน้อยดีกว่า ถ้า metric เท่ากันหลายเส้น router จะแบ่งส่งทั้งสองเส้น (equal cost load balancing) (p.42)

## Static กับ Dynamic ต่างกันยังไง (p.25, 36–37)
- **Static** เหมาะกับเครือข่ายเล็ก มีทางออกทางเดียว เช่น default route ไป ISP หรือ stub network ข้อเสียคือถ้า topology เปลี่ยนต้องแก้เอง
- **Dynamic** เหมาะกับเครือข่ายที่มี router หลายตัว ปรับเส้นทางเองเมื่อมีลิงก์เสีย และขยายได้ง่าย
- เครือข่ายจริงส่วนใหญ่ใช้ทั้งสองแบบผสมกัน

## ★ ตั้งค่า router ทีละขั้น (worksheet p.3–4)
@img b10-1 | ตาราง IP ของแลป (ใบงานหน้า 1)
คำสั่งในแลปนี้เป็นชุดมาตรฐานที่ใช้ซ้ำในแลป 14–15 ด้วย ควรเข้าใจว่าแต่ละบรรทัดทำอะไร
> R2(config)# no ip domain-lookup        ← พิมพ์คำสั่งผิดแล้วไม่ค้าง (ไม่ไปหา DNS)
> R2(config)# service password-encryption ← เข้ารหัสรหัสผ่านที่เป็นข้อความธรรมดา
> R2(config)# username SSHadmin secret 55Hadm!n ← สร้าง user ในเครื่องสำหรับ SSH
> R2(config)# crypto key generate rsa     ← สร้างกุญแจ (ตอบ 1024) SSH ใช้งานได้
> R2(config)# line console 0
> R2(config-line)# password cisco / exec-timeout 6 0 / login / logging synchronous
> R2(config)# line vty 0 4
> R2(config-line)# transport input ssh / login local / exec-timeout 6 0
> R2(config)# banner motd # Unauthorized access is prohibited! #
> R2(config)# ipv6 unicast-routing        ← ให้ router ส่งต่อ IPv6 ได้
> R2(config)# interface g0/0/0
> R2(config-if)# description Link to LAN 3
> R2(config-if)# ip address 10.0.4.1 255.255.255.0
> R2(config-if)# ipv6 address 2001:db8:acad:4::1/64
> R2(config-if)# ipv6 address fe80::2:a link-local
> R2(config-if)# no shutdown              ← interface ของ router ปิดอยู่เป็นค่าเริ่มต้น

ขั้นต่อมา (worksheet p.5–7) ให้ SSH เข้า R2 จาก PC3 ด้วย [[ssh -l SSHadmin 2001:db8:acad:4::1]] แล้วใช้คำสั่ง show ดูข้อมูล จากนั้นตั้ง default route ไป ISP
> R2(config)# ip route 0.0.0.0 0.0.0.0 209.165.200.226
> R2(config)# ipv6 route ::/0 2001:db8:feed:224::2

## คำสั่งตรวจสอบ (p.18–19)
- [[show ip interface brief]] ดูว่าแต่ละ interface มี IP อะไร up หรือ down
- [[show ip route]] ดู routing table
- [[show running-config]] ดูค่าที่ตั้งอยู่ตอนนี้
- [[show version]] ดูฮาร์ดแวร์/ซอฟต์แวร์ · [[show cdp neighbors]] ดูอุปกรณ์ที่ต่อติดกัน
- กรองผลด้วย [[| include]], [[| exclude]], [[| begin]], [[| section]] เช่น [[show running-config | section line vty]]

## ★ Troubleshooting Challenges (Part 4): ฝึกคิดหาสาเหตุ
1. **PC4 ping 10.0.5.1 ไม่ได้** และ g0/0/1 ขึ้น **administratively down** → interface ยังไม่เปิด แก้ด้วย [[interface g0/0/1]] แล้ว [[no shutdown]]
2. **SSH เข้าไม่ได้** และ vty มี [[transport input telnet]] กับ [[login]] (ใช้แค่ password) → ต้องอนุญาต SSH และใช้ user ในเครื่อง: [[transport input ssh]] + [[login local]]
3. **ping IPv4 ไป R1 ได้ แต่ IPv6 ไม่ได้** และเห็น **[DUP]** ที่ link-local → link-local ซ้ำกับฝั่ง R1 แก้เป็นค่าที่ถูก [[ipv6 address fe80::2:c link-local]]
4. **ตั้ง default route แล้วขึ้น "Invalid next hop address (it's this router)"** → ใส่ IP ของตัวเองเป็น next-hop ต้องใส่ IP ของ ISP: [[ip route 0.0.0.0 0.0.0.0 209.165.200.226]]
5. **R1 ไม่เห็น 10.0.4.0/24 จาก OSPF** เพราะพิมพ์ [[network 10.0.4.0 255.255.255.0 area 0]] (ใช้ subnet mask) → OSPF ต้องใช้ **wildcard mask** ลบบรรทัดเดิมแล้วใส่ [[network 10.0.4.0 0.0.0.255 area 0]]

? ข้อเขียน 30 คะแนนน่าจะถามแนว "เห็นอาการนี้ สาเหตุคืออะไร แก้ด้วยคำสั่งอะไร" แบบ Part 4 นี้ (เดาจากรูปแบบแลป)`},

'Lab 11':{file:'ITDS232 Net Lab/Lab 11 - 10.3.5 Troubleshoot Default Gateway Issues.docx',
sum:`
## ★ แนวคิด
- อุปกรณ์จะคุยข้ามเครือข่ายได้ ต้องมี **IP + Subnet mask + Default gateway**
- **Default gateway** = IP ของ interface router ที่อยู่ในวงเดียวกับเครื่องนั้น ใช้เมื่อปลายทางอยู่ต่างวง
- switch ก็ต้องมี default gateway ถ้าอยากให้คนจากวงอื่น ping/SSH หาได้: [[ip default-gateway <IP>]]

## ตารางในแลป
- R1 G0/0 = 192.168.10.1 · G0/1 = 192.168.11.1
- S1, PC1, PC2 (วง 192.168.10.0) → gateway **192.168.10.1**
- S2, PC3, PC4 (วง 192.168.11.0) → gateway **192.168.11.1**

## วิธี troubleshoot 5 ขั้น
1. ตรวจเอกสาร/ทดสอบเพื่อหาว่าเสียตรงไหน
2. หาวิธีแก้ที่เหมาะ
3. ลงมือแก้
4. ทดสอบว่าหายจริง
5. จดบันทึกวิธีแก้
- ทดสอบ **ในวงเดียวกันก่อน** (PC1→PC2, PC1→S1, PC1→R1) แล้วค่อยทดสอบข้ามวง (PC1→PC4)
- แก้ **ทีละจุด** แล้วทดสอบ อย่าแก้หลายอย่างพร้อมกัน`,
full:`
## ★ Default gateway คืออะไร
เวลาคอมเราจะส่งข้อมูล มันจะเช็กก่อนว่าปลายทางอยู่ "วงเดียวกัน" (subnet เดียวกัน) ไหม ถ้าอยู่วงเดียวกัน ส่งตรงได้เลย ถ้าอยู่ต่างวง ต้องส่งให้ "ประตูทางออก" ของวงก่อน ประตูนั้นคือ **default gateway** ซึ่งก็คือ IP ของ interface router ที่ต่ออยู่กับวงนั้น

ถ้าเครื่องไม่มี default gateway หรือใส่ผิด อาการคือ **ping เครื่องในวงเดียวกันได้ แต่ข้ามวงไม่ได้** อาการนี้คือสัญญาณสำคัญที่สุดของแลปนี้

! switch ก็ต้องมี default gateway ถ้าเราอยากจัดการ switch จากวงอื่น (เช่น SSH หรือ ping จากอีก LAN) ใช้คำสั่ง [[ip default-gateway 192.168.10.1]] ใน global config

## Topology ในแลป
@svg gateway | สองวง คั่นด้วย R1 · ทุกเครื่องต้องชี้ gateway ไปที่ IP ของ R1 ในวงตัวเอง
- R1 มีสอง interface: G0/0 = 192.168.10.1 (วงซ้าย) และ G0/1 = 192.168.11.1 (วงขวา)
- วงซ้าย: S1 (VLAN 1 = 192.168.10.2), PC1 (.10.10), PC2 (.10.11) → ทุกตัวต้องใช้ gateway **192.168.10.1**
- วงขวา: S2 (VLAN 1 = 192.168.11.2), PC3 (.11.10), PC4 (.11.11) → ทุกตัวต้องใช้ gateway **192.168.11.1**

งานแรกของแลปคือ **เติมช่อง default gateway ที่ว่างในตาราง** ให้ครบ ซึ่งก็คือค่าข้างบนนี้

## วิธี troubleshoot แบบเป็นระบบ
แลปนี้ไม่ได้อยากให้เดา แต่ให้ฝึกทำตามขั้นตอนที่ใช้ได้กับปัญหาที่ใหญ่กว่า
1. **ตรวจเอกสารและทดสอบเพื่อแยกปัญหา** เทียบค่าจริงกับตาราง
2. **หาวิธีแก้ที่เหมาะสม**
3. **ลงมือแก้**
4. **ทดสอบซ้ำว่าหายจริง** ด้วยการทดสอบเดิมที่เจอปัญหา
5. **จดบันทึก** ว่าเจออะไร แก้ยังไง

ลำดับการทดสอบที่แลปแนะนำ: ทดสอบ **ในวงเดียวกันก่อน** เช่น PC1→PC2, PC1→S1, PC1→R1 ถ้าในวงยังไม่ผ่าน การทดสอบข้ามวงก็ไม่มีความหมาย พอในวงผ่านหมดแล้วค่อยทดสอบ **end-to-end** เช่น PC1→PC4

ตัวอย่างในแลป: PC1 ping PC2 ไม่ได้ สาเหตุไม่ใช่ S1 เพราะไฟลิงก์เขียวและ switch ไม่ได้บล็อกอะไร จึงต้องดูที่ PC1 หรือ PC2 พอใช้ [[ipconfig]] ดูก็พบว่า **IP ของ PC1 ผิด** วิธีแก้คือเปลี่ยน IP ให้ตรงเอกสาร

! แก้ **ทีละอย่าง** แล้วทดสอบ ถ้าแก้หลายอย่างพร้อมกันในเครือข่ายที่ซับซ้อน อาจสร้างปัญหาใหม่โดยไม่รู้ตัว

## เครื่องมือที่ใช้
- [[ipconfig]] บน PC ดู IP, mask, gateway
- [[ping]] ทดสอบว่าถึงไหม
- บน switch: [[show running-config]] ดูว่ามี [[ip default-gateway]] หรือยัง
- บน router: [[show ip interface brief]] ดู IP ของแต่ละ interface ว่าตรงกับที่เครื่องลูกใช้เป็น gateway ไหม

? อาการ "ในวงได้ ข้ามวงไม่ได้" ให้นึกถึง default gateway ก่อนเสมอ`},

'Lab 12':{file:'ITDS232 Net Lab/Lab 12 - 13.2.7 Ping and Traceroute.docx',
sum:`
## ใช้ทำอะไร
- **ping** = ถึงไหม · **tracert/traceroute** = ไปทางไหน ไปตายที่ hop ไหน
- แลปนี้มีปัญหาฝังไว้ทั้ง IPv4 และ IPv6 ต้องหาให้เจอแล้วแก้

## ขั้นตอน IPv4
1. PC: [[ipconfig /all]] เก็บ IP, mask, gateway
2. [[ping]] PC1 → PC3 (ต้องไม่ผ่าน)
3. [[tracert]] จากทั้งสองฝั่ง ดู **IP สุดท้ายที่ตอบได้** · Ctrl+C หยุด
4. ไปที่ router: [[show ip interface brief]], [[show ip route]] เทียบกับเอกสาร
5. หาจุดผิด → แก้ → ping ซ้ำทั้งสองทาง → จดบันทึก

## ขั้นตอน IPv6
- PC: [[ipv6config /all]] · router: [[show ipv6 interface brief]]
- ดูว่า gateway ที่ PC ใช้ ตรงกับ IPv6 ของ router จริงไหม

## เคล็ดลับ
- ผล tracert จากสองฝั่งชี้ว่าปัญหาอยู่ "ระหว่าง" hop ไหน
- Simulation mode ช่วยดูว่าแพ็กเก็ตหยุดตรงไหน
- รหัส: user EXEC = cisco · privileged EXEC = class`,
full:`
## ping กับ traceroute ต่างกันยังไง
- **ping** ตอบคำถาม "ไปถึงไหม" ส่ง ICMP Echo Request แล้วรอ Echo Reply ถ้าได้คำตอบก็แปลว่าทางเดินไปกลับใช้ได้
- **tracert (Windows) / traceroute** ตอบคำถาม "ไปทางไหน และไปตายที่ไหน" ใช้หลัก TTL เดียวกับแลป 9 จะแสดง router ทีละ hop ถ้าเส้นทางขาด เราจะเห็น hop สุดท้ายที่ยังตอบได้ แล้วหลังจากนั้นเป็น * * * (request timed out)

แลปนี้จงใจทำให้เครือข่ายเสีย ทั้งฝั่ง IPv4 และ IPv6 เราต้องใช้สองคำสั่งนี้หาจุดเสีย แล้วแก้ให้กลับมาใช้ได้

## Part 1: IPv4
@svg tracert | อ่านผล tracert เพื่อหาจุดที่ขาด (ภาพอธิบายแนวคิด ไม่ใช่ topology จริงของแลป)
**เก็บข้อมูลก่อน** เปิด Command Prompt ที่ PC1 และ PC3 พิมพ์ [[ipconfig /all]] แล้วจด IP, subnet mask, default gateway ลงตาราง

**ยืนยันว่ามีปัญหา** [[ping]] จาก PC1 ไป PC3 ซึ่งจะไม่ผ่าน

**หาว่าเสียตรงไหน**
- จาก PC1 ใช้ [[tracert <IP ของ PC3>]] ดูว่า **IP สุดท้ายที่ตอบได้** คืออะไร (ปล่อยให้ครบ 30 hop นานเกิน กด Ctrl+C หยุดได้)
- ทำกลับจาก PC3 ไป PC1 ด้วย
- ผลของสองฝั่งช่วยบีบว่าปัญหาอยู่ระหว่างอุปกรณ์ไหน

**เข้าไปดูที่ router** (รหัส user = cisco, enable = class)
- [[show ip interface brief]] ดู IP ของแต่ละ interface และสถานะ
- [[show ip route]] ดูเครือข่ายที่ต่ออยู่ แลปให้สังเกตว่า Serial0/0/1 มีสองเครือข่ายผูกอยู่
- ทำแบบเดียวกันกับ R3 และ R2

**เสนอวิธีแก้** เทียบข้อมูลที่ได้กับเอกสารเครือข่าย จะเห็นว่ามี IP ตั้งผิดจุดหนึ่ง จากนั้นแก้ แล้ว **ping ซ้ำทั้งสองทิศ** ให้แน่ใจว่าหาย และจดบันทึกวิธีแก้

## Part 2: IPv6
ขั้นตอนเหมือนกัน แต่ใช้คำสั่งฝั่ง IPv6
- PC2 และ PC4: [[ipv6config /all]] เก็บ IPv6 address, prefix, default gateway
- ping PC2 ↔ PC4 (ไม่ผ่าน) แล้ว tracert ทั้งสองทิศ ดู IPv6 สุดท้ายที่ตอบได้
- ที่ R3: [[show ipv6 interface brief]] แล้วถามตัวเองว่า **IPv6 ของ router ตรงกับ gateway ที่ PC ใช้ไหม** ถ้าไม่ตรง นั่นแหละจุดผิด

## วิธีคิดตอนเจอปัญหาแบบนี้
1. อาการคืออะไร (ping ไม่ได้)
2. tracert ไปตายที่ hop ไหน → ปัญหาอยู่หลัง hop นั้น
3. เข้าไปดูอุปกรณ์ตรงนั้นด้วย show command
4. เทียบกับเอกสาร หาค่าที่ผิด
5. แก้ทีละจุด ทดสอบซ้ำ จดบันทึก

! Packet Tracer มี **Simulation mode** ให้ดูแพ็กเก็ตเดินทีละขั้น ช่วยให้เห็นว่าแพ็กเก็ตหยุดตรงไหน`},

'Lab 13':{file:'ITDS232 Net Lab/Lab 13 - 14.8.1 TCP and UDP Communications.docx',
sum:`
## แลปนี้ดูอะไร
- ใช้ **Simulation mode** ดู PDU ของ HTTP, FTP, DNS, Email เดินทางพร้อมกัน
- **Multiplexing** = หลายแอปใช้สายเดียวกันได้ โดยแยกกันด้วย **port number**
- สีของ PDU ใน event list = คนละโปรโตคอล

## ★ TCP vs UDP
- **TCP**: ต้อง **3-way handshake** (SYN → SYN-ACK → ACK) ก่อนส่งข้อมูล มี sequence/ack number → **เชื่อถือได้**
- **UDP**: ส่งเลย ไม่มี handshake ไม่มี sequence → เร็วแต่ไม่รับประกัน
- HTTP PDU ขึ้นช้าเพราะต้องรอ handshake ของ TCP ให้เสร็จก่อน

## Port ที่เจอในแลป
- HTTP **TCP 80** · FTP **TCP 21** · DNS **UDP 53** · SMTP **TCP 25** · POP3 **TCP 110**
- ฝั่ง client ใช้ port สุ่มเลขสูง (มากกว่า 1023) เป็น source port

## TCP flags
- ช่อง Flags แสดง 6 บิต: URG, ACK, PSH, RST, SYN, FIN · บิตไหนเป็น 1 แปลว่าเปิดอยู่`,
full:`
## แลปนี้ทำอะไร
แลปนี้ไม่ได้ให้ตั้งค่า แต่ให้ "ดู" ว่า TCP กับ UDP ทำงานต่างกันยังไง โดยใช้ **Simulation mode** ของ Packet Tracer ที่ทำให้เห็นแพ็กเก็ต (PDU) เดินทีละขั้น

## Part 1: สร้าง traffic หลายแบบพร้อมกัน
- เริ่มจาก MultiServer พิมพ์ [[ping -n 1 192.168.1.255]] (ping broadcast ครั้งเดียว) เพื่อให้ทุกเครื่องเติม ARP table ไว้ก่อน จะได้ไม่มี ARP มารกตอนดู
- สลับเป็น Simulation mode แล้วสร้าง traffic 4 แบบ
  - HTTP Client เปิด web browser ไปที่ 192.168.1.254
  - FTP Client พิมพ์ [[ftp 192.168.1.254]]
  - DNS Client พิมพ์ [[nslookup multiserver.pt.ptu]]
  - E-mail Client ส่งอีเมลไปที่ user@multiserver.pt.ptu
- กด Capture/Forward ทีละครั้ง จะเห็น PDU จากหลายเครื่องวิ่งผ่าน switch โดยในหนึ่งสายแต่ละทิศมีได้ทีละ PDU

**คำถาม: ข้อมูลหลายแอปใช้สายเดียวกันสลับกันไป เรียกว่าอะไร** → **Multiplexing** ฝั่งรับแยกได้ว่าข้อมูลไหนเป็นของแอปไหนด้วย **port number**

**สีของ PDU ใน event list** → แต่ละสีคือคนละโปรโตคอล (HTTP, DNS, TCP, …)

## Part 2: ดู TCP ทีละขั้นกับ HTTP
@svg tcp | TCP ต้อง handshake 3 ขั้นก่อนส่ง HTTP ส่วน DNS บน UDP ส่งได้ทันที
กรอง event ให้เหลือแค่ HTTP กับ TCP แล้วเปิดเว็บใหม่

**ทำไม PDU ของ HTTP ขึ้นช้า** → เพราะ HTTP วิ่งบน TCP และ TCP ต้องทำ **3-way handshake** ให้เสร็จก่อน
1. Client ส่ง **SYN** (ขอเปิดการเชื่อมต่อ)
2. Server ตอบ **SYN + ACK** (ตกลง และรับทราบ)
3. Client ส่ง **ACK** (รับทราบ)
แล้ว HTTP request จริงถึงจะออกไปได้

**เปิด PDU details ส่วนที่สองจากท้าย** จะเจอหัวข้อ **TCP** และการสื่อสารนี้ **เชื่อถือได้ (reliable)** เพราะ TCP มี
- **Sequence number** ระบุลำดับข้อมูล
- **Acknowledgement number** บอกว่ารับถึงไหนแล้ว ถ้าอะไรหายจะส่งใหม่
- **Source port** ของ client เป็นเลขสุ่มสูง ส่วน **destination port** ของเว็บคือ **80**

**ช่อง Flags** แสดงเป็นบิต 6 ตำแหน่ง (URG, ACK, PSH, RST, SYN, FIN) ตำแหน่งไหนเป็น 1 แปลว่า flag นั้นเปิด เช่น ขั้นแรกของ handshake จะเห็น SYN = 1 ขั้นที่สองเห็นทั้ง SYN และ ACK และตอนปิดการเชื่อมต่อจะเห็น FIN

## FTP, DNS, Email
- **FTP** ใช้ **TCP port 21** สำหรับคำสั่ง → มี handshake เหมือน HTTP
- **DNS** ใช้ **UDP port 53** → ส่ง query ออกไปเลย **ไม่มี handshake** ไม่มี sequence number
- **Email**: ส่งด้วย **SMTP (TCP 25)** รับด้วย **POP3 (TCP 110)**

## ★ สรุปความต่าง TCP vs UDP
- **TCP**: มีการเปิดการเชื่อมต่อก่อน เรียงลำดับ ตรวจว่าครบ ส่งซ้ำได้ → ช้ากว่าแต่ชัวร์ เหมาะกับเว็บ ไฟล์ อีเมล
- **UDP**: ส่งเลย ไม่ตรวจ ไม่ส่งซ้ำ → เร็ว overhead ต่ำ เหมาะกับ DNS, วิดีโอ/เสียงสด

? แลปนี้เชื่อมกับวิชา ITDS231 บท Transport Layer โดยตรง อ่านคู่กันจะเข้าใจขึ้น`},

'Lab 14':{file:'ITDS232 Net Lab/Lab 14 - 16.4.6 Secure Passwords and SSH.docx',
sum:`
## เป้าหมาย
- ทำให้ router (RTA) และ switch (SW1) ปลอดภัยก่อนใช้งาน และเข้าจัดการผ่าน **SSH** ได้

## ★ คำสั่งบน router (ตามลำดับ)
> service password-encryption
> security passwords min-length 10
> enable secret <รหัสแข็งแรง>
> no ip domain-lookup
> ip domain-name CCNA.com
> username <user> secret <password>
> crypto key generate rsa  → 1024
> login block-for 180 attempts 4 within 120
> line vty 0 4 → transport input ssh → login local → exec-timeout 6

## ★ SSH ต้องมี 4 อย่าง
- hostname ที่ไม่ใช่ค่าเริ่มต้น · ip domain-name · RSA key · user ในเครื่อง + [[login local]]

## Switch เพิ่ม
- IP ที่ [[interface vlan 1]] + [[no shutdown]] · [[ip default-gateway 172.16.1.1]]
- ปิดพอร์ตที่ไม่ใช้: [[interface range F0/2-24, G0/2]] → [[shutdown]]
- ทดสอบจาก PC: [[ssh -l <user> 172.16.1.1]]`,
full:`
## ทำไมต้องทำแลปนี้
อุปกรณ์ Cisco ที่เพิ่งแกะกล่องไม่มีรหัสผ่านอะไรเลย ใครเสียบสายก็เข้าได้ และถ้าเปิดให้เข้าทางเครือข่ายด้วย Telnet รหัสผ่านจะวิ่งเป็นข้อความธรรมดาที่ดักอ่านได้ แลปนี้จึงให้ตั้งค่าความปลอดภัยพื้นฐาน และเปลี่ยนการเข้าจัดการจากระยะไกลเป็น **SSH** ซึ่งเข้ารหัสทั้งหมด

ตาราง IP: RTA G0/0 = 172.16.1.1 · PCA = 172.16.1.10 (gateway 172.16.1.1) · SW1 VLAN 1 = 172.16.1.2 (gateway 172.16.1.1)

## ★ ตั้งค่า router ทีละบรรทัด และทำไปทำไม
> RTA(config)# service password-encryption
รหัสผ่านที่ตั้งด้วย [[password]] ปกติเก็บเป็นข้อความธรรมดาใน config คำสั่งนี้ทำให้มันถูกเข้ารหัส (แบบอ่อน) เวลาเปิด config ดูจะไม่เห็นรหัสตรง ๆ

> RTA(config)# security passwords min-length 10
บังคับให้รหัสผ่านที่ตั้ง **หลังจากนี้** ยาวอย่างน้อย 10 ตัว

> RTA(config)# enable secret <รหัส>
รหัสเข้า privileged EXEC (โหมด #) [[secret]] เข้ารหัสแบบ hash ที่แข็งแรงกว่า [[password]]

> RTA(config)# no ip domain-lookup
พิมพ์คำสั่งผิดแล้ว router จะไม่พยายามแปลงเป็นชื่อโดเมน (ไม่ค้างรอ)

> RTA(config)# ip domain-name CCNA.com
SSH ต้องใช้ hostname + domain name ในการตั้งชื่อกุญแจ (ชื่อกุญแจจะเป็น RTA.CCNA.com)

> RTA(config)# username any_user secret any_password
สร้างบัญชีผู้ใช้ในเครื่อง เวลา SSH เข้ามาต้องใส่ user + password นี้

> RTA(config)# crypto key generate rsa   (ตอบ 1024)
สร้างคู่กุญแจ RSA ที่ SSH ใช้เข้ารหัส **ไม่มีกุญแจ = SSH ใช้ไม่ได้**

> RTA(config)# login block-for 180 attempts 4 within 120
กันการเดารหัส: ถ้าล็อกอินพลาด 4 ครั้งภายใน 120 วินาที จะบล็อกการล็อกอินทั้งหมด 180 วินาที

> RTA(config)# line vty 0 4
> RTA(config-line)# transport input ssh
> RTA(config-line)# login local
> RTA(config-line)# exec-timeout 6
vty คือช่องทางเข้าจากระยะไกล (5 ช่อง 0–4) ตั้งให้รับเฉพาะ SSH ใช้ user ในเครื่องในการล็อกอิน และตัดการเชื่อมต่อเมื่อไม่มีการใช้งาน 6 นาที

สุดท้ายบันทึกค่า ([[copy running-config startup-config]] หรือ [[write]])

## ทดสอบ SSH จาก PC
ใน Command Prompt ของ PCA พิมพ์ [[ssh -l <user> 172.16.1.1]] แล้วใส่รหัสผ่าน (ดูวิธีใช้ได้ด้วย [[ssh /?]])

## ★ สรุป: SSH ต้องมีครบ 4 อย่าง
@svg ssh | 4 อย่างที่ SSH ต้องมี
1. hostname ที่ไม่ใช่ "Router"/"Switch"
2. [[ip domain-name]]
3. RSA key จาก [[crypto key generate rsa]]
4. user ในเครื่อง + [[login local]] และ [[transport input ssh]] ที่ line vty
ขาดข้อไหน SSH จะเข้าไม่ได้

## ฝั่ง switch
ทำเหมือน router เกือบทั้งหมด เพิ่มอีก 3 อย่าง
- **ให้ switch มี IP** เพื่อให้ SSH เข้ามาได้: [[interface vlan 1]] → [[ip address 172.16.1.2 255.255.255.0]] → [[no shutdown]]
- **ตั้ง default gateway** เพื่อให้จัดการจากวงอื่นได้: [[ip default-gateway 172.16.1.1]]
- **ปิดพอร์ตที่ไม่ใช้** กันคนแอบเสียบสาย ใช้ [[interface range]] ปิดทีเดียวหลายพอร์ต
> SW1(config)# interface range F0/2-24, G0/2
> SW1(config-if-range)# shutdown

! ใน Packet Tracer รุ่น ISR4321 บางรุ่นไม่รองรับ [[interface range]] ต้องตั้งทีละพอร์ต (จาก troubleshooting reference ของแลป 10)`},

'Lab 15':{file:'ITDS232 Net Lab/Lab 15 - 16.5.1 Secure Network Devices.docx',
sum:`
## แลปนี้คืออะไร
- ไม่มีคำสั่งให้ ให้ **อ่าน requirement แล้วแปลงเป็นคำสั่งเอง** (รวมทุกอย่างจากแลป 10 และ 14)

## ★ Router RTR-A
> no ip domain-lookup
> hostname RTR-A
> security passwords min-length 10
> enable secret @Cons1234!
> line console 0 → password @Cons1234! → login → exec-timeout 7 0
> banner motd # Unauthorized access is prohibited #
> service password-encryption
> username NETadmin secret LogAdmin!9
> ip domain-name security.com
> crypto key generate rsa → 1024
> line vty 0 4 → transport input ssh → login local → exec-timeout 7 0
> login block-for 45 attempts 3 within 100

## Switch SW-1
- ปิดพอร์ตที่ไม่ใช้ทั้งหมด ([[shutdown]])
- [[interface vlan 1]] → [[ip address 192.168.1.254 255.255.255.0]] → [[no shutdown]]
- [[ip default-gateway 192.168.1.1]] (ให้เครื่องจากวง 192.168.2.0 เข้าถึงได้)
- enable secret, SSH, user, vty แบบเดียวกับ router

## Gateway ของเครื่องลูก
- PC, Laptop → 192.168.1.1 · Remote PC → 192.168.2.1`,
full:`
## แลปนี้ต่างจากแลปอื่นยังไง
@svg lab15 | topology ของแลป 15
แลปนี้คือ "ข้อสอบย่อย" ของเรื่องความปลอดภัย ไม่มีคำสั่งเขียนไว้ให้ มีแต่ **รายการ requirement เป็นภาษาอังกฤษ** เราต้องแปลงเป็นคำสั่งเอง ถ้าเข้าใจแลป 10 และ 14 แล้ว แลปนี้คือการเอามาใช้รวมกัน

ตาราง IP: RTR-A G0/0/0 = 192.168.1.1, G0/0/1 = 192.168.2.1 · SW-1 SVI = 192.168.1.254 · PC = 192.168.1.2 · Laptop = 192.168.1.10 · Remote PC = 192.168.2.10

ช่อง gateway ที่ว่างในตาราง: SW-1, PC, Laptop ใช้ **192.168.1.1** · Remote PC ใช้ **192.168.2.1**

## ★ แปล requirement ของ router เป็นคำสั่ง
- "Prevent IOS from attempting to resolve mistyped commands" → [[no ip domain-lookup]]
- "Hostnames that match the table" → [[hostname RTR-A]]
- "Passwords at least 10 characters" → [[security passwords min-length 10]]
- "Console password @Cons1234!" → [[line console 0]] → [[password @Cons1234!]] → [[login]]
- "Console and VTY close after 7 minutes exactly" → [[exec-timeout 7 0]] ทั้งที่ line console และ line vty (เลขหลังคือวินาที ใส่ 0 ให้ "ตรง 7 นาที")
- "Strong encrypted privileged EXEC password" → [[enable secret @Cons1234!]]
- "MOTD banner" → [[banner motd # Unauthorized access is prohibited #]]
- "Password encryption for all passwords" → [[service password-encryption]]
- "User NETadmin with encrypted password LogAdmin!9" → [[username NETadmin secret LogAdmin!9]]
- "Enable SSH, domain security.com, modulus 1024" → [[ip domain-name security.com]] → [[crypto key generate rsa]] (ตอบ 1024)
- "VTY use SSH" → [[line vty 0 4]] → [[transport input ssh]]
- "VTY use the username and password configured" → [[login local]]
- "Block 45 seconds if 3 failed attempts within 100 seconds" → [[login block-for 45 attempts 3 within 100]]

! สังเกตลำดับตัวเลขของ [[login block-for]]: **ระยะเวลาบล็อก** มาก่อน แล้วตามด้วย **จำนวนครั้ง** และ **ช่วงเวลาที่นับ**

## ★ แปล requirement ของ switch
- "All unused ports administratively down" → [[interface range ...]] → [[shutdown]] (หรือทีละพอร์ต)
- "Management interface accepts connections over the network" → [[interface vlan 1]] → [[ip address 192.168.1.254 255.255.255.0]] → [[no shutdown]]
- "Reachable from remote networks" → [[ip default-gateway 192.168.1.1]] ถ้าไม่มีบรรทัดนี้ Remote PC (วง 192.168.2.0) จะ ping switch ไม่ได้ แม้ router จะทำงานปกติ
- "@Cons1234! for privileged EXEC" → [[enable secret @Cons1234!]]
- "SSH as on the router" → [[ip domain-name security.com]] + [[crypto key generate rsa]]
- "User NETadmin" → [[username NETadmin secret LogAdmin!9]]
- "VTY only SSH, only admin account" → [[line vty 0 15]] (switch มี vty 0–15) → [[transport input ssh]] → [[login local]]

## เช็กลิสต์หลังทำเสร็จ
- PC, Laptop, Remote PC ping switch (192.168.1.254) ได้
- SSH เข้า router และ switch ด้วย NETadmin ได้
- [[show running-config]] ต้องไม่เห็นรหัสผ่านเป็นข้อความธรรมดา
- [[show ip interface brief]] บน switch พอร์ตที่ไม่ใช้ต้องเป็น administratively down

? ข้อสอบ Packet Tracer 70 คะแนนน่าจะมีหน้าตาแบบแลปนี้: ให้ requirement แล้วเราตั้งค่าเอง (เดาจากรูปแบบแลป)`}
};
