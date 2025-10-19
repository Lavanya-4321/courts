const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const { states, districts, complexes, courts } = require("./data");

const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

// Get States
app.get("/api/getStates", (req, res) => {
  res.json(states);
});

// Get Districts
app.get("/api/getDistricts", (req, res) => {
  const { state } = req.query;
  res.json(districts[state] || []);
});

// Get Complexes
app.get("/api/getComplexes", (req, res) => {
  const { district } = req.query;
  res.json(complexes[district] || []);
});

// 4️⃣ Get Courts
app.get("/api/getCourts", (req, res) => {
  const { complex } = req.query;
  res.json(courts[complex] || []);
});

// 5️⃣ Download Cause List PDF
app.get("/api/downloadCauseList", async (req, res) => {
  const { state, district, complex, court, date } = req.query;
  try {
    const url = `https://services.ecourts.gov.in/ecourtindia_v6/case/cause_list_pdf?state_code=${state}&district_code=${district}&complex_code=${complex}&court_code=${court}&cause_date=${date}`;
    const response = await fetch(url);
    const buffer = await response.arrayBuffer();
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", `attachment; filename=CauseList_${date}.pdf`);
    res.send(Buffer.from(buffer));
  } catch (err) {
    res.status(500).json({ error: "Failed to download PDF" });
  }
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
