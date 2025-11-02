import prisma from "../utils/db.js";

// GET /api/entries?skip=0&take=20
export const getAllEntries = async (req, res) => {
    const skip = parseInt(req.query.skip, 10) || 0;
    const take = parseInt(req.query.take, 10) || 20;

    try {
        const entries = await prisma.entry.findMany({
            skip,
            take,
            orderBy: { id: "desc" },
        });
        res.status(200).json({ message: "Entries fetched successfully", data: entries });
    } catch (error) {
        res.status(500).json({ message: "Failed to fetch entries", error: error.message });
    }
};

// POST /api/entries
export const createEntry = async (req, res) => {
    try {
        const data = req.body;

        // Parse releaseDate and convert to Date object with full time info
        if (data.releaseDate) {
            data.releaseDate = new Date(data.releaseDate);
        }

        const createdEntry = await prisma.entry.create({
            data,
        });

        res.json(createdEntry);
    } catch (e) {
        console.error(e);
        res.status(500).json({ message: "Failed to create entry", error: e.message });
    }
};

// PUT /api/entries/:id
export const updateEntry = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    try {
        const updatedEntry = await prisma.entry.update({
            where: { id },
            data: req.body,
        });
        res.status(200).json({ message: "Entry updated successfully", data: updatedEntry });
    } catch (error) {
        res.status(500).json({ message: "Failed to update entry", error: error.message });
    }
};

// DELETE /api/entries/:id
export const deleteEntry = async (req, res) => {
    const id = parseInt(req.params.id, 10);
    try {
        await prisma.entry.delete({ where: { id } });
        res.status(204).json({ message: "Entry deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: "Failed to delete entry", error: error.message });
    }
};
