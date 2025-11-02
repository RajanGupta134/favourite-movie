import { z } from "zod";

export const signupSchema = z.object({
    fullName: z.string().min(3),
    email: z.string().email(),
    password: z.string().min(6),
});

export const loginSchema = z.object({
    email: z.string().email(),
    password: z.string().min(6),
});

export const validateSignup = (req, res, next) => {
    try {
        signupSchema.parse(req.body);
        next();
    } catch (err) {
        res.status(400).json({ errors: err.errors });
    }
};

export const validateLogin = (req, res, next) => {
    try {
        loginSchema.parse(req.body);
        next();
    } catch (err) {
        res.status(400).json({ errors: err.errors });
    }
};
