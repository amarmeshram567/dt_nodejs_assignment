const express = require("express");
const { createEvent, updateEvent, deleteEvent, getEvents } = require("../controllers/event.controller");
const upload = require("../middleware/upload");

const eventRouter = express.Router();

eventRouter.post("/", upload.single("image"), createEvent);
eventRouter.put("/:id", upload.single("image"), updateEvent);
eventRouter.delete("/:id", deleteEvent);

eventRouter.get("/", getEvents)


module.exports = eventRouter