# 🎓 SCDL College Management System

A **College Management Web Application** developed for **Symbiosis Centre for Distance Learning (SCDL)**.  
It helps **students, faculty, and administrators** manage academic activities like registrations, courses, results, and communication.

---

## 🚀 Features

### 👨‍🎓 Student
- Register & Login  
- Manage Profile  
- Enroll in Courses  
- View Results & Notices  

### 🛠️ Admin
- Manage Students & Faculty  
- Approve Registrations  
- Create Courses & Subjects  
- Publish Results & Notices  

### 📞 Contact Us
- Submit queries & feedback (connected to backend)

---

## 🛠️ Tech Stack

- **Frontend:** Angular 18, HTML, CSS, TypeScript, Bootstrap  
- **Backend:** Spring Boot (Java)  
- **Database:** MySQL  
- **API:** REST APIs  

---

## ⚙️ Setup Instructions

### 🔹 Frontend (Angular)

cd frontend
npm install
ng serve
Runs at → http://localhost:4200

🔹 Backend (Spring Boot)
cd backend
# Configure application.properties with MySQL credentials
mvn spring-boot:run
Runs at → http://localhost:8080

📂 Project Structure
SCDL-Project/
├── frontend/      # Angular frontend
├── backend/       # Spring Boot backend
├── README.md      # Documentation
└── .gitignore