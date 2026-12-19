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

แล้วเปิดเบราว์เซอร์ไปที่ <[http://localhost:3000](http://localhost:3000/design)>

- หน้าต้นแบบดีไซน์ (แท็บ design): <http://localhost:3000/design> — ไฟล์ต้นทางอยู่ที่ `design/index.html` (ดูรายละเอียดใน `design/README.md`)

## API (backend)

ใช้ Next.js Route Handlers ข้อมูลเก็บใน memory จากไฟล์ `data/sampleData.ts` และข้อมูลเวลาเดินทางจาก `data/travelTimeData.ts` (ยังไม่ต่อ database และไม่มี API key)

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

ระบบคำนวณสถานะจากเวลาเดินทางเฉลี่ย (ออกจากบ้าน → ถึงโรงเรียน) โดยข้อมูลอยู่ใน `data/travelTimeData.ts` (26 เที่ยว วันที่ 14, 15, 17 และ 18 ธ.ค. 2026)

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
