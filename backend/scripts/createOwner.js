require("dotenv").config();

const dns = require("dns");

dns.setServers(["8.8.8.8", "8.8.4.4"]);

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Admin = require("../src/models/Admin");

const createOwner = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI);

        console.log("Database Connected");

        const name = process.env.OWNER_NAME;
        const email = process.env.OWNER_EMAIL?.toLowerCase().trim();
        const password = process.env.OWNER_PASSWORD;

        if (!name || !email || !password) {
            throw new Error("Owner environment variables are missing");
        }

        if (password.length < 12) {
            throw new Error("Owner password must be at least 12 characters");
        }

        const existingAdmin = await Admin.findOne({ email });

        if (existingAdmin) {
            console.log("Admin account already exists");
            return;
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const owner = await Admin.create({
            name,
            email,
            password: hashedPassword,
            role: "owner",
            permissions: ["all"],
            isActive: true,
        });

        console.log("Owner Account Created Successfully");
        console.log("Owner ID:", owner._id);

    } catch (error) {
        console.error("Owner Creation Failed:", error.message);

    } finally {
        await mongoose.disconnect();
    }
};

createOwner();