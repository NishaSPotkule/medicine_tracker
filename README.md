
# 💊 Medicine Expiry and Stock Tracker

A full-stack MERN application that helps households and small clinics manage medicine inventory, identify expired and soon-to-expire medicines, and monitor low stock before running out.

**Tech Stack:** MongoDB Atlas · Express.js · React · Node.js · Mongoose

---

## 📸 Screenshots

### Dashboard
![Medicine Expiry and Stock Tracker Dashboard](dashboard.png)

### Mobile View
![Medicine Tracker Mobile View](mobileview.png)

### Database
![Medicine Tracker Database](database.png)

---

## 📑 Table of Contents

- [Why I Built This Project](#why-i-built-this-project)
- [User Workflow](#user-workflow)
- [Features](#features)
- [Technologies Used](#technologies-used)
- [Architecture](#architecture)
- [Data Model](#data-model)
- [Medicine Status Rules](#medicine-status-rules)
- [Design Decisions](#design-decisions)
- [How It Works](#how-it-works)
- [REST API Documentation](#rest-api-documentation)
- [Installation and Setup](#installation-and-setup)
- [Running the Application](#running-the-application)
- [Validation and Error Handling](#validation-and-error-handling)
- [Manual Testing](#manual-testing)
- [Challenges and Solutions](#challenges-and-solutions)
- [Troubleshooting](#troubleshooting)
- [Known Limitations](#known-limitations)
- [Future Improvements](#future-improvements)
- [AI Development Environment](#ai-development-environment)
- [Author](#author)

---

## 🎯 Why I Built This Project

Medicines are often purchased and stored without regularly checking their expiry dates or remaining quantities. This can result in expired medicines being overlooked or essential medicines running out unexpectedly.

A simple inventory list does not solve the problem because users still have to manually inspect every expiry date and quantity.

I built this application to simplify medicine inventory management by automatically identifying medicines that need attention and presenting the information through an easy-to-use dashboard.

The project also gave me practical experience with full-stack development, REST APIs, database validation, error handling, and manual testing.

## 🔄 User Workflow

1. Add a medicine with its name, quantity, expiry date, and category.
2. View its current status on the dashboard.
3. Select a summary card to focus on a particular status group.
4. Reduce stock when a medicine is used or restock it when necessary.
5. Edit incorrect information or delete outdated records.
6. Search, filter, and sort medicines to locate specific records.

## ✨ Features

### Medicine Inventory Management
- Add, view, edit, and delete medicine records.
- Store medicine names, quantities, expiry dates, and categories.
- Update existing medicine details.

### Expiry and Stock Monitoring
- Automatically identify expired medicines.
- Flag medicines expiring within the next 30 days.
- Identify low-stock medicines with a quantity of 5 or fewer.
- Display the number of days remaining until expiry.
- Calculate status dynamically instead of storing an outdated status label.

### Stock Operations
- Reduce quantity using the "Use one" action.
- Restock using the "+10" action.
- Prevent stock from becoming negative through the stock-reduction operation.

### Dashboard and Usability
- Summary cards for medicine status groups.
- Search, status filtering, and sorting.
- Confirmation before deleting a medicine.
- Success and error messages.
- Responsive layout for desktop and mobile screens.

### Validation and Error Handling
- Validate required medicine fields.
- Validate quantity values.
- Handle invalid IDs and missing records.
- Return consistent API error messages.

## 🛠️ Technologies Used

| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React | Build the interactive user interface |
| Frontend Tooling | Vite | Development server and frontend build tooling |
| Styling | CSS, Grid, Flexbox | Responsive layout and styling |
| Backend | Node.js | JavaScript runtime for the server |
| API Framework | Express.js | REST API and request handling |
| Database | MongoDB Atlas | Cloud database for medicine records |
| ODM | Mongoose | Data models, schema validation, and database operations |
| Communication | HTTP and JSON | Exchange data between the frontend and backend |
| Configuration | Environment variables | Configure the database connection and server port |
| Version Control | Git and GitHub | Source code management |

## 🏗️ Architecture

The application follows a client-server architecture. React handles the user interface, Express processes API requests, and Mongoose communicates with MongoDB Atlas.

```text
+-------------------------+
|     React Frontend      |
|  UI, Search, Filtering  |
+------------+------------+
             |
             | HTTP / JSON
             |
+------------v------------+
|    Express.js Server    |
| Routes and Validation   |
| Status and Error Logic  |
+------------+------------+
             |
             | Mongoose
             |
+------------v------------+
|      MongoDB Atlas      |
|    Medicine Records     |
+-------------------------+
```

### Project Structure

```text
medicine_tracker/
├── client/
│   └── src/
│       └── App.jsx
├── server/
│   ├── index.js
│   ├── models/
│   │   └── Medicine.js
│   └── routes/
│       └── medicines.js
├── screenshots/
├── README.md
└── .gitignore
```

The structure above highlights the main files described in this README. Other configuration files, dependencies, and components may also exist in the repository.

## 🗃️ Data Model

The Medicine model stores the information needed to manage each inventory record.

| Field | Type | Rules / Purpose |
|---|---|---|
| `name` | String | Required and trimmed |
| `quantity` | Number | Required, whole number, minimum 0 |
| `expiryDate` | Date | Required |
| `category` | String | Optional |
| `createdAt` | Date | Automatically generated timestamp |
| `updatedAt` | Date | Automatically updated timestamp |

Mongoose schema validation helps prevent invalid data from being stored in the database.

## 📊 Medicine Status Rules

The application calculates the status of each medicine dynamically. Status is not stored in the database, so it can change as time passes.

| Priority | Status | Condition |
|---|---|---|
| 1 | Expired | Expiry date is before today |
| 2 | Expiring Soon | Expiry is within 30 days, including today |
| 3 | Low Stock | Quantity is 5 or fewer |
| 4 | OK | None of the above conditions apply |

**Priority rule:** If multiple conditions apply to a medicine, the application displays the first matching status in the order above.

For example, a medicine that is both expired and low in stock is classified as **Expired**.

## 🧠 Design Decisions

### 1. Dynamic Status Calculation

Status is calculated when the server processes medicine records instead of being stored as a permanent database field. This avoids stale status labels as expiry dates approach.

### 2. Stock Protection

The "Use one" operation checks the available quantity as part of the database update. This helps prevent the quantity from falling below zero when multiple requests attempt to reduce stock.

### 3. Validation at Multiple Levels

The frontend validates user input to improve usability, while backend checks and Mongoose schema validation protect the data from invalid requests.

### 4. Centralized Error Handling

A consistent error-handling approach returns meaningful messages for invalid input and unexpected server errors.

### 5. Environment-Based Configuration

Database credentials and server configuration are stored in environment variables instead of being hardcoded into the source code. The `.env` file should be excluded from Git.

### 6. Client-Side Search and Filtering

Search, filtering, and sorting run on the medicine records already loaded in the browser. This allows the displayed list to update without additional API requests.

## ⚙️ How It Works

### Loading Medicine Records

The React frontend sends a `GET /api/medicines` request. The server retrieves the records, sorts them by expiry date, calculates their current statuses, and returns the data as JSON.

### Adding a Medicine

The frontend sends a `POST /api/medicines` request containing the medicine details. The server validates the input and creates a database record.

### Editing a Medicine

The frontend sends a `PUT /api/medicines/:id` request with the updated information. After a successful operation, the frontend reloads the list.

### Reducing Stock

The frontend sends a `PATCH /api/medicines/:id/use` request. The backend checks stock availability and reduces the quantity by one when the operation is valid.

### Deleting a Medicine

The frontend sends a `DELETE /api/medicines/:id` request after the user confirms deletion.

### Updating the Dashboard

After successful changes, the frontend reloads the inventory so the dashboard reflects the latest database records.

## 🔌 REST API Documentation

The backend exposes the following REST API endpoints.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/medicines` | Retrieve medicine records |
| POST | `/api/medicines` | Create a medicine record |
| PUT | `/api/medicines/:id` | Update a medicine record |
| PATCH | `/api/medicines/:id/use` | Reduce stock by one |
| DELETE | `/api/medicines/:id` | Delete a medicine record |

### Example Request: Add a Medicine

**Endpoint:** `POST /api/medicines`

```json
{
  "name": "Paracetamol",
  "quantity": 20,
  "expiryDate": "2027-08-31",
  "category": "Tablet"
}
```

### Example Error Response

```json
{
  "message": "Out of stock or not found"
}
```

### HTTP Response Codes

| Code | Meaning |
|---|---|
| `200` | Successful read, update, stock reduction, or delete |
| `201` | Medicine created successfully |
| `400` | Invalid input, invalid ID, or unsuccessful stock reduction |
| `404` | Medicine not found during an operation that requires an existing record |
| `500` | Unexpected server error |

The exact response codes and messages depend on the implementation of each route.

## 🚀 Installation and Setup

### Prerequisites

Install or prepare the following:

- Node.js 22 or later
- npm
- Git
- A MongoDB Atlas account
- A MongoDB Atlas connection string

### Step 1: Clone the Repository

```bash
git clone https://github.com/NishaSPotkule/medicine_tracker.git
cd medicine_tracker
```

### Step 2: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 3: Configure Environment Variables

Create a `.env` file inside the `server` directory.

```env
MONGO_URI=your_mongodb_connection_string
PORT=5001
```

Replace `your_mongodb_connection_string` with your actual MongoDB Atlas connection string.

**Security note:** Never commit your real database credentials to GitHub. Ensure `.env` is listed in `.gitignore`.

### Step 4: Install Frontend Dependencies

Open a second terminal at the project root and run:

```bash
cd client
npm install
```

## ▶️ Running the Application

Run the backend and frontend in separate terminals.

### Terminal 1: Start the Backend

```bash
cd server
node index.js
```

Check that the server starts successfully and connects to MongoDB Atlas.

### Terminal 2: Start the Frontend

```bash
cd client
npm run dev
```

Open the local development URL in your browser:

**http://localhost:5173**

The frontend will communicate with the backend running on port `5001`, as configured in the application.

## 🛡️ Validation and Error Handling

The application includes validation and error handling for common inventory operations.

- Required medicine fields are checked before saving.
- Quantity must be a whole number greater than or equal to zero.
- Invalid IDs and invalid input are handled by the API.
- Missing records are handled during update and deletion operations.
- Stock reduction checks availability before decrementing the quantity.
- Errors are returned as JSON responses.
- Database connection details are kept in environment variables.

These checks help improve data integrity and make failures easier to understand and troubleshoot.

## 🧪 Manual Testing

The following table describes the expected behaviour for key application scenarios. Record actual results only after executing each test.

| Test Case ID | Scenario | Expected Result |
|---|---|---|
| TC-001 | Add a valid medicine | Medicine appears in the inventory |
| TC-002 | Submit a missing required field | Validation rejects the request |
| TC-003 | Submit a negative quantity | Invalid quantity is rejected |
| TC-004 | Submit a decimal quantity | Invalid quantity is rejected |
| TC-005 | Set an expiry date in the past | Status displays "Expired" |
| TC-006 | Set an expiry date within 30 days | Status displays "Expiring Soon", unless a higher-priority rule applies |
| TC-007 | Set quantity to 5 or fewer with a later expiry | Status displays "Low Stock" |
| TC-008 | Use one when quantity is zero | Quantity remains unchanged and an error is shown |
| TC-009 | Edit an existing medicine | Updated details are displayed |
| TC-010 | Delete a medicine and confirm | Medicine is removed from the inventory |
| TC-011 | Search for a medicine | Matching records are displayed |
| TC-012 | Apply a status filter | Only matching records are displayed |
| TC-013 | Change the sorting order | Records are displayed in the selected order |
| TC-014 | Request a nonexistent medicine | Appropriate error response is returned |

**Testing status:** These are planned manual test scenarios and expected results, not a claim that every scenario has been executed or passed. The project does not currently include automated tests.

## 🧩 Challenges and Solutions

| Challenge | Investigation / Resolution |
|---|---|
| MongoDB authentication failure (`bad auth`) | Checked database credentials and updated the environment configuration |
| SSL or connection errors | Investigated MongoDB Atlas network access and connection settings |
| `Cannot GET /api/medicines` | Checked the API route, server status, and configured port |
| `Cannot find module index.js` | Corrected the working directory before starting the server |
| Port already in use | Checked for another process occupying the configured port |
| Frontend API request failure | Checked backend availability and API URL configuration |

## 🔍 Troubleshooting

| Error | What to Check |
|---|---|
| `bad auth` | MongoDB username and password in `server/.env` |
| Cannot connect to MongoDB | Atlas network access, connection string, and database availability |
| `EADDRINUSE` | Whether another process is using the configured port |
| `Failed to fetch` | Whether the backend is running and the frontend API URL is correct |
| Missing environment variables | Whether `server/.env` exists and is configured correctly |
| API endpoint returns an error | Whether the endpoint, HTTP method, and request body are correct |

## ⚠️ Known Limitations

- No user authentication or role-based access.
- All users accessing the same backend share the same inventory.
- No email or push notifications for upcoming expiries.
- The application is not deployed and currently runs locally.
- The frontend API URL is configured directly in `App.jsx`.
- Automated API tests have not been implemented.
- Only one status is displayed per medicine.
- Date calculations use UTC, which can cause differences around local midnight.

## 🔮 Future Improvements

- Add user accounts and authentication.
- Introduce usage history and inventory audit logs.
- Add automated expiry reminders through email or push notifications.
- Implement automated API tests.
- Configure environment-specific API URLs.
- Deploy the frontend and backend.
- Add inventory reports and analytics.
- Improve inventory management for multiple users or locations.

## 🤖 AI Development Environment

### Code0 (CodeZero)

Code0 requires GitHub Copilot CLI as part of its development workflow. I installed the CLI and configured sign-in while preparing my development environment.

This setup introduced me to the environment configuration required for an AI-assisted coding workflow.

## 👩‍💻 Author

**Nisha Potkule**

[GitHub Profile](https://github.com/NishaSPotkule)

---
