window.DIAG=(function(){
const S=(w,h,body)=>`<svg viewBox="0 0 ${w} ${h}" xmlns="http://www.w3.org/2000/svg" class="dg" role="img"><defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0L10,5L0,10z" fill="currentColor"/></marker></defs><g font-family="IBM Plex Sans Thai,system-ui,sans-serif" font-size="14" fill="currentColor">${body}</g></svg>`;
const box=(x,y,w,h,t,sub,cls='')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" class="bx ${cls}"/><text x="${x+w/2}" y="${y+h/2+(sub?-3:5)}" text-anchor="middle" font-weight="600">${t}</text>${sub?`<text x="${x+w/2}" y="${y+h/2+15}" text-anchor="middle" font-size="12" class="mu">${sub}</text>`:''}`;
const ar=(x1,y1,x2,y2,cls='')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" class="ln ${cls}" marker-end="url(#ah)"/>`;
const tx=(x,y,t,a='middle',cls='')=>`<text x="${x}" y="${y}" text-anchor="${a}" class="${cls}">${t}</text>`;
const D={};

// Lab 9: traceroute TTL
D.traceroute=S(760,300,
 box(10,40,100,50,'เครื่องเรา')+box(190,40,100,50,'Router 1')+box(370,40,100,50,'Router 2')+box(550,40,100,50,'Router 3')+tx(705,70,'ปลายทาง →','middle','mu')+
 ar(110,110,190,110,'ac')+tx(150,104,'TTL=1','middle','sm')+tx(240,128,'TTL 1→0 ✕','middle','sm bad')+
 `<path d="M240,138 C240,170 60,170 60,96" class="ln dash" marker-end="url(#ah)"/>`+tx(150,186,'ICMP Type 11 จาก R1','middle','sm')+
 ar(110,214,370,214,'ac')+tx(240,208,'TTL=2','middle','sm')+tx(420,232,'TTL 1→0 ✕','middle','sm bad')+
 `<path d="M420,242 C420,284 60,284 60,96" class="ln dash"/>`+tx(240,278,'ICMP Type 11 จาก R2 · ทำต่อด้วย TTL=3, 4, …','middle','sm')
);

// Lab 11: default gateway
D.gateway=S(760,250,
 `<rect x="10" y="20" width="270" height="210" rx="14" class="zone"/>`+tx(145,44,'วง 192.168.10.0/24','middle','sm mu')+
 `<rect x="480" y="20" width="270" height="210" rx="14" class="zone"/>`+tx(615,44,'วง 192.168.11.0/24','middle','sm mu')+
 box(30,70,110,52,'PC1','.10.10')+box(30,150,110,52,'PC2','.10.11')+box(160,110,100,52,'S1','.10.2')+
 box(620,70,110,52,'PC3','.11.10')+box(620,150,110,52,'PC4','.11.11')+box(500,110,100,52,'S2','.11.2')+
 box(320,96,120,80,'','',' ac2')+tx(380,122,'R1','middle','b')+tx(380,144,'G0/0 = .10.1','middle','xs')+tx(380,162,'G0/1 = .11.1','middle','xs')+
 `<line x1="260" y1="136" x2="320" y2="136" class="ln"/><line x1="440" y1="136" x2="500" y2="136" class="ln"/>`+
 tx(145,222,'gateway = 192.168.10.1','middle','sm ac')+tx(615,222,'gateway = 192.168.11.1','middle','sm ac')
);

// Lab 12: tracert finds the break
D.tracert=S(760,170,
 box(10,40,100,50,'PC1')+box(170,40,100,50,'R1')+box(330,40,100,50,'R2')+box(490,40,100,50,'R3')+box(650,40,100,50,'PC3')+
 `<line x1="110" y1="65" x2="170" y2="65" class="ln ok2"/><line x1="270" y1="65" x2="330" y2="65" class="ln ok2"/><line x1="430" y1="65" x2="490" y2="65" class="ln bad2"/><line x1="590" y1="65" x2="650" y2="65" class="ln"/>`+
 tx(460,58,'✕','middle','bad')+tx(220,120,'hop 1 ตอบ ✓','middle','sm')+tx(380,120,'hop 2 ตอบ ✓ (IP สุดท้ายที่ตอบได้)','middle','sm')+tx(560,120,'* * * timed out','middle','sm bad')+
 tx(380,155,'ปัญหาอยู่ระหว่างอุปกรณ์ที่ตอบได้ตัวสุดท้ายกับตัวถัดไป → เข้าไปดูค่าตั้งของ R2/R3','middle','xs mu')
);

// Lab 13: TCP handshake vs UDP
D.tcp=S(760,330,
 tx(110,24,'Client','middle','b')+tx(330,24,'Server (port 80)','middle','b')+`<line x1="110" y1="34" x2="110" y2="320" class="ln mu2"/><line x1="330" y1="34" x2="330" y2="320" class="ln mu2"/>`+
 ar(110,60,330,90,'ac')+tx(220,62,'1. SYN','middle','sm')+ar(330,110,110,140,'ac')+tx(220,108,'2. SYN + ACK','middle','sm')+ar(110,160,330,190,'ac')+tx(220,162,'3. ACK','middle','sm')+
 ar(110,225,330,255)+tx(220,224,'HTTP GET (ส่งข้อมูลได้แล้ว)','middle','sm')+ar(330,270,110,300)+tx(220,268,'HTTP 200 + ACK','middle','sm')+
 tx(520,24,'Client','middle','b')+tx(680,24,'DNS (UDP 53)','middle','b')+`<line x1="520" y1="34" x2="520" y2="200" class="ln mu2"/><line x1="680" y1="34" x2="680" y2="200" class="ln mu2"/>`+
 ar(520,70,680,100,'ac2')+tx(600,72,'query','middle','sm')+ar(680,120,520,150,'ac2')+tx(600,122,'response','middle','sm')+
 tx(600,232,'UDP: ส่งเลย ไม่มี handshake','middle','sm')+tx(600,252,'ไม่มี sequence / ไม่ส่งซ้ำ','middle','sm mu')
);

// Lab 14: SSH requirements
D.ssh=S(760,150,
 box(10,40,165,64,'hostname','ไม่ใช่ค่าเริ่มต้น')+box(200,40,165,64,'ip domain-name','เช่น CCNA.com')+box(390,40,165,64,'crypto key','generate rsa 1024')+box(580,40,170,64,'user + vty','login local · ssh')+
 ar(175,72,200,72)+ar(365,72,390,72)+ar(555,72,580,72)+tx(380,132,'ขาดข้อใดข้อหนึ่ง → SSH เข้าไม่ได้','middle','sm bad')
);

// Lab 15 topology
D.lab15=S(760,230,
 box(300,20,160,60,'RTR-A','',' ac2')+tx(470,40,'G0/0/0 = 192.168.1.1 (ไป SW-1)','start','xs')+tx(470,58,'G0/0/1 = 192.168.2.1 (ไป Remote PC)','start','xs')+
 box(110,120,150,56,'SW-1','SVI 192.168.1.254')+box(10,190,110,34,'PC .1.2','','sm2')+box(250,190,120,34,'Laptop .1.10','','sm2')+
 box(560,130,170,56,'Remote PC','192.168.2.10')+
 `<line x1="340" y1="80" x2="210" y2="120" class="ln"/><line x1="420" y1="80" x2="640" y2="130" class="ln"/><line x1="160" y1="176" x2="65" y2="190" class="ln"/><line x1="210" y1="176" x2="300" y2="190" class="ln"/>`
);

// OS3: priority Gantt (p.25 example)
D.priority=(()=>{const seg=[['P2',0,1],['P5',1,6],['P1',6,16],['P3',16,18],['P4',18,19]],sx=36,ox=20;let b='';
 seg.forEach(([n,a,e],i)=>{b+=`<rect x="${ox+a*sx}" y="40" width="${(e-a)*sx}" height="46" class="bx g${i}"/>`+tx(ox+(a+e)/2*sx,68,n,'middle','b');b+=tx(ox+a*sx,108,a,'middle','sm')});
 b+=tx(ox+19*sx,108,19,'middle','sm')+tx(ox,24,'ลำดับตาม priority (เลขน้อยก่อน): P2 → P5 → P1 → P3 → P4','start','sm mu')+tx(ox,140,'turnaround = เวลาเสร็จ − 0 → (1 + 6 + 16 + 18 + 19) / 5 = 12','start','sm');return S(730,160,b)})();

// OS3: FIFO vs SJF convoy
D.convoy=(()=>{const sx=4.6,ox=90;let b='';const row=(y,lab,seg)=>{b+=tx(10,y+28,lab,'start','b');seg.forEach(([n,a,e],i)=>{b+=`<rect x="${ox+a*sx}" y="${y}" width="${(e-a)*sx}" height="40" class="bx g${n==='A'?0:n==='B'?1:2}"/>`+tx(ox+(a+e)/2*sx,y+26,n,'middle','b')});};
 row(20,'FIFO',[['A',0,100],['B',100,110],['C',110,120]]);b+=tx(ox+120*sx+8,46,'เฉลี่ย 110','start','sm bad');
 row(80,'SJF',[['B',0,10],['C',10,20],['A',20,120]]);b+=tx(ox+120*sx+8,106,'เฉลี่ย 50','start','sm ok');
 [0,20,40,60,80,100,120].forEach(t=>b+=tx(ox+t*sx,142,t,'middle','xs mu'));return S(760,150,b)})();

// OS6: disk arm movement
D.disk=(()=>{const W=720,ox=100,sx=(W-ox-24)/40,dy=34;const seq={FCFS:[11,1,36,16,34,9,12],SSF:[11,12,9,16,1,34,36],Elevator:[11,12,16,34,36,9,1]},tot={FCFS:111,SSF:61,Elevator:60};let b='',y=30;
 [0,5,10,15,20,25,30,35,40].forEach(c=>b+=tx(ox+c*sx,18,c,'middle','xs mu'));
 Object.entries(seq).forEach(([n,s],k)=>{const y0=y;b+=tx(ox-8,y0+8,n,'end','sm b');let pts=s.map((c,i)=>`${ox+c*sx},${y0+i*12}`).join(' ');
  b+=`<polyline points="${pts}" class="ln g${k}s" fill="none"/>`;s.forEach((c,i)=>b+=`<circle cx="${ox+c*sx}" cy="${y0+i*12}" r="3.5" class="dot g${k}"/>`);
  b+=tx(ox-8,y0+28,`รวม ${tot[n]}`,'end','sm');y+=7*12+dy});return S(W,y-10,b)})();

return D})();
