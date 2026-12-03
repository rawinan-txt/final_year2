window.CONTENT=window.CONTENT||{};
CONTENT['231']={
'N1':{file:'ITDS231/Chapter_4_rev3.pdf',
sum:`
## ★ หน้าที่หลัก 2 อย่างของ Network layer
- **Forwarding** = ย้าย packet จาก input link ไป output link ที่ถูกต้อง **ภายใน router ตัวเดียว** (เหมือนเลี้ยวที่ทางแยก 1 จุด) · อยู่ใน **data plane**
- **Routing** = หาเส้นทางทั้งเส้นจากต้นทางถึงปลายทาง (เหมือนวางแผนการเดินทาง) · ใช้ routing algorithm · อยู่ใน **control plane**
- data plane = **local, per-router** · ระดับ **nanosecond** (hardware) · control plane = **network-wide** · ระดับ **millisecond** (software)

## ★ Control plane 2 แบบ
- **Traditional (per-router)**: routing algorithm อยู่ในทุก router คุยกันเอง · กระจายศูนย์ (decentralized) · เด่นเรื่องเสถียร ทนความเสียหาย
- **SDN**: **remote controller** คำนวณแล้วติดตั้ง forwarding table ลง router · router มีแค่ control agent (CA) · รวมศูนย์ · เด่นเรื่องปรับเส้นทางทันที อัตโนมัติด้วยซอฟต์แวร์

## ★ Service model
- Internet = **best effort**: **ไม่รับประกัน** bandwidth, loss, order, timing
- ATM CBR รับประกันทุกอย่าง · Intserv (RFC 1633) รับประกัน · Diffserv (RFC 2475) "possible/possibly"
- best effort รอดเพราะ: กลไกง่าย ขยายง่าย · bandwidth พอ · มี CDN/datacenter ใกล้ผู้ใช้ · congestion control ของ elastic service`,
full:`
## บทนี้เรียนอะไร
Chapter 4 คือ Network layer ส่วน **data plane**: forwarding, IP (datagram, addressing, NAT, IPv6), generalized forwarding (OpenFlow) และ middlebox (p.3–4) · ส่วน control plane อยู่ Chapter 5

## ★ Network layer ทำอะไร
- ฝั่งส่ง: เอา segment จาก transport ห่อเป็น **datagram** ส่งให้ link layer · ฝั่งรับ: แกะส่ง segment ขึ้น transport (p.5)
- network layer protocol อยู่ใน **ทุกอุปกรณ์**: host และ router
- router ตรวจ header ของทุก IP datagram ที่ผ่าน แล้วย้ายจาก input port ไป output port

@img nc4-6 | forwarding = ผ่านทางแยกเดียว · routing = วางแผนทั้งทริป
**2 หน้าที่หลัก** (p.6)
- **Forwarding**: ย้าย packet จาก input link ของ router ไป output link ที่เหมาะสม
- **Routing**: หาเส้นทางที่ packet จะเดินจากต้นทางถึงปลายทาง ด้วย routing algorithm

## ★ Data plane vs Control plane (p.7, 14–16)
@img nc4-15 | ตารางเทียบ Forwarding กับ Routing
- **Data plane**: ภายในเราเตอร์แต่ละเครื่อง (**local, per-router**) · ตัดสินว่า datagram ที่เข้ามา input port จะออก output port ไหน · ทำงานด้วย **hardware** ระดับ **นาโนวินาที** ให้ทันความเร็วสาย (line rate)
- **Control plane**: ระดับทั้งเครือข่าย (**network-wide**) · ตัดสินเส้นทาง end-to-end · ทำงานด้วย **software/CPU** ระดับ **มิลลิวินาทีถึงวินาที**

@img nc4-16 | Traditional routing เทียบ SDN
- **Traditional routing**: routing algorithm อยู่ในตัว router แต่ละเครื่อง · **decentralized** · จุดแข็ง: **Stability & Fault tolerance** · เหมาะ: เชื่อมข้ามองค์กรที่ไม่พึ่งระบบกลาง
- **SDN (Software-Defined Networking)**: **remote controller** (มักอยู่บน server) คำนวณแล้วติดตั้ง forwarding table ลง router · **centralized orchestration** · จุดแข็ง: **Agility & Automation** · เหมาะ: ดาต้าเซ็นเตอร์ ที่ต้องปรับเส้นทางทันทีและคุมจากจุดเดียว

## ★ Network service model (p.10–12)
| Architecture | Service | Bandwidth | Loss | Order | Timing |
- Internet: **best effort** · none · no · no · no
- ATM Constant Bit Rate: constant rate · yes · yes · yes
- ATM Available Bit Rate: guaranteed min · no · yes · no
- Internet Intserv (RFC 1633): yes · yes · yes · yes
- Internet Diffserv (RFC 2475): possible · possibly · possibly · no

**best effort ไม่รับประกัน** 3 อย่าง: (i) datagram ไปถึงสำเร็จ (ii) เวลาและลำดับ (iii) bandwidth end-to-end

**ทำไม best effort ยังใช้ได้ดี** (p.12)
- กลไกง่าย อินเทอร์เน็ตเลยขยายและแพร่หลายได้
- bandwidth ที่จัดสรรพอ ทำให้ real-time app (voice, video) ใช้ได้ "ดีพอ" เกือบตลอด
- มีสำเนา service แบบกระจาย (datacenter, CDN) วางใกล้ผู้ใช้
- congestion control ของ service แบบ elastic ช่วย
! ข้อสอบชอบถามว่า Internet รับประกันอะไรบ้าง: คำตอบคือ **ไม่รับประกันอะไรเลย** (best effort)`},

'N2':{file:'ITDS231/Chapter_4_rev3.pdf',
sum:`
## ★ IP datagram header (IPv4)
- ver · header length · **type of service** (diffserv 0:5, **ECN** 6:7) · total length (สูงสุด **64K** byte ปกติ ≤1500)
- **16-bit identifier** · **flags** · **fragment offset** (13 bit) → ใช้หั่น/ประกอบ
- **TTL** (ลดทีละ 1 ทุก router) · **upper layer protocol** · header checksum
- source IP 32 bit · dest IP 32 bit · options
- overhead: TCP 20 + IP 20 = **40 byte**

## ★ TTL vs Protocol field
- **TTL**: อายุ packet กัน routing loop · บอกจำนวน hop ที่เหลือ · ค่าเริ่ม **64** (Linux/Mac), **128** (Windows) · ลดลง 1 ทุก router
- **Protocol**: บอกว่า payload เป็นโปรโตคอลไหน (demultiplexing) · **1 ICMP · 2 IGMP · 6 TCP · 17 UDP · 47 GRE · 89 OSPF** (IANA) · ไม่เปลี่ยนตลอดทาง

## ★ Fragmentation (คำนวณ)
- MTU = ขนาด frame ใหญ่สุดของ link · datagram ใหญ่กว่า MTU ต้องหั่น · **ประกอบคืนที่ปลายทางเท่านั้น**
- data ต่อชิ้น = MTU − 20 แล้ว**ปัดลงให้หาร 8 ลงตัว**
- **offset = byte เริ่ม ÷ 8** · **MF=1** ยังมีชิ้นต่อ · MF=0 ชิ้นสุดท้าย · **DF=1** ห้ามหั่น (ใหญ่เกิน → drop + ICMP)
- ทุกชิ้นใช้ **ID เดียวกัน** · total length = data + 20`,
full:`
## ★ IP datagram format (p.19)
@img nc4-19 | โครง header ของ IPv4 (32 bit ต่อแถว)
- **ver**: IP version number
- **head. len**: ความยาว header (byte)
- **type of service**: diffserv (bit 0:5) และ **ECN** (bit 6:7)
- **total length**: ความยาว datagram ทั้งหมด (byte) · สูงสุด **64K byte** · ปกติ **1500 byte หรือน้อยกว่า**
- **16-bit identifier, flgs, fragment offset**: ใช้ fragmentation/reassembly
- **TTL**: จำนวน hop ที่เหลือ (ลดลงทุก router)
- **upper layer**: โปรโตคอลชั้นบน เช่น TCP หรือ UDP
- **header checksum**
- **source / destination IP address**: อย่างละ 32 bit
- **options** (ถ้ามี) เช่น timestamp, record route
- overhead: TCP 20 byte + IP 20 byte = **40 byte** + overhead ของ app

## ★ ฟิลด์ที่ใช้หั่น packet (p.20)
- **Identification (IP ID) 16 bit**: เหมือน "บัตรคิว" ของ packet ต้นฉบับ · ทุก fragment ของ packet เดียวกันมี **ID เท่ากัน** ปลายทางใช้จับกลุ่ม
- **Flags 3 bit** (ใช้จริง 2):
  - **DF (Don't Fragment)**: 1 = ห้ามหั่นเด็ดขาด ถ้าใหญ่เกิน MTU router จะ **drop แล้วส่ง ICMP error กลับ** · 0 = ยอมให้หั่น
  - **MF (More Fragments)**: 1 = ยังมีชิ้นตามมา · 0 = ชิ้นสุดท้าย (หรือไม่เคยถูกหั่น)
- **Fragment Offset 13 bit**: ตำแหน่งของชิ้นในต้นฉบับ · เพราะมีแค่ 13 bit แต่ IP ใหญ่ได้ 65,535 byte จึง**นับเป็นหน่วย 8 byte** → offset ต้องหาร 8 ลงตัว
- ปลายทางประกอบ: ดู ID จับกลุ่ม → ดู offset เรียงลำดับ → ได้ชิ้น MF=0 แปลว่าครบ ส่งต่อให้ TCP/UDP

## ★ ตัวอย่างคำนวณ 1: data 4,000 byte, MTU 1,500 (p.21, 88)
@img nc4-21 | หั่น 4000 byte ผ่าน MTU 1500 ได้ 3 ชิ้น
- data ต่อชิ้น = 1500 − 20 = **1480** (หาร 8 ลงตัว = 185)
- ชิ้น 1: byte 0–1479 · length 1500 · **offset 0** · MF 1
- ชิ้น 2: byte 1480–2959 · length 1500 · **offset 185** · MF 1
- ชิ้น 3: byte 2960–3999 (1040 byte) · length 1060 · **offset 370** · MF 0

## ★ ตัวอย่างคำนวณ 2: data 3,200 byte, MTU 1,000, ID 8888 (p.22)
@img nc4-22 | ขั้นตอนเต็มของโจทย์ MTU 1000
- **ขั้น 1** max data = 1000 − 20 = 980 · 980/8 = 122.5 **ไม่ลงตัว** → ปัดลง 122 × 8 = **976**
- ชิ้น 1: data 976 (byte 0–975) · total 996 · MF 1 · offset 0
- ชิ้น 2: data 976 (976–1951) · total 996 · MF 1 · offset 976/8 = **122**
- ชิ้น 3: data 976 (1952–2927) · total 996 · MF 1 · offset **244**
- ชิ้น 4: data 3200 − 976×3 = **272** (2928–3199) · total 292 · MF 0 · offset 2928/8 = **366**
- ตอบ: **4 ชิ้น** ทุกชิ้น ID = 8888
! สูตรเร็ว: data/ชิ้น = floor((MTU−20)/8)×8 · จำนวนชิ้น = ceil(data/ที่ได้) · offset ชิ้นที่ k = (k−1)×(data/ชิ้น)/8 · ห้ามลืม +20 ตอนบอก total length

## ★ Protocol number (IANA) (p.23)
- **ICMP 1** (ping, tracert) · **IGMP 2** (multicast, IPTV) · **TCP 6** (เว็บ, โหลดไฟล์, อีเมล) · **UDP 17** (YouTube, คอลไลน์, เกม, DNS) · **GRE 47** (VPN tunnel) · **OSPF 89** (routing ใน ISP/องค์กร)

## ★ TTL เทียบ Protocol field (p.24)
- หน้าที่: TTL = อายุ packet กันวนไม่รู้จบ (routing loop) · Protocol = บอกโปรโตคอล layer 4 ที่รอรับ (demultiplexing)
- ตัวเลขบอก: TTL = จำนวน hop ที่ยังไปได้ · Protocol = ชนิดข้อมูลใน payload
- ค่าที่เจอ: TTL **64 (Linux/Mac), 128 (Windows)** · Protocol 1, 6, 17
- การเปลี่ยน: TTL **ลดลงทีละ 1 ทุก router** · Protocol **คงที่ตลอดทาง**
- ตำแหน่ง: แถวที่ 3 ของ header · TTL bit 0–7 · Protocol bit 8–15 (อยู่ติดกัน)`},

'N3':{file:'ITDS231/Chapter_4_rev3.pdf',
sum:`
## ★ ชนิด IP
- **Public**: ISP ออกให้ ใช้ออกอินเทอร์เน็ต ห้ามซ้ำทั้งโลก · **Private** (RFC 1918 โดย IETF): ใช้ใน LAN ซ้ำข้ามบ้านได้
- Private range: **10.0.0.0–10.255.255.255** · **172.16.0.0–172.31.255.255** · **192.168.0.0–192.168.255.255**
- **Static** = กำหนดเอง ไม่เปลี่ยน (server, printer, CCTV) · **Dynamic** = DHCP แจก (มือถือ โน้ตบุ๊ก)

## ★ Class (แบบเก่า)
- A 1–127 /8 (~16.7 ล้าน host) · B 128–191 /16 (65,534) · C 192–223 /24 (254) · D 224–239 multicast · E 240–255 วิจัย
- **127.0.0.1 = loopback** (localhost)

## ★ Subnetting (คำนวณ)
- **IP ทั้งหมด = 2^(32−prefix)** · **ใช้ได้จริง = ทั้งหมด − 2** (หัก network + broadcast)
- block size = 256 − ค่า mask ในช่องสุดท้าย · network address หาร block ลงตัว · broadcast = ก่อน network ถัดไป 1
- /24 255.255.255.0 256/254 · /25 .128 128/126 · /26 .192 64/62 · /27 .224 32/30 · /28 .240 16/14 · /30 .252 4/2 (router–router)
- เลือก prefix: ต้องการ n เครื่อง → หา 2^h ≥ n+2 → prefix = 32 − h
- **VLSM** = แบ่งวงขนาดต่างกันตามจำนวนเครื่อง · **เรียงจากใหญ่ไปเล็ก**

## ★ CIDR
- **Classless InterDomain Routing** · a.b.c.d/x · x = จำนวน bit ส่วน network · แก้ปัญหา class ตายตัวที่เปลือง IP
- subnet = interface ที่คุยกันได้โดยไม่ผ่าน router · ส่วน subnet = bit บนเหมือนกัน`,
full:`
## ★ ประเภทของ IP (p.25)
- **Public IP**: ออกโดย ISP · ใช้เชื่อมต่อออกอินเทอร์เน็ต · **ต้องไม่ซ้ำกันเลยทั้งโลก**
- **Private IP**: ใช้ภายในเครือข่ายส่วนตัว (บ้าน ออฟฟิศ LAN) · ใช้ซ้ำกันคนละบ้านได้
- **Static IP**: กำหนดแบบเจาะจง ไม่เปลี่ยน · เหมาะกับ server, printer, กล้องวงจรปิดที่ต้องเข้าถึงตลอด
- **Dynamic IP**: DHCP server แจกให้อัตโนมัติตอนเชื่อมต่อ · เหมาะกับมือถือ โน้ตบุ๊ก

## ★ Private range (RFC 1918 โดย IETF) และ Class (p.26)
- 10.0.0.0 – 10.255.255.255 (10/8) · 172.16.0.0 – 172.31.255.255 (172.16/12) · 192.168.0.0 – 192.168.255.255 (192.168/16)
- **Class A**: 1.0.0.0–127.255.255.255 · mask 255.0.0.0 (/8) · network 8 : host 24 bit · ~16.7 ล้านเครื่อง · องค์กรใหญ่มาก ISP
- **Class B**: 128.0.0.0–191.255.255.255 · /16 · 16:16 · 65,534 เครื่อง · บริษัทกลาง-ใหญ่ มหาวิทยาลัย
- **Class C**: 192.0.0.0–223.255.255.255 · /24 · 24:8 · 254 เครื่อง · บ้าน SME
- **Class D**: 224.0.0.0–239.255.255.255 · **Multicast** (IPTV, routing protocol)
- **Class E**: 240.0.0.0–255.255.255.255 · สงวนไว้**วิจัยและทดลอง**
- **127.x.x.x** ถูกเว้นไว้ · **127.0.0.1 = Loopback (localhost)** ทดสอบเครือข่ายในเครื่องตัวเอง

## ★ หลัก Subnetting (p.27)
แต่ละวงมี 4 ค่าสำคัญ: **Network address** (IP แรก เป็นชื่อวง ห้ามแจก) · **First usable** · **Last usable** · **Broadcast** (IP สุดท้าย ส่งหาทุกเครื่องในวง ห้ามแจก)
- **จำนวน IP ทั้งหมดในวง = 2^(32 − prefix)**
- **IP ที่ใช้ได้จริง = ทั้งหมด − 2**
- กฎ 3 ข้อ: (1) network address **หาร block size ลงตัว** เช่น .0 .64 .128 .192 (2) broadcast = **เลขก่อน network ของวงถัดไป 1 เลข** เช่น ก่อน .64 คือ .63 (3) usable = ตัวเลขระหว่างสองค่านี้

## ★ CIDR (p.28–29, 43)
- เมื่อก่อนแบ่ง class ตายตัว (classful) เปลือง IP มาก: ต้องการ 300 เครื่อง C ได้แค่ 254 ต้องไปขอ B ได้ 65,534 เสีย IP ฟรีกว่า 65,000
- **CIDR (Classless InterDomain Routing, อ่าน "ไซเดอร์")** ตัดแบ่งขนาดวงได้อิสระ · รูปแบบ **a.b.c.d/x** โดย x = จำนวน bit ของส่วน subnet
- เลขหลัง / = จำนวน bit จากซ้ายที่เป็น network (เลข 1) · ที่เหลือเป็น host (เลข 0)
@img nc4-28 | ตาราง prefix, mask, จำนวน IP
- /24 = 11111111.11111111.11111111.00000000 = 255.255.255.0 · host 8 bit · 2^8 = 256
- /27 = ...11100000 = 255.255.255.224 · host 5 bit · 2^5 = 32
- ตาราง: /24 256/254 (LAN ทั่วไป) · /25 128/126 · /26 64/62 · /27 32/30 (20–30 เครื่อง) · /30 4/2 (**router ถึง router, point-to-point**)

## ★ ตัวอย่างคำนวณ (p.30–33)
**192.168.10.0/26**: host 6 bit → 64 IP · mask 256 − 64 = 192 → **255.255.255.192** · network .0 · usable .1–.62 (62 เครื่อง) · broadcast .63 · วงถัดไปเริ่ม .64 (.65–.126, broadcast .127)

**ต้องการ 50 เครื่อง จาก 172.16.0.0/24**: 50 + 2 = 52 → 2^5 = 32 ไม่พอ, 2^6 = 64 พอ → **/26** · usable 172.16.0.1–.62 · broadcast .63

**10.10.15.110/28 อยู่วงไหน**: block 16 → 16×6 = 96, 16×7 = 112 → วง **.96–.111** · network **10.10.15.96** · broadcast **10.10.15.111** · usable .97–.110
! สูตรหาวงของ IP ใดก็ได้: network = floor(เลขช่องสุดท้าย ÷ block) × block · broadcast = network + block − 1

## ★ VLSM (p.34–36)
**VLSM (Variable Length Subnet Mask)** แบ่งวงย่อยขนาดไม่เท่ากันตามความต้องการจริง ประหยัด IP · **จัดจากวงใหญ่ไปเล็ก**
@img nc4-36 | สรุปการแบ่ง 192.168.1.0/24 ให้ 4 แผนก
ตัวอย่าง 192.168.1.0/24:
- Sales 100 เครื่อง: 102 → 128 → **/25** (255.255.255.128) · 192.168.1.0 · usable .1–.126 · bc .127
- IT 50: 52 → 64 → **/26** (.192) · .128 · usable .129–.190 · bc .191
- HR 20: 22 → 32 → **/27** (.224) · .192 · usable .193–.222 · bc .223
- Router link 2: 4 → **/30** (.252) · .224 · usable .225–.226 · bc .227
- เหลือ .228–.255 อีก 28 หมายเลขไว้ขยาย

## ★ IP address และ subnet (p.37–42)
- IP address = ตัวระบุ **32 bit** ของแต่ละ **interface** ของ host/router (ไม่ใช่ของเครื่อง) · router มีหลาย interface · host มักมี 1–2 (Ethernet, WiFi)
- dotted-decimal: 223.1.1.1 = 11011111 00000001 00000001 00000001
- **subnet** = interface ที่ไปถึงกันได้**โดยไม่ผ่าน router** (คุยผ่าน switch หรือ WiFi ได้ตรง) · ส่วน subnet = high-order bit เหมือนกัน · ส่วน host = bit ที่เหลือ
- วิธีหา subnet: ถอด interface ออกจาก host/router ให้เป็น "เกาะ" แต่ละเกาะคือ 1 subnet · link ระหว่าง router 2 ตัวก็เป็น subnet ด้วย`},

'N4':{file:'ITDS231/Chapter_4_rev3.pdf',
sum:`
## ★ DHCP (Dynamic Host Configuration Protocol)
- host ได้ IP อัตโนมัติตอนต่อเครือข่าย · **plug-and-play** · ต่ออายุ lease ได้ · ใช้ IP ซ้ำได้ (ถือไว้แค่ตอนต่ออยู่) · รองรับผู้ใช้เคลื่อนที่
- 4 ขั้น **DORA**: **Discover → Offer → Request → ACK** (ส่งแบบ broadcast)
- client ใช้ port **68** server port **67** · discover src 0.0.0.0 dest **255.255.255.255**
- ให้มากกว่า IP: **default gateway (first-hop router)**, **DNS server**, **subnet mask**
- DHCP อยู่บน **UDP** ใน IP ใน Ethernet (frame broadcast FF:FF:FF:FF:FF:FF)

## ★ NAT (Network Address Translation)
- ทุกเครื่องใน LAN ใช้ **IP public เดียว** ต่อโลกภายนอก · ข้างในใช้ private
- ออก: เปลี่ยน (src IP, port) เป็น (NAT IP, port ใหม่) แล้วจดใน **NAT translation table** · เข้า: แปลงกลับตามตาราง
- ข้อดี: ขอ IP จาก ISP แค่ 1 · เปลี่ยน IP ข้างในได้ไม่ต้องบอกใคร · เปลี่ยน ISP ได้ · **ปลอดภัย** (ข้างนอกเข้าถึงตรงไม่ได้)
- ข้อถกเถียง: router ควรทำแค่ layer 3 · ปัญหา IP ควรแก้ด้วย IPv6 · **ละเมิด end-to-end** · NAT traversal

## ★ IPv6
- เหตุผล: IPv4 32 bit จะหมด · header **40 byte คงที่** forward เร็ว · รองรับ "flow"
- IP **128 bit** · มี priority, **flow label**, payload len, next hdr, hop limit
- **ตัดออกจาก IPv4**: **ไม่มี checksum · ไม่มี fragmentation · ไม่มี options**
- เปลี่ยนผ่านด้วย **tunneling** = ใส่ IPv6 datagram เป็น payload ใน IPv4 ("packet in packet")
- Google ~40% ใช้ IPv6 (2023) · ใช้เวลา deploy 25 ปีแล้ว`,
full:`
## ★ host ได้ IP มาจากไหน (p.44)
- กำหนดเองใน config (hard-coded) เช่น /etc/rc.config ใน UNIX
- **DHCP**: ขอจาก server แบบอัตโนมัติ "plug-and-play"

## ★ DHCP (p.45–50)
**เป้าหมาย**: host ได้ IP อัตโนมัติตอน "join" เครือข่าย · ต่ออายุ lease ได้ · ใช้ IP ซ้ำได้ (ถือไว้แค่ตอนต่ออยู่) · รองรับผู้ใช้มือถือที่เข้า-ออกเครือข่าย

@img nc4-47 | DORA 4 ขั้น พร้อม IP และ port ของแต่ละข้อความ
- **1 DHCP discover** (host broadcast): src 0.0.0.0:68 → dest 255.255.255.255:67 · yiaddr 0.0.0.0 · "มี DHCP server ไหม" (optional)
- **2 DHCP offer** (server): src 223.1.2.5:67 → 255.255.255.255:68 · yiaddr 223.1.2.4 · lifetime 3600 วินาที (optional)
- **3 DHCP request** (host): "ขอใช้ IP นี้" · src 0.0.0.0
- **4 DHCP ACK** (server): "ได้ IP นี้แล้ว"
- ขั้น 1–2 ข้ามได้ถ้า client จำ IP เก่าและอยากใช้ต่อ [RFC 2131]
- DHCP server มักอยู่ใน router ดูแลทุก subnet ที่ router ต่อ

**DHCP ให้มากกว่า IP** (p.48): address ของ **first-hop router** (default gateway) · ชื่อและ IP ของ **DNS server** · **network mask** (ใช้ดูว่าเป้าหมายอยู่ใน LAN เดียวกันหรือนอกวง)

**ตัวอย่าง encapsulation** (p.49–50): DHCP request ห่อใน **UDP** → IP → Ethernet · frame broadcast ไป dest **FFFFFFFFFFFF** · router ที่มี DHCP server รับแล้ว demux ขึ้นไปถึง DHCP · ACK ตอบกลับพร้อม IP, gateway, DNS

## ★ NAT (p.52–56)
@img nc4-55 | NAT translation table: 10.0.0.1:3345 ↔ 138.76.29.7:5001
- อุปกรณ์ใน LAN ทุกตัวใช้ **IPv4 address เดียว** เมื่อมองจากข้างนอก · datagram ที่ออกไปมี src IP เดียวกัน (138.76.29.7) แต่ **port ต่างกัน**
- ข้างในใช้ private (10/8, 172.16/12, 192.168/16) ใช้ได้แค่ใน LAN

**การทำงาน** (p.54–55)
- **ขาออก**: แทน (src IP, port) ด้วย (NAT IP, port ใหม่) เช่น 10.0.0.1:3345 → 138.76.29.7:5001
- **จำ** ทุกคู่การแปลงไว้ใน **NAT translation table**
- **ขาเข้า**: reply มาที่ 138.76.29.7:5001 → แปลงกลับเป็น 10.0.0.1:3345 ตามตาราง

**ข้อดี** (p.53): ใช้ IP จาก ISP แค่ 1 · เปลี่ยน IP เครื่องข้างในได้โดยไม่ต้องบอกข้างนอก · เปลี่ยน ISP ได้โดยไม่ต้องเปลี่ยน IP ข้างใน · **security**: เครื่องข้างในข้างนอกมองไม่เห็นและเข้าถึงตรงไม่ได้

**ข้อถกเถียง** (p.56): router ควรประมวลผลแค่ถึง layer 3 · การขาด IP ควรแก้ด้วย IPv6 · **ละเมิด end-to-end argument** (อุปกรณ์ network layer ไปแก้ port) · NAT traversal: client ข้างนอกจะต่อ server หลัง NAT ยังไง
- แต่ NAT ยังอยู่ต่อ: ใช้มากในบ้าน องค์กร และเครือข่าย 4G/5G

## ★ IPv6 (p.57–64)
**แรงจูงใจ**: IPv4 32 bit จะถูกแจกหมด · header **40 byte คงที่** ทำให้ประมวลผล/forward เร็ว · รองรับการปฏิบัติต่อ "flow" ต่างกัน
@img nc4-58 | header IPv6
- **priority**: ลำดับความสำคัญของ datagram ใน flow · **flow label**: ระบุ datagram ใน flow เดียวกัน · payload len · **next hdr** · **hop limit** (แทน TTL) · source / dest **128 bit**
- **สิ่งที่หายไปเมื่อเทียบ IPv4**: **ไม่มี checksum** (ให้ router เร็วขึ้น) · **ไม่มี fragmentation/reassembly** · **ไม่มี options** (ย้ายไปเป็น next-header)

**เปลี่ยนจาก IPv4 เป็น IPv6** (p.59–62)
- อัปเกรด router พร้อมกันทั้งโลกไม่ได้ (ไม่มี "flag day")
- **Tunneling**: ใส่ IPv6 datagram เป็น **payload ใน IPv4 datagram** เวลาผ่าน router ที่เป็น IPv4 ("packet within a packet") · ใช้มากใน 4G/5G ด้วย
@img nc4-62 | B กับ E เป็นปลาย tunnel: ระหว่าง B–E ห่อ IPv6 ใน IPv4 (src B dest E) ข้างในยังเป็น src A dest F
- **การใช้งาน**: Google ราว 40% ของ client ใช้ IPv6 (2023) · NIST: 1/3 ของโดเมนรัฐบาลสหรัฐรองรับ IPv6 · ใช้เวลามากกว่า 25 ปีแล้วยังไม่จบ`},

'N5':{file:'ITDS231/Chapter_4_rev3.pdf',
sum:`
## ★ Generalized forwarding: match + action
- router มี **forwarding table (flow table)** · แบบเดิม destination-based (ดูแค่ dest IP) · แบบ generalized ดู**หลาย header field** ได้ (link, network, transport)
- flow table entry: **match** (pattern) · **action** (drop, forward, modify, ส่งให้ controller) · **priority** (แก้ pattern ทับกัน) · **counters** (#byte, #packet)
- * = wildcard

## ★ OpenFlow
- match ได้: ingress port, MAC src/dst, Eth type, VLAN ID/pri, IP src/dst, IP proto, ToS, TCP/UDP port
- action: forward ไป port · drop · แก้ header · ส่งให้ controller
- ตัวอย่าง: dest 51.6.0.8 → port 6 · TCP port **22** → drop (firewall บล็อก ssh) · src 128.119.1.1 → drop
- รวมอุปกรณ์หลายแบบ: **Router** (longest prefix → forward) · **Switch** (dest MAC → forward/flood) · **Firewall** (IP+port → permit/deny) · **NAT** (IP+port → rewrite)

## ★ Middlebox (RFC 3234)
- กล่องกลางทางที่ทำหน้าที่**นอกเหนือ** router ปกติ: **firewall, IDS, NAT, load balancer, cache/CDN**
- แนวโน้ม: จาก hardware ปิด → whitebox + open API · SDN · **NFV** (network functions virtualization)

## ★ Internet architecture
- **IP hourglass**: IP คือ "**thin waist**" มีโปรโตคอลเดียวตรงกลาง ทุกอุปกรณ์ต้องมี
- RFC 1958: เป้าหมาย connectivity · เครื่องมือ IP · **ความฉลาดอยู่ที่ขอบ (end-to-end)**
- **End-to-end argument** (Saltzer, Reed, Clark 1981): บางฟังก์ชันทำได้ถูกต้องเต็มที่เฉพาะที่ปลายทาง`,
full:`
## ★ Match plus action (p.66–68)
- router ทุกตัวมี **forwarding table (flow table)** · หลัก "match + action": ดู bit ใน packet ที่เข้ามา แล้วทำ action
- **destination-based forwarding**: forward ตาม dest IP อย่างเดียว
- **generalized forwarding**: header หลาย field ตัดสิน action ได้ · action ได้หลายแบบ: drop, copy, modify, log
- **flow**: กำหนดด้วยค่า header field (link, network, transport)
- flow table มี: **match** (pattern ค่า header) · **actions** (drop, forward, modify, ส่งให้ controller) · **priority** (แก้กรณี pattern ทับกัน) · **counters** (#byte, #packet)
- ตัวอย่าง (p.68): src=*, dest=3.4.*.* → forward(2) · src=1.2.*.* → drop · src=10.1.2.3 → send to controller (* = wildcard)

## ★ OpenFlow (p.69–75)
@img nc4-69 | flow table entry: Match / Action / Stats และ field ที่ match ได้
- **Action**: 1 forward ไป port · 2 drop · 3 แก้ field ใน header · 4 encapsulate แล้วส่งให้ controller
- **Stats**: packet + byte counters
- **field ที่ match ได้**: ingress port · src/dst MAC · Eth type · VLAN ID · VLAN pri (link layer) · IP src/dst · IP proto · IP ToS (network layer) · TCP/UDP src/dst port (transport layer)

**ตัวอย่าง** (p.70–71)
- dest IP 51.6.0.8 → **port6** (destination-based forwarding)
- TCP dst port **22** → **drop** = firewall บล็อก ssh
- src IP 128.119.1.1 → **drop** = บล็อกเครื่องนั้น
- dst MAC 22:A7:23:11:E1:02 → **port3** (layer 2 forwarding)

**OpenFlow abstraction** รวมอุปกรณ์หลายแบบไว้ใต้ match+action (p.72)
- **Router**: match = longest destination IP prefix · action = forward out a link
- **Switch**: match = dest MAC · action = forward หรือ **flood**
- **Firewall**: match = IP + TCP/UDP port · action = **permit หรือ deny**
- **NAT**: match = IP + port · action = **rewrite** address และ port

**ตัวอย่างทั้งเครือข่าย** (p.73–74): ตั้งตารางใน s1, s2, s3 ให้ traffic จาก h5, h6 (10.3.*.*) ไป h3/h4 (10.2.*.*) ผ่าน s1 แล้วไป s2

**สรุป** (p.75): match ได้หลาย field ทุก layer · action: drop, forward, modify, ส่ง controller · "program" พฤติกรรมทั้งเครือข่ายได้ · เป็น network programmability แบบง่าย · ต่อยอดเป็น **P4**

## ★ Middleboxes (p.76–78)
- **Middlebox (RFC 3234)**: กล่องกลางทางระหว่าง host ต้นทางกับปลายทางที่ทำหน้าที่**นอกเหนือจาก router มาตรฐาน**
- มีอยู่ทุกที่: **firewall, IDS** (องค์กร ISP) · **NAT** (บ้าน มือถือ) · **load balancer** (องค์กร datacenter) · **cache** (CDN) · application-specific
- แนวโน้ม: เริ่มจาก hardware ปิด (proprietary) → **whitebox** ที่มี open API · action ตั้งโปรแกรมได้ผ่าน match+action · นวัตกรรมย้ายไปอยู่ใน software · **SDN** คุมแบบรวมศูนย์ · **NFV (network functions virtualization)** ให้บริการแบบโปรแกรมได้บน whitebox

## ★ Internet architecture (p.80–85)
- **IP hourglass**: ชั้นบนมีหลายโปรโตคอล (HTTP, SMTP, QUIC, TCP, UDP) ชั้นล่างก็หลายแบบ (Ethernet, WiFi, Bluetooth, fiber) แต่ตรงกลางมี **IP ตัวเดียว** = "**thin waist**" ที่อุปกรณ์หลายพันล้านเครื่องต้องมี
- "วัยกลางคน": มี middlebox (cache, firewall) ทำงานในเครือข่ายเพิ่มเข้ามา
- **RFC 1958**: เป้าหมายคือ **connectivity** · เครื่องมือคือ **IP** · **ความฉลาดอยู่ที่ end-to-end** ไม่ได้ซ่อนในเครือข่าย · 3 ความเชื่อหลัก: simple connectivity · IP narrow waist · ความซับซ้อนอยู่ที่ขอบ
- **End-to-end argument** (Saltzer, Reed, Clark 1981): ฟังก์ชันบางอย่าง (เช่น reliable transfer, congestion) ทำได้ทั้งในเครือข่าย (hop-by-hop) หรือที่ขอบ แต่จะทำได้**ครบและถูกต้องเฉพาะเมื่อมี application ที่ปลายทางช่วย**
- ความฉลาดอยู่ไหน: โทรศัพท์ยุค 20 = อยู่ใน switch · Internet ก่อน 2005 = อยู่ที่ขอบ · หลัง 2005 = อุปกรณ์เครือข่ายตั้งโปรแกรมได้ + infrastructure ใหญ่ที่ขอบ`},

'N6':{file:'ITDS231/Chapter_5_rev3.pdf',
sum:`
## ★ ทำให้ routing scale ได้
- ปัญหา: ปลายทางหลายพันล้าน เก็บในตารางไม่ได้ · แต่ละเครือข่ายอยากคุมเอง (administrative autonomy)
- แก้: รวม router เป็น **Autonomous System (AS)** หรือ domain
- **intra-AS (intra-domain)**: routing ใน AS เดียว · ทุก router ใน AS ต้องใช้โปรโตคอลเดียวกัน · คนละ AS ใช้ต่างกันได้
- **inter-AS (inter-domain)**: routing ระหว่าง AS · ทำโดย **gateway router** ที่ขอบ AS
- forwarding table ตั้งจากทั้ง intra (ปลายทางใน AS) และ inter (ปลายทางนอก AS)

## ★ Intra-AS protocols
- **RIP** (RFC 1723): distance vector แลกทุก **30 วินาที** · ไม่ค่อยใช้แล้ว
- **EIGRP**: DV · เคยเป็นของ Cisco เปิดปี 2013 (RFC 7868)
- **OSPF** (RFC 2328): **link-state** · "open" = เปิดสาธารณะ · flood LSA **ตรงบน IP** (ไม่ใช้ TCP/UDP) · ทุก router มี topology เต็ม ใช้ **Dijkstra** · ข้อความ **authenticated** · **IS-IS** คล้าย OSPF (มาตรฐาน ISO)
- **Hierarchical OSPF**: 2 ชั้น local area + **backbone** · area border router · backbone router · boundary router (ต่อ AS อื่น)

## ★ BGP (Border Gateway Protocol)
- โปรโตคอล inter-domain มาตรฐาน · "**กาวที่ยึดอินเทอร์เน็ต**" · **path vector**
- **eBGP** = รับ reachability จาก AS ข้างเคียง · **iBGP** = กระจายใน AS · gateway router รันทั้งคู่
- คุยผ่าน **TCP** (semi-permanent) · ข้อความ: **OPEN, UPDATE, KEEPALIVE, NOTIFICATION**
- route = prefix + attributes: **AS-PATH** (AS ที่ผ่านมา) · **NEXT-HOP** (router ที่ไป AS ถัดไป)
- **policy-based**: import policy รับ/ปฏิเสธ path
- เลือก route: 1 **local preference** 2 **AS-PATH สั้นสุด** 3 **NEXT-HOP ใกล้สุด (hot potato)** 4 อื่น ๆ
- **Hot potato**: เลือก gateway ที่ intra-domain cost ต่ำสุด ไม่สน inter-domain cost
- intra เน้น **performance** · inter **policy มาก่อน performance**`,
full:`
## บทนี้เรียนอะไร
Chapter 5 Network layer ส่วน **control plane**: routing ภายใน ISP (OSPF), ระหว่าง ISP (BGP), SDN control plane, ICMP และ network management (SNMP) (p.11–12)
@img nc5-10 | แผนที่โปรโตคอล: OSPF (ใน AS) · BGP (ระหว่าง AS) · OpenFlow/ODL/ONOS (SDN) · ICMP/SNMP (จัดการเครือข่าย)

## ★ Routing protocol (p.17)
- เป้าหมาย: หาเส้นทาง "ดี" จากต้นทางถึงปลายทางผ่าน router หลายตัว · path = ลำดับ router ที่ packet ผ่าน
- "ดี" = **least cost, fastest, least congested** · routing เป็นปัญหา "top-10" ของ networking

## ★ Scalable routing และ AS (p.19–22)
@img nc5-8 | Autonomous System มี gateway router อยู่ที่ขอบ
- routing แบบอุดมคติ (router เหมือนกันหมด เครือข่ายแบน) ใช้จริงไม่ได้เพราะ:
- **scale**: ปลายทางหลายพันล้าน เก็บทั้งหมดในตารางไม่ได้ แลกตารางกันจะท่วม link
- **administrative autonomy**: Internet คือเครือข่ายของเครือข่าย แต่ละ admin อยากคุม routing ในเครือข่ายตัวเอง
- วิธีแก้: รวม router เป็นภูมิภาคเรียก **autonomous systems (AS)** หรือ **domains**
@img nc5-9 | intra-AS เทียบ inter-AS
- **intra-AS (intra-domain)**: routing ระหว่าง router ใน AS เดียวกัน · **router ทุกตัวใน AS ต้องรันโปรโตคอล intra-domain เดียวกัน** · AS ต่างกันใช้ต่างกันได้ · **gateway router** อยู่ที่ขอบ AS มี link ไป router ของ AS อื่น
- **inter-AS (inter-domain)**: routing ระหว่าง AS · gateway ทำทั้ง inter และ intra
- forwarding table ตั้งโดยทั้งสองแบบ: intra กำหนดปลายทางใน AS · inter + intra กำหนดปลายทางนอก AS
- router ใน AS1 ได้ datagram ไปนอก AS1: inter-domain routing ต้อง (1) รู้ว่าปลายทางไหนไปผ่าน AS2 ไหนผ่าน AS3 (2) กระจายข้อมูลนี้ให้ทุก router ใน AS1

## ★ Intra-AS routing (p.23)
- **RIP (Routing Information Protocol)** [RFC 1723]: distance vector คลาสสิก · แลก DV ทุก **30 วินาที** · ไม่ค่อยใช้แล้ว
- **EIGRP (Enhanced Interior Gateway Routing Protocol)**: แบบ DV · เป็นของ Cisco มาหลายสิบปี เปิดปี 2013 [RFC 7868]
- **OSPF (Open Shortest Path First)** [RFC 2328]: **link-state** · **IS-IS** (มาตรฐาน ISO ไม่ใช่ RFC) แทบเหมือน OSPF

## ★ OSPF (p.24–25)
- "**open**" = เปิดสาธารณะ
- link-state คลาสสิก: ทุก router **flood** OSPF link-state advertisement **ตรงบน IP** (ไม่ผ่าน TCP/UDP · protocol number 89) ไปทุก router ใน AS
- cost ของ link ใช้ได้หลายแบบ: bandwidth, delay
- ทุก router มี **topology เต็ม** ใช้ **Dijkstra** คำนวณ forwarding table
- **security**: ข้อความ OSPF ทุกอันถูก **authenticate** กันการบุกรุก
@img nc5-25 | Hierarchical OSPF: area กับ backbone
**Hierarchical OSPF**: 2 ชั้น **local area** กับ **backbone** · LSA flood แค่ใน area หรือใน backbone · แต่ละ node รู้ topology ละเอียดแค่ใน area ตัวเอง
- **area border router**: สรุประยะทางไปปลายทางใน area ตัวเอง แล้ว advertise ใน backbone
- **backbone router**: รัน OSPF เฉพาะใน backbone
- **boundary router**: ต่อกับ AS อื่น
- **local/internal router**: flood LS แค่ใน area · คำนวณ routing ใน area · ส่งออกนอก area ผ่าน area border router

## ★ BGP (p.28–41)
- **BGP (Border Gateway Protocol)**: โปรโตคอล inter-domain มาตรฐาน (de facto) · "**glue that holds the Internet together**"
- ให้ subnet ประกาศว่า "ฉันอยู่ที่นี่ ไปหาใครได้บ้าง และไปยังไง"
- BGP ให้แต่ละ AS: รับ reachability จาก AS ข้างเคียง (**eBGP**) · ตัดสินเส้นทางจาก reachability + **policy** · กระจายให้ router ใน AS (**iBGP**) · ประกาศ reachability ให้ข้างเคียง
@img nc5-29 | eBGP (ระหว่าง AS) และ iBGP (ภายใน AS) · gateway router รันทั้งคู่
- **BGP session**: router 2 ตัว ("peers") แลกข้อความผ่าน **TCP แบบ semi-permanent** · ประกาศ path ไปยัง prefix ต่าง ๆ · BGP เป็น **"path vector" protocol**
- เมื่อ 3a ประกาศ path "AS3,X" ให้ 2c = AS3 สัญญาว่าจะส่ง datagram ไป X ให้

**BGP messages** (p.31): **OPEN** (เปิด TCP กับ peer และ authenticate) · **UPDATE** (ประกาศ path ใหม่หรือถอน path เก่า) · **KEEPALIVE** (รักษาการเชื่อมต่อเมื่อไม่มี UPDATE และ ACK คำขอ OPEN) · **NOTIFICATION** (แจ้ง error และใช้ปิดการเชื่อมต่อ)

**Path attributes** (p.32): route = **prefix** (ปลายทาง) + attributes · **AS-PATH** = รายการ AS ที่ประกาศผ่านมา · **NEXT-HOP** = router ภายใน AS ที่ไป AS ถัดไป
- **policy-based routing**: gateway ใช้ **import policy** ยอมรับ/ปฏิเสธ path (เช่น ห้ามผ่าน AS Y) · policy ยังกำหนดว่าจะประกาศ path ให้ข้างเคียงไหม

**การประกาศ path** (p.33–34): 2c รับ "AS3,X" ผ่าน eBGP → กระจายใน AS2 ด้วย iBGP → 2a ประกาศ "AS2,AS3,X" ให้ 1c · 1c อาจรู้หลาย path (AS2,AS3,X และ AS3,X) แล้วเลือกตาม policy

**ตั้ง forwarding table** (p.35–36): 1a, 1b, 1d รู้ผ่าน iBGP ว่า "ไป X ผ่าน 1c" · แล้วใช้ OSPF หาว่าไป 1c ต้องออก interface ไหน → ไป X ก็ออก interface นั้น

@img nc5-37 | hot potato: 2d เลือก 2a เพราะ intra cost 201 น้อยกว่า 263
**Hot potato routing** (p.37): เลือก gateway ที่ **intra-domain cost ต่ำสุด** แม้จะผ่าน AS มากกว่า · ไม่สน inter-domain cost

**Policy ผ่านการประกาศ** (p.38–39): ISP อยากขนแต่ traffic ของลูกค้าตัวเอง ไม่อยากขน transit ระหว่าง ISP อื่น · B ไม่ประกาศ BAw ให้ C เพราะไม่ได้เงิน · x เป็น **dual-homed** (ต่อ 2 provider) จึงไม่ประกาศ route ไป C ให้ B เพื่อไม่ให้ traffic B→C วิ่งผ่าน x

**BGP route selection** (p.40)
- 1 **local preference** (policy) · 2 **AS-PATH สั้นที่สุด** · 3 **NEXT-HOP ใกล้สุด** (hot potato) · 4 เกณฑ์อื่น

**ทำไม intra กับ inter ต่างกัน** (p.41)
- **policy**: inter = admin อยากคุมว่า traffic วิ่งยังไง ใครผ่านได้ · intra = admin คนเดียว policy ไม่ค่อยสำคัญ
- **scale**: routing แบบลำดับชั้นลดขนาดตารางและ update traffic
- **performance**: intra เน้น performance · inter **policy สำคัญกว่า performance**`},

'N7':{file:'ITDS231/Chapter_5_rev3.pdf',
sum:`
## ★ SDN (Software-Defined Networking)
- เดิม: router ก้อนเดียวมีทั้ง hardware และโปรโตคอลของเจ้าของ (Cisco IOS) · ~2005 เริ่มคิดใหม่
- ทำไม centralized: จัดการง่าย กัน misconfig · table-based forwarding "program" ได้ · เปิด (non-proprietary) กระตุ้นนวัตกรรม
- traffic engineering แบบเดิมยาก: คุมได้แค่ link weight · แบ่งโหลดไม่ได้ · แยก traffic ตามสีไม่ได้
- 4 องค์ประกอบ: 1 **generalized flow-based forwarding** (OpenFlow) 2 **แยก control/data plane** 3 control functions อยู่นอก switch 4 **programmable** control apps
- **northbound API** (controller ↔ app) · **southbound API** (controller ↔ switch เช่น OpenFlow)
- controller = **network OS** · ทำเป็น distributed system
- OpenFlow ใช้ **TCP** · 3 ชนิด: controller-to-switch · asynchronous (switch-to-controller) · symmetric
- controller→switch: **features, configure, modify-state, packet-out** · switch→controller: **packet-in, flow-removed, port status**
- ตัวอย่าง controller: **ONOS** (intent framework), **ODL**, Google **ORION**

## ★ ICMP
- host/router ใช้แจ้งข้อมูลระดับ network: **error reporting**, **echo request/reply (ping)** · อยู่ "เหนือ" IP (ใส่ใน IP datagram)
- ข้อความ = type + code + 8 byte แรกของ datagram ที่ทำให้เกิด error
- **0/0 echo reply · 8/0 echo request · 3/x unreachable (3/3 port) · 11/0 TTL expired · 12/0 bad IP header**
- **traceroute**: ส่ง UDP TTL = 1, 2, 3 ... · router ที่ n ตอบ **11/0** · ถึงปลายทางตอบ **3/3 port unreachable** แล้วหยุด

## ★ Network management
- managing server · managed device · agent · data (MIB) · management protocol
- 3 วิธี: **CLI** (ssh) · **SNMP/MIB** · **NETCONF/YANG** (ทั้งเครือข่าย, YANG = data modeling language)
- SNMP 2 โหมด: **request/response** · **trap** (agent แจ้งเองเมื่อมีเหตุ)
- ข้อความ: GetRequest, GetNextRequest, GetBulkRequest · SetRequest · Response · **Trap**
- **MIB** = ข้อมูลของอุปกรณ์ · SMI = ภาษากำหนดข้อมูล`,
full:`
## ★ ทำไมต้อง SDN (p.43–50)
- ที่ผ่านมา network layer ใช้แบบ **กระจาย per-router**: router ก้อนเดียว (monolithic) มี switching hardware รันโปรโตคอลมาตรฐาน (IP, RIP, IS-IS, OSPF, BGP) บน router OS ของเจ้าของ (เช่น Cisco IOS) · middlebox แยกต่างหากสำหรับแต่ละงาน (firewall, load balancer, NAT)
- **ราว 2005** เริ่มกลับมาคิดใหม่เรื่อง control plane
@img nc5-6 | Traditional (กระจาย) เทียบ SDN (รวมศูนย์)
- Traditional: ตัดสินใจในทุก node · มองเครือข่ายแบบเป็นชิ้นจากการคุยกับเพื่อน · node เป็นทั้งคนคิดและคนทำ
- SDN: ตัดสินใจที่ remote server · มองเห็นทั้ง topology · node เป็นแค่คนทำ (control agent ทำตามแผนของ controller)

**ทำไม logically centralized** (p.46): จัดการง่ายขึ้น กัน router ตั้งค่าผิด ยืดหยุ่นเรื่อง traffic flow · table-based forwarding (OpenFlow API) ทำให้ "program" router ได้ · program แบบรวมศูนย์ง่ายกว่าแบบกระจาย · implementation เปิด (non-proprietary) กระตุ้นนวัตกรรม
- เทียบการปฏิวัติ mainframe → PC (p.47): จากแนวตั้ง ปิด นวัตกรรมช้า → แนวนอน interface เปิด นวัตกรรมเร็ว

**Traffic engineering ยากกับ routing แบบเดิม** (p.48–50)
- อยากให้ u→z ไป uvwz แทน uxyz: ต้องปรับ link weight ใหม่ (weight เป็นปุ่มเดียวที่คุมได้)
- อยากแบ่ง u→z ไปทั้งสองทาง (load balancing): **ทำไม่ได้**
- อยากให้ w ส่ง traffic สีน้ำเงินกับแดงต่างกัน: **ทำไม่ได้** ด้วย destination-based forwarding และ LS/DV
- generalized forwarding กับ SDN ทำได้ทุกแบบ

## ★ องค์ประกอบ SDN (p.51–55)
@img nc5-52 | SDN: app → northbound API → controller → southbound API → switch
- **4 หลัก**: (1) generalized "flow-based" forwarding (เช่น OpenFlow) (2) **แยก control กับ data plane** (3) control plane functions อยู่นอก data-plane switch (4) programmable control applications (routing, access control, load balance)
- **Data-plane switches**: เร็ว ง่าย ราคาถูก ทำ generalized forwarding ใน hardware · flow table ถูกคำนวณและติดตั้งโดย controller · มี API คุมตาราง (OpenFlow)
- **SDN controller (network OS)**: เก็บสถานะเครือข่าย · คุยกับ app ข้างบนผ่าน **northbound API** · คุยกับ switch ข้างล่างผ่าน **southbound API** · ทำเป็น distributed system เพื่อ performance, scalability, fault tolerance
- **Network-control apps**: "สมอง" ของการควบคุม · ใช้บริการของ controller · แยกจากผู้ขาย (unbundled) ให้ third party ทำได้
- ส่วนประกอบใน controller: interface layer (network graph, RESTful API, intent) · network-wide state management (distributed database: link-state, host, switch info) · communication layer (OpenFlow, SNMP)

## ★ OpenFlow protocol (p.56–58)
- ทำงานระหว่าง controller กับ switch · ใช้ **TCP** (เข้ารหัสได้)
- 3 ชนิดข้อความ: **controller-to-switch** · **asynchronous** (switch ไป controller) · **symmetric**
- controller-to-switch: **features** (ถามความสามารถ switch) · **configure** (ถาม/ตั้งค่า) · **modify-state** (เพิ่ม ลบ แก้ flow entry) · **packet-out** (ส่ง packet ออก port ที่ระบุ)
- switch-to-controller: **packet-in** (ส่ง packet ให้ controller) · **flow-removed** (flow entry ถูกลบ) · **port status** (port เปลี่ยนสถานะ)
- ผู้ดูแลไม่ได้เขียนข้อความ OpenFlow เอง ใช้ abstraction ระดับสูงที่ controller

**ตัวอย่าง link ล่ม** (p.59–60): s1 ส่ง **port status** → controller อัปเดต link state → app Dijkstra ถูกเรียก คำนวณเส้นทางใหม่ → คำนวณ flow table → ติดตั้งลง switch ด้วย OpenFlow
- **ONOS**: SDN controller open-source ยุคแรก · **intent framework** = บอกว่า "ต้องการอะไร" ไม่ใช่ "ทำยังไง" · เน้น distributed core (p.61)
- **Google ORION**: SDN control plane ของ datacenter (Jupiter) และ WAN (B4) (p.62)
- ความท้าทาย: control plane ต้องเชื่อถือได้ ปลอดภัย · ตอบโจทย์เฉพาะ (real-time) · scale เกิน AS เดียว · **SDN สำคัญมากในเครือข่าย 5G** (p.64)

## ★ ICMP (p.67–68)
- **ICMP (Internet Control Message Protocol)**: host กับ router ใช้แจ้งข้อมูลระดับ network · **error reporting** (host, network, port, protocol unreachable) · **echo request/reply** (ping)
- อยู่ชั้น network "เหนือ IP": ข้อความ ICMP ใส่ไปใน IP datagram (protocol 1)
- ข้อความ = **type + code + 8 byte แรกของ IP datagram ที่ทำให้เกิด error**
@img nc5-67 | ตาราง type/code ของ ICMP
- 0/0 echo reply (ping) · 3/0 dest network unreachable · 3/1 dest host unreachable · 3/2 protocol unreachable · **3/3 port unreachable** · 3/6 network unknown · 3/7 host unknown · 4/0 source quench (ไม่ใช้แล้ว) · **8/0 echo request** · 9/0 route advertisement · 10/0 router discovery · **11/0 TTL expired** · 12/0 bad IP header
@img nc5-68 | traceroute ใช้ TTL เพิ่มทีละ 1
**Traceroute**: ส่ง UDP segment เป็นชุด (ชุดละ 3 probe) · ชุดแรก TTL=1 ชุดสอง TTL=2 ... · datagram ชุดที่ n ไปถึง router ที่ n → router ทิ้งแล้วส่ง ICMP **type 11 code 0** (TTL expired) พร้อมชื่อและ IP → ต้นทางจด RTT · หยุดเมื่อถึงปลายทาง ซึ่งตอบ ICMP **"port unreachable" (type 3 code 3)**

## ★ Network management (p.70–76)
- นิยาม: การวางระบบ รวม และประสาน hardware software คน เพื่อ monitor, test, poll, configure, analyze, evaluate, control เครือข่ายให้ได้ performance และ QoS ตามต้องการในราคาสมเหตุสมผล
- องค์ประกอบ: **managing server** (มี network manager เป็นคน) · **managed device** (มี **agent**) · **data** (สถานะ config, operational data, สถิติ) · **network management protocol**
- 3 วิธีของ operator: **CLI** (พิมพ์/สคริปต์ตรงไปที่อุปกรณ์ เช่นผ่าน ssh) · **SNMP/MIB** (ถาม/ตั้งค่าใน MIB) · **NETCONF/YANG** (มองทั้งเครือข่าย เน้นตั้งค่าหลายอุปกรณ์ · **YANG** = data modeling language · **NETCONF** = ส่ง action/data ตาม YANG)
- **SNMP 2 โหมด**: **request/response** (server ถาม agent ตอบ) · **trap** (agent แจ้ง server เองเมื่อมีเหตุ)
- ข้อความ SNMP: **GetRequest / GetNextRequest / GetBulkRequest** (manager ขอข้อมูล) · **SetRequest** (manager ตั้งค่า MIB) · **Response** (agent ตอบ) · **Trap** (agent แจ้งเหตุผิดปกติ)
- **MIB (Management Information Base)**: ข้อมูลของอุปกรณ์ รวมเป็น MIB module (กว่า 400 ใน RFC) · **SMI** = ภาษากำหนดข้อมูล · ตัวอย่าง MIB ของ UDP: UDPInDatagrams, UDPNoPorts, UDPOutDatagrams`},

'T1':{file:'ITDS231/Chapter_6_rev2.pdf',
sum:`
## ★ Transport layer ทำอะไร
- logical communication ระหว่าง **process** บนคนละ host (network layer = ระหว่าง host)
- ส่ง: แบ่ง message เป็น **segment** ส่งให้ network · รับ: ประกอบกลับส่งให้ app
- **TCP**: reliable, in-order · congestion control · flow control · connection setup
- **UDP**: unreliable, unordered · ต่อยอด best-effort IP แบบไม่เพิ่มอะไร
- **ทั้งคู่ไม่มี**: delay guarantee, bandwidth guarantee

## ★ Multiplexing / Demultiplexing
- **mux (ฝั่งส่ง)**: รับข้อมูลจากหลาย socket ใส่ transport header
- **demux (ฝั่งรับ)**: ใช้ header ส่ง segment ให้ socket ที่ถูก
- **UDP demux ด้วย dest port อย่างเดียว** (src ต่างกันแต่ dest port เดียวกัน → socket เดียวกัน)
- **TCP demux ด้วย 4-tuple**: src IP, src port, dest IP, dest port (server มีหลาย socket ต่อหลาย client)
- mux/demux เกิดได้ทุก layer

## ★ UDP
- "no frills" · best effort · หาย/สลับลำดับได้ · **connectionless** ไม่มี handshake
- ทำไมมี: ไม่ต้องตั้งการเชื่อมต่อ (ไม่เสีย RTT) · ง่าย ไม่มี state · **header เล็ก (8 byte)** · **ไม่มี congestion control** ส่งเร็วแค่ไหนก็ได้
- ใช้: streaming (ทนหาย ไวต่อ rate) · **DNS · SNMP · HTTP/3**
- header: src port · dest port · **length** (รวม header) · **checksum**
- **Internet checksum**: บวกเลข 16 bit แบบ one's complement · **carry ทบกลับ (wraparound)** · กลับบิต · ป้องกันได้อ่อน (bit พลิก 2 ตัวอาจไม่เปลี่ยนผลรวม)`,
full:`
## บทนี้เรียนอะไร
Chapter 6 Transport layer: บริการ, multiplexing/demultiplexing, UDP, TCP, หลัก congestion control, TCP congestion control, วิวัฒนาการ (QUIC) (p.2–3)

## ★ Transport services (p.4–7)
- ให้ **logical communication ระหว่าง application process** ที่รันบนคนละ host
- ทำงาน**ที่ end system**: ส่ง = แบ่ง message เป็น **segment** ส่งให้ network layer · รับ = ประกอบ segment เป็น message ส่งให้ application
- ผู้ส่ง: รับ message → กำหนดค่า header → สร้าง segment → ส่งให้ IP · ผู้รับ: รับจาก IP → ตรวจ header → ดึง message → **demux** ส่งขึ้น app ผ่าน socket
- 2 โปรโตคอลหลัก:
  - **TCP (Transmission Control Protocol)**: reliable, in-order delivery · congestion control · flow control · connection setup
  - **UDP (User Datagram Protocol)**: unreliable, unordered · ต่อยอด best-effort IP แบบ "no-frills"
- **ไม่มีทั้งคู่**: delay guarantee, bandwidth guarantee

## ★ Multiplexing / Demultiplexing (p.9–23)
- **multiplexing (ฝั่งส่ง)**: จัดการข้อมูลจากหลาย socket แล้วใส่ transport header (ไว้ใช้ demux ทีหลัง)
- **demultiplexing (ฝั่งรับ)**: ใช้ข้อมูลใน header ส่ง segment ให้ **socket ที่ถูกต้อง** (เช่นรู้ว่าส่งให้ Firefox ไม่ใช่ Netflix)
@img nc6-18 | segment มี src port และ dest port 16 bit
- **การทำงาน**: host รับ IP datagram ที่มี src IP, dest IP · แต่ละ datagram มี 1 segment · segment มี src port และ dest port · host ใช้ **IP + port** ส่ง segment ให้ socket

**Connectionless demux (UDP)** (p.19–20)
- สร้าง socket ต้องระบุ port ของเครื่อง เช่น DatagramSocket(12534)
- ส่ง datagram ต้องระบุ dest IP กับ dest port
- ฝั่งรับ **ดู dest port อย่างเดียว** แล้วส่งให้ socket ที่ port นั้น
- datagram ที่ **dest port เดียวกัน แต่ src IP/port ต่างกัน → ไป socket เดียวกัน**

**Connection-oriented demux (TCP)** (p.21–22)
@img nc6-22 | 3 segment ไป B:80 เหมือนกัน แต่ถูกแยกไปคนละ socket เพราะ 4-tuple ต่างกัน
- TCP socket ระบุด้วย **4-tuple**: src IP · src port · dest IP · dest port · receiver ใช้ครบ 4 ค่า
- server รองรับ TCP socket พร้อมกันได้หลายอัน แต่ละอันมี 4-tuple ของตัวเอง ผูกกับ client คนละคน

**สรุป** (p.23): UDP demux ด้วย **dest port อย่างเดียว** · TCP demux ด้วย **4-tuple** · mux/demux เกิดได้ทุก layer

## ★ UDP (p.25–36)
- "**no frills, bare bones**" · best effort: segment อาจหาย หรือถึง app สลับลำดับ
- **connectionless**: ไม่มี handshake · แต่ละ segment จัดการแยกกัน
- **ทำไมมี UDP**: ไม่ต้องตั้งการเชื่อมต่อ (ไม่เสีย RTT) · ง่าย ไม่มี connection state · **header เล็ก** · **ไม่มี congestion control** ส่งเร็วเท่าไหร่ก็ได้ · ทำงานได้แม้เครือข่ายแออัด
- **ใช้กับ**: streaming multimedia (ทนข้อมูลหาย ไวต่อ rate) · **DNS** · **SNMP** · **HTTP/3**
- ถ้าต้องการ reliable บน UDP (เช่น HTTP/3): เพิ่ม reliability และ congestion control ที่ **application layer** [RFC 768]
@img nc6-31 | UDP header: src port, dest port, length, checksum (32 bit ต่อแถว)
- **length** = ความยาว UDP segment เป็น byte **รวม header**

**UDP checksum** (p.32–35)
- เป้าหมาย: ตรวจ bit พลิกใน segment
- ผู้ส่ง: มอง segment (รวม header และ IP address) เป็นเลข 16 bit เรียงกัน · checksum = **one's complement sum** · ใส่ใน checksum field
- ผู้รับ: คำนวณ checksum เอง แล้วเทียบ · ไม่เท่า = มี error · เท่า = ไม่เจอ error (แต่อาจยังผิดได้)
- **ตัวอย่าง**: 1110011001100110 + 1101010101010101 = 1 1011101110111011 → **carry ทบกลับไปบวก (wraparound)** = 1011101110111100 → **กลับบิต** = checksum 0100010001000011
- **ป้องกันอ่อน**: ถ้า bit พลิกในสองเลขตำแหน่งเดียวกันแบบสลับกัน ผลรวมไม่เปลี่ยน ตรวจไม่เจอ
! สรุป UDP: ไม่มี handshake (ไม่เสีย RTT) · ทำงานได้ตอนเครือข่ายมีปัญหา · มี checksum ช่วยตรวจ · ฟังก์ชันอื่นไปเพิ่มที่ application (HTTP/3)`},

'T2':{file:'ITDS231/Chapter_6_rev2.pdf',
sum:`
## ★ TCP overview
- **point-to-point** (ส่ง 1 รับ 1) · **reliable, in-order byte stream** (ไม่มีขอบเขต message) · **full duplex** · **cumulative ACK** · **pipelining** · **connection-oriented** (handshake ก่อน) · **flow controlled**
- **MSS** = maximum segment size

## ★ TCP segment
- src/dest port · **seq #** (นับเป็น **byte** ไม่ใช่ segment) · **ACK #** (seq ของ byte ถัดไปที่รอ) · header length · flags **C E U A P R S F** · **receive window** (flow control) · checksum · urg pointer · options
- C, E = congestion notification · **RST, SYN, FIN** = จัดการการเชื่อมต่อ · A = เป็น ACK
- telnet: A ส่ง Seq=42 ACK=79 'C' → B ตอบ Seq=79 ACK=43 → A ตอบ Seq=43 ACK=80

## ★ RTT และ timeout
- **EstimatedRTT = (1−α)·EstimatedRTT + α·SampleRTT** · α = **0.125** (EWMA)
- **DevRTT = (1−β)·DevRTT + β·|SampleRTT − EstimatedRTT|** · β = **0.25**
- **TimeoutInterval = EstimatedRTT + 4·DevRTT**
- สั้นไป = timeout ก่อนเวลา ส่งซ้ำไม่จำเป็น · ยาวไป = รู้ช้าเมื่อหาย · ไม่วัด SampleRTT จาก segment ที่ส่งซ้ำ

## ★ Reliable transfer
- sender: timer สำหรับ segment เก่าสุดที่ยังไม่ ACK · timeout → ส่งซ้ำ segment นั้น เริ่ม timer ใหม่
- receiver: in-order ปกติ → **delayed ACK รอ 500 ms** · มีอีกตัวรอ ACK → ส่ง cumulative ACK ทันที · out-of-order → **duplicate ACK** ทันที · เติมช่องว่าง → ACK ทันที
- **fast retransmit**: ได้ **3 duplicate ACK** → ส่งซ้ำเลยไม่รอ timeout

## ★ Flow control
- receiver คุม sender ไม่ให้ส่งจน**buffer ผู้รับล้น** · ประกาศพื้นที่ว่างใน **rwnd** · RcvBuffer default **4096 byte**
- sender จำกัดข้อมูล in-flight ≤ rwnd

## ★ Connection management
- 2-way handshake มีปัญหา: **half-open connection**, รับข้อมูลซ้ำ
- **3-way**: **SYN (seq=x)** → **SYNACK (seq=y, ACK=x+1)** → **ACK (ACK=y+1)** (มีข้อมูลได้)
- state client: SYNSENT → ESTAB · server: LISTEN → SYN RCVD → ESTAB
- ปิด: ส่ง **FIN=1** · อีกฝั่งตอบ ACK (รวมกับ FIN ของตัวเองได้)`,
full:`
## ★ TCP overview (p.38) RFC 793, 1122, 2018, 5681, 7323
- **point-to-point**: ผู้ส่ง 1 ผู้รับ 1
- **reliable, in-order byte stream**: ไม่มี "message boundaries"
- **full duplex**: ส่งสองทางใน connection เดียว · **MSS** = maximum segment size
- **cumulative ACKs** · **pipelining**: congestion และ flow control กำหนด window size
- **connection-oriented**: handshake (แลก control message) ตั้งสถานะ sender/receiver ก่อนส่งข้อมูล
- **flow controlled**: ผู้ส่งไม่ส่งท่วมผู้รับ

## ★ TCP segment (p.39–41)
@img nc6-39 | โครง TCP segment
- src port · dest port · **sequence number**: นับเป็น **byte** ใน bytestream (ไม่ใช่นับ segment) = เลขของ byte แรกใน segment
- **acknowledgement number**: seq ของ **byte ถัดไปที่รอรับ** · **A bit** = นี่คือ ACK
- **head len** · bit ว่าง · flags: **C, E** = congestion notification (ECN) · U urgent · A ACK · P push · **R RST, S SYN, F FIN** = จัดการการเชื่อมต่อ
- **receive window**: flow control จำนวน byte ที่ผู้รับยังรับได้
- **Internet checksum** · urg data pointer · options (ความยาวแปรผัน) · application data
- receiver จัดการ segment ที่มาผิดลำดับยังไง: **TCP spec ไม่ได้กำหนด** แล้วแต่ผู้ทำ
- **ตัวอย่าง telnet** (p.41): ผู้ใช้พิมพ์ 'C' → A ส่ง Seq=42, ACK=79, data 'C' → B ACK และ echo กลับ Seq=79, ACK=43 → A ACK Seq=43, ACK=80

## ★ RTT และ timeout (p.42–44)
- timeout ต้อง**ยาวกว่า RTT** แต่ RTT แปรผัน · **สั้นไป** = timeout ก่อนเวลา ส่งซ้ำโดยไม่จำเป็น · **ยาวไป** = ตอบสนองช้าเมื่อ segment หาย
- **SampleRTT**: วัดจากส่ง segment ถึงได้ ACK · **ไม่วัดจาก segment ที่ส่งซ้ำ** · ค่ากระโดดได้จึงใช้ค่าเฉลี่ยให้นุ่มขึ้น
- **EstimatedRTT = (1 − α) × EstimatedRTT + α × SampleRTT** · เป็น **EWMA (exponential weighted moving average)** อิทธิพลของค่าเก่าลดลงแบบ exponential · ค่าทั่วไป **α = 0.125**
- **DevRTT = (1 − β) × DevRTT + β × |SampleRTT − EstimatedRTT|** · ค่าทั่วไป **β = 0.25**
- **TimeoutInterval = EstimatedRTT + 4 × DevRTT** ("safety margin" ใหญ่ขึ้นเมื่อ RTT แกว่งมาก)
! ตัวอย่างคิดเลข: EstimatedRTT 100 ms, SampleRTT 140 ms → ใหม่ = 0.875×100 + 0.125×140 = 105 ms · ถ้า DevRTT เดิม 10 → ใหม่ = 0.75×10 + 0.25×|140−100| = 17.5 · Timeout = 105 + 4×17.5 = 175 ms

## ★ TCP sender (p.45)
- **ได้ข้อมูลจาก app**: สร้าง segment (seq = byte แรก) · เริ่ม timer ถ้ายังไม่เดิน (timer สำหรับ **segment เก่าสุดที่ยังไม่ ACK**) · หมดเวลาที่ TimeOutInterval
- **timeout**: ส่งซ้ำ segment ที่ทำให้ timeout · เริ่ม timer ใหม่
- **ได้ ACK**: ถ้า ACK segment ที่ยังไม่ ACK → อัปเดตว่า ACK ถึงไหน · ยังมีค้างก็เริ่ม timer

## ★ TCP receiver: การสร้าง ACK [RFC 5681] (p.46)
- segment มาตามลำดับ ข้อมูลก่อนหน้า ACK หมดแล้ว → **delayed ACK รอสูงสุด 500 ms** ถ้าไม่มี segment ถัดไปค่อยส่ง ACK
- segment มาตามลำดับ และมีอีกตัวรอ ACK อยู่ → **ส่ง cumulative ACK ทันที** ครอบคลุมทั้งสอง
- segment มา**ผิดลำดับ** (seq สูงกว่าที่รอ เจอช่องว่าง) → **ส่ง duplicate ACK ทันที** ระบุ seq ของ byte ที่รอ
- segment ที่เติมช่องว่าง → ACK ทันที

## ★ Retransmission scenarios (p.47–49)
@img nc6-47 | lost ACK และ premature timeout
- **lost ACK**: ACK=100 หาย → timeout → ส่ง Seq=92 ซ้ำ
- **premature timeout**: ACK มาช้าเกิน timer → ส่งซ้ำ แต่ได้ cumulative ACK=120
- **cumulative ACK** ครอบคลุม ACK ก่อนหน้าที่หาย: ACK=100 หายแต่ ACK=120 มาถึง ก็ไม่ต้องส่งซ้ำ
@img nc6-49 | fast retransmit จาก triple duplicate ACK
- **TCP fast retransmit**: ได้ **ACK ซ้ำเพิ่มอีก 3 ตัวสำหรับข้อมูลเดียวกัน ("triple duplicate ACKs")** → ส่งซ้ำ segment ที่ seq น้อยสุดที่ยังไม่ ACK **โดยไม่รอ timeout** (3 dup ACK = มี 3 segment มาถึงหลังตัวที่หาย น่าจะหายจริง)

## ★ Flow control (p.51–56)
- ปัญหา: network layer ส่งข้อมูลเข้ามาเร็วกว่าที่ app ดึงออกจาก socket buffer
- **flow control**: ผู้รับคุมผู้ส่ง ไม่ให้ส่งเยอะเกิน/เร็วเกินจน **buffer ผู้รับล้น**
- ผู้รับ "ประกาศ" พื้นที่ว่างใน buffer ผ่านฟิลด์ **rwnd** ใน TCP header · **RcvBuffer** ตั้งผ่าน socket option (ค่าทั่วไป **4096 byte**) · OS หลายตัวปรับเอง
- ผู้ส่งจำกัดข้อมูลที่ยังไม่ ACK ("in-flight") ไม่เกิน rwnd → รับประกันว่า buffer ไม่ล้น
! อย่าสับสน: **flow control** = ผู้ส่ง 1 คนเร็วเกินผู้รับ 1 คน (ดู rwnd) · **congestion control** = ผู้ส่งหลายคนส่งเร็วเกินที่**เครือข่าย**รับไหว (ดู cwnd)

## ★ Connection management (p.57–64)
- ก่อนส่งข้อมูล ผู้ส่ง/ผู้รับ "handshake": ตกลงจะเชื่อมต่อ · ตกลง parameter (เช่น seq เริ่มต้น)
- **2-way handshake ใช้ไม่ได้เสมอ** เพราะ delay แปรผัน · ข้อความถูกส่งซ้ำ · ลำดับสลับ · มองไม่เห็นอีกฝั่ง
  - ปัญหา 1: **half open connection** (server ESTAB แต่ไม่มี client แล้ว)
  - ปัญหา 2: **รับข้อมูลซ้ำ (dup data accepted)**
@img nc6-62 | TCP 3-way handshake พร้อม state
**TCP 3-way handshake**
- **1 client → SYN**: SYNbit=1, Seq=x · client state **SYNSENT**
- **2 server → SYNACK**: SYNbit=1, Seq=y, ACKbit=1, ACKnum=x+1 · server state **SYN RCVD**
- **3 client → ACK**: ACKbit=1, ACKnum=y+1 · segment นี้**มีข้อมูล client-to-server ได้** · client **ESTAB** (ได้ SYNACK = server ยังอยู่) · server ได้ ACK(y) → **ESTAB** (client ยังอยู่)
- server เริ่มจาก **LISTEN** (serverSocket.listen, accept) · client เรียก connect
- เปรียบเทียบคนปีนเขา: "On belay?" → "Belay on." → "Climbing."

**ปิดการเชื่อมต่อ** (p.64): client และ server ปิดฝั่งตัวเอง โดยส่ง segment **FIN bit = 1** · ตอบ FIN ด้วย ACK (รวม ACK กับ FIN ของตัวเองได้) · รองรับการส่ง FIN พร้อมกัน`},

'T3':{file:'ITDS231/Chapter_6_rev2.pdf',
sum:`
## ★ Congestion
- "ผู้ส่งหลายคน ส่งเยอะ เร็ว เกินที่**เครือข่าย**รับไหว" · อาการ: **delay ยาว** (คิวใน router) · **packet loss** (buffer ล้น)
- **ต่างจาก flow control** (ผู้ส่ง 1 เร็วเกินผู้รับ 1)
- **end-end**: ไม่มี feedback จากเครือข่าย อนุมานจาก loss/delay → **TCP ใช้แบบนี้**
- **network-assisted**: router แจ้งตรง · เช่น **TCP ECN, ATM, DECbit**

## ★ TCP congestion control
- **AIMD**: Additive Increase = +1 MSS ทุก RTT · Multiplicative Decrease = ลดครึ่งเมื่อ loss → กราฟฟันเลื่อย (sawtooth)
- loss จาก **3 dup ACK → ลดครึ่ง (TCP Reno)** · loss จาก **timeout → เหลือ 1 MSS (TCP Tahoe)**
- **cwnd**: LastByteSent − LastByteAcked ≤ cwnd · rate ≈ cwnd/RTT
- **slow start**: เริ่ม cwnd = 1 MSS · **เพิ่มเป็นสองเท่าทุก RTT** (+1 MSS ต่อ ACK) · exponential
- เปลี่ยนเป็น linear (congestion avoidance) เมื่อ cwnd ถึง **ssthresh** · loss → **ssthresh = cwnd/2**
- FSM: timeout → ssthresh=cwnd/2, cwnd=1 → slow start · 3 dup ACK → ssthresh=cwnd/2, **cwnd=ssthresh+3** → fast recovery
- เริ่มต้น ssthresh = 64 KB

## ★ แบบใหม่
- **TCP CUBIC**: หลังลดครึ่ง เพิ่มเร็วกลับไปใกล้ Wmax แล้วค่อยช้าลงเมื่อใกล้ · เพิ่มเป็นฟังก์ชันกำลังสามของระยะห่างจาก **K** · **default ใน Linux**
- **bottleneck link**: ส่งเร็วขึ้นไม่เพิ่ม throughput แต่เพิ่ม RTT · เป้าหมาย "**keep the pipe just full, but no fuller**"
- **BBR**: คุม ninflight ≈ bandwidth × min_RTT · loss-based TCP ทำงานที่ buffer เต็ม BBR ทำงานที่ pipe เต็มพอดี
- **ECN**: 2 bit ใน IP header (ToS) router mark → ปลายทางตั้ง **ECE** ใน ACK → ผู้ส่งลด rate
- **Fairness**: K session แชร์ link R → ได้ R/K · TCP fair ถ้า RTT เท่ากัน จำนวน session คงที่ · UDP ไม่ fair · เปิดหลาย TCP ได้ส่วนแบ่งมากขึ้น (9 อันเดิม: ขอ 1 ได้ R/10 · ขอ 11 ได้ R/2)
- **QUIC**: application-layer บน **UDP** · ใช้กับ **HTTP/3** · ตั้งการเชื่อมต่อใน 1 (หรือ 0) RTT · หลาย stream ไม่มี **HOL blocking**
- **avg TCP throughput = 3/4 · W / RTT** byte/วินาที`,
full:`
## ★ หลัก congestion control (p.66–68)
- **Congestion**: "ผู้ส่งหลายคน ส่งข้อมูลมากและเร็วเกินกว่าที่เครือข่ายจะรับไหว"
- อาการ: **delay ยาว** (คิวใน buffer ของ router) · **packet loss** (buffer ล้นที่ router)
- **ต่างจาก flow control**: congestion = หลายผู้ส่ง เร็วเกินเครือข่าย · flow control = ผู้ส่ง 1 คนเร็วเกินผู้รับ 1 คน
- เป็นปัญหา "top-10"
@img nc6-66 | congestion (หลายคนส่งเร็วเกินเครือข่าย) เทียบ flow control (คนเดียวเร็วเกินผู้รับ)
**2 แนวทาง**
- **End-end congestion control**: เครือข่ายไม่แจ้งอะไรตรง ๆ · อนุมาน congestion จาก loss และ delay ที่เห็น · **TCP ใช้แบบนี้**
- **Network-assisted congestion control**: router แจ้งผู้ส่ง/ผู้รับตรง ๆ ที่ flow ผ่าน router ที่แออัด · บอกระดับความแออัดหรือตั้ง rate ให้ · เช่น **TCP ECN, ATM, DECbit**

## ★ TCP AIMD (p.70–72)
@img nc6-70 | AIMD ให้กราฟฟันเลื่อย (sawtooth) เพื่อคลำหา bandwidth
- เพิ่ม rate ไปเรื่อย ๆ จนเกิด loss แล้วลด rate
- **Additive Increase**: เพิ่ม rate **1 MSS ทุก RTT** จนเจอ loss
- **Multiplicative Decrease**: **ลดครึ่ง** ทุกครั้งที่เกิด loss
- รายละเอียดการลด: loss จาก **triple duplicate ACK → ลดครึ่ง (TCP Reno)** · loss จาก **timeout → ลดเหลือ 1 MSS (TCP Tahoe)**
- ทำไม AIMD: เป็น algorithm แบบกระจาย asynchronous ที่พิสูจน์แล้วว่า optimize rate ทั้งเครือข่าย [Kelly] และเสถียร
- **cwnd (congestion window)**: ส่ง cwnd byte รอ ACK 1 RTT แล้วส่งต่อ · **TCP rate ≈ cwnd / RTT byte/s** · ผู้ส่งจำกัด **LastByteSent − LastByteAcked ≤ cwnd** · cwnd ปรับตาม congestion ที่เห็น

## ★ Slow start และ congestion avoidance (p.73–75)
- เริ่มการเชื่อมต่อ: เพิ่ม rate แบบ **exponential** จนเกิด loss แรก · เริ่ม **cwnd = 1 MSS** · **เพิ่มเป็นสองเท่าทุก RTT** (ทำโดย +1 MSS ทุก ACK ที่ได้) · เริ่มช้าแต่โตเร็วมาก
- เปลี่ยนจาก exponential เป็น linear เมื่อ cwnd ถึง **ครึ่งหนึ่งของค่าก่อน timeout** · ใช้ตัวแปร **ssthresh** · เมื่อ loss: **ssthresh = cwnd/2**
@img nc6-75 | FSM ของ TCP congestion control
- **slow start**: เริ่ม cwnd = 1 MSS, ssthresh = 64 KB · new ACK → cwnd += MSS · **cwnd > ssthresh → congestion avoidance**
- **congestion avoidance**: new ACK → cwnd += MSS × (MSS/cwnd) (≈ +1 MSS ต่อ RTT)
- **timeout** (ทุก state): ssthresh = cwnd/2, **cwnd = 1 MSS** → กลับ slow start · ส่ง segment ที่หายซ้ำ
- **dupACKcount == 3**: ssthresh = cwnd/2, **cwnd = ssthresh + 3** · ส่งซ้ำ → **fast recovery**
- fast recovery: dup ACK → cwnd += MSS · new ACK → cwnd = ssthresh → congestion avoidance
! ตัวอย่าง: cwnd = 16 MSS แล้วได้ 3 dup ACK → ssthresh = 8, cwnd = 11 (Reno) · ถ้าเป็น timeout → ssthresh = 8, cwnd = 1 แล้ว slow start 1, 2, 4, 8 จากนั้นเพิ่มทีละ 1

## ★ TCP CUBIC (p.76–77)
@img nc6-77 | CUBIC: ไต่กลับหา Wmax เร็ว แล้วค่อยระวังเมื่อใกล้
- คำถาม: มีวิธีคลำหา bandwidth ที่ดีกว่า AIMD ไหม · **Wmax** = rate ที่เกิด loss · bottleneck อาจไม่เปลี่ยนมาก
- หลังลดครึ่ง: ไต่กลับไป Wmax **เร็ว** ตอนแรก แล้ว**ช้าลง**เมื่อเข้าใกล้
- **K** = เวลาที่ window จะถึง Wmax (ปรับได้) · เพิ่ม W เป็นฟังก์ชัน **กำลังสาม** ของระยะห่างระหว่างเวลาปัจจุบันกับ K · ไกล K เพิ่มมาก · ใกล้ K เพิ่มน้อย
- **TCP CUBIC เป็น default ใน Linux** และ TCP ที่นิยมที่สุดของเว็บเซิร์ฟเวอร์ · throughput สูงกว่า Reno

## ★ Bottleneck link และ BBR (p.78–84)
- TCP (classic, CUBIC) เพิ่ม rate จนเกิด loss ที่ output ของ router บางตัว = **bottleneck link** (แทบไม่ว่างเลย คิวแทบไม่ว่าง)
- ส่งเร็วขึ้น **ไม่เพิ่ม throughput** ปลายทาง (bottleneck เต็ม rate R แล้ว) แต่ **เพิ่ม RTT** (คิวยาวขึ้น)
- เป้าหมาย: "**keep the end-end pipe just full, but not fuller**"
- N flow แชร์ bottleneck → ควรได้ R/N
- ข้อมูล in-flight ที่ดีที่สุด = **bandwidth-delay product** = bottleneck bandwidth × min_RTT
- **loss-based TCP** ทำงานตรงจุดที่ buffer เต็ม (RTT สูง) · **BBR** ทำงานตรงจุด pipe เต็มพอดี
- **BBR (Bottleneck Bandwidth and RTT)**: คุม ninflight · ระยะยาว: ลด ninflight ระบายท่อ วัด min_RTT ใหม่ · ระยะสั้น: **acceleration** (เพิ่ม rate จนถึงที่ราบ) · **cruising** (ส่งเท่าที่ ACK บอกว่าเครือข่ายส่งได้) · **deceleration** (ลด ninflight ลดแรงกดคิว)

## ★ ECN (p.85)
@img nc6-85 | ECN: router mark IP header แล้วปลายทางตั้ง ECE ใน ACK
- network-assisted congestion control ที่ TCP ใช้จริง
- **2 bit ใน IP header (ToS field)** ถูก router mark เมื่อแออัด (policy ตั้งโดย operator)
- ปลายทางตั้ง **ECE bit** ใน ACK แจ้งผู้ส่ง · ใช้ทั้ง IP (ECN bit) และ TCP (C, E bit)

## ★ Fairness (p.86–88)
- เป้าหมาย: K session แชร์ bottleneck bandwidth R → แต่ละอันได้เฉลี่ย **R/K**
- **TCP fair ไหม**: ใช่ ภายใต้สมมติฐาน: **RTT เท่ากัน** · **จำนวน session คงที่** · อยู่แค่ใน congestion avoidance (additive increase ชันเท่ากัน multiplicative decrease ลดตามสัดส่วน)
- **UDP**: แอป multimedia มักไม่ใช้ TCP ไม่อยากถูกบีบ rate · ส่งด้วย UDP rate คงที่ ทนข้อมูลหาย · **ไม่มี "Internet police"** คุมเรื่อง congestion control
- **parallel TCP**: app เปิดหลาย connection ได้ (browser ทำ) · link R มี 9 connection อยู่แล้ว: ขอ 1 ได้ **R/10** · ขอ 11 ได้ **R/2**

## ★ วิวัฒนาการ transport (p.90–93)
- TCP, UDP เป็นหลักมา 40 ปี · มี TCP หลาย "flavor" สำหรับ: long fat pipe (in-flight เยอะ) · wireless (loss จากสัญญาณ แต่ TCP นึกว่าแออัด) · long-delay link (RTT ยาวมาก) · data center (ไวต่อ latency) · background flow (ความสำคัญต่ำ)
- ย้ายฟังก์ชัน transport ไป application บน UDP: **HTTP/3 ใช้ QUIC**
@img nc6-91 | HTTP/2 บน TCP+TLS เทียบ HTTP/3 บน QUIC+UDP
**QUIC (Quick UDP Internet Connections)**
- **application-layer protocol บน UDP** · เพิ่ม performance ของ HTTP · ใช้ใน Google server, Chrome, YouTube app
- ใช้แนวคิดเดียวกับ TCP: การตั้งการเชื่อมต่อ, error control, congestion control
- ตั้ง reliability, congestion control, authentication, encryption, state ได้ใน **1 RTT (หรือ 0 RTT)**
- หลาย application "stream" ใน QUIC connection เดียว · แยก reliable transfer และ security ต่อ stream · congestion control ร่วม
- **ไม่มี HOL (head-of-line) blocking**: stream หนึ่ง error ไม่ทำให้ stream อื่นค้าง (ต่างจาก HTTP/2 บน TCP)

## ★ TCP throughput (p.94)
- ไม่คิด slow start · W = window ที่เกิด loss · window เฉลี่ย = **3/4 W**
- **avg TCP throughput = (3/4) × W / RTT byte/วินาที**
! ตัวอย่าง: W = 40,000 byte, RTT = 100 ms → 0.75 × 40000 / 0.1 = 300,000 byte/s = 2.4 Mbps`},

'S1':{file:'ITDS231/5G_Introduction_ICT-MU_5Nov2026.pdf',
sum:`
## ★ 1G ถึง 6G (ก้าวกระโดดทุก ~10 ปี)
- **1G** 1980s analog voice (AMPS, NMT, TACS) · **2G** 1990s digital voice (D-AMPS, GSM, IS-95 CDMA) · **3G** 2000s mobile data/wireless internet (CDMA2000, WCDMA/HSPA+) · **4G** 2010s mobile broadband (LTE, LTE Advanced) · **5G** 2020s connected intelligent edge (**5G New Radio**) · **6G** 2030s AI-native, new spectrum, RF sensing
- **Ambient IoT** (Release 19) ขยาย 5G IoT ให้เล็กและใช้พลังงานต่ำมาก

## ★ ดาวเทียมและ NTN
- **GEO** 35,785.5 km · **MEO** 2,000–20,350 km · **LEO** 300–2,000 km · HAPS ~20 km
- **NTN (Non-Terrestrial Networks)**: รวม 5G กับดาวเทียม · มาตรฐาน **3GPP** · พื้นที่ห่างไกล ภัยพิบัติ IoT
- **non-regenerative (transparent, bent-pipe)** vs **regenerative** (มี 5G RAN บนดาวเทียม)
- Satellite D2D แทนมือถือภาคพื้นดินได้ไหม: ดู spectrum · transport network · indoor coverage

## ★ 5G architecture
- **NSA (Non-Standalone)**: 5G RAN ทำงานร่วม 4G · ใช้ core **EPC** ของ 4G
- **SA (Standalone)**: แยก 5G RAN · core ใหม่ **5G core**

## ★ 5G security
- 5 layer: network access · network domain · user domain · application domain · **SBA domain**
- ดักฟัง → **confidentiality → NEA** · แก้ข้อมูล → **integrity → NIA** (user plane เป็น optional)
- NEA0/NIA0 = null · **1 = SNOW 3G · 2 = AES-128 (CTR/CMAC) · 3 = ZUC** · key 128 bit · MAC 32 bit

## ★ Crypto & Quantum
- **Steganography** = ซ่อนให้มองไม่เห็น · **Cryptography** = แปลงเป็น ciphertext · Enigma ~10^23
- qubit เป็น 0, 1 หรือระหว่างกลางพร้อมกัน · 4 หลัก: **superposition, entanglement, interference, decoherence**
- Google Willow 105 qubit · Zuchongzhi 3.0 105 qubit · Fujitsu/RIKEN 256 qubit · ทำงานที่ ~20 mK
- **QKD**: photon เก็บ bit ใน quantum state · แอบวัดแล้วเปลี่ยนสถานะ · quantum channel + classical channel
- **PQC**: RSA/ECC พังด้วย **Shor's algorithm** (Grover ด้วย) · ต้องมีวิธีเข้ารหัสใหม่ · VPN (IPsec/IKE, DH, RSA) เสี่ยง`,
full:`
## ★ 1G ถึง 5G และต่อไป (p.3–6)
@img ng5-3 | วิวัฒนาการมือถือ ก้าวกระโดดทุกราว 10 ปี
- **1G (1980s)**: mobile voice communication · **analog voice** · AMPS, NMT, TACS
- **2G (1990s)**: efficient voice to reach billions · **digital voice** · D-AMPS, GSM, IS-95 (CDMA)
- **3G (2000s)**: focus shifts to mobile data · **wireless internet** · CDMA2000/EV-DO, WCDMA/HSPA+
- **4G (2010s)**: mobile broadband and emerging expansion · **mobile broadband** · LTE, LTE Advanced, Gigabit LTE
- **5G (2020s)**: a unified connectivity platform · **connected intelligent edge** · **5G New Radio**
- **6G (2030s)**: the next innovation platform · next-gen wireless · AI-native, new spectrum, RF sensing
- 5G Advanced (Rel 18+) นำไปสู่ 6G · **Ambient IoT** (Release 19): ขยาย 5G IoT ให้ถูกและใช้พลังงานต่ำลงอีก

## ★ ดาวเทียมและ NTN (p.7–8)
@img ng5-7 | ระดับวงโคจร GEO, MEO, LEO, HAPS และ NTN
- **GEO (Geostationary Earth Orbit)**: **35,785.5 km**
- **MEO (Medium Earth Orbit)**: **2,000–20,350 km**
- **LEO (Low Earth Orbit)**: **300–2,000 km**
- ต่ำลงมา: HAPS (~20 km), เครื่องบิน, UAV
- **NTN (Non-Terrestrial Networks)**: (1) รวมเครือข่าย 5G กับการสื่อสารดาวเทียม (2) พัฒนาตามมาตรฐาน **3GPP** (3) เชื่อมพื้นที่ห่างไกล ขยาย broadband ทั่วโลก ใช้ตอนภัยพิบัติ รองรับ IoT ที่ไม่มีสัญญาณภาคพื้น
- คำศัพท์ในรูป: **feeder link** (ดาวเทียม–gateway) · **service link** (ดาวเทียม–ผู้ใช้) · backhaul
- **3GPP NTN options** (TR 38.811): **1 Non-regenerative payload** (transparent/bent-pipe: ดาวเทียมแค่ส่งต่อสัญญาณ 5G RAN อยู่ภาคพื้น) · **2 Regenerative payload** (on-board processor: มี 5G RAN บนดาวเทียม)
- **Satellite D2D จะแทนมือถือภาคพื้นดินไหม** (p.10, ตัวอย่าง Starlink "cellphone tower in space"): ต้องพิจารณา (1) frequency spectrum (2) transport network (3) indoor coverage

## ★ 5G Network Architecture (p.9)
@img ng5-9 | 5G NSA เทียบ 5G SA
- **5G NSA (Non-Standalone)**: 5G RAN ใหม่ **ทำงานร่วมกับ 4G** · ใช้ **EPC core** ร่วมกัน (core ของ 4G)
- **5G SA (Standalone)**: แยก 5G RAN กับ 4G RAN · ใช้ **5G core network ใหม่**

## ★ 5G security (p.11–14)
@img ng5-11 | 5G security architecture และ 5 security layer
- **5 layer**: 1 network access security · 2 network domain security · 3 user domain security · 4 application domain security · 5 **SBA domain security** (SBA = service-based architecture)
- **วิธีป้องกัน**: ภัย **eavesdropping** → กระทบ **confidentiality** → ใช้ **NEA (NR Encryption Algorithm)** กับ signaling และ user plane · ภัย **tampering** → กระทบ **integrity** → ใช้ **NIA (NR Integrity Algorithm)** กับ signaling (user plane เป็น **optional**)
- **NEA** (TS 33.501): **NEA0** null (ไม่เข้ารหัส) · **128-NEA1** SNOW 3G stream cipher (ETSI SAGE) · **128-NEA2** **AES-128-CTR** (NIST US) · **128-NEA3** **ZUC** 1.6 stream cipher (China) · key **128 bit**
- **NIA**: **NIA0** null · **128-NIA1** SNOW 3G + MAC · **128-NIA2** **AES-128-CMAC** · **128-NIA3** ZUC + MAC · key 128 bit · **MAC 32 bit**
! จำง่าย: เลข 1/2/3 เหมือนกันทั้ง NEA และ NIA → 1 = SNOW 3G · 2 = AES · 3 = ZUC · 0 = null · E = Encryption (confidentiality) · I = Integrity

## ★ Steganography และ Cryptography (p.15, 24–27)
- **Steganography**: **ซ่อน** ทำให้ข้อความมองไม่เห็นสำหรับคนที่ไม่ใช่ผู้รับ (499 BCE Histiaeus โกนหัวทาสแล้วเขียนข้อความ)
- **Cryptography**: **เข้ารหัส** แปลงข้อความเป็น ciphertext กันคนไม่มีสิทธิ์อ่าน
- **Enigma** (WW2): 3-rotor และ 8-rotor · เครื่องถอดของฝ่ายตรงข้ามชื่อ **Bombe** · ชุดค่าที่เป็นไปได้ ≈ **10^23** · ทหารเยอรมันใช้ชื่อแฟนเป็น key ("CILLY") ทำให้ถอดได้ครั้งแรก
- ตัวอย่างซ่อนข้อความ 5 วิธี: ความสูง · การหมุน · Morse code · สี · หน้าต่างที่เปิดไฟ

## ★ Quantum computing (p.16–20, 30–34)
- ใช้กลศาสตร์ควอนตัมแก้ปัญหาที่คอมพิวเตอร์ปกติทำไม่ได้ · bit ปกติเป็น 0 หรือ 1 · **qubit** เป็น 0, 1 หรือทุกค่าระหว่างกลาง**พร้อมกัน**
- เครื่องจริง: IBM Quantum System Two · Google Sycamore **54 qubit** (2019) · Google **Willow 105 qubit** (2024, คำนวณ 5 นาทีที่ supercomputer ใช้ 10^25 ปี) · Zuchongzhi 3.0 **105 qubit** (จีน 2025) · **Fujitsu + RIKEN 256 qubit** (2025) · SpinQ เครื่องเล็กเพื่อการศึกษา
- ต้องเย็นจัด **~20 milliKelvin** (−273.13°C) ใช้ helium-3/4 dilution refrigerator เพราะ qubit ไวต่อพลังงานภายนอกมาก
- **4 หลักกลศาสตร์ควอนตัม**: **Superposition** (qubit อยู่ในหลายสถานะพร้อมกัน วัดแล้วยุบเป็น 0 หรือ 1) · **Entanglement** (qubit ผูกสถานะกัน วัดตัวหนึ่งรู้อีกตัวทันที) · **Interference** (amplitude เสริม/หักล้างกัน = เครื่องยนต์ของการคำนวณ) · **Decoherence** (สถานะควอนตัมยุบเป็นปกติ ต้องหลีกเลี่ยง)

## ★ QKD และ PQC (p.21–23)
- **QKD (Quantum Key Distribution)**: photon แต่ละตัวเก็บ bit ใน quantum state (polarization หรือ phase) · ส่งผ่าน fiber หรืออากาศ · **ถ้ามีคนแอบวัด สถานะจะเปลี่ยน** (รู้ว่าถูกดักฟัง) · **quantum channel** ส่ง key · **classical channel** จัดการประสานงานและยืนยันตัวตน
- **PQC (Post-Quantum Cryptography)**: การเข้ารหัสปัจจุบัน (**RSA, ECC**) อาศัยความยากทางคณิตศาสตร์ (แยกตัวประกอบ, discrete log) · คอมพิวเตอร์ควอนตัมแก้ได้เร็วด้วย **Shor's algorithm** และ **Grover's algorithm** · จึงต้องมีวิธีเข้ารหัสใหม่ที่ทนควอนตัม
- ตัวอย่างความเสี่ยง: **VPN** ที่ใช้ IPsec + IKE กับ Diffie-Hellman, RSA, EC เสี่ยงต่อ Shor · RSA-2048 มี 617 หลัก · Shor เร็วกว่า GNFS เมื่อเลขยาวเกินราว 60 หลัก`},

'S2':{file:'ITDS231/NT_nexConnect_Deep_Dive.pdf',
sum:`
## ★ GEO vs LEO
- **GEO** ~35,000 km · latency **600–700 ms** · throughput สูง · ใช้: ส่งภาพเสียง ถ่ายทอดสด broadband
- **LEO** < 2,000 km · latency **~100 ms** · ครอบคลุมทุกที่ เร็ว · ใช้: อินเทอร์เน็ตทั่วโลกหน่วงต่ำ เรือ เครื่องบิน IoT รถไฟ ภารกิจรัฐ

## ★ Eutelsat OneWeb
- **648 ดวง** ที่ **~1,200 km** · ใช้งาน **576** ดวง ใน **12 ระนาบ** (ละ 48) · สำรอง 72
- ดาวเทียม ~150 kg · inclination ~87° (near-polar) · ~27,000 km/h · คาบ ~109 นาที (~13 รอบ/วัน) · อายุ ~5 ปี
- **16 user beam** แบบ **Venetian blind** · beam กว้าง 1,600 km (ตะวันออก–ตะวันตก) × 65 km · beam อยู่ที่จุดหนึ่ง 11–15 วินาที · UT เห็นดาวเทียมดวงหนึ่ง 2–3 นาที
- forward 1 carrier 250 MHz · reverse 6 carrier × 20 MHz · beam ละ ~**480 Mbps (400 DL / 80 UL)**

## ★ NT nexConnect
- gateway **SNP (Satellite Network Portal)** ที่ **สถานีดาวเทียมสิรินธร จ.อุบลฯ** ต่อ NT-IIG
- SNP↔ดาวเทียม **Ka-band** · ดาวเทียม↔ผู้ใช้ **Ku-band** (UL 14.0–14.5 GHz, DL 10.7–12.7 GHz)
- forward link (FWD) = outbound · return link (RTN) = inbound
- บริการ: **Fixed · COTP (on the pause) · COTM (on the move) · Maritime**
- UT: **FD 100/20 Mbps** · **HD 50/10 Mbps** · Kymeta u8 = electronically scanned array (ESA)
- **MIR** = rate สูงสุด · **CIR** = rate ที่รับประกัน
- โหมด: **NAPT** (UT แจก IP สูงสุด 126 เครื่อง) · **1:1 NAT** (ต้องมี router, ใช้ CCTV/IP phone) · Routed (ยังไม่เปิด)
- ติดตั้ง elevation ±2° · ราคา = service plan + UT class + ติดตั้ง (5,000/8,000 บาท)`,
full:`
## บทนี้เรียนอะไร
Lecture 15 "Internet service over satellite" โดย NT (บริษัท โทรคมนาคมแห่งชาติ) เรื่องบริการ **NT nexConnect** ที่ใช้ดาวเทียม **Eutelsat OneWeb** · ข้อสอบ 5G + ดาวเทียมรวม 6 ข้อ

## ★ GEO เทียบ LEO (p.4)
- **GEO satellite**: วงโคจร **35,000 km** · latency **> 600–700 ms** · throughput สูง · ใช้กับ: รับส่งภาพและเสียง · ถ่ายทอดสดข่าว · broadband · อินเทอร์เน็ตบนเครื่องบินและเรือ
- **LEO constellation**: วงโคจร **< 2,000 km** · latency **~100 ms** · ครอบคลุมทุกที่ (ubiquitous) · ความหนาแน่นเครือข่าย · ความเร็วสูง · ใช้กับ: อินเทอร์เน็ตทั่วโลกหน่วงต่ำ · การเดินเรือและการบิน · IoT, smart farm · ยานพาหนะและรถไฟขณะเคลื่อนที่ · ภารกิจสำคัญของรัฐและ NGO

## ★ ดาวเทียม OneWeb (p.5–9)
- มวล ~**147–150 kg** · ขนาด ~40×30×25 cm (ก่อนกางแผง กางแล้วราวเครื่องซักผ้าเล็ก)
- วงโคจร ~**1,200 km (LEO)** · inclination ~**87–87.5°** (near-polar) · **12 ระนาบ** · ความเร็ว ~**27,000 km/h** (อีกหน้าบอก 26,110) · คาบ ~**109 นาที** (~13 รอบต่อวัน) · อายุออกแบบ ~**5 ปี**
- รวม **648 ดวง** ที่ ~1,200 km (745 ไมล์) · ใช้งานหลัก **576 ดวง** แบ่ง 12 ระนาบ **ระนาบละ 48** · อีก **72 ดวงเป็นดาวเทียมสำรอง** (redundant)
- โคจรแนว **เหนือ–ใต้ และ ใต้–เหนือ**
@img nsat-9 | 16 user beam แบบ Venetian blind และความจุต่อ beam
- แต่ละดวงมี **16 RF beam** เรียงแบบ **Venetian Blind Pattern** · footprint ซ้อนกับดวงข้างเคียงเล็กน้อยให้ต่อเนื่องไร้รอยต่อ
- beam ครอบคลุมพื้นที่หนึ่ง **11–15 วินาที** ต่อครั้ง · **user terminal เห็นดาวเทียมดวงหนึ่งได้ 2–3 นาที**
- beam กว้าง ~**1,600 km ตะวันออก–ตะวันตก** × ~**65 km เหนือ–ใต้** · รวม 16 beam ≈ 1,600 × 1,040 km ≈ 1.66 ล้านตร.กม.
- **Forward link**: beam ละ 1 carrier · **250 MHz** · **Reverse link**: 6 carrier × **20 MHz** (รวม 125 MHz)
- beam ละ ~**480 Mbps** (**download 400 / upload 80 Mbps**)

## ★ สถานี gateway และคลื่นความถี่ (p.14–18, 22)
- **SNP (Satellite Network Portal) Gateway** อยู่ที่ **สถานีดาวเทียมสิรินธร** อ.สิรินธร จ.อุบลราชธานี · ต่อกับ **NT International Internet Gateway (NT-IIG)**
@img nsat-22 | SNP ↔ ดาวเทียม ใช้ Ka-band · ดาวเทียม ↔ user terminal ใช้ Ku-band
- **SNP ↔ ดาวเทียม: Ka-band** · uplink 27.5–29.1 / 29.5–30.0 GHz · downlink 17.8–18.6 / 18.8–19.3 GHz · RHCP + LHCP
- **ดาวเทียม ↔ user terminal: Ku-band** · uplink **14.0–14.5 GHz** (LHCP) · downlink **10.7–12.7 GHz** (RHCP)
- **Forward link (FWD) = outbound** · **Return link (RTN) = inbound**
- รองรับ fixed land, aviation, maritime, land mobility

## ★ ใบอนุญาต (p.20)
- ใบอนุญาตให้ใช้ช่องสัญญาณดาวเทียมต่างชาติ (**Landing Rights License**) สำหรับ OneWeb
- **ใบอนุญาตประกอบกิจการโทรคมนาคมแบบที่สาม**: บริการ satellite uplink–downlink และอินเทอร์เน็ตผ่านดาวเทียม

## ★ บริการ NT nexConnect (p.23–41)
- กลุ่มบริการ: **Land** = **Fixed** · **COTP (Communication On The Pause)** · **COTM (Communication On The Move)** · และ **Maritime**
@img nsat-25 | MIR (rate สูงสุด) กับ CIR (rate ที่รับประกัน)
- **MIR (Maximum Information Rate)** = rate สูงสุดที่ได้ · **CIR (Committed Information Rate)** = bandwidth ที่**รับประกัน** · ส่วนเกิน CIR ไม่รับประกัน
- **User terminal**: Kymeta **u8** = **electronically scanned array (ESA)** ตามดาวเทียมและสลับดวงในระดับมิลลิวินาที · มี Data port, Admin port, Power port · Intellian, Hughes, Inster · มีแอปมือถือช่วยติดตั้งและ monitor
- ส่วนประกอบใน radome: BFN (beam forming network) · GPS (dual GNSS) · RCM (RF converter) · **SSM (Satellite Subscriber Module)** · ACU (antenna control unit)
- **UT แบบ Full-Duplex (FD)**: **100/20 Mbps** · **Half-Duplex (HD)**: **50/10 Mbps**
- ติดตั้ง ODU ภายในมุมยก (elevation) **±2°** · ระวังสิ่งบังและสัญญาณรบกวน

**Connectivity mode** (p.38)
@img nsat-38 | 3 โหมดการเชื่อมต่อ
- **1 NAPT (Network Address Port Translation)**: อินเทอร์เน็ตทั่วไป · **UT แจก IP ให้ client สูงสุด 126 เครื่อง**
- **2 1:1 NAT**: ใช้อินเทอร์เน็ตและทำ solution ร่วม เช่น **IP phone, CCTV, remote access** · **ต้องมี router เพิ่ม**
- **3 Routed**: 2 routed subnet หลัง router ลูกค้า สำหรับ private network (**ยังไม่เปิดให้บริการ**)

**การเสนอราคา** (p.43–57): ราคา = **(1) Connectivity Service Plan + (2) User Terminal Class + (3) Installation** · ค่าติดตั้ง Land: ไม่เกิน 100 km จากสำนักงาน NT **5,000 บาท/จุด** · เกิน 100 km **8,000 บาท/จุด** · Maritime คิดตามจริง

**Use cases** (p.59–70): ซ้อมภัยพิบัติกับสภากาชาด (สตูล) · น้ำท่วมหาดใหญ่ · เหมือง Siam City Cement · ชุมชนพื้นที่สูงอุ้มผาง · ฝึกทหารปืนใหญ่ · กรมที่ดิน · telemedicine · เรือโดยสารเกาะสมุย/พะงัน/เต่า · แท่นขุดเจาะน้ำมัน`}
};

CONTENT['231']['ฝึกทำข้อสอบ']={file:'',sum:'',full:'',quiz:[{"l": "Ch4", "code": "", "q": "หน้าที่ใดของ network layer ที่ทำ \"ภายใน router ตัวเดียว\" ระดับ nanosecond ด้วย hardware", "ch": ["Flow control", "Routing (control plane)", "Forwarding (data plane)", "Congestion control"], "a": 2, "why": "forwarding = ย้าย packet จาก input ไป output link ของ router เดียว อยู่ใน data plane ส่วน routing เป็นงานทั้งเครือข่ายใน control plane"}, {"l": "Ch4", "code": "", "q": "จุดแข็งของ SDN เมื่อเทียบกับ traditional per-router control plane คือข้อใด", "ch": ["Stability & Fault tolerance แบบกระจายศูนย์", "ไม่ต้องมี forwarding table", "ทำงานได้โดยไม่ต้องมี controller", "Agility & Automation (คุมรวมศูนย์ ปรับเส้นทางได้ทันที)"], "a": 3, "why": "สไลด์ p.16: traditional เด่นเรื่อง stability/fault tolerance ส่วน SDN เด่นเรื่อง agility & automation"}, {"l": "Ch4", "code": "", "q": "Internet service model แบบ best effort รับประกันอะไร", "ch": ["รับประกัน order แต่ไม่รับประกัน timing", "ไม่รับประกันทั้ง bandwidth, loss, order และ timing", "รับประกันว่า packet ไม่หาย", "รับประกัน bandwidth ขั้นต่ำ"], "a": 1, "why": "ตาราง service model: Internet best effort = none/no/no/no"}, {"l": "Ch4", "code": "", "q": "ค่า Protocol field = 17 ใน IP header หมายถึง payload เป็นโปรโตคอลใด", "ch": ["OSPF", "ICMP", "UDP", "TCP"], "a": 2, "why": "1 ICMP · 2 IGMP · 6 TCP · 17 UDP · 47 GRE · 89 OSPF"}, {"l": "Ch4", "code": "", "q": "ข้อใดถูกต้องเกี่ยวกับ TTL", "ch": ["ค่าเริ่มต้นของ Windows คือ 64", "ลดลงทีละ 1 ทุก router และใช้กัน routing loop", "คงที่ตลอดทางเหมือน Protocol field", "เพิ่มขึ้นทีละ 1 ทุก hop"], "a": 1, "why": "TTL ลดลง 1 ทุก router · Linux/Mac เริ่ม 64 Windows เริ่ม 128"}, {"l": "Ch4", "code": "", "q": "IP datagram ขนาด data 4,000 byte ผ่าน link MTU 1,500 byte ชิ้นที่ 3 มี offset เท่าใด", "ch": ["185", "1480", "370", "2960"], "a": 2, "why": "data/ชิ้น = 1480 → ชิ้น 3 เริ่ม byte 2960 → 2960/8 = 370"}, {"l": "Ch4", "code": "", "q": "data 3,200 byte, MTU 1,000 byte (header 20) แต่ละชิ้น (ยกเว้นชิ้นสุดท้าย) จะมี data กี่ byte", "ch": ["980", "800", "1000", "976"], "a": 3, "why": "1000−20 = 980 หาร 8 ไม่ลงตัว ปัดลงเป็น 122×8 = 976"}, {"l": "Ch4", "code": "", "q": "จากโจทย์ data 3,200 byte MTU 1,000 ชิ้นสุดท้ายมี data และ offset เท่าใด", "ch": ["292 byte, offset 244", "272 byte, offset 366", "272 byte, offset 2928", "224 byte, offset 366"], "a": 1, "why": "3200 − 3×976 = 272 · เริ่มที่ byte 2928 → 2928/8 = 366 (292 คือ total length รวม header)"}, {"l": "Ch4", "code": "", "q": "ถ้า DF bit = 1 และ datagram ใหญ่กว่า MTU ของ link ถัดไป router จะทำอะไร", "ch": ["หั่น datagram ตามปกติ", "ส่งต่อทั้งก้อนโดยไม่สน MTU", "drop datagram แล้วส่ง ICMP error กลับ", "เก็บไว้ใน buffer รอ MTU ใหญ่ขึ้น"], "a": 2, "why": "DF = Don't Fragment ห้ามหั่น ใหญ่เกินจึงถูก drop และส่ง ICMP"}, {"l": "Ch4", "code": "", "q": "fragment ทุกชิ้นของ datagram เดียวกันมีค่าใดเท่ากันเสมอ", "ch": ["Fragment offset", "Total length", "MF flag", "Identification (16-bit ID)"], "a": 3, "why": "ปลายทางใช้ ID จับกลุ่ม fragment แล้วใช้ offset เรียงลำดับ"}, {"l": "Ch4", "code": "", "q": "การประกอบ fragment กลับเป็น datagram เดิมเกิดขึ้นที่ใด", "ch": ["ที่ DHCP server", "ที่ปลายทาง (destination host) เท่านั้น", "ที่ router ตัวถัดไป", "ที่ router ที่หั่น"], "a": 1, "why": "IP reassembly ทำที่ปลายทางสุดท้ายเท่านั้น"}, {"l": "Ch4", "code": "", "q": "IP ใดเป็น private address ตาม RFC 1918", "ch": ["11.0.0.1", "172.32.0.1", "192.169.1.1", "172.20.5.1"], "a": 3, "why": "private: 10/8, 172.16.0.0–172.31.255.255, 192.168/16 · 172.32 อยู่นอกช่วง"}, {"l": "Ch4", "code": "", "q": "Class D (224.0.0.0–239.255.255.255) ใช้ทำอะไร", "ch": ["Private LAN", "สงวนไว้วิจัย", "Multicast", "Loopback"], "a": 2, "why": "Class D = multicast · Class E = วิจัย/ทดลอง · 127.0.0.1 = loopback"}, {"l": "Ch4", "code": "", "q": "subnet /26 มี IP ที่แจกให้ host ได้จริงกี่หมายเลข", "ch": ["64", "126", "62", "30"], "a": 2, "why": "2^(32−26) = 64 หัก network กับ broadcast เหลือ 62"}, {"l": "Ch4", "code": "", "q": "192.168.10.0/26 broadcast address ของวงแรกคือข้อใด", "ch": ["192.168.10.64", "192.168.10.255", "192.168.10.62", "192.168.10.63"], "a": 3, "why": "block 64 → .0–.63 · broadcast = .63"}, {"l": "Ch4", "code": "", "q": "IP 10.10.15.110/28 อยู่ใน network address ใด", "ch": ["10.10.15.96", "10.10.15.112", "10.10.15.100", "10.10.15.64"], "a": 0, "why": "block 16: 16×6 = 96, 16×7 = 112 → วง .96–.111"}, {"l": "Ch4", "code": "", "q": "ต้องการวงที่รองรับ 50 เครื่อง ควรใช้ prefix ใดที่เปลือง IP น้อยที่สุด", "ch": ["/26", "/24", "/27", "/25"], "a": 0, "why": "50+2 = 52 → 2^6 = 64 → 32−6 = /26 (/27 มีแค่ 30 เครื่อง)"}, {"l": "Ch4", "code": "", "q": "subnet mask ของ /27 คือข้อใด", "ch": ["255.255.255.248", "255.255.255.224", "255.255.255.240", "255.255.255.192"], "a": 1, "why": "/27 → host 5 bit → block 32 → 256−32 = 224"}, {"l": "Ch4", "code": "", "q": "ลิงก์ router ต่อ router (point-to-point) นิยมใช้ prefix ใด", "ch": ["/32", "/30", "/28", "/24"], "a": 1, "why": "/30 มี 4 IP ใช้ได้ 2 พอดีสำหรับ router 2 ฝั่ง"}, {"l": "Ch4", "code": "", "q": "หลักการจัด VLSM ที่ถูกต้องคือข้อใด", "ch": ["ใช้ได้เฉพาะ Class A", "จัดวงเล็กก่อนเพื่อประหยัด IP", "ทุกวงต้องใช้ mask เท่ากัน", "จัดวงที่ต้องการเครื่องมากที่สุดก่อน แล้วไล่ไปวงเล็ก"], "a": 3, "why": "VLSM = แบ่งวงขนาดต่างกัน เรียงจากใหญ่ไปเล็กเพื่อไม่ให้ block ชนกัน"}, {"l": "Ch4", "code": "", "q": "CIDR ย่อมาจากอะไร และแก้ปัญหาใด", "ch": ["Classless InterDomain Routing แก้การแบ่ง class ตายตัวที่เปลือง IP", "Common IP Directory Resolution แปลงชื่อเป็น IP", "Classful Internet Domain Routing แบ่ง class ให้ละเอียดขึ้น", "Centralized IP Distribution แจก IP อัตโนมัติ"], "a": 0, "why": "CIDR = a.b.c.d/x กำหนดความยาว network ได้อิสระ"}, {"l": "Ch4", "code": "", "q": "ลำดับข้อความ DHCP ที่ถูกต้องคือข้อใด", "ch": ["Request → Offer → Discover → ACK", "Discover → Offer → Request → ACK", "Offer → Discover → ACK → Request", "Discover → Request → Offer → ACK"], "a": 1, "why": "DORA"}, {"l": "Ch4", "code": "", "q": "DHCP discover ส่งจาก IP ใดไปยัง IP ใด", "ch": ["127.0.0.1 ไป 255.255.255.255", "192.168.1.1 ไป 0.0.0.0", "255.255.255.255 ไป 0.0.0.0", "0.0.0.0 ไป 255.255.255.255"], "a": 3, "why": "client ยังไม่มี IP จึงใช้ 0.0.0.0 และ broadcast · port client 68 server 67"}, {"l": "Ch4", "code": "", "q": "นอกจาก IP address แล้ว DHCP ให้ข้อมูลใดได้อีก", "ch": ["routing table ทั้งเครือข่าย", "default gateway, DNS server และ subnet mask", "public key ของ server", "MAC address ของ host"], "a": 1, "why": "สไลด์ p.48: first-hop router, DNS server, network mask"}, {"l": "Ch4", "code": "", "q": "ข้อใดเป็นข้อถกเถียง (controversy) ของ NAT", "ch": ["เปิดให้คนนอกเข้าถึงเครื่องข้างในได้ตรง", "ละเมิด end-to-end argument เพราะอุปกรณ์ชั้น network ไปแก้ port", "ทำให้ต้องขอ public IP หลายหมายเลข", "ใช้ไม่ได้กับ IPv4"], "a": 1, "why": "ข้อถกเถียง: router ควรทำแค่ layer 3, ควรแก้ด้วย IPv6, violate end-to-end, NAT traversal"}, {"l": "Ch4", "code": "", "q": "สิ่งใด \"ไม่มี\" ใน IPv6 header เมื่อเทียบกับ IPv4", "ch": ["source address", "flow label", "hop limit", "checksum, fragmentation และ options"], "a": 3, "why": "IPv6 ตัด checksum, fragmentation/reassembly, options · header คงที่ 40 byte"}, {"l": "Ch4", "code": "", "q": "การส่ง IPv6 datagram ผ่าน router ที่รองรับแค่ IPv4 ใช้วิธีใด", "ch": ["Tunneling: ห่อ IPv6 datagram เป็น payload ใน IPv4 datagram", "NAT แปลง IPv6 เป็น IPv4 ทุก hop", "ปิด IPv4 ทั้งโลกพร้อมกัน (flag day)", "Fragmentation"], "a": 0, "why": "\"packet within a packet\""}, {"l": "Ch4", "code": "", "q": "ใน OpenFlow ถ้าต้องการให้ switch ทำหน้าที่ firewall บล็อก ssh ต้องตั้ง rule ใด", "ch": ["match TCP dst port 22 → drop", "match dest MAC → flood", "match longest IP prefix → forward", "match IP+port → rewrite"], "a": 0, "why": "firewall = match IP + TCP/UDP port → permit/deny · ssh ใช้ port 22"}, {"l": "Ch4", "code": "", "q": "ใน OpenFlow abstraction อุปกรณ์ใดมี action = rewrite address และ port", "ch": ["Switch", "Router", "Firewall", "NAT"], "a": 3, "why": "Router forward · Switch forward/flood · Firewall permit/deny · NAT rewrite"}, {"l": "Ch4", "code": "", "q": "ส่วนใดของ flow table entry ใช้แก้ปัญหาเมื่อ pattern หลายอันทับกัน", "ch": ["Counters", "Priority", "Action", "Match"], "a": 1, "why": "priority กำหนดว่า rule ไหนชนะ · counters นับ byte/packet"}, {"l": "Ch4", "code": "", "q": "Middlebox ตาม RFC 3234 คืออะไร", "ch": ["host ที่เป็น DNS server", "router ที่อยู่ตรงกลาง AS", "switch layer 2 ทั่วไป", "อุปกรณ์กลางทางที่ทำหน้าที่นอกเหนือจาก router มาตรฐาน เช่น firewall, NAT, load balancer"], "a": 3, "why": "ตัวอย่าง: firewall, IDS, NAT, load balancer, cache"}, {"l": "Ch4", "code": "", "q": "\"thin waist\" ของ Internet hourglass หมายถึงอะไร", "ch": ["IP เป็นโปรโตคอลเดียวตรงกลางที่ทุกอุปกรณ์ต้องมี", "Ethernet เป็น link layer เดียว", "TCP เป็นโปรโตคอลเดียวของ transport", "HTTP เป็น app เดียว"], "a": 0, "why": "ชั้นบนและล่างมีหลายโปรโตคอล แต่ network layer มี IP ตัวเดียว"}, {"l": "Ch5", "code": "", "q": "โปรโตคอลใดเป็น link-state ใช้ Dijkstra และ flood ข้อความตรงบน IP", "ch": ["EIGRP", "RIP", "OSPF", "BGP"], "a": 2, "why": "OSPF flood LSA ตรงบน IP (protocol 89) ทุก router มี topology เต็ม"}, {"l": "Ch5", "code": "", "q": "RIP แลก distance vector ทุกกี่วินาที", "ch": ["5 วินาที", "180 วินาที", "30 วินาที", "60 วินาที"], "a": 2, "why": "RIP (RFC 1723) แลก DV ทุก 30 วินาที"}, {"l": "Ch5", "code": "", "q": "ใน hierarchical OSPF router ที่ต่อกับ AS อื่นเรียกว่าอะไร", "ch": ["Area border router", "Backbone router", "Boundary router", "Internal router"], "a": 2, "why": "area border router สรุปเส้นทางของ area ให้ backbone · boundary router ต่อ AS อื่น"}, {"l": "Ch5", "code": "", "q": "BGP เป็นโปรโตคอลประเภทใด และคุยผ่านอะไร", "ch": ["link state ผ่าน UDP", "path vector ผ่าน UDP", "path vector ผ่าน TCP", "distance vector ผ่าน IP โดยตรง"], "a": 2, "why": "BGP peers แลกข้อความผ่าน TCP แบบ semi-permanent"}, {"l": "Ch5", "code": "", "q": "BGP message ใดใช้ประกาศ path ใหม่หรือถอน path เก่า", "ch": ["UPDATE", "KEEPALIVE", "OPEN", "NOTIFICATION"], "a": 0, "why": "OPEN เปิด session · KEEPALIVE รักษาการเชื่อมต่อ · NOTIFICATION แจ้ง error/ปิด"}, {"l": "Ch5", "code": "", "q": "เกณฑ์แรกที่ BGP ใช้เลือก route คือข้อใด", "ch": ["NEXT-HOP ใกล้ที่สุด", "AS-PATH สั้นที่สุด", "IP address น้อยที่สุด", "Local preference (policy)"], "a": 3, "why": "ลำดับ: local pref → shortest AS-PATH → closest NEXT-HOP (hot potato) → อื่น ๆ"}, {"l": "Ch5", "code": "", "q": "Hot potato routing คืออะไร", "ch": ["เลือก gateway ที่ intra-domain cost ต่ำสุด ไม่สน inter-domain cost", "เลือก AS-PATH ที่สั้นที่สุดเสมอ", "ส่ง packet ให้ทุก gateway พร้อมกัน", "เลือก route ที่มี local preference สูงสุด"], "a": 0, "why": "รีบส่ง packet ออกจาก AS ตัวเองให้เร็วที่สุด"}, {"l": "Ch5", "code": "", "q": "eBGP ต่างจาก iBGP อย่างไร", "ch": ["eBGP รับ reachability จาก AS ข้างเคียง ส่วน iBGP กระจายข้อมูลภายใน AS", "eBGP ใช้ UDP iBGP ใช้ TCP", "eBGP ทำงานบน host iBGP ทำงานบน router", "eBGP ใช้ใน AS เดียว iBGP ใช้ระหว่าง AS"], "a": 0, "why": "gateway router รันทั้ง eBGP และ iBGP"}, {"l": "Ch5", "code": "", "q": "ทำไม inter-AS routing ถึงให้ความสำคัญกับ policy มากกว่า performance", "ch": ["admin ของแต่ละ AS อยากคุมว่า traffic วิ่งผ่านใครได้", "เพราะ BGP คำนวณ Dijkstra ไม่ได้", "เพราะ inter-AS มี router น้อย", "เพราะ policy ทำให้ forward เร็วขึ้น"], "a": 0, "why": "intra = admin เดียว เน้น performance · inter = policy มาก่อน"}, {"l": "Ch5", "code": "", "q": "SDN controller คุยกับ network-control application ผ่าน interface ใด", "ch": ["SNMP", "OpenFlow", "Northbound API", "Southbound API"], "a": 2, "why": "northbound = ขึ้นไปหา app · southbound = ลงไปหา switch (เช่น OpenFlow)"}, {"l": "Ch5", "code": "", "q": "OpenFlow message ใดที่ switch ส่งไปหา controller เมื่อ port เปลี่ยนสถานะ", "ch": ["Features", "Modify-state", "Port status", "Packet-out"], "a": 2, "why": "switch→controller: packet-in, flow-removed, port status · ที่เหลือเป็น controller→switch"}, {"l": "Ch5", "code": "", "q": "OpenFlow ทำงานบนโปรโตคอล transport ใด", "ch": ["ICMP", "QUIC", "TCP", "UDP"], "a": 2, "why": "OpenFlow ระหว่าง controller กับ switch ใช้ TCP (เข้ารหัสได้)"}, {"l": "Ch5", "code": "", "q": "traceroute รู้ว่าถึงปลายทางแล้วจาก ICMP ใด", "ch": ["Type 3 Code 3 (port unreachable)", "Type 0 Code 0 (echo reply)", "Type 8 Code 0 (echo request)", "Type 11 Code 0 (TTL expired)"], "a": 0, "why": "router ระหว่างทางตอบ 11/0 · ปลายทางตอบ 3/3 เพราะส่ง UDP ไป port ที่ไม่มีใครฟัง"}, {"l": "Ch5", "code": "", "q": "ping ใช้ ICMP type ใด", "ch": ["11 และ 12", "3 และ 11", "4 และ 9", "8 (echo request) และ 0 (echo reply)"], "a": 3, "why": "8/0 echo request · 0/0 echo reply"}, {"l": "Ch5", "code": "", "q": "SNMP message ใดที่ agent ส่งหา managing server เองเมื่อเกิดเหตุผิดปกติ", "ch": ["Trap", "GetRequest", "GetBulkRequest", "SetRequest"], "a": 0, "why": "Trap = agent แจ้งเอง · Get* = manager ขอ · Set = manager ตั้งค่า"}, {"l": "Ch5", "code": "", "q": "YANG คืออะไรใน network management", "ch": ["คำสั่ง CLI ของ Cisco", "data modeling language ที่ใช้กับ NETCONF", "ฐานข้อมูลของ agent", "โปรโตคอลแทน SNMP แบบ UDP"], "a": 1, "why": "NETCONF ส่ง action/data ตามโมเดลที่เขียนด้วย YANG"}, {"l": "Ch6", "code": "", "q": "UDP demultiplex segment ไปยัง socket โดยดูจากอะไร", "ch": ["dest port อย่างเดียว", "4-tuple (src IP, src port, dest IP, dest port)", "src port อย่างเดียว", "dest IP อย่างเดียว"], "a": 0, "why": "UDP segment ที่ dest port เดียวกันไป socket เดียวกันแม้มาจากต่างต้นทาง"}, {"l": "Ch6", "code": "", "q": "web server port 80 รับ TCP จาก client 3 เครื่องพร้อมกัน server ใช้อะไรแยก socket", "ch": ["4-tuple ของแต่ละการเชื่อมต่อ", "dest IP ของ server", "dest port 80", "sequence number"], "a": 0, "why": "TCP socket ระบุด้วย src IP, src port, dest IP, dest port"}, {"l": "Ch6", "code": "", "q": "UDP header มีขนาดกี่ byte", "ch": ["16", "40", "20", "8"], "a": 3, "why": "src port, dest port, length, checksum อย่างละ 2 byte"}, {"l": "Ch6", "code": "", "q": "ข้อใดไม่ใช่เหตุผลที่แอปเลือกใช้ UDP", "ch": ["ไม่ต้องตั้งการเชื่อมต่อ ไม่เสีย RTT", "header เล็ก", "ไม่มี congestion control ส่งได้เร็วตามต้องการ", "ต้องการ reliable in-order delivery"], "a": 3, "why": "reliable in-order เป็นบริการของ TCP"}, {"l": "Ch6", "code": "", "q": "การบวกเลข 16 bit สองตัวใน Internet checksum แล้วมี carry ออกมา ต้องทำอย่างไร", "ch": ["เติม carry เป็นบิตที่ 17", "นำ carry ไปบวกกลับที่บิตขวาสุด (wraparound) แล้วกลับบิตผลรวม", "หารผลรวมด้วย 2", "ทิ้ง carry แล้วใช้ผลรวมเป็น checksum"], "a": 1, "why": "one's complement sum ต้อง wraparound แล้ว checksum = ส่วนกลับของผลรวม"}, {"l": "Ch6", "code": "", "q": "TCP sequence number นับเป็นหน่วยใด", "ch": ["จำนวน packet ใน window", "มิลลิวินาที", "จำนวน segment", "byte ใน bytestream (เลขของ byte แรกใน segment)"], "a": 3, "why": "ACK number = seq ของ byte ถัดไปที่รอ"}, {"l": "Ch6", "code": "", "q": "A ส่ง Seq=42 ACK=79 data 1 byte (\"C\") B ตอบกลับพร้อม echo ด้วยค่าใด", "ch": ["Seq=43, ACK=79", "Seq=42, ACK=80", "Seq=80, ACK=42", "Seq=79, ACK=43"], "a": 3, "why": "B ส่ง byte ของตัวเองเริ่มที่ 79 และรอ byte ถัดไปของ A คือ 43"}, {"l": "Ch6", "code": "", "q": "EstimatedRTT = 100 ms, SampleRTT ใหม่ = 140 ms, α = 0.125 EstimatedRTT ใหม่คือเท่าใด", "ch": ["140 ms", "102.5 ms", "120 ms", "105 ms"], "a": 3, "why": "0.875×100 + 0.125×140 = 87.5 + 17.5 = 105"}, {"l": "Ch6", "code": "", "q": "สูตร TimeoutInterval ของ TCP คือข้อใด", "ch": ["SampleRTT + DevRTT", "2·EstimatedRTT", "EstimatedRTT × 4", "EstimatedRTT + 4·DevRTT"], "a": 3, "why": "safety margin ใหญ่ขึ้นเมื่อ RTT แกว่ง"}, {"l": "Ch6", "code": "", "q": "TCP receiver ได้ segment มาผิดลำดับ (เจอช่องว่าง) จะทำอย่างไร", "ch": ["ส่ง duplicate ACK ทันที ระบุ seq ของ byte ที่รอ", "ส่ง ACK ของ segment ที่เพิ่งได้", "ทิ้ง segment และไม่ตอบ", "รอ 500 ms แล้วค่อย ACK"], "a": 0, "why": "ตาราง ACK generation RFC 5681"}, {"l": "Ch6", "code": "", "q": "TCP fast retransmit เกิดเมื่อใด", "ch": ["ได้ duplicate ACK 3 ตัวสำหรับข้อมูลเดียวกัน", "timeout 1 ครั้ง", "rwnd เป็น 0", "ได้ SYN ซ้ำ"], "a": 0, "why": "ส่งซ้ำ segment ที่ seq น้อยสุดที่ยังไม่ ACK โดยไม่รอ timeout"}, {"l": "Ch6", "code": "", "q": "TCP flow control ป้องกันอะไร", "ch": ["router ในเครือข่ายแออัด", "packet วนลูป", "buffer ของผู้รับล้น", "ปลอมแปลง IP"], "a": 2, "why": "ผู้รับประกาศ rwnd ผู้ส่งจำกัด in-flight ≤ rwnd · ความแออัดของเครือข่ายเป็นเรื่อง congestion control"}, {"l": "Ch6", "code": "", "q": "ข้อความที่ 2 ของ TCP 3-way handshake (จาก server) มีค่าใด ถ้า client ส่ง SYN seq=x", "ch": ["SYN=1, Seq=y, ACK=1, ACKnum=x+1", "SYN=1, Seq=x+1", "ACK=1, ACKnum=y+1", "FIN=1, ACKnum=x"], "a": 0, "why": "SYN → SYNACK(seq=y, ack=x+1) → ACK(ack=y+1)"}, {"l": "Ch6", "code": "", "q": "ปัญหาของ 2-way handshake ที่ทำให้ TCP ใช้ 3-way คือข้อใด", "ch": ["ไม่รองรับ IPv6", "half-open connection และรับข้อมูลซ้ำ", "ใช้ bandwidth มากเกินไป", "ทำให้ checksum ผิด"], "a": 1, "why": "delay แปรผันและข้อความซ้ำทำให้ server ESTAB ค้างโดยไม่มี client"}, {"l": "Ch6", "code": "", "q": "การตรวจจับ congestion ของ TCP แบบดั้งเดิมเป็นแบบใด", "ch": ["ใช้ ICMP source quench", "ให้ผู้รับคำนวณ cwnd", "End-end: อนุมานจาก loss และ delay", "Network-assisted: router บอก rate ตรง ๆ ทุกครั้ง"], "a": 2, "why": "TCP ใช้ end-end · ECN เป็นส่วนเสริมแบบ network-assisted"}, {"l": "Ch6", "code": "", "q": "AIMD ของ TCP ทำงานอย่างไร", "ch": ["คงที่ตลอด", "เพิ่ม 1 MSS ทุก RTT และลดครึ่งเมื่อเกิด loss", "เพิ่มเป็นสองเท่าทุก RTT และลดเหลือ 1 เมื่อ loss", "เพิ่มครึ่งหนึ่งทุก RTT และลด 1 MSS เมื่อ loss"], "a": 1, "why": "กราฟฟันเลื่อย sawtooth"}, {"l": "Ch6", "code": "", "q": "cwnd = 16 MSS แล้วได้ triple duplicate ACK (TCP Reno) ค่า ssthresh ใหม่คือเท่าใด", "ch": ["1 MSS", "16 MSS", "32 MSS", "8 MSS"], "a": 3, "why": "ssthresh = cwnd/2 = 8 · cwnd = ssthresh + 3 = 11 แล้วเข้า fast recovery"}, {"l": "Ch6", "code": "", "q": "เมื่อเกิด timeout ค่า cwnd จะเป็นเท่าใด", "ch": ["ไม่เปลี่ยน", "1 MSS แล้วเริ่ม slow start", "ssthresh + 3", "ครึ่งหนึ่งของค่าเดิม"], "a": 1, "why": "timeout: ssthresh = cwnd/2, cwnd = 1 MSS (พฤติกรรมแบบ Tahoe)"}, {"l": "Ch6", "code": "", "q": "ในช่วง slow start cwnd เปลี่ยนอย่างไร", "ch": ["เพิ่ม 1 MSS ทุก RTT", "เพิ่มเป็นสองเท่าทุก RTT (exponential)", "คงที่จนเกิด loss", "ลดครึ่งทุก RTT"], "a": 1, "why": "+1 MSS ต่อ ACK → สองเท่าต่อ RTT จนถึง ssthresh"}, {"l": "Ch6", "code": "", "q": "TCP algorithm ใดเป็น default ใน Linux และไต่กลับหา Wmax ด้วยฟังก์ชันกำลังสาม", "ch": ["TCP CUBIC", "TCP Reno", "BBR", "TCP Tahoe"], "a": 0, "why": "CUBIC เพิ่ม W เป็นฟังก์ชัน cubic ของระยะห่างจาก K"}, {"l": "Ch6", "code": "", "q": "BBR ตั้งเป้า ninflight ไว้ที่ค่าใด", "ch": ["rwnd ของผู้รับ", "bottleneck bandwidth × min_RTT (bandwidth-delay product)", "64 KB คงที่", "ขนาด buffer ของ router"], "a": 1, "why": "keep the pipe just full, but no fuller"}, {"l": "Ch6", "code": "", "q": "ECN แจ้ง congestion อย่างไร", "ch": ["router ส่ง ICMP ไปหาผู้ส่ง", "router mark 2 bit ใน IP header แล้วปลายทางตั้ง ECE bit ใน ACK", "ผู้รับลด rwnd เป็น 0", "ผู้ส่ง drop packet เอง"], "a": 1, "why": "network-assisted congestion control"}, {"l": "Ch6", "code": "", "q": "link R มี TCP connection อยู่แล้ว 9 อัน แอปใหม่เปิด 11 connection จะได้ bandwidth ประมาณเท่าใด", "ch": ["R/20", "11R/9", "R/2", "R/10"], "a": 2, "why": "11 จาก 20 connection ≈ R/2 · ถ้าเปิด 1 จะได้ R/10"}, {"l": "Ch6", "code": "", "q": "QUIC ทำงานบนโปรโตคอลใด และใช้กับอะไร", "ch": ["IP โดยตรง ใช้กับ DNS", "SCTP ใช้กับ VoIP", "UDP ใช้กับ HTTP/3", "TCP ใช้กับ HTTP/2"], "a": 2, "why": "QUIC = application-layer บน UDP · 1-RTT/0-RTT · ไม่มี HOL blocking ระหว่าง stream"}, {"l": "Ch6", "code": "", "q": "W = 40,000 byte, RTT = 100 ms average TCP throughput ประมาณเท่าใด", "ch": ["400,000 byte/s", "300,000 byte/s", "30,000 byte/s", "200,000 byte/s"], "a": 1, "why": "3/4 × 40000 / 0.1 = 300,000 byte/s"}, {"l": "Ch6", "code": "", "q": "TCP segment มี Seq=1000 และ data 500 byte ผู้รับจะตอบ ACK number เท่าใด", "ch": ["500", "1001", "1000", "1500"], "a": 3, "why": "ACK = seq + จำนวน byte = 1000 + 500"}, {"l": "Ch6", "code": "", "q": "Host A ส่ง Seq=92 (8 byte) แล้วส่ง Seq=100 (20 byte) ถ้า Seq=92 หายแต่ Seq=100 ถึง ผู้รับจะส่ง ACK อะไร", "ch": ["ไม่ส่ง ACK", "ACK = 120", "duplicate ACK = 92", "ACK = 100"], "a": 2, "why": "ผู้รับยังรอ byte 92 จึงส่ง dup ACK ระบุ 92 ทันที"}, {"l": "Ch6", "code": "", "q": "สถานการณ์ premature timeout: ส่ง Seq=92 และ 100 แล้ว ACK มาช้ากว่า timer ผู้ส่งส่ง 92 ซ้ำ ผู้รับจะตอบอะไร", "ch": ["ACK = 120 (cumulative)", "ACK = 100", "ACK = 92", "ไม่ตอบ"], "a": 0, "why": "ผู้รับได้ข้อมูลถึง byte 119 แล้ว จึงตอบ cumulative ACK 120"}, {"l": "Ch6", "code": "", "q": "ACK=100 หาย แต่ ACK=120 มาถึงก่อน timeout ผู้ส่งต้องทำอย่างไร", "ch": ["ส่ง Seq=92 ซ้ำ", "เริ่ม slow start ใหม่", "ไม่ต้องส่งซ้ำ เพราะ ACK=120 ครอบคลุมแล้ว", "ส่ง Seq=100 ซ้ำ"], "a": 2, "why": "cumulative ACK ครอบ ACK ก่อนหน้าที่หาย"}, {"l": "Ch6", "code": "", "q": "TCP receiver ได้ segment มาตามลำดับ และข้อมูลก่อนหน้า ACK ไปหมดแล้ว จะทำอย่างไร", "ch": ["ทิ้ง segment", "ส่ง duplicate ACK ทันที", "ส่ง ACK พร้อม FIN", "delayed ACK: รอได้สูงสุด 500 ms ถ้าไม่มี segment ถัดไปค่อยส่ง ACK"], "a": 3, "why": "ตาราง ACK generation [RFC 5681]"}, {"l": "Ch6", "code": "", "q": "EstimatedRTT = 200 ms, DevRTT = 25 ms ค่า TimeoutInterval คือเท่าใด", "ch": ["250 ms", "300 ms", "400 ms", "225 ms"], "a": 1, "why": "200 + 4×25 = 300"}, {"l": "Ch6", "code": "", "q": "EstimatedRTT = 80 ms, SampleRTT = 160 ms (α = 0.125) EstimatedRTT ใหม่คือเท่าใด", "ch": ["120 ms", "90 ms", "160 ms", "100 ms"], "a": 1, "why": "0.875×80 + 0.125×160 = 70 + 20 = 90"}, {"l": "Ch6", "code": "", "q": "RcvBuffer = 4096 byte มีข้อมูลค้างใน buffer 1,000 byte ค่า rwnd ที่ผู้รับประกาศคือเท่าใด", "ch": ["3096 byte", "4096 byte", "1000 byte", "5096 byte"], "a": 0, "why": "rwnd = พื้นที่ว่าง = 4096 − 1000"}, {"l": "Ch6", "code": "", "q": "ถ้าผู้รับประกาศ rwnd = 0 ผู้ส่งจะทำอย่างไร", "ch": ["ส่งเร็วขึ้น", "ปิดการเชื่อมต่อทันที", "ลด cwnd เหลือ 1", "หยุดส่งข้อมูลใหม่จนกว่าผู้รับมีที่ว่าง"], "a": 3, "why": "flow control: in-flight ≤ rwnd"}, {"l": "Ch6", "code": "", "q": "ข้อความที่ 3 ของ TCP 3-way handshake (จาก client) มีลักษณะใด", "ch": ["SYN=1, Seq=x", "ACK=1, ACKnum=y+1 และอาจมีข้อมูล client-to-server", "SYN=1, ACK=1, ACKnum=x+1", "FIN=1"], "a": 1, "why": "segment ที่ 3 มีข้อมูลได้ · ทั้งสองฝั่งเข้า ESTAB"}, {"l": "Ch6", "code": "", "q": "state ของ server หลังได้รับ SYN และส่ง SYNACK กลับไปแล้วคือข้อใด", "ch": ["SYNSENT", "LISTEN", "SYN RCVD", "ESTAB"], "a": 2, "why": "server: LISTEN → SYN RCVD → ESTAB · client: SYNSENT → ESTAB"}, {"l": "Ch6", "code": "", "q": "การปิดการเชื่อมต่อ TCP ทำอย่างไร", "ch": ["รอ timeout เอง", "ส่ง RST ทุกครั้ง", "แต่ละฝั่งส่ง segment ที่ FIN bit = 1 และอีกฝั่งตอบ ACK", "ส่ง SYN อีกครั้ง"], "a": 2, "why": "ACK กับ FIN ของตัวเองรวมใน segment เดียวกันได้ และส่ง FIN พร้อมกันได้"}, {"l": "Ch6", "code": "", "q": "ssthresh = 8 MSS เริ่ม cwnd = 1 ในช่วง slow start ค่า cwnd ใน RTT ที่ 1–4 คือข้อใด", "ch": ["1, 3, 5, 7", "1, 2, 4, 8", "1, 2, 3, 4", "2, 4, 6, 8"], "a": 1, "why": "slow start คูณสองทุก RTT จนถึง ssthresh"}, {"l": "Ch6", "code": "", "q": "cwnd = 8 MSS ถึง ssthresh แล้ว (ไม่มี loss) อีก 3 RTT cwnd จะเป็นเท่าใด", "ch": ["9 MSS", "16 MSS", "11 MSS", "64 MSS"], "a": 2, "why": "congestion avoidance เพิ่ม 1 MSS ต่อ RTT: 9, 10, 11"}, {"l": "Ch6", "code": "", "q": "cwnd = 20 MSS เกิด timeout ค่า ssthresh และ cwnd ใหม่คือข้อใด", "ch": ["ssthresh = 20, cwnd = 10", "ssthresh = 10, cwnd = 13", "ssthresh = 5, cwnd = 1", "ssthresh = 10, cwnd = 1"], "a": 3, "why": "timeout: ssthresh = cwnd/2, cwnd = 1 MSS แล้ว slow start"}, {"l": "Ch6", "code": "", "q": "ในกราฟ cwnd ช่วงที่ cwnd ตกลงเหลือครึ่งหนึ่ง (ไม่ใช่ 1) แสดงว่าเกิดอะไร", "ch": ["ได้ triple duplicate ACK (TCP Reno)", "ผู้รับประกาศ rwnd = 0", "slow start เริ่มต้น", "timeout"], "a": 0, "why": "3 dup ACK → ลดครึ่ง · timeout → เหลือ 1"}, {"l": "Ch6", "code": "", "q": "congestion control ต่างจาก flow control อย่างไร", "ch": ["เหมือนกันทุกประการ", "flow control ทำโดย router", "congestion = หลายผู้ส่งเร็วเกินเครือข่าย · flow = ผู้ส่ง 1 เร็วเกินผู้รับ 1", "congestion ใช้ rwnd · flow ใช้ cwnd"], "a": 2, "why": "flow ใช้ rwnd · congestion ใช้ cwnd"}, {"l": "Ch6", "code": "", "q": "ข้อใดเป็นอาการของ congestion ตามสไลด์", "ch": ["checksum ผิด", "port ไม่ตรง", "IP address ซ้ำ", "delay ยาวจากคิวใน router และ packet loss จาก buffer ล้น"], "a": 3, "why": "manifestations: long delays, packet loss"}, {"l": "Ch6", "code": "", "q": "สิ่งใด \"ไม่มี\" ทั้งใน TCP และ UDP", "ch": ["port number", "การรับประกัน delay และ bandwidth", "การ demultiplex", "checksum"], "a": 1, "why": "สไลด์: services not available: delay guarantees, bandwidth guarantees"}, {"l": "Ch6", "code": "", "q": "UDP receiver ทำอะไรเมื่อได้ segment จาก IP", "ch": ["เริ่ม 3-way handshake", "ปรับ cwnd", "ตรวจ checksum ดึง message แล้ว demux ขึ้น app ผ่าน socket", "ส่ง ACK กลับ"], "a": 2, "why": "UDP ไม่มี ACK และ handshake"}, {"l": "Ch6", "code": "", "q": "TCP ถือว่าข้อมูลเป็นแบบใด", "ch": ["frame ขนาดคงที่", "byte stream ไม่มีขอบเขต message", "packet ที่มีหมายเลขลำดับต่อ segment", "message แยกชิ้นเหมือน UDP"], "a": 1, "why": "reliable, in-order byte stream: no message boundaries"}, {"l": "Ch6", "code": "", "q": "bottleneck link เต็มแล้ว ถ้าผู้ส่งส่งเร็วขึ้นอีกจะเกิดอะไร", "ch": ["throughput ไม่เพิ่ม แต่ RTT เพิ่มเพราะคิวยาวขึ้น", "loss หายไป", "throughput เพิ่มเป็นสองเท่า", "RTT ลดลง"], "a": 0, "why": "keep the pipe just full, but no fuller"}, {"l": "5G/Sat", "code": "", "q": "วงโคจร GEO อยู่สูงประมาณเท่าใด", "ch": ["2,000–20,350 km", "300–2,000 km", "35,785.5 km", "1,200 km"], "a": 2, "why": "LEO 300–2,000 · MEO 2,000–20,350 · GEO 35,785.5 km"}, {"l": "5G/Sat", "code": "", "q": "5G NSA (Non-Standalone) ต่างจาก SA อย่างไร", "ch": ["NSA ใช้ 5G RAN ร่วมกับ 4G และใช้ EPC core ของ 4G", "NSA ใช้ 5G core ใหม่ทั้งหมด", "NSA ไม่มี RAN", "NSA ใช้แค่ดาวเทียม"], "a": 0, "why": "SA = แยก RAN และใช้ 5G core ใหม่"}, {"l": "5G/Sat", "code": "", "q": "128-NEA2 และ 128-NIA2 ใช้อัลกอริทึมใด", "ch": ["RSA-2048", "AES-128 (CTR / CMAC)", "ZUC", "SNOW 3G"], "a": 1, "why": "1 SNOW 3G · 2 AES · 3 ZUC · 0 null"}, {"l": "5G/Sat", "code": "", "q": "ภัยแบบ tampering ใน 5G ป้องกันด้วยอะไร", "ch": ["Steganography", "QKD เท่านั้น", "NEA (confidentiality)", "NIA (integrity)"], "a": 3, "why": "eavesdropping → NEA · tampering → NIA"}, {"l": "5G/Sat", "code": "", "q": "อัลกอริทึมใดที่ทำให้ RSA และ ECC ไม่ปลอดภัยเมื่อมีคอมพิวเตอร์ควอนตัม จึงต้องมี PQC", "ch": ["Dijkstra's algorithm", "AIMD", "Bellman-Ford", "Shor's algorithm"], "a": 3, "why": "Shor แยกตัวประกอบและแก้ discrete log ได้เร็ว (Grover ก็กระทบด้วย)"}, {"l": "5G/Sat", "code": "", "q": "กลุ่มดาวเทียม OneWeb มีดาวเทียมใช้งานจริงกี่ดวงและกี่ระนาบ", "ch": ["72 ดวง 12 ระนาบ", "576 ดวง 12 ระนาบ (ระนาบละ 48)", "576 ดวง 48 ระนาบ", "648 ดวง 18 ระนาบ"], "a": 1, "why": "ทั้งหมด 648 = ใช้งาน 576 + สำรอง 72"}, {"l": "5G/Sat", "code": "", "q": "ใน NT nexConnect ลิงก์ระหว่างดาวเทียมกับ user terminal ใช้ย่านความถี่ใด", "ch": ["L-band", "C-band", "Ka-band", "Ku-band"], "a": 3, "why": "SNP ↔ ดาวเทียม = Ka-band · ดาวเทียม ↔ UT = Ku-band"}, {"l": "5G/Sat", "code": "", "q": "ใน NT nexConnect CIR หมายถึงอะไร", "ch": ["rate สูงสุดที่ทำได้", "latency ของ LEO", "จำนวน IP ที่แจกได้", "rate ที่รับประกัน (Committed Information Rate)"], "a": 3, "why": "MIR = rate สูงสุด · CIR = bandwidth ที่รับประกัน"}]};
