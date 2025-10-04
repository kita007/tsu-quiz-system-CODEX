# ระบบติวสอบ มสธ. (TSU Quiz System)

แพลตฟอร์มติวสอบออนไลน์สำหรับมหาวิทยาลัยสุโขทัยธรรมาธิราช (มสธ.) ที่ออกแบบให้พร้อมใช้งานระดับ Production ครบทั้งส่วนหน้า (React + TypeScript + Tailwind CSS) และส่วนหลัง (Node.js + Express + MongoDB) พร้อมข้อมูลตัวอย่างครบ 15 หน่วย 300 ข้อ และระบบวิเคราะห์ผลแบบเรียลไทม์

## โครงสร้างโปรเจกต์

```
.
├── backend/        # RESTful API, Authentication, Analytics, Database seeding
├── frontend/       # React SPA พร้อมแดชบอร์ด ข้อสอบ และระบบวิเคราะห์ผล
└── README.md
```

## คุณสมบัติหลัก

- ✅ ระบบสมัครสมาชิก/เข้าสู่ระบบด้วย JWT และการตรวจสอบความแข็งแรงของรหัสผ่าน
- ✅ แดชบอร์ดส่วนตัวพร้อมสถิติ กราฟความก้าวหน้า และคำแนะนำจุดอ่อน
- ✅ ระบบทำข้อสอบแบบปรนัย 20 ข้อต่อหน่วย พร้อมเฉลยละเอียดและปุ่มแย้งคำตอบ
- ✅ สรุปผลการทำข้อสอบด้วยกราฟ เปรียบเทียบครั้งก่อน และแนะนำหน่วยที่ควรทบทวน
- ✅ สคริปต์ seed ข้อมูลตัวอย่าง 300 ข้อ พร้อมหน่วยวิชาครบ 15 หน่วย
- ✅ รองรับการขยายเป็น PWA, การติดตั้ง Google Analytics, และการ Deploy ผ่าน Vercel/Railway

## การเริ่มต้นใช้งาน (Backend)

1. ตั้งค่า Environment Variables ตามไฟล์ `backend/.env.example`
2. ติดตั้ง dependencies และคอมไพล์

```bash
cd backend
npm install
npm run build
npm run seed    # เติมข้อมูลตัวอย่าง
npm start
```

## การเริ่มต้นใช้งาน (Frontend)

1. กำหนดค่า API URL ในไฟล์ `.env` (เช่น `VITE_API_URL=http://localhost:4000/api`)
2. ติดตั้ง dependencies และเริ่มต้นเซิร์ฟเวอร์พัฒนา

```bash
cd frontend
npm install
npm run dev
```

## การทดสอบและคุณภาพโค้ด

- `npm run lint` สำหรับตรวจสอบโค้ดสไตล์ (ทั้ง Frontend และ Backend)
- `npm test` (Frontend) สำหรับรัน Vitest (พร้อมเพิ่มเทสได้ในอนาคต)

## การ Deploy

- **Frontend:** Vercel (ตั้งค่า `VITE_API_URL` ให้ชี้ไปยังโดเมนของ Backend)
- **Backend:** Railway หรือแพลตฟอร์ม Node.js ที่รองรับ Docker พร้อมตั้งค่า Environment Variables ให้ครบถ้วน
- **Database:** MongoDB Atlas พร้อม IP Whitelist ให้ Railway/Vercel เข้าถึง

## โครงสร้างฐานข้อมูล

อ้างอิงจากไฟล์ใน `backend/src/models` ครอบคลุม `Users`, `Subjects`, `Units`, `Questions`, `UserAnswers`, และ `QuizSessions` พร้อมดัชนีที่เหมาะสมสำหรับการค้นหาข้อมูลเร็ว

## หมายเหตุ

- โค้ดทั้งหมดจัดระเบียบตามมาตรฐาน ESLint + Prettier และออกแบบให้พร้อมขยายเป็น Microservices หรือเพิ่มฟีเจอร์ขั้นสูง เช่น PWA, Push Notification, หรือ Real-time Collaboration ได้ในอนาคต
- เนื่องจากสภาพแวดล้อมปัจจุบันไม่มีการติดตั้ง Dependencies จริง จึงอาจต้องรัน `npm install` ในเครื่องของคุณก่อนทดสอบ

ขอให้สนุกกับการติวสอบ และหวังว่าจะช่วยให้นักศึกษา มสธ. เตรียมสอบได้อย่างมั่นใจ! 🎓
