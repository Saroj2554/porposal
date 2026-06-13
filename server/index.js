const express = require('express');
const cors    = require('cors');
const path    = require('path');
const { generateDocx } = require('./generators/docxGenerator');
const { generatePdf  } = require('./generators/pdfGenerator');

const app  = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Serve React build in production
app.use(express.static(path.join(__dirname, '../client/dist')));

// ── POST /api/generate/docx ──────────────────────────────────
app.post('/api/generate/docx', async (req, res) => {
  try {
    const buffer = await generateDocx(req.body);
    const school = (req.body.schoolName || 'Proposal').replace(/[^a-zA-Z0-9]/g, '_');
    res.setHeader('Content-Disposition', `attachment; filename="Sangalo_Tech_Proposal_${school}.docx"`);
    res.setHeader('Content-Type', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');
    res.send(buffer);
  } catch (err) {
    console.error('DOCX error:', err);
    res.status(500).json({ error: err.message });
  }
});

// ── POST /api/generate/pdf ───────────────────────────────────
app.post('/api/generate/pdf', async (req, res) => {
  try {
    const buffer = await generatePdf(req.body);
    const school = (req.body.schoolName || 'Proposal').replace(/[^a-zA-Z0-9]/g, '_');
    res.setHeader('Content-Disposition', `attachment; filename="Sangalo_Tech_Proposal_${school}.pdf"`);
    res.setHeader('Content-Type', 'application/pdf');
    res.send(buffer);
  } catch (err) {
    console.error('PDF error:', err);
    res.status(500).json({ error: err.message });
  }
});

// Catch-all for React router
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../client/dist/index.html'));
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
