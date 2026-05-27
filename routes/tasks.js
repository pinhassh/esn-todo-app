const express = require('express');
const router = express.Router();
const prisma = require('../prismaClient');

router.get('/', async (req, res) => {
    try {
        const tasks = await prisma.task.findMany()
        res.render('index', { tasks });
    } catch (error) {
        console.error("Error fetching tasks:", error);
        res.status(500).send("Server Error");
    }
});

router.post('/tasks', async (req, res) => {
    try {
        const { title } = req.body;

        if (!title || title.trim() === "") {
            return res.status(400).json({ error: "Task title is required" });
        }

        const existingTask = await prisma.task.findFirst({
            where: {
                title: title.trim()||title
            }
        });

        if (existingTask) {
            return res.status(400).json({ error: "משימה עם שם זה כבר קיימת במערכת" });
        }

        const newTask = await prisma.task.create({
            data: { title: title.trim() }
        });

        res.status(201).json(newTask);
    } catch (error) {
        console.error("Error creating task:", error);
        res.status(500).json({ error: "Server Error" });
    }
});

router.post('/tasks/:id/toggle', async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        const currentTask = await prisma.task.findUnique({
            where: { id: id }
        });

        if (!currentTask) {
            return res.status(404).json({ error: "Task not found" });
        }

        const updatedTask = await prisma.task.update({
            where: { id: id },
            data: { isCompleted: !currentTask.isCompleted }
        });

        res.json(updatedTask);
    } catch (error) {
        console.error("Error changing task:", error);
        res.status(500).json({ error: "Server error" });
    }
});

router.delete('/tasks/:id', async (req, res) => {
    try {
        const id = parseInt(req.params.id);

        await prisma.task.delete({
            where: { id: id }
        });

        res.json({ success: true });
    } catch (error) {
        console.error("Error deleting task:", error);
        res.status(500).json({ error: "Server error" });
    }
});

module.exports = router;