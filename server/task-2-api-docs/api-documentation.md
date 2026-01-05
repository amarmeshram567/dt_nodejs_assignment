# Nudge API Documentation

This document describes the API contracts for the Nudge feature.
The APIs are designed following a schema-less MongoDB architecture.


## Base URL:

http://localhost:5000/api/v3/app


## Nudge Object Model

type: "nudge"
event_id: ObjectId
title: string
description: string
send_time: ISO timestamp
cover_image: file path
icon: string
invitation_text: string
created_by: ObjectId
createdAt: timestamp


## Create Nudge

POST /nudges

Description:
Creates a new nudge linked to an event.

Request Body (multipart/form-data):
- event_id (string, required)
- title (string, required)
- description (string)
- send_time (ISO date)
- icon (string)
- invitation_text (string)
- cover_image (file)

Success Response (201):
{
  "success": true,
  "data": {
    "_id": "ObjectId",
    "title": "Join the Workshop"
  }
}

Error Response (400):
{
  "success": false,
  "message": "Invalid event_id"
}


## Get Nudge by ID

GET /nudges?id=<nudge_id>

Success Response (200):
{
  "success": true,
  "data": { ...nudgeObject }
}

Error:
Invalid id


## GET /nudges?event_id=<event_id>
## PUT /nudges/:id
## DELETE /nudges/:id


## Validation Rules
- event_id and id must be valid MongoDB ObjectId
- send_time must be a future timestamp
- title is mandatory


## Assumptions
- File uploads use Multer
- No schema enforcement (MongoDB native driver)

