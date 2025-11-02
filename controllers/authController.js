import prisma from "../utils/db.js";
import { hashPassword, comparePassword } from "../utils/password.js";
import { generateToken } from "../utils/jwt.js";

export const signup = async (req, res) => {
    const { fullName, email, password } = req.body;
    try {
        const existingUser = await prisma.user.findUnique({ where: { email } });
        if (existingUser) return res.status(409).json({ message: "Email already exists" });

        const hashed = await hashPassword(password);
        const user = await prisma.user.create({
            data: { fullName, email, password: hashed },
        });
        const token = generateToken({ userId: user.id, email: user.email })
        res.status(201).json({ message: "User registered", token, user });
    } catch (error) {
        res.status(500).json({ message: "Signup failed", error: error.message });
    }
};

export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        const user = await prisma.user.findUnique({ where: { email } });
        if (!user) return res.status(401).json({ message: "Invalid credentials" });

        const valid = await comparePassword(password, user.password);
        if (!valid) return res.status(401).json({ message: "Invalid credentials" });

        const token = generateToken({ userId: user.id, email: user.email });
        res.status(200).json({ message: "Login successful", token, user });
    } catch (error) {
        res.status(500).json({ message: "Login failed", error: error.message });
    }
};

export const logout = async (req, res) => {
    res.status(200).json({ message: "Logout successful" });
};
