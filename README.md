# Task Manager

## Student Information

**Student ID:** 73402

**Course:** Team Project – IT

**University:** Vistula University

---

# Project Description

Task Manager is a web-based application developed as part of the Team Project – IT course. The application allows users to create, manage, update and delete tasks using a Supabase PostgreSQL database and REST API.

The project demonstrates the use of modern web technologies including HTML, CSS, JavaScript, Git, GitHub, GitHub Pages and Supabase.

The application is publicly accessible through GitHub Pages and does not require installation or authentication.

---

# Application Features

The application supports the following functionality:

## Display Tasks

Users can view all tasks stored in the database.

## Add Task

Users can create a new task by entering:

- Task title
- Task description

The new task is automatically saved to the database.

## Edit Task

Users can modify:

- Task title
- Task description

Changes are stored in the database immediately.

## Complete or Incomplete Task

Users can change the completion status of a task.

Available statuses:

- Completed
- Incomplete

## Delete Task

Users can permanently remove tasks from the database.

## Persistent Storage

All task information is stored in a Supabase PostgreSQL database.

Data remains available after refreshing the page.

---

# Technologies Used

## Frontend

- HTML5
- CSS3
- JavaScript (ES6)

## Database

- Supabase
- PostgreSQL

## API

- Supabase REST API

## Version Control

- Git
- GitHub

## Hosting

- GitHub Pages

---

# Database Structure

Table Name:

```text
tasks
```

The table contains the following fields:

| Column Name | Type | Description |
|------------|---------|-------------|
| id | BIGINT | Primary Key |
| title | TEXT | Task title |
| description | TEXT | Task description |
| completed | BOOLEAN | Completion status |

Example record:

```json
{
  "id": 1,
  "title": "Learn Git",
  "description": "Practice Git commands",
  "completed": false
}
```

---

# REST API Operations

The application communicates with Supabase using REST API requests.

## Get All Tasks

```http
GET /tasks?select=*
```

## Get Task By ID

```http
GET /tasks?id=eq.1&select=*
```

## Create Task

```http
POST /tasks
```

## Update Task

```http
PATCH /tasks?id=eq.1
```

## Delete Task

```http
DELETE /tasks?id=eq.1
```

---

# Required Project Files

The repository contains the following files:

```text
index.html
app.js
config.json
style.css
README.md
```

Additional files created through collaboration:

```text
contribution.html
contribution.json
```

---

# Application URL

The deployed Task Manager application is available at:

```text
https://vistula-team-project-73402.github.io/vistula-task-manager/
```

Replace YOUR_USERNAME with your GitHub username.

---

# GitHub Repository

Source code repository:

```text
https://github.com/vistula-team-project-73402/vistula-task-manager
```

Replace YOUR_USERNAME with your GitHub username.

---

# Contribution Page

The contribution page added through a Pull Request is available at:

```text
https://vistula-team-project-73402.github.io/vistula-task-manager/contribution.html
```

This page displays the student ID of the contributor after clicking the "Show Contributor" button.

---

# Contribution JSON

The contributor information file is available at:

```text
https://vistula-team-project-73402.github.io/vistula-task-manager/contribution.json
```

Example:

```json
{
  "contributorStudentId": "12345678"
}
```

The contributor student ID belongs to the student who submitted the Pull Request.

---

# Team Collaboration

This project includes collaboration between two students through GitHub Pull Requests.

Each