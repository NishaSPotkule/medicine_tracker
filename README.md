
# 💊 Medicine Expiry & Stock Tracker

> A full-stack MERN application for managing medicine inventory, monitoring expiry dates, and identifying low-stock items.

The **Medicine Expiry & Stock Tracker** helps households and small clinics maintain organized medicine records, identify medicines approaching expiry, and monitor stock levels through a centralized dashboard.

Built with **React, Vite, Node.js, Express.js, MongoDB Atlas, and Mongoose**, this project demonstrates full-stack development, REST API integration, data validation, error handling, and functional testing scenarios.

## 📌 Table of Contents

- [Overview](#-overview)
- [Features](#-features)
- [Screenshots](#-screenshots)
- [Technology Stack](#-technology-stack)
- [Architecture](#-architecture)
- [Project Structure](#-project-structure)
- [How It Works](#-how-it-works)
- [Data Model](#-data-model)
- [REST API Reference](#-rest-api-reference)
- [Validation and Error Handling](#-validation-and-error-handling)
- [Manual Testing](#-manual-testing)
- [Getting Started](#-getting-started)
- [Environment Configuration](#-environment-configuration)
- [Known Limitations](#-known-limitations)
- [Future Enhancements](#-future-enhancements)
- [Development Tools and AI Workflow](#-development-tools-and-ai-workflow)
- [Author](#-author)

---

## 🎯 Overview

Medicines are often stored for long periods without regular inventory checks. As a result, expired medicines may go unnoticed, and essential supplies may run out unexpectedly.

This application addresses these challenges by providing an inventory dashboard that helps users:

- Maintain medicine records in one place.
- Identify expired and soon-to-expire medicines.
- Monitor quantities and detect low-stock items.
- Update inventory when medicines are used or restocked.
- Search, filter, and sort records efficiently.

**Project Type:** Full-Stack Web Application  
**Domain:** Inventory Management / Healthcare Support  
**Architecture:** Client–Server REST API  
**Database:** MongoDB Atlas

> **Disclaimer:** This application is an inventory management tool, not a medical advice or medicine-safety assessment system.

## ✨ Features

### 📊 Inventory Dashboard

- View medicine records in a centralized dashboard.
- Display summary cards for different inventory statuses.
- Click summary cards to filter medicines requiring attention.
- Search, filter, and sort medicine records.

### 💊 Medicine Management

- Add medicines with a name, quantity, expiry date, and optional category.
- View and edit existing medicine records.
- Delete records with confirmation.
- Reduce stock using the **Use One** action.
- Restock inventory using the **+10** action.

### ⏳ Automatic Expiry and Stock Monitoring

Medicine status is calculated dynamically using the current date and quantity.

| Status | Condition |
|---|---|
| Expired | Expiry date is in the past |
| Expiring Soon | Expiry is within the next 30 days |
| Low Stock | Quantity is 5 or fewer, unless a higher-priority status applies |
| OK | No other status condition applies |

**Status priority:** Expired → Expiring Soon → Low Stock → OK.

The application also displays the number of days remaining until expiry.

### 🛡️ Data Integrity and Error Handling

- Validate required fields before submitting forms.
- Enforce quantity constraints through backend validation.
- Reject invalid input and malformed record IDs.
- Handle requests for nonexistent records.
- Prevent stock quantities from becoming negative during stock reduction.
- Display success and error messages.
- Store configuration secrets in environment variables.

### 📱 Responsive Interface

- Responsive layouts for desktop and mobile screens.
- CSS Grid and Flexbox for adaptable layouts.
- Search, filtering, and sorting for improved usability.

---

## 🖼️ Screenshots

### Dashboard

![Medicine inventory dashboard](screenshots/dashboard.png)


### Database

![MongoDB medicine records](screenshots/database.png)

> Ensure the screenshot files exist in the `screenshots/` directory. Replace these paths if your actual filenames differ.

---

## 🧰 Technology Stack

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Component-based user interface |
| Build Tool | Vite | Frontend development and build tooling |
| Styling | CSS, Grid, Flexbox | Responsive UI and layouts |
| Backend | Node.js | JavaScript runtime |
| API Framework | Express.js | REST API and request handling |
| Database | MongoDB Atlas | Cloud-hosted document database |
| ODM | Mongoose | Schema definition, validation, and database operations |
| Communication | HTTP / JSON | Client–server communication |
| Configuration | Environment variables | External configuration and secret management |
| Version Control | Git and GitHub | Source code management |

---

## 🏗️ Architecture

The application follows a client–server architecture. The React frontend communicates with the Express backend through HTTP requests, while Mongoose manages database operations.

```text
┌─────────────────────────────┐
│       React Frontend        │
│                             │
│ Dashboard, Forms, Search    │
│ Filtering and Sorting       │
└──────────────┬──────────────┘
               │
               │ HTTP / JSON
               ▼
┌─────────────────────────────┐
│       Express REST API      │
│                             │
│ Routes, Validation, Errors  │
│ Inventory Operations        │
└──────────────┬──────────────┘
               │
               │ Mongoose
               ▼
┌─────────────────────────────┐
│        MongoDB Atlas        │
│                             │
│     Medicine Documents      │
└─────────────────────────────┘
```

## 📁 Project Structure

```text
medicine_tracker/
├── client/
│   └── src/
│       └── App.jsx
│
├── server/
│   ├── index.js
│   ├── models/
│   │   └── Medicine.js
│   ├── routes/
│   │   └── medicines.js
│   └── .env
│
├── screenshots/
│   ├── dashboard.png
│   ├── mobile.png
│   └── database.png
│
├── .gitignore
└── README.md
```

### Core Components

- `client/src/App.jsx` — User interface and API interactions.
- `server/index.js` — Server initialization, database connection, and error handling.
- `server/models/Medicine.js` — Medicine schema and validation.
- `server/routes/medicines.js` — Inventory endpoints, stock operations, and status logic.

---

## ⚙️ How It Works

### 1. Add a Medicine

The user enters the medicine name, quantity, expiry date, and optional category. The frontend submits the data to the backend, where it is validated and saved to MongoDB.

### 2. Calculate Inventory Status

The backend calculates each medicine's status using its expiry date, current date, and quantity.

Status is calculated when records are requested rather than stored as a permanent label, allowing it to change as time passes.

### 3. Update Stock

- **Use One:** Decreases quantity by one.
- **+10:** Increases quantity by ten.

The stock-reduction operation checks the current quantity during the database update to help prevent negative stock during concurrent requests.

### 4. Edit and Delete Records

Users can modify medicine details or delete records. The backend handles invalid input and missing records with appropriate responses.

### 5. Search and Filter

Users can search the inventory, filter by status, sort records, and select dashboard summary cards to focus on specific inventory conditions.

---

## 🗄️ Data Model

Each medicine is represented by a MongoDB document.

| Field | Type | Rules / Purpose |
|---|---|---|
| `name` | String | Required and trimmed |
| `quantity` | Number | Required, whole number, minimum 0 |
| `expiryDate` | Date | Required |
| `category` | String | Optional |
| `createdAt` | Date | Automatically generated |
| `updatedAt` | Date | Automatically updated |

### Example Medicine Document

```json
{
  "name": "Paracetamol",
  "quantity": 20,
  "expiryDate": "2027-08-31T00:00:00.000Z",
  "category": "Tablet"
}
```

---

## 🔌 REST API Reference

**Base URL (local development):**

```text
http://localhost:5001/api/medicines
```

| Method | Endpoint | Description |
|---|---|---|
| `GET` | `/api/medicines` | Retrieve medicine records |
| `POST` | `/api/medicines` | Create a medicine record |
| `PUT` | `/api/medicines/:id` | Update a medicine record |
| `PATCH` | `/api/medicines/:id/use` | Reduce quantity by one |
| `DELETE` | `/api/medicines/:id` | Delete a medicine record |

### Example: Create a Medicine

**Request**

```http
POST /api/medicines
Content-Type: application/json
```

**Request Body**

```json
{
  "name": "Paracetamol",
  "quantity": 20,
  "expiryDate": "2027-08-31",
  "category": "Tablet"
}
```

### Expected HTTP Response Codes

| Status Code | Meaning |
|---|---|
| `200 OK` | Request completed successfully |
| `201 Created` | Resource created successfully |
| `400 Bad Request` | Invalid input or record ID |
| `404 Not Found` | Requested record does not exist |
| `500 Internal Server Error` | Unexpected server-side error |

Actual status codes depend on the endpoint implementation.

---

## 🛡️ Validation and Error Handling

Validation is performed at multiple layers to improve data integrity.

**Frontend validation**
- Checks required form fields.
- Guides users when entering medicine details.
- Prevents common invalid submissions.

**Backend and database validation**
- Enforces required fields.
- Restricts quantity to whole numbers greater than or equal to zero.
- Rejects invalid record IDs and invalid requests.
- Handles operations on records that do not exist.

**Centralized error handling**

The server uses a common error-handling approach to return consistent responses for validation failures and unexpected server errors.

**Inventory consistency**

The stock-reduction operation checks the quantity as part of the database update to help prevent concurrent requests from reducing stock below zero.

**Configuration security**

Database connection details are supplied through environment variables. The `.env` file must be excluded from version control.

---

## 🧪 Manual Testing

The following scenarios cover the application's main functional workflows and edge cases.

| Test ID | Scenario | Expected Result |
|---|---|---|
| TC-01 | Add a valid medicine | Record is created and displayed |
| TC-02 | Submit a missing required field | Validation message is displayed |
| TC-03 | Enter a negative quantity | Request is rejected |
| TC-04 | Enter a fractional quantity | Request is rejected |
| TC-05 | Add a medicine with a past expiry date | Status is Expired |
| TC-06 | Add a medicine expiring within 30 days | Status is Expiring Soon, unless Expired takes priority |
| TC-07 | Add a later-expiring medicine with quantity 5 | Status is Low Stock |
| TC-08 | Use one when quantity is positive | Quantity decreases by one |
| TC-09 | Use one when quantity is zero | Quantity remains zero and an error is displayed |
| TC-10 | Restock a medicine | Quantity increases by ten |
| TC-11 | Edit an existing record | Updated details are saved |
| TC-12 | Delete a record and confirm | Record is removed |
| TC-13 | Request a nonexistent record | Appropriate not-found response is returned |
| TC-14 | Submit an invalid record ID | Appropriate validation response is returned |
| TC-15 | Search, filter, and sort records | Results match the selected criteria |

**Testing scope:** These are documented manual test scenarios, not a claim that an automated test suite exists. Record actual execution results separately after running the tests.

---

## 🚀 Getting Started

### Prerequisites

- [Node.js](https://nodejs.org/) — version 22 or later.
- npm — included with Node.js.
- A [MongoDB Atlas](https://www.mongodb.com/atlas) account or a configured MongoDB database.
- Git.

Verify your installation:

```bash
node --version
npm --version
git --version
```

### 1. Clone the Repository

```bash
git clone https://github.com/NishaSPotkule/medicine_tracker.git
cd medicine_tracker
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Configure Environment Variables

Create a `.env` file inside the `server` directory:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5001
```

Replace the placeholder with your actual MongoDB connection string. Never commit database credentials to GitHub.

### 4. Install Frontend Dependencies

Open another terminal from the project root:

```bash
cd client
npm install
```

### 5. Start the Backend

From the `server` directory:

```bash
node index.js
```

### 6. Start the Frontend

From the `client` directory:

```bash
npm run dev
```

### 7. Open the Application

Visit the local URL displayed by Vite, typically:

```text
http://localhost:5173
```

Keep both development servers running while using the application.

---

## ⚠️ Known Limitations

- No authentication or user-specific inventories.
- No email, SMS, or push notifications.
- Not deployed; currently runs locally.
- The frontend API address is fixed in `App.jsx`.
- No automated test suite.
- Only one status is displayed per medicine according to the defined priority.
- No audit trail or medicine usage history.

---

## 🔮 Future Enhancements

- User authentication and separate inventories.
- Automated expiry reminders and notification preferences.
- Medicine usage history and inventory audit logs.
- Automated API and regression tests.
- Deployment with environment-specific configuration.
- OpenAPI / Swagger documentation.
- Improved accessibility and responsive UI refinements.

---

## 🛠️ Development Tools and AI Workflow

### Code0 (CodeZero)

During development, I worked through the environment setup required for Code0, including installing the GitHub Copilot CLI and configuring sign-in.

This setup experience highlighted the importance of development-tool dependencies, environment configuration, and the distinction between application code and the tools used to build it.

---

## 👩‍💻 Author

**Nisha Potkule**

B.Tech Computer Science and Engineering  
Aspiring Software Test Engineer / Software Developer

- GitHub: [NishaSPotkule](https://github.com/NishaSPotkule)

---

*Built as a practical full-stack project to explore inventory management, REST API development, database validation, error handling, and functional testing.*
