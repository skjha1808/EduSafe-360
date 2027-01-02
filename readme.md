# EduSafe-360

### Prepare. Respond. Survive.

A disaster preparedness and response platform designed for schools, colleges, and communities. EduSafe-360 brings together disaster awareness, interactive safety simulations, AI-assisted image analysis, emergency support resources, and location-based information to promote better preparedness and safer responses.

**[Live Demo](https://edusafe-360.onrender.com)** | **[Portfolio](https://shubham-portfolio-skjha-dev.vercel.app/)**

---

# Application Preview

![EduSafe-360 Homepage](screenshots/homepage.png)

## Screenshots

| Feature | Preview |
|---|---|
| AI Hazard Analysis | ![AI Hazard Analysis](screenshots/ai-hazard-analysis.png) |
| Disaster Awareness | ![Disaster Awareness](screenshots/disaster-awareness.png) |
| Emergency Support | ![Emergency Support](screenshots/emergency-support.png) |
| Real-Time Monitoring | ![Real-Time Monitoring](screenshots/real-time-monitoring.png) |
| Stay Informed | ![Stay Informed](screenshots/stay-informed.png) |

---

# 🚀 Features

## 🔐 Authentication System

- Student and Teacher authentication.
- Session-based login and logout functionality.
- Password hashing using bcryptjs.
- Role-based access management.

## 🌍 Disaster Awareness & Training

- Interactive disaster awareness and information portal.
- Educational modules covering earthquakes, fires, and floods.
- Interactive disaster preparedness simulations.
- Disaster simulation games and educational resources.

## 🤖 AI-Assisted Hazard Analysis

- Upload images for image analysis using the Imagga API.
- Identify possible objects and visual elements in uploaded images.
- Explore safety-related information based on image analysis.

## 🧭 Interactive Disaster Simulations

### [Earthquake Drills](https://edusafe-360.onrender.com/earthquake.html)

Practice essential earthquake safety steps such as Drop, Cover, and Hold On through an interactive simulation.

### [Fire Evacuations](https://edusafe-360.onrender.com/fire.html)

Explore fire safety scenarios and learn basic evacuation practices.

### [Flood Safety](https://edusafe-360.onrender.com/flood.html)

Learn basic flood safety practices, including moving to higher ground and avoiding floodwaters.

## 🏥 Local Support & Disaster Monitoring

### [Nearby Hospitals](https://edusafe-360.onrender.com/hospital.html)

Explore hospital information, contact details, and directions to medical facilities.

### [Staff & Support Team](https://edusafe-360.onrender.com/staffandsupport.html)

Explore location-sharing and reference support points.

### [Emergency Contacts](https://edusafe-360.onrender.com/emergencycontact.html)

Find important emergency helpline numbers and relevant local authority contact information.

### [Campus Safety Tracker](https://edusafe-360.onrender.com/disaster-tracker.html)

Explore mapped reference locations and campus safety features.

### [Monitoring Dashboard](https://edusafe-360.onrender.com/realtimemonitoring.html)

Explore a simulated monitoring dashboard with sample fire, smoke, and seismic readings. It is not connected to live IoT sensors.

### [Weather & Risk Information](https://edusafe-360.onrender.com/alertprediction.html)

Explore weather forecasts and illustrative demo risk zones for location-based disaster preparedness.

## 🏢 Building Safety Lookup (Demo)

- Demonstrates building safety information using sample data.
- Provides an illustrative building safety lookup experience.
- Does not represent an official building inspection or real-world safety certification.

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

EduSafe-360 follows an MVC-based architecture with a separate service layer to organize application logic and external API integrations.

```text
                  User Browser
                       |
                       v
                Express Application
                       |
             +---------+----------+
             |                    |
             v                    v
          Routes              Middleware
             |                    |
             +---------+----------+
                       |
                       v
                  Controllers
                       |
                       v
                    Services
                       |
             +---------+----------+
             |                    |
             v                    v
          Models          External APIs
             |             |     |     |
             v             v     v     v
          MongoDB        Weather Image Email
                         API    API   Service
```

### Architectural Components

- **Config:** Database and session configuration.
- **Routes:** Maps HTTP endpoints to controller methods.
- **Controllers:** Handles incoming requests, validation, and responses.
- **Models:** Defines MongoDB schemas and data operations.
- **Services:** Contains reusable business logic and external API integrations.
- **Scripts:** Provides standalone database seeding utilities.
- **Views:** Contains EJS templates and HTML pages.
- **Public:** Stores static assets, JavaScript, CSS, and PWA resources.

---

# 📂 Project Structure

```text
EduSafe-360/
│
├── config/
│   ├── db.js
│   └── session.js
│
├── controllers/
│   ├── authController.js
│   ├── imageController.js
│   ├── pageController.js
│   ├── subscriptionController.js
│   └── weatherController.js
│
├── models/
│   ├── student.js
│   ├── teacher.js
│   └── subscriber.js
│
├── routes/
│   ├── auth.js
│   ├── image.js
│   ├── pages.js
│   ├── subscription.js
│   └── weather.js
│
├── services/
│   ├── emailService.js
│   ├── imageAnalysisService.js
│   ├── subscriptionService.js
│   └── weatherService.js
│
├── scripts/
│   ├── studentdata.js
│   └── teacherdata.js
│
├── public/
│   ├── css/
│   │   ├── login.css
│   │   └── project.css
│   ├── js/
│   │   ├── login-script.js
│   │   └── project.js
│   ├── icons/
│   │   ├── icon-192.png
│   │   └── icon-512.png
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
│   ├── homepage.png
│   ├── ai-hazard-analysis.png
│   ├── disaster-awareness.png
│   ├── emergency-support.png
│   ├── real-time-monitoring.png
│   └── stay-informed.png
│
├── .env.example
├── .gitignore
├── app.js
├── server.js
├── package.json
├── package-lock.json
└── readme.md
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

Configure the required variables:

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

# 🌱 Database Seeding (Optional)

The project includes standalone scripts to populate MongoDB with sample student and teacher records.

Run the student seeder:

```bash
npm run seed:students
```

Run the teacher seeder:

```bash
npm run seed:teachers
```

**Notes:**

- Both scripts use the `MONGO_URI` configured in `.env`.
- Existing records with matching email addresses are skipped.
- New passwords are hashed using the model's Mongoose pre-save middleware.
- Running the seed scripts multiple times does not create duplicate records.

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
