# Job Application Tracker

A beginner-friendly MERN application for the Frigga Cloud Labs assessment. Track job applications, update their status, search and filter the list, and view a dashboard of application counts.

## Features

- Add, view, edit and delete applications.
- Store company, role, location, application date, job type and status.
- Search by company or role and filter by status.
- View totals for Applied, Interview, Selected and Rejected applications.
- Save data in MongoDB so it remains after restarting the app.

## Technology

- **Frontend:** React, JavaScript, HTML and CSS, served by Vite.
- **Backend:** Node.js and Express.
- **Database:** MongoDB, accessed through Mongoose.

## Prerequisites

Install Node.js 20.19+ or 22.12+ and npm. Have a local MongoDB server running, or use a MongoDB Atlas connection string. Git is useful for version control.

## Setup

Run these commands from the project root in a terminal:

1. Install backend dependencies:

   ```sh
   cd server
   npm install
   ```

2. Copy `.env.example` to `.env` inside `server`. On PowerShell:

   ```powershell
   Copy-Item .env.example .env
   ```

   Set `MONGODB_URI` in `.env` to your MongoDB connection string. The example uses a local server. The default API port is 5000 and the frontend origin is `http://localhost:5173`. Keep credentials out of Git.

3. Start the backend:

   ```sh
   npm run dev
   ```

4. Open a second terminal at the project root and start the frontend:

   ```sh
   cd client
   npm install
   npm run dev
   ```

5. Open the URL printed by Vite, normally `http://localhost:5173`.

The Vite development server forwards `/api` requests to the backend at port 5000. If you change the backend port, also update the proxy in `client/vite.config.js`. If Vite uses another port, update `CLIENT_ORIGIN` in `server/.env`.

## Try it manually

1. Add an application and confirm it appears in Recent applications and the Applications page.
2. Edit its status and check that the dashboard counts change.
3. Search by company or role and choose a status filter.
4. Delete the application using the confirmation dialog.
5. Refresh the browser to confirm saved records persist.

If the API cannot connect, check that MongoDB is running and that `MONGODB_URI` is correct. If the frontend reports a connection error, check the backend terminal and the Vite proxy port.

## API

All application endpoints return JSON.

| Method | Endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/health` | Check the API |
| GET | `/api/applications` | List applications |
| GET | `/api/applications?search=Acme&status=Applied` | Search and filter |
| GET | `/api/applications/stats` | Get total and status counts |
| GET | `/api/applications/:id` | Get one application |
| POST | `/api/applications` | Create an application |
| PUT | `/api/applications/:id` | Update an application |
| DELETE | `/api/applications/:id` | Delete an application |

Create and update accept `companyName`, `jobRole`, `location`, `applicationDate`, `jobType` and `status`. Status must be Applied, Interview, Selected or Rejected. Job type must be Full-time, Part-time, Internship or Contract.

## Project structure

```text
client/
  src/
    components/       Reusable form and table
    App.jsx           Navigation, dashboard and application state
    api.js            HTTP requests
    icons.jsx         Interface icons
    styles.css        Responsive styles
    main.jsx          React entry point
  vite.config.js      Development server and API proxy
server/
  config/db.js        MongoDB connection
  models/Application.js  Mongoose schema and validation
  routes/applicationRoutes.js  CRUD, search and statistics
  server.js           Express entry point
  .env.example        Example configuration
```

React sends HTTP requests to Express. Express validates application data using Mongoose, reads or writes MongoDB documents, and returns JSON to React. The dashboard counts all saved applications, independent of the list filters.

## Architecture

```text
React interface <--- HTTP and JSON ---> Express API <--- Mongoose ---> MongoDB
```

The client displays the dashboard and application forms. The server handles requests and validates records. MongoDB stores the application documents.

## Short demonstration

After starting both servers, open the frontend and follow this example:

1. Select **Add application** and enter Acme Studio, Frontend Developer, Remote, a date, Full-time and Applied.
2. Save the application. The total and Applied counts should each increase by one.
3. Open **Applications**, search for Acme Studio and filter by Applied.
4. Edit the application and change its status to Interview. The dashboard counts should reflect the change.
5. Delete the example application and confirm the prompt. The total should decrease by one.

## AI development experience

Codex assisted with the implementation in this project. The development conversation records the following specific tasks:

1. **Application planning** — outlined the features, API routes, schema and folder structure.
2. **Backend development** — created the Express routes, Mongoose schema and database connection.
3. **Frontend development** — created the React dashboard, application form and table.
4. **Interface styling** — added responsive CSS for navigation, statistics, forms and status badges.
5. **Project documentation** — wrote the setup guide and API reference.

Code0 usage is not recorded in the available development conversation. If you also used Code0, add the actual prompts, suggestions you accepted and how you checked them before submitting the assessment.

This is a single workspace for learning and local use. It does not include user accounts or access controls. Do not expose it publicly with personal data without adding appropriate security.
