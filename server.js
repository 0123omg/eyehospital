const express = require("express");
const mongoose = require("mongoose");
const path = require("path");
const nodemailer = require("nodemailer");

const app = express();
const PORT = 3000;

/* ---------- Middleware ---------- */
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(express.static(path.join(__dirname, "public")));

/* ---------- MongoDB ---------- */
mongoose.connect("mongodb+srv://admin:<db_password>@cluster0.npxugxf.mongodb.net/?appName=Cluster0")
.then(() => console.log("MongoDB Atlas Connected"))
.catch(err => console.log(err));

/* ---------- Schemas ---------- */

// User Schema
const userSchema = new mongoose.Schema({
    name: String,
    email: String,
    password: String
});
const User = mongoose.model("User", userSchema);

// Appointment Schema
const appointmentSchema = new mongoose.Schema({
    name: String,
    email: String,
    mobile: String,
    date: String,
    doctor: String,
    createdAt: { type: Date, default: Date.now }
});
const Appointment = mongoose.model("Appointment", appointmentSchema);

/* ---------- Email Setup ---------- */
const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
        user: "sc2024fe00144@dmiher.edu.in",
        pass: "afcbbvimopvczmnp"
    }
});

/* ---------- Routes ---------- */

// Open Login first
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

/* ---------- Signup ---------- */
app.post("/signup", async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        res.redirect("/login.html");
    } catch (err) {
        res.send("Signup Error");
    }
});

/* ---------- Login ---------- */
app.post("/login", async (req, res) => {
    const { email, password } = req.body;

    const user = await User.findOne({ email, password });

    if (user) {
        res.redirect("/dashboard.html");
    } else {
        res.send("<h2>Invalid Login</h2><a href='/login.html'>Try Again</a>");
    }
});

/* ---------- Appointment ---------- */
app.post("/appointment", async (req, res) => {
    const { name, email, mobile, date, doctor } = req.body;

    const appt = new Appointment({ name, email, mobile, date, doctor });
    await appt.save();

    // Email to Patient
    transporter.sendMail({
        from: "sc2024fe00144@dmiher.edu.in",
        to: email,
        subject: "Appointment Confirmation",
        html: `
        <h2>Wagh Eye Hospital</h2>
        <p>Doctor: Dr. Vishal Keshavrao Wagh</p>
        <p>Date: ${date}</p>
        <p>Contact: 8767618971</p>
        `
    });

    // Email to Hospital
    transporter.sendMail({
        from: "sc2024fe00144@dmiher.edu.in",
        to: "sc2024fe00144@dmiher.edu.in",
        subject: "New Appointment",
        html: `
        <p>Name: ${name}</p>
        <p>Email: ${email}</p>
        <p>Mobile: ${mobile}</p>
        <p>Date: ${date}</p>
        `
    });

    res.redirect("/dashboard.html");
});

/* ---------- Dashboard API ---------- */
app.get("/appointments", async (req, res) => {
    const data = await Appointment.find().sort({ createdAt: -1 });
    res.json(data);
});

/* ---------- Server ---------- */
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});