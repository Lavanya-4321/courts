import React, { useState, useEffect } from "react";

function App() {
  const [states, setStates] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [complexes, setComplexes] = useState([]);
  const [courts, setCourts] = useState([]);

  const [selectedState, setSelectedState] = useState("");
  const [selectedDistrict, setSelectedDistrict] = useState("");
  const [selectedComplex, setSelectedComplex] = useState("");
  const [selectedCourt, setSelectedCourt] = useState("");
  const [date, setDate] = useState("");

  const API = "http://localhost:5000/api";

  useEffect(() => {
    fetch(`${API}/getStates`).then(res => res.json()).then(setStates);
  }, []);

  useEffect(() => {
    if (selectedState)
      fetch(`${API}/getDistricts?state=${selectedState}`).then(res => res.json()).then(setDistricts);
    setDistricts([]);
    setComplexes([]);
    setCourts([]);
    setSelectedDistrict("");
    setSelectedComplex("");
    setSelectedCourt("");
  }, [selectedState]);

  useEffect(() => {
    if (selectedDistrict)
      fetch(`${API}/getComplexes?district=${selectedDistrict}`).then(res => res.json()).then(setComplexes);
    setComplexes([]);
    setCourts([]);
    setSelectedComplex("");
    setSelectedCourt("");
  }, [selectedDistrict]);

  useEffect(() => {
    if (selectedComplex)
      fetch(`${API}/getCourts?complex=${selectedComplex}`).then(res => res.json()).then(setCourts);
    setCourts([]);
    setSelectedCourt("");
  }, [selectedComplex]);

  const downloadCauseList = () => {
    if (!date) return alert("Select a date");

    const courtCode = selectedCourt || "";
    const url = `${API}/downloadCauseList?state=${selectedState}&district=${selectedDistrict}&complex=${selectedComplex}&court=${courtCode}&date=${date}`;

    fetch(url)
      .then(res => res.blob())
      .then(blob => {
        const pdfUrl = window.URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = pdfUrl;
        a.download = `CauseList_${date}.pdf`;
        a.click();
        window.URL.revokeObjectURL(pdfUrl);
      });
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">eCourts Cause List Downloader</h2>

      <div className="mb-3">
        <label>State</label>
        <select className="form-select" onChange={e => setSelectedState(e.target.value)}>
          <option value="">Select State</option>
          {states.map(s => <option key={s.state_code} value={s.state_code}>{s.state_name}</option>)}
        </select>
      </div>

      <div className="mb-3">
        <label>District</label>
        <select className="form-select" onChange={e => setSelectedDistrict(e.target.value)}>
          <option value="">Select District</option>
          {districts.map(d => <option key={d.district_code} value={d.district_code}>{d.district_name}</option>)}
        </select>
      </div>

      <div className="mb-3">
        <label>Court Complex</label>
        <select className="form-select" onChange={e => setSelectedComplex(e.target.value)}>
          <option value="">Select Complex</option>
          {complexes.map(c => <option key={c.complex_code} value={c.complex_code}>{c.complex_name}</option>)}
        </select>
      </div>

      <div className="mb-3">
        <label>Court Name</label>
        <select className="form-select" onChange={e => setSelectedCourt(e.target.value)}>
          <option value="">Select Court</option>
          {courts.map(c => <option key={c.court_code} value={c.court_code}>{c.court_name}</option>)}
        </select>
      </div>

      <div className="mb-3">
        <label>Date</label>
        <input type="date" className="form-control" value={date} onChange={e => setDate(e.target.value)} />
      </div>

      <button className="btn btn-primary" onClick={downloadCauseList}>Download Cause List</button>
    </div>
  );
}

export default App;
