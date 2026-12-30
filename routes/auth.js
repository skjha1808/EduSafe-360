
const express = require("express");
const router = express.Router();
const Student = require("../models/student");
const Teacher = require("../models/teacher");

// Basic email format validation
const isValidEmail = (email) => {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
};

// Name validation: Unicode letters, spaces, hyphens and apostrophes
const isValidName = (name) => {
    return /^[\p{L}\p{M}]+(?:[ '-][\p{L}\p{M}]+)*$/u.test(name);
};

// @desc    Show login page
// @route   GET /login
router.get("/login", (req, res) => {
    res.render("login", { error: null });
});

// @desc    Handle signup
// @route   POST /signup
router.post("/signup", async (req, res) => {
    const { name, email, password, userType } = req.body;

    try {
        // Validate required fields
        if (
            typeof name !== "string" ||
            typeof email !== "string" ||
            typeof password !== "string" ||
            !name.trim() ||
            !email.trim() ||
            !password
        ) {
            return res.render("login", {
                error: "Please fill in all required fields."
            });
        }

        const cleanName = name.trim().replace(/\s+/g, " ");
        const cleanEmail = email.trim().toLowerCase();

        // Validate name length and format
        if (cleanName.length < 2 || cleanName.length > 50 || !isValidName(cleanName)) {
            return res.render("login", {
                error: "Name must be 2-50 characters and contain only letters, spaces, hyphens or apostrophes."
            });
        }

        // Validate email format
        if (!isValidEmail(cleanEmail)) {
            return res.render("login", {
                error: "Please enter a valid email address."
            });
        }

        // Validate password length
        if (password.length < 8 || password.length > 128) {
            return res.render("login", {
                error: "Password must be between 8 and 128 characters."
            });
        }

        // Validate user type
        if (userType !== "student" && userType !== "teacher") {
            return res.render("login", {
                error: "Please select a user type."
            });
        }

        // Select user model
        const Model = userType === "student" ? Student : Teacher;

        // Check for existing account
        const userExists = await Model.findOne({ email: cleanEmail });

        if (userExists) {
            return res.render("login", {
                error: "An account with that email already exists."
            });
        }

        // Create new account
        const newUser = await Model.create({
            name: cleanName,
            email: cleanEmail,
            password
        });

        console.log(`New user signed up: ${newUser.name}`);

        req.session.user = {
            id: newUser._id,
            name: newUser.name,
            email: newUser.email,
            userType
        };

        req.session.save((err) => {
            if (err) {
                console.error("Session save error:", err);
                return res.render("login", {
                    error: "Something went wrong."
                });
            }

            res.redirect("/");
        });

    } catch (err) {
        console.error("Signup Error:", err);

        if (err.code === 11000) {
            return res.render("login", {
                error: "An account with that email or phone number already exists."
            });
        }

        res.render("login", {
            error: "Something went wrong during signup."
        });
    }
});

// @desc    Handle login
// @route   POST /login
router.post("/login", async (req, res) => {
    const { email, password, userType } = req.body;

    try {
        if (
            typeof email !== "string" ||
            typeof password !== "string" ||
            !email.trim() ||
            !password
        ) {
            return res.render("login", {
                error: "Please enter your email and password."
            });
        }

        const cleanEmail = email.trim().toLowerCase();

        // Validate email format during login too
        if (!isValidEmail(cleanEmail)) {
            return res.render("login", {
                error: "Please enter a valid email address."
            });
        }

        let user;

        if (userType === "student") {
            user = await Student.findOne({ email: cleanEmail });
        } else if (userType === "teacher") {
            user = await Teacher.findOne({ email: cleanEmail });
        } else {
            return res.render("login", {
                error: "Please select a user type."
            });
        }

        if (!user) {
            return res.render("login", {
                error: "Invalid email or password."
            });
        }

        const isMatch = await user.matchPassword(password);

        if (!isMatch) {
            return res.render("login", {
                error: "Invalid email or password."
            });
        }

        console.log(`User logged in: ${user.name}`);

        req.session.user = {
            id: user._id,
            name: user.name,
            email: user.email,
            userType
        };

        req.session.save((err) => {
            if (err) {
                console.error("Session save error:", err);
                return res.render("login", {
                    error: "Something went wrong."
                });
            }

            res.redirect("/");
        });

    } catch (err) {
        console.error("Login Error:", err);

        res.render("login", {
            error: "Something went wrong during login."
        });
    }
});

// @desc    Handle logout
router.get("/logout", (req, res) => {
    req.session.destroy(err => {
        if (err) {
            return res.redirect("/");
        }

        res.clearCookie("connect.sid");
        res.redirect("/");
    });
});

module.exports = router;
