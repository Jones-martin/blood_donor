const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DATA_FILE = path.join(__dirname, 'data', 'users.json');

// Middleware
app.use(bodyParser.json());
app.use(express.static(__dirname)); // Serve static files from root

// Helper: Read Users
const getUsers = () => {
    try {
        if (!fs.existsSync(DATA_FILE)) return [];
        const data = fs.readFileSync(DATA_FILE);
        return JSON.parse(data);
    } catch (err) {
        console.error("Error reading users:", err);
        return [];
    }
};

// Helper: Save Users
const saveUsers = (users) => {
    try {
        fs.writeFileSync(DATA_FILE, JSON.stringify(users, null, 2));
        return true;
    } catch (err) {
        console.error("Error saving users:", err);
        return false;
    }
};

// Routes

// Register
app.post('/api/register', (req, res) => {
    const { firstName, lastName, email, password, role } = req.body;

    if (!firstName || !lastName || !email || !password) {
        return res.status(400).json({ success: false, message: "All fields are required." });
    }

    const users = getUsers();

    if (users.find(u => u.email === email)) {
        return res.status(409).json({ success: false, message: "User with this email already exists." });
    }

    const newUser = {
        id: Date.now(),
        firstName,
        lastName,
        email,
        password, // In a real app, hash this!
        role: role || 'donor',
        createdAt: new Date().toISOString()
    };

    users.push(newUser);

    if (saveUsers(users)) {
        res.json({ success: true, message: "Registration successful!", user: { name: firstName, email: email, role: newUser.role } });
    } else {
        res.status(500).json({ success: false, message: "Server error saving user." });
    }
});

// Login
app.post('/api/login', (req, res) => {
    const { email, password } = req.body;

    const users = getUsers();
    const user = users.find(u => u.email === email && u.password === password);

    if (user) {
        res.json({
            success: true,
            message: "Login successful!",
            token: "mock-jwt-token-" + Date.now(),
            user: {
                name: user.firstName,
                email: user.email,
                role: user.role
            }
        });
    } else {
        res.status(401).json({ success: false, message: "Invalid email or password." });
    }
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
