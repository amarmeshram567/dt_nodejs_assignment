const { ObjectId } = require("mongodb");
const { getDB } = require("../config/db");


exports.createEvent = async (req, res) => {
    try {
        const { name, tagline, schedule, description, moderator, category, sub_category, rigor_rank } = req.body;

        if (!name || !tagline || !schedule || !description || !moderator || !category || !sub_category || !rigor_rank) {
            return res.status(400).json({
                success: false,
                message: "All fields are required"
            })
        }

        const db = getDB();

        const event = {
            type: "event",
            name,
            tagline,
            schedule: new Date(schedule),
            description,
            moderator,
            category,
            sub_category,
            rigor_rank: Number(rigor_rank),
            image: req.file ? req.file.path : null,
            attendees: [],
            createdAt: new Date()
        };

        const result = await db.collection("events").insertOne(event)

        res.status(201).json({
            success: true,
            message: "Event created",
            eventId: result.insertedId
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Server error"
        })
    }
}

exports.getEvents = async (req, res) => {
    try {
        const db = getDB();

        const { id, type, limit = 5, page = 1 } = req.query;


        if (id) {
            if (!ObjectId.isValid(id)) {
                return res.status(400).json({
                    success: false,
                    message: "Invalid event id"
                })
            }

            const event = await db.collection("events").findOne({ _id: new ObjectId(id) });
            if (!event) {
                return res.status(404).json({
                    success: false,
                    message: "Event not found"
                })
            }

            return res.json({
                success: true,
                events: [event]
            })
        }

        // get latest events
        if (type === "latest") {
            const events = await db.collection("events").find({}).sort({ schedule: -1 }).skip((page - 1) * Number(limit)).limit(Number(limit)).toArray();

            return res.json({
                success: true, events
            })
        }

        // get all events
        const events = await db.collection("events").find({}).toArray();
        res.json({
            success: true,
            events
        })


    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Server error"
        })
    }
}

exports.updateEvent = async (req, res) => {
    try {
        const db = getDB();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id"
            })
        }

        const updatedData = { ...req.body };

        if (req.file) {
            updatedData.image = req.file.path
        }

        await db.collection("events").updateOne(
            { _id: new ObjectId(req.params.id) }, { $set: updatedData }
        )

        res.json({
            success: true,
            message: "Event updated successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Server error"
        })
    }
}

exports.deleteEvent = async (req, res) => {
    try {

        const db = getDB();

        if (!ObjectId.isValid(req.params.id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid event id"
            })
        }

        await db.collection("events").deleteOne({ _id: new ObjectId(req.params.id) });

        res.json({
            success: true,
            message: "Event deleted successfully"
        })

    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message || "Server error"
        })
    }
}