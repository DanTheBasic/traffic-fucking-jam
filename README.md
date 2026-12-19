# TRAFFIC JAM PROJECT
[canva link](https://canva.link/5816b60s1f1yhiz)

| **ชื่อ** | **roles** | **เหตุผล** |
| -- | -- | -- |
| พีค | Developer | ชอบการลงมือทำและเขียนโค้ด |
| ปุณ | Secretary, Data & Tester | ชอบลองหาข้อมูลไปทั่วและชอบสังเกต |
| ป็อบอาย | Project Lead  | ชอบตามงานเพื่อน และกล้าตัดสินใจในทันที |

ลืมปิดไฟ (ต้นข้าว) เป็น Project CO

---

## วิธีรันโปรเจกต์ (localhost)

ต้องมี Node.js ติดตั้งในเครื่องก่อน จากนั้นเปิด terminal ที่โฟลเดอร์โปรเจกต์แล้วรัน:

```bash
npm install     # ครั้งแรกครั้งเดียว
npm run dev     # เปิดเซิร์ฟเวอร์พัฒนา
```

แล้วเปิดเบราว์เซอร์ไปที่ [http://localhost:3000](http://localhost:3000)

- หน้าเว็บหลัก (frontend): <http://localhost:3000>
- หน้าต้นแบบดีไซน์ (แท็บ design): <http://localhost:3000/design> — ไฟล์ต้นทางอยู่ที่ `design/index.html` (ดูรายละเอียดใน `design/README.md`)

## โครงสร้างโปรเจกต์ (แยก frontend / backend)

```text
frontend/        ส่วนหน้าเว็บ (UI) — แก้หน้าตา/ข้อความที่นี่
  home-page.tsx    หน้าเว็บหลักสำหรับบุคลากร
  globals.css      สไตล์ทั้งหมดของหน้าเว็บ
backend/         ส่วนหลังบ้าน (ข้อมูล + กติกา + API) — แก้ logic ที่นี่
  handlers/        ฟังก์ชัน API จริง ๆ (routes, reports, reports-id, travel-times, design)
  lib/             คำนวณสถานะ/สถิติ/ตรวจสอบข้อมูล (store, travelStats, validation)
  data/            ข้อมูลตัวอย่างและข้อมูลเวลาเดินทาง
shared/          ชนิดข้อมูล (types) ที่ frontend กับ backend ใช้ร่วมกัน
app/             ตัวเชื่อมบาง ๆ ของ Next.js (เสิร์ฟหน้าเว็บ + เปิด route /api/*)
design/          ต้นแบบดีไซน์ "รถติดปะ" (หน้า /design)
docs/            เอกสารประกอบ
```

**หลักการ:** `frontend/` ห้ามอ่านไฟล์ใน `backend/` ตรง ๆ ให้เรียกผ่าน API (`/api/...`) เท่านั้น ส่วน `backend/` ไม่รู้จักหน้าตาเว็บ รู้แค่ข้อมูลที่รับเข้า/ส่งออก ทั้งสองฝั่งใช้ชนิดข้อมูลร่วมจาก `shared/`

## API (backend)

backend ทำงานเป็น Next.js Route Handlers ข้อมูลเก็บใน memory จากไฟล์ `backend/data/sampleData.ts` และข้อมูลเวลาเดินทางจาก `backend/data/travelTimeData.ts` (ยังไม่ต่อ database และไม่มี API key)

| Method | URL | คำอธิบาย |
| -- | -- | -- |
| GET | `/api/routes` | ดูเส้นทางทั้งหมดพร้อมสถานะรถติดล่าสุด |
| GET | `/api/reports` | ดูรายงานทั้งหมด (กรองด้วย `?routeId=route-1` หรือ `?level=jam` ได้) |
| POST | `/api/reports` | เพิ่มรายงานใหม่ |
| GET | `/api/reports/:id` | ดูรายงาน 1 รายการ |
| DELETE | `/api/reports/:id` | ลบรายงาน 1 รายการ |
| GET | `/api/travel-times` | ข้อมูลเวลาเดินทาง + สถิติรายวัน + สรุปภาพรวม |

ระดับความติด (`level`) มี 4 ค่า: `free` (โล่ง), `slow` (ช้า), `jam` (ติด), `very_jam` (ติดมาก)

### สถานะอัตโนมัติจากเวลาเดินทาง

ระบบคำนวณสถานะจากเวลาเดินทางเฉลี่ย (ออกจากบ้าน → ถึงโรงเรียน) โดยข้อมูลอยู่ใน `backend/data/travelTimeData.ts` (26 เที่ยว วันที่ 14, 15, 17 และ 18 ธ.ค. 2026)

| เวลาเดินทางเฉลี่ย | สถานะ |
| -- | -- |
| ≤ 8 นาที | โล่ง (`free`) |
| 9–12 นาที | ช้า (`slow`) |
| 13–16 นาที | ติด (`jam`) |
| ≥ 17 นาที | ติดมาก (`very_jam`) |

หน้าเว็บหลัก (`/`) แสดงสถานะจราจรโดยรวม, สถานะเส้นทางล่าสุดจากรายงานของบุคลากร, ภาพรวมเวลาเดินทางพร้อมกราฟรายวัน และฟอร์มสำหรับให้บุคลากรช่วยกันรายงานสถานะ

ตัวอย่างการเพิ่มรายงาน:

```bash
curl -X POST http://localhost:3000/api/reports \
  -H "Content-Type: application/json" \
  -d '{"routeId":"route-1","level":"jam","reportedBy":"พีค","note":"รถติดหน้าปากซอย"}'
```
