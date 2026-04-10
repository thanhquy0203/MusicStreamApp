# 🎵 MusicStreamApp  
Ứng dụng nghe nhạc trực tuyến với **frontend** là **React Native** và **backend** là **Spring Boot**.

---

## ⚙️ Cấu hình Backend (Spring Boot)

### Tạo file `.env` trong thư mục `MusicStreamAppBackEnd/`

Trong thư mục **MusicStreamAppBackEnd**, tạo file `.env` với nội dung sau:

```env
# Database Credentials
DB_HOST=ip_may
DB_USER=user_db
DB_PASS=pass_db

# Cloudinary Credentials
CLOUDINARY_CLOUD_NAME=cloud_name
CLOUDINARY_API_KEY=api_key
CLOUDINARY_API_SECRET=api_secret
```
🔹 Lưu ý:
:--
ip_may là địa chỉ IP hoặc hostname của máy chạy database.
Hãy đảm bảo database đang hoạt động và có thể truy cập từ backend.

---

## 📱 Cấu hình Frontend (React Native)
### Tạo file `.env` trong `my-app/`
Trong thư mục **my-app**, tạo file `.env` với nội dung sau:
```env
EXPO_PUBLIC_API_URL = ip_may
```
🔹 Lưu ý:
:--
Thay ip_may bằng IP của máy chạy backend (ví dụ: 192.168.xxx.xxx).
Nếu bạn dùng Expo, hãy đảm bảo thiết bị và máy tính cùng mạng LAN.

---
## 🧩 Chạy ứng dụng
### 🔹 Backend
```bash
cd MusicStreamAppBackEnd
./mvnw spring-boot:run
```
### 🔹 Frontend
```bash
cd my-app
npm install
npm run start
```
