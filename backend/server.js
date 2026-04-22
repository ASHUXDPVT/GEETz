const express = require("express");
const cors = require("cors");
const axios = require("axios");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.send("GEETz Backend Running");
});

app.get("/api/search", async (req, res) => {
  try {
    const q = req.query.q || "weeknd";

    const response = await axios.get(
      "https://itunes.apple.com/search",
      {
        params: {
          term: q,
          media: "music",
          limit: 12,
        },
      }
    );

    res.json(response.data);
  } catch (error) {
    console.log(error.message);

    res.status(500).json({
      message: "Failed to fetch songs",
    });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});