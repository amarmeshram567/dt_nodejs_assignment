## Introduction

This project is part of the **DeepThought CultureTech – Node.js Intern (Round 2) Assignment**.

The assignment consists of two parts:

### Task 1: API Creation
Candidates are provided with detailed API documentation and are expected to:
- Understand the requirements
- Design and implement backend APIs using Node.js
- Follow a schema-less data approach
- Focus on correctness, clarity, and execution rather than frontend output

### Task 2: API Documentation
Candidates are given a product-level functionality and are expected to:
- Understand the user flow and business intent
- Design object data models
- Document clean and scalable API structures
- Clearly explain endpoints, payloads, and use cases

---

## Why These Tasks

DeepThought’s platform is built on **NodeBB**, a Node.js-based forum system backed by MongoDB.
A significant portion of backend development involves:
- Reading and understanding requirements
- Designing APIs
- Writing and maintaining API documentation

These tasks are designed to evaluate:
- Analytical thinking
- Backend fundamentals
- Ability to translate requirements into executable APIs
- Documentation clarity and decision-making

---

## Learning Context

NodeBB provides a strong foundation with:
- Well-defined data hierarchies
- Flexible schema-less patterns
- Scalable backend practices

All interns at DeepThought are trained across the full tech stack, regardless of specialization, and are introduced to:
- Backend architecture best practices
- Product thinking
- Leadership and socio-psychological learning frameworks
- DeepTech and innovation-oriented development

This assignment reflects readiness to grow as a **problem solver**, not just a task executor.



# DeepThought – Node.js Intern Assignment (Round 2)

This repository contains my submission for the **DeepThought CultureTech – Node.js Intern (Backend)** role.
The assignment focuses on **API execution** and **API documentation**, using a schema-less backend architecture.

---

## Task 1: API Creation (Backend)

### Objective
To implement Event-based CRUD APIs by strictly following the given API documentation.
Frontend was not required; all APIs were tested using Postman.

### Tech Stack
- Node.js
- Express.js
- MongoDB (Native Driver – No Mongoose)
- Multer (Image upload)
- Postman (API testing)

### Key Constraints Followed
- No Mongoose or schema definitions used  
- MongoDB native driver used  
- `_id` (ObjectId) used as the unique identifier  
- Schema-less and flexible data model  

---

### Implemented APIs

| Method | Endpoint | Description |
|------|--------|-------------|
| GET | `/api/v3/app/events?id=<event_id>` | Fetch event by unique ID |
| GET | `/api/v3/app/events?type=latest&limit=5&page=1` | Fetch latest events with pagination |
| POST | `/api/v3/app/events` | Create a new event |
| PUT | `/api/v3/app/events/:id` | Update an existing event |
| DELETE | `/api/v3/app/events/:id` | Delete an event |

---

### Event Object Model (Schema-less)

- `type`: `"event"`
- `name`: Name of the event
- `tagline`: Short event tagline
- `schedule`: Date & time (timestamp)
- `description`: Event description
- `moderator`: Event host
- `category`
- `sub_category`
- `rigor_rank`: Integer value
- `image`: Uploaded image file path
- `attendees`: Array of user IDs
- `createdAt`: Timestamp

---

### Testing
All APIs were tested using **Postman** with:
- Form-data for image uploads
- Query parameters for pagination
- ObjectId validation for safe database operations

---

## Task 2: API Documentation (Nudge Feature)

### Objective
To design **API documentation** for a **Nudge Creation** feature based on a given wireframe and functional description.
This task evaluates the ability to **understand product requirements** and **translate them into clean API contracts**.

---

### Nudge Feature – Description
A Nudge allows a user to send reminders or invitations related to an event.

**Functional Requirements:**
1. User can tag an event while creating a nudge
2. User can add a title for the nudge
3. User can upload a cover image
4. User can schedule the nudge delivery time
5. Nudge contains:
   - Description
   - Icon
   - One-line invitation message (used in minimized views)

---

### Nudge Object Data Model (Schema-less)

- `type`: `"nudge"`
- `event_id`: Associated event ObjectId
- `title`: Nudge title
- `description`: Nudge description
- `send_time`: Scheduled timestamp
- `cover_image`: Image file path
- `icon`: Icon identifier
- `invitation_text`: One-line invitation
- `created_by`: User ID
- `createdAt`: Timestamp

---

### Nudge APIs (Documentation Design)

| Method | Endpoint | Description |
|------|--------|-------------|
| POST | `/api/v3/app/nudges` | Create a new nudge |
| GET | `/api/v3/app/nudges?id=<nudge_id>` | Fetch nudge by ID |
| GET | `/api/v3/app/nudges?event_id=<event_id>` | Fetch nudges linked to an event |
| PUT | `/api/v3/app/nudges/:id` | Update a nudge |
| DELETE | `/api/v3/app/nudges/:id` | Delete a nudge |

---

### Example Payload (Create Nudge)

```json
{
  "event_id": "ObjectId",
  "title": "Join the Workshop",
  "description": "Reminder for Node.js workshop",
  "send_time": "2026-01-10T10:00:00Z",
  "icon": "bell",
  "invitation_text": "Don’t miss it!"
}



Postman screenshots are available in /postman-screenshots folder.
