import express from "express";

const app = express();

const PORT = 3000;

// Middleware
app.use(express.json());

// Route
app.get("/", (req, res) => {
  res.json({
    message: "Hello from Express + TypeScript!"
  });
});

app.get("/getAudio", (req, res) => {
    // console.log(req.body)    

    const msg = req.body;

    res.json({
        message: req.body
    })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});