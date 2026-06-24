# WorkPulse – Smart Attendance and Leave Management System

## Overview

WorkPulse is a web-based Employee Attendance and Leave Management System designed to streamline workforce management for organizations. The platform enables employees to mark attendance, apply for leaves, and track their work records, while administrators can monitor attendance, manage leave requests, and generate reports through a centralized dashboard.

## Features

### Employee Module

* Secure Login and Authentication
* Attendance Marking
* View Attendance History
* Apply for Leave
* Track Leave Status
* Update Profile Information

### Admin Module

* Dashboard with Employee Statistics
* Manage Employee Records
* Approve or Reject Leave Requests
* Monitor Attendance Records
* Generate Attendance Reports
* Manage User Accounts

## System Workflow

### Employee Workflow

1. Employee logs into the system.
2. Marks daily attendance.
3. Attendance record is stored in the database.
4. Employee can apply for leave when required.
5. Leave request is submitted to the administrator.
6. Employee receives approval or rejection status.

### Admin Workflow

1. Administrator logs into the admin dashboard.
2. Reviews attendance records of employees.
3. Monitors employee activity and attendance trends.
4. Reviews leave requests.
5. Approves or rejects requests based on company policies.
6. Generates reports for attendance and leave management.

## Technology Stack

### Frontend

* React.js
* HTML5
* CSS3
* JavaScript (ES6+)

### Backend

* Node.js
* Express.js

### Database

* MongoDB

### Other Technologies

* REST APIs
* JWT Authentication
* Git & GitHub

## Project Structure

```text
WorkPulse/
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── package.json
│
├── backend/
│   ├── controllers/
│   ├── routes/
│   ├── models/
│   ├── middleware/
│   └── package.json
│
└── README.md
```

## Installation

### Clone Repository

```bash
git clone https://github.com/gdvarshu/WorkPulse.git
cd WorkPulse
```

### Backend Setup

```bash
cd backend
npm install
npm start
```

### Frontend Setup

```bash
cd frontend
npm install
npm start
```

