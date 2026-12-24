# 💊 Medicine Expiry and Stock Tracker

A full-stack MERN application that helps households and small clinics keep track of their medicines, spot expired ones early and restock before running out.

**Stack:** MongoDB · Express.js · React · Node.js

## Contents
[Why I chose this problem](#why-i-chose-this-problem) · [Features](#features) · [Architecture](#architecture) · [API](#api) · [Setup](#setup) · [Screenshots](#screenshots) · [Troubleshooting](#troubleshooting)

## Why I chose this problem
Medicines are often bought, put in a cupboard and forgotten. People find out a strip has expired only when they need it, or notice too late that stock has run out. A simple list is not enough, because someone still has to check every date. This application does that check and shows what needs attention first.

## User workflow
1. Add a medicine with its name, quantity, expiry date and category.
2. See its status immediately on the dashboard.
3. Click a summary card to focus on a problem group.
4. Use or restock the medicine as needed.
5. Edit wrong details or delete old entries.

## Features
- Add, view, edit and delete medicines
- Automatic status: Expired, Expiring soon (within 30 days), Low stock (5 or fewer), OK
- "Use one" reduces stock and never goes below zero; "+10" restocks
- Summary cards, search, status filter and sorting
- Days left until expiry
- Delete confirmation, success and error messages
- Responsive layout

## Technologies used
| Layer | Technology | Purpose |
|---|---|---|
| Frontend | React with Vite | Interactive single-page interface |
| Styling | CSS Grid and Flexbox | Responsive layout |
| Backend | Node.js and Express.js | REST API |
| Database | MongoDB Atlas | Cloud data storage |
| ODM | Mongoose | Schema and validation |

## Architecture
```
React (client)  --HTTP/JSON-->  Express API (server)  --Mongoose-->  MongoDB Atlas

client/src/App.jsx           UI and API calls
server/index.js              Server setup, error handling, DB connection
server/models/Medicine.js    Schema and validation
server/routes/medicines.js   API routes and status logic
```
Status is calculated on each request and not stored, so it stays correct as dates pass. If several rules apply, the order is Expired, Expiring soon, Low stock.

## Data model
| Field | Type | Rules |
|---|---|---|
| name | String | Required, trimmed |
| quantity | Number | Required, whole number, minimum 0 |
| expiryDate | Date | Required |
| category | String | Optional |
| createdAt, updatedAt | Date | Added automatically |

## Design decisions
- **Status is calculated, not stored.** A stored label would become outdated as days pass.
- **"Use one" is a single database update** with a quantity check, so two quick clicks cannot push stock below zero.
- **Validation happens twice.** The form guides the user, and the schema protects the database from invalid requests.
- **One error handler** returns consistent messages for invalid input and server errors.
- **Secrets stay in `.env`**, which is excluded from Git.

## How it works
**Loading the list:** React calls `GET /api/medicines`. The server reads the records sorted by expiry date, adds a status to each and returns JSON.

**Saving:** the form sends `POST` for a new medicine or `PUT` for an edit. The list is reloaded afterwards, so the screen matches the database.

**Status rules, checked in this order**
| Order | Status | Condition |
|---|---|---|
| 1 | Expired | Expiry date is before today |
| 2 | Expiring soon | Expires within 30 days, including today |
| 3 | Low stock | Quantity is 5 or fewer |
| 4 | OK | None of the above |

**Search, filter and sort** run in the browser on the loaded list, so they respond without extra server requests.

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/medicines | List medicines |
| POST | /api/medicines | Add a medicine |
| PUT | /api/medicines/:id | Edit a medicine |
| PATCH | /api/medicines/:id/use | Reduce quantity by 1 |
| DELETE | /api/medicines/:id | Delete a medicine |

Example request body for adding a medicine:
```json
{ "name": "Paracetamol", "quantity": 20, "expiryDate": "2027-08-31", "category": "Tablet" }
```

### Response codes
| Code | When |
|---|---|
| 200 | Successful read, update, stock reduction or delete |
| 201 | Medicine created |
| 400 | Invalid input, invalid ID, or "Use one" on an empty or missing item |
| 404 | Editing or deleting a medicine that does not exist |
| 500 | Unexpected server error |

Example error response:
```json
{ "message": "Out of stock or not found" }
```

## Setup
Requirements: Node.js 22 or later and a MongoDB Atlas connection string.

```bash
git clone https://github.com/NishaSPotkule/medicine_tracker.git
cd medicine_tracker/server
npm install
```
Create `server/.env`:
```
MONGO_URI=your_mongodb_connection_string
PORT=5001
```
Then install the client:
```bash
cd ../client
npm install
```

## Run
Terminal 1:
```bash
cd server
node index.js
```
Terminal 2:
```bash
cd client
npm run dev
```
Open http://localhost:5173

## Error handling and validation
- Required fields are checked in both the form and the database schema
- Quantity must be a whole number of 0 or more
- Invalid input or an invalid ID returns status 400 with a message
- Editing or deleting a missing record returns status 404
- "Use one" updates stock in a single database operation, so it cannot go below zero

## Manual test scenarios
| Scenario | Expected behaviour |
|---|---|
| Add a valid medicine | Appears in the list |
| Expiry date in the past | Status "Expired" |
| Expiry within 30 days | Status "Expiring soon" |
| Quantity 5 or fewer, later expiry | Status "Low stock" |
| "Use one" at quantity 0 | Error message shown |
| Edit a medicine | Changes are saved |
| Delete and confirm | Removed from list and database |
| Search, filter and sort | List updates correctly |

## Screenshots
### Dashboard
![Dashboard](screenshots/dashboard.png)

### Mobile view
![Mobile view](screenshots/mobileview.png)

### Database
![Database](screenshots/database.png)

## Challenges and how they were solved
| Problem | Cause and fix |
|---|---|
| "bad auth" when connecting to MongoDB | Wrong database password; reset it in Atlas and updated `.env` |
| SSL alert while connecting | Checked network access settings in Atlas |
| "Cannot GET /api/medicines" | Moved the server to port 5001, avoiding the old one |
| "Cannot find module index.js" | Command was run from the wrong folder |

## Troubleshooting
| Message | What to check |
|---|---|
| `bad auth` | Username and password in `server/.env` |
| Cannot connect to the database | Your IP address under Network Access in Atlas |
| `EADDRINUSE` | Another process is using the port |
| `Failed to fetch` in the app | The backend is running on port 5001 |

## Known limitations
- No login; everyone using the server sees the same list
- No email or push reminders
- Not deployed; runs locally
- API address is fixed in `App.jsx`
- No automated tests
- Only one status is shown per medicine
- Dates are compared in UTC, so a status can change a few hours after local midnight

## Future improvements
- User accounts
- Usage history for each medicine
- Expiry reminders
- Automated API tests and deployment

## AI development experience

### Code0 (CodeZero)
Code0 requires GitHub Copilot CLI, so I installed the CLI and configured sign-in as part of setting up my development environment.

## Author
**Nisha Potkule** · [GitHub](https://github.com/NishaSPotkule)
