import { z } from "zod";

const entrySchema = z.object({
    title: z.string().min(1),
    type: z.union([z.literal("Movie"), z.literal("TV Show")]),
    director: z.string().min(1),
    budget: z.number().nonnegative(),
    location: z.string().min(1),
    duration: z.number().int().positive(),
    yearTime: z.string().min(1),

    genre: z.string().optional(),
    rating: z.number().min(0).max(10).optional(),
    releaseDate: z.preprocess(
        (arg) => (typeof arg === "string" ? new Date(arg) : arg),
        z.date().optional()
    ),
    posterURL: z.string().url().optional(),  // New field validation
});

export function validateEntry(req, res, next) {
    try {
        entrySchema.parse(req.body);
        next();
    } catch (err) {
        return res.status(400).json({ errors: err.errors });
    }
}

