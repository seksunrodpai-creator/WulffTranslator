const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
app.use(cors());
app.use(bodyParser.json());

const PORT = process.env.PORT || 5000;

// ✅ Translate Endpoint (Mock)
app.post("/translate", (req, res) => {
  const { text, from, to } = req.body;

  if (!text || !from || !to) {
    return res.status(400).json({ error: "ต้องส่ง text, from, to มาด้วย" });
  }

  // mock — แค่ให้ flow ทำงาน
  res.json({
    translatedText: `[${from}->${to}] ${text}`
  });
});

// ✅ Start Server
app.listen(PORT, () => {
  console.log(`🚀 Translator server running at http://localhost:${PORT}`);
});
