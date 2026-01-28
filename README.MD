# 🟢 User Management API

REST API sederhana untuk manajemen user menggunakan **Node.js**, **Express**, **MongoDB**, **JWT**, dan **bcrypt**.

## ✨ Fitur

- Register user
- Login user (JWT Authentication)
- Baca semua user
- Perbarui user
- Hapus user
- Password terenkripsi (bcrypt)
- Password tidak dikirim ke response

---

## 🛠️ Teknologi

- Node.js
- Express.js
- MongoDB + Mongoose
- JSON Web Token (JWT)
- bcrypt
- dotenv

---

## 📂 Struktur Folder

```bash
src/
├── controllers/
│   └── userController.js
├── services/
│   └── userService.js
├── models/
│   └── userSchema.js
├── routes/
│   └── userRoutes.js
├── config/
│   └── db.js
└── app.js
⚙️ Instalasi
git clone https://github.com/noob-legend/user-management-api.git
cd user-management-api
npm install
🔐 Konfigurasi Environment
Buat file .env

PORT=3000
MONGO_URI=mongodb://localhost:27017/db_name
SECRET_JWT=secret_key_kamu
▶️ Menjalankan Server
npm run dev
atau

npm start
📌 Endpoint API
Register
POST /api/users/register
Body:

{
  "email": "user@mail.com",
  "sandi": "password123"
}
Login
POST /api/users/login
Body:

{
  "email": "user@mail.com",
  "sandi": "password123"
}
Baca Semua User
GET /api/users
Perbarui User
PUT /api/users/:id
Hapus User
DELETE /api/users/:id
🔒 Keamanan
Password di-hash menggunakan bcrypt

JWT expired 1 jam

Password tidak pernah dikirim ke client

👤 Author
noob-legend
```
