
# EduSafe-360

### Prepare. Respond. Survive.

A disaster preparedness and response platform designed for schools, colleges, and communities. EduSafe-360 brings together disaster awareness, interactive safety simulations, AI-assisted image analysis, emergency support resources, and location-based information to promote better preparedness and safer responses.

**[Live Demo](https://edusafe-360.onrender.com)** | **[Portfolio](https://shubham-portfolio-skjha-dev.vercel.app/)**

---

# Application Preview

![EduSafe-360 Homepage](screenshots/homepage.png)

---

# 🚀 Features

## 🔐 Authentication System

- Secure authentication for Students and Teachers.
- Session-based login and logout functionality.
- Password hashing using bcryptjs.
- Role-based access management.

## 🌍 Disaster Awareness & Training

- Interactive disaster awareness and information portal.
- Educational modules covering earthquakes, fires, and floods.
- Interactive, AR/VR-inspired disaster preparedness simulations.
- Disaster simulation games and educational resources.

## 🤖 AI-Powered Hazard Analysis

- Upload images for AI-assisted image analysis.
- Identify possible objects and visual elements in uploaded images.
- Generate safety-related guidance based on the analysis.
- Helps users understand potential hazards and basic safety precautions.

## 🧭 AR/VR Simulations

### [Earthquake Drills](https://edusafe-360.onrender.com/earthquake.html)

Practice essential earthquake safety steps such as Drop, Cover, and Hold On through an interactive simulation.

### [Fire Evacuations](https://edusafe-360.onrender.com/fire.html)

Explore fire safety scenarios and learn basic evacuation practices for safer emergency responses.

### [Flood Safety](https://edusafe-360.onrender.com/flood.html)

Learn basic flood safety practices, including moving to higher ground and avoiding floodwaters.

## 🏥 Local Support & Disaster Monitoring

### [Nearby Hospitals](https://edusafe-360.onrender.com/hospital.html)

Explore hospital information, available contact details, and directions to medical facilities.

### [Staff & Support Team](https://edusafe-360.onrender.com/staffandsupport.html)

Explore location-sharing and reference support points to help understand nearby safety resources.

### [Emergency Contacts](https://edusafe-360.onrender.com/emergencycontact.html)

Find important emergency helpline numbers and relevant local authority contact information.

### [Campus Safety Tracker](https://edusafe-360.onrender.com/disaster-tracker.html)

Explore mapped reference locations and campus safety features. Location data and availability may vary.

### [Monitoring Dashboard](https://edusafe-360.onrender.com/realtimemonitoring.html)

Explore a simulated monitoring dashboard with sample fire, smoke, and seismic readings. It is not connected to live IoT sensors.

### [Weather & Risk Information](https://edusafe-360.onrender.com/alertprediction.html)

Explore weather forecasts and illustrative demo risk zones to understand location-based disaster preparedness.

## 🏢 Building Safety Verification

- Check the disaster readiness status of registered educational buildings.
- Explore building safety information through the verification module.

## 📱 Progressive Web App (PWA)

- Service worker integration.
- Offline page support.
- Installable web application configuration.
- Custom application icons and web app manifest.

## 📧 Email Services

- Email functionality using Nodemailer.
- Email subscription and notification support.

---

# 🎯 Target Users

- Students
- Teachers
- Educational Institutions
- Local Communities

---

# 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | HTML5, CSS3, JavaScript, EJS |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | express-session, connect-mongo, bcryptjs |
| Image Analysis | Imagga API |
| Weather Information | OpenWeatherMap API |
| Email Services | Nodemailer |
| PWA | Service Workers, Web App Manifest |

---

# 🏗️ Project Architecture

```text
              User Browser
                   |
                   v
        Frontend (HTML, CSS, JS, EJS)
                   |
                   v
             Express.js Server
                   |
          +--------+---------+
          |                  |
          v                  v
     MongoDB Database   External Services
                            |
                  +---------+---------+
                  |         |         |
                Weather   Image     Email
                  API    Analysis  Service
```

---

# 📂 Project Structure

```text
EduSafe-360/
│
├── config/
│   └── db.js
│
├── init/
│   ├── studentdata.js
│   └── teacherdata.js
│
├── models/
│   ├── student.js
│   ├── teacher.js
│   └── subscriber.js
│
├── routes/
│   └── auth.js
│
├── services/
│   └── emailService.js
│
├── public/
│   ├── css/
│   │   ├── login.css
│   │   └── project.css
│   ├── js/
│   │   ├── login-script.js
│   │   └── project.js
│   ├── icons/
│   ├── manifest.json
│   └── service-worker.js
│
├── views/
│   ├── login.ejs
│   ├── project.ejs
│   ├── alertprediction.html
│   ├── chatbot.html
│   ├── disaster-tracker.html
│   ├── earthquake.html
│   ├── emergencycontact.html
│   ├── fire.html
│   ├── flood.html
│   ├── hospital.html
│   ├── offline.html
│   ├── realtimemonitoring.html
│   └── staffandsupport.html
│
├── screenshots/
│   └── home.png
│
├── .env.example
├── .gitignore
├── package.json
└── server.js
```

---

# ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/skjha1808/EduSafe-360.git
```

### 2. Navigate to the Project Directory

```bash
cd EduSafe-360
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory using `.env.example` as a reference.

```env
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_long_random_secret

EMAIL_USER=your_email@example.com
EMAIL_PASS=your_email_app_password

OPENWEATHER_API_KEY=your_openweathermap_api_key

IMAGGA_API_KEY=your_imagga_api_key
IMAGGA_API_SECRET=your_imagga_api_secret

NODE_ENV=development
PORT=3000
```

Replace the placeholder values with your own credentials.

**Important:** Never commit your actual `.env` file or expose API keys, database credentials, or email passwords publicly.

### 5. Run the Application

For production-style execution:

```bash
npm start
```

For development with automatic restarts:

```bash
npm run dev
```

### 6. Open in Browser

```text
http://localhost:3000
```

---

# 🔮 Future Enhancements

- Integration with real IoT sensors for live environmental monitoring.
- Advanced AI-based disaster prediction and risk assessment.
- Dedicated mobile application support.
- Improved community emergency response coordination.
- Enhanced real-time disaster information and notification services.
- Further improvements in scalability and performance.

---

# 👨‍💻 Author

**Shubham Kumar**

- GitHub: [@skjha1808](https://github.com/skjha1808)
- LinkedIn: [Shubham Kumar](https://www.linkedin.com/in/skjha1808/)

---


If you find this project useful, consider giving the repository a star ⭐!
