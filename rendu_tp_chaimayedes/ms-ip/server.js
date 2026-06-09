const express = require("express");
const os = require("os");

const app = express();

app.get("/api/v0/ip", (req, res) => {
    const ip = Object.values(os.networkInterfaces())
        .flat()
        .find(i => i.family === "IPv4" && !i.internal).address;

    res.json({ ip });
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
