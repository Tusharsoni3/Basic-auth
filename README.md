# 🔐 Basic Authentication Boilerplate (Node.js + PostgreSQL)

A clean and minimal **backend-only authentication boilerplate** built with **Node.js, Express, and PostgreSQL**.  
This project is intended to serve as a **starter template** for building apps that require user authentication (signup, login, logout routes).

It provides a solid foundation that you can extend with roles, OAuth, refresh tokens, email verification, etc.

---

## 🚀 Features

- User registration (signup)
- User login (authentication)
- Password hashing & secure storage
- JWT-based authentication 
- PostgreSQL database integration
- Environment-based configuration
- Clean and modular project structure
- Ready-to-use boilerplate for future projects

---

## 🛠️ Tech Stack

- **Backend:** Node.js, Express  
- **Database:** PostgreSQL  
- **Authentication:** JWT   
- **Security:** bcrypt for password hashing  
- **Config:** dotenv  

---

```bash

⚙️ Getting Started
git clone https://github.com/Tusharsoni3/basic_auth.git
cd basic_auth.git
npm install

⚙️ Setup environment variables
PORT = 
JWT_SECRET = 
NODE_ENV = 
HOST =
DB_PORT = 
USER = 
DB_PASSWORD = 
DATABASE_NAME =

Run the server
npm run dev
http://localhost:5000

