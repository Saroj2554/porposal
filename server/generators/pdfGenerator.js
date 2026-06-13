const PDFDocument = require('pdfkit');

const NAVY  = '#1A3557';
const CYAN  = '#0D7EA8';
const LIGHT = '#E8F4FA';
const WHITE = '#FFFFFF';
const GRAY  = '#F5F7FA';
const TEXT  = '#2C2C2C';
const MUTED = '#666666';
const RED   = '#C0392B';

function generatePdf(C) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ size: 'A4', margin: 0, bufferPages: true });
    const chunks = [];
    doc.on('data', c => chunks.push(c));
    doc.on('end', () => resolve(Buffer.concat(chunks)));
    doc.on('error', reject);

    const W = doc.page.width;
    const M = 42; // margin
    const CW = W - M * 2; // content width

    // ── Helpers ───────────────────────────────────────────────────
    function moveToMargin() {
      if (doc.x !== M) doc.x = M;
    }

    function sectionHeading(text) {
      doc.moveDown(0.8);
      doc.fontSize(13).fillColor(NAVY).font('Helvetica-Bold').text(text, M, doc.y, { width: CW });
      const y = doc.y + 2;
      doc.moveTo(M, y).lineTo(M + CW, y).lineWidth(1.5).strokeColor(CYAN).stroke();
      doc.moveDown(0.4);
      doc.font('Helvetica').fillColor(TEXT).fontSize(10);
    }

    function subHeading(text) {
      doc.moveDown(0.4);
      doc.fontSize(11).fillColor(CYAN).font('Helvetica-Bold').text(text, M, doc.y, { width: CW });
      doc.moveDown(0.2);
      doc.font('Helvetica').fillColor(TEXT).fontSize(10);
    }

    function bodyText(text, opts = {}) {
      doc.fontSize(10).fillColor(opts.color || TEXT)
         .font(opts.bold ? 'Helvetica-Bold' : opts.italic ? 'Helvetica-Oblique' : 'Helvetica')
         .text(text, M, doc.y, { width: CW, lineGap: 2 });
      doc.moveDown(0.3);
    }

    function bullet(text) {
      const bY = doc.y;
      doc.fontSize(10).fillColor(TEXT).font('Helvetica')
         .text('\u2022', M, bY, { width: 14 });
      doc.text(text, M + 14, bY, { width: CW - 14, lineGap: 2 });
      doc.moveDown(0.15);
    }

    function colorRow(label, value, bgColor, labelColor) {
      const rowH = 20;
      const labelW = 180;
      const y = doc.y;
      doc.rect(M, y, CW, rowH).fill(bgColor);
      doc.fontSize(9).fillColor(labelColor || NAVY).font('Helvetica-Bold')
         .text(label, M + 6, y + 5, { width: labelW - 6 });
      doc.fontSize(9).fillColor(TEXT).font('Helvetica')
         .text(value, M + labelW, y + 5, { width: CW - labelW - 6 });
      doc.y = y + rowH;
    }

    function scheduleRow(time, desc, bg) {
      const timeW = 100;
      const y = doc.y;
      const descLines = Math.ceil(desc.length / 70);
      const rowH = Math.max(22, descLines * 13 + 8);
      doc.rect(M, y, CW, rowH).fill(bg);
      doc.fontSize(8.5).fillColor(NAVY).font('Helvetica-Bold')
         .text(time, M + 5, y + (rowH - 10) / 2, { width: timeW - 5 });
      doc.fontSize(8.5).fillColor(TEXT).font('Helvetica')
         .text(desc, M + timeW, y + 4, { width: CW - timeW - 5, lineGap: 1 });
      doc.y = y + rowH;
    }

    function costRow(desc, detail, amount, bg) {
      const col1 = 160, col2 = 220;
      const y = doc.y;
      const rowH = 20;
      doc.rect(M, y, CW, rowH).fill(bg);
      doc.fontSize(8.5).fillColor(NAVY).font('Helvetica-Bold')
         .text(desc, M + 5, y + 5, { width: col1 - 5 });
      doc.fontSize(8.5).fillColor(TEXT).font('Helvetica')
         .text(detail, M + col1, y + 5, { width: col2 - 5 });
      doc.fontSize(8.5).fillColor(TEXT).font('Helvetica-Bold')
         .text(amount, M + col1 + col2, y + 5, { width: CW - col1 - col2, align: 'right' });
      doc.y = y + rowH;
    }

    // ── HEADER on every page ──────────────────────────────────────
    function drawPageHeader() {
      doc.rect(0, 0, W, 24).fill(NAVY);
      doc.fontSize(8).fillColor(WHITE).font('Helvetica-Bold')
         .text('SANGALO TECH', M, 7, { continued: true })
         .font('Helvetica').fillColor('#A8D4EA')
         .text('   |   AI Training Proposal — Confidential', { align: 'left' });
      doc.y = 32;
    }

    // ── FOOTER ────────────────────────────────────────────────────
    function drawFooters() {
      const range = doc.bufferedPageRange();
      for (let i = 0; i < range.count; i++) {
        doc.switchToPage(range.start + i);
        const footerY = doc.page.height - 30;
        doc.moveTo(M, footerY).lineTo(M + CW, footerY).lineWidth(0.8).strokeColor(CYAN).stroke();
        doc.fontSize(7.5).fillColor(MUTED).font('Helvetica')
           .text(`${C.email}  |  ${C.phone}  |  ${C.address}`, M, footerY + 5, { width: CW / 2 });
        doc.text(`Page ${i + 1} of ${range.count}`, M + CW / 2, footerY + 5, { width: CW / 2, align: 'right' });
      }
    }

    // ═══════════════════════════════════════════════════════════════
    // PAGE 1
    // ═══════════════════════════════════════════════════════════════

    // Banner
    doc.rect(0, 0, W, 90).fill(NAVY);
    doc.fontSize(24).fillColor(WHITE).font('Helvetica-Bold')
       .text('SANGALO TECH', 0, 20, { align: 'center', width: W });
    doc.fontSize(10).fillColor('#A8D4EA').font('Helvetica')
       .text('Technology Training & Digital Solutions', 0, 52, { align: 'center', width: W });
    doc.rect(0, 78, W, 22).fill(CYAN);
    doc.fontSize(10).fillColor(WHITE).font('Helvetica-Bold')
       .text('TRAINING PROPOSAL', 0, 84, { align: 'center', width: W });

    doc.y = 112;

    // Details table
    const details = [
      ['Prepared By',        'SANGALO TECH'],
      ['Prepared For',       C.schoolName],
      ['Program',            'Artificial Intelligence Training for Students'],
      ['Training Duration',  '5 Hours'],
      ['Total Investment',   C.totalAmount],
      ['Proposal Date',      C.proposalDate],
      ['Valid Until',        C.validUntil],
    ];
    details.forEach(([l, v], i) => colorRow(l, v, i % 2 === 0 ? LIGHT : WHITE));
    doc.moveDown(0.8);

    // Section 1
    sectionHeading('1.  Executive Summary');
    bodyText(`SANGALO TECH is pleased to present this proposal for an Artificial Intelligence (AI) Training Program tailored for the students of ${C.schoolName}. In an era where AI is reshaping industries, career paths, and everyday life, equipping students with foundational AI knowledge gives them a decisive edge — academically and professionally.`);
    bodyText('This 5-hour, hands-on training program is designed to take students from zero AI knowledge to a confident understanding of core AI concepts, real-world applications, and ethical considerations. AI literacy is rapidly becoming an essential 21st-century skill.');

    // Quote box
    doc.moveDown(0.3);
    const qY = doc.y;
    doc.rect(M, qY, 6, 52).fill(CYAN);
    doc.rect(M + 6, qY, CW - 6, 52).fill(LIGHT);
    doc.fontSize(10).fillColor(NAVY).font('Helvetica-BoldOblique')
       .text('"AI will not replace people, but people who use AI will replace those who do not."', M + 16, qY + 8, { width: CW - 26, lineGap: 2 });
    doc.fontSize(8.5).fillColor(MUTED).font('Helvetica')
       .text('— Sam Altman, CEO of OpenAI', M + 16, doc.y + 2, { width: CW - 26 });
    doc.y = qY + 56;
    doc.moveDown(0.4);

    // Section 2
    sectionHeading('2.  About SANGALO TECH');
    bodyText('SANGALO TECH is a technology training and digital solutions company committed to making modern technology accessible to students, educators, and professionals across Nepal. We specialize in:');
    ['Student-focused technology training programs', 'AI, coding, and digital literacy workshops', 'Custom curriculum development for schools and institutions', 'Hands-on, project-based learning experiences'].forEach(bullet);
    bodyText('Our experienced trainers are passionate about bridging the technology gap in education, ensuring students in Nepal are prepared for a technology-driven future.');

    // Section 3
    sectionHeading('3.  Program Objectives');
    bodyText('At the conclusion of this training, students will be able to:');
    ['Understand what Artificial Intelligence is and how it works in simple terms', 'Recognize AI in everyday tools — Google, YouTube, smartphones, and more', 'Distinguish between traditional software and AI-powered systems', 'Explore real-world applications of AI in education, healthcare, business, and government', 'Interact with beginner-level AI tools and complete guided hands-on activities', 'Think critically about the ethical use and societal impact of AI'].forEach(bullet);

    // Section 4 — Schedule
    doc.addPage();
    drawPageHeader();
    sectionHeading('4.  Training Schedule (5 Hours)');
    bodyText('The program is structured into focused modules with scheduled breaks to maintain student engagement.');
    doc.moveDown(0.2);

    // Table header
    const y0 = doc.y;
    doc.rect(M, y0, CW, 20).fill(NAVY);
    doc.fontSize(9).fillColor(WHITE).font('Helvetica-Bold')
       .text('Time', M + 5, y0 + 5, { width: 95 })
       .text('Module / Activity', M + 105, y0 + 5, { width: CW - 110 });
    doc.y = y0 + 20;

    const sched = [
      ['0:00 – 0:30', WHITE, 'Welcome & Icebreaker — Introduction to SANGALO TECH, trainer introductions, and a fun AI quiz.'],
      ['0:30 – 1:15', LIGHT, 'Module 1: What is AI? — Core concepts of AI, machine learning basics, and how computers learn.'],
      ['1:15 – 1:30', GRAY,  'Short Break (15 minutes)'],
      ['1:30 – 2:30', WHITE, 'Module 2: AI in Our Daily Lives — Voice assistants, recommendation systems, image recognition.'],
      ['2:30 – 3:00', LIGHT, 'Module 3: Hands-On Activity — Students experiment with Teachable Machine and AI chatbots.'],
      ['3:00 – 3:15', GRAY,  'Break & Refreshments (15 minutes) — Provided by the host institution.'],
      ['3:15 – 4:00', WHITE, 'Module 4: AI, Ethics & the Future — Responsible AI, bias, and career opportunities.'],
      ['4:00 – 4:40', LIGHT, 'Module 5: Group Activity & Mini Project — Teams build a simple AI concept project.'],
      ['4:40 – 5:00', WHITE, 'Wrap-Up, Q&A & Certificate Distribution — Feedback, certificates, closing remarks.'],
    ];
    sched.forEach(([t, bg, d]) => scheduleRow(t, d, bg));

    // Section 5
    sectionHeading('5.  Training Methodology');
    bodyText('SANGALO TECH follows a student-centered, interactive approach to maximize learning outcomes.');
    subHeading('5.1  Hands-On Learning');
    bodyText('Students will not simply listen — each module includes activities and experiments designed to reinforce concepts through direct experience.');
    subHeading('5.2  Relatable, Local Examples');
    bodyText('All AI concepts are explained using examples familiar to Nepali students — local apps, everyday scenarios, and culturally relevant use cases.');
    subHeading('5.3  Group Collaboration');
    bodyText('Team activities encourage communication, problem-solving, and collaborative thinking.');
    subHeading('5.4  Open Q&A and Discussion');
    bodyText('A dedicated Q&A session at the end ensures all topics are fully addressed.');

    // Section 6
    sectionHeading("6.  What's Included");
    ['Professional trainer(s) for the full 5-hour session', 'Printed training materials: handouts, activity sheets, and reference guides', 'Live demonstrations and interactive AI tool sessions', 'Group activity materials and supplies for the mini project', 'Post-training resource pack (PDF) — curated learning links for home study', 'Pre-event coordination and communication with school administration'].forEach(bullet);
    bodyText('Note: The host institution is responsible for venue, projector/screen, stable internet, and refreshments.', { italic: true, color: MUTED });

    // Section 7 — Cost
    doc.addPage();
    drawPageHeader();
    sectionHeading('7.  Investment & Cost Breakdown');
    bodyText(`The total investment is ${C.totalAmount} (inclusive of all items below):`);
    doc.moveDown(0.2);

    const cy0 = doc.y;
    const col1 = 160, col2 = 215;
    doc.rect(M, cy0, CW, 20).fill(NAVY);
    doc.fontSize(9).fillColor(WHITE).font('Helvetica-Bold')
       .text('Description', M + 5, cy0 + 5, { width: col1 - 5 })
       .text('Details', M + col1, cy0 + 5, { width: col2 - 5 })
       .text('Amount (NPR)', M + col1 + col2, cy0 + 5, { width: CW - col1 - col2, align: 'right' });
    doc.y = cy0 + 20;
    [['Professional Trainer Fee', '5-hour session by certified trainer', C.trainerFee, WHITE],
     ['Training Materials', 'Handouts, activity sheets, reference guides', C.materialsFee, LIGHT],
     ['Post-Training Resource Pack', 'Curated PDF learning kit (digital)', C.resourcePackFee, WHITE],
     ['Group Activity Materials', 'Supplies for hands-on activities', C.activityFee, LIGHT],
     ['Administration & Coordination', 'Pre-event planning, communication', C.adminFee, WHITE]
    ].forEach(([d, det, a, bg]) => costRow(d, det, a, bg));

    // Total row
    const totY = doc.y;
    doc.rect(M, totY, CW, 22).fill(NAVY);
    doc.fontSize(10).fillColor(WHITE).font('Helvetica-Bold')
       .text('TOTAL INVESTMENT', M + col1, totY + 5, { width: col2 - 5, align: 'right' });
    doc.text(C.totalAmount, M + col1 + col2, totY + 5, { width: CW - col1 - col2, align: 'right' });
    doc.y = totY + 26;
    doc.moveDown(0.2);
    bodyText('All amounts are inclusive. No additional charges will apply.', { bold: true });

    // Section 8
    sectionHeading('8.  Payment Terms');
    [`50% advance payment (${C.advanceAmount}) required upon confirmation.`,
     `Remaining 50% (${C.advanceAmount}) to be settled on or before the day of training.`,
     'Payment via bank transfer or eSewa/Khalti — details provided upon confirmation.'].forEach(bullet);

    // Section 9
    sectionHeading('9.  Why Choose SANGALO TECH?');
    ['Student-First Approach: Curriculum designed specifically for young learners.',
     'Practical Focus: Real-world applications over abstract theory.',
     'Experienced Trainers: Hands-on experience in AI, technology education, and youth engagement.',
     'Affordable & Transparent: No hidden charges.',
     'Local Understanding: We understand the Nepali education context.'].forEach(bullet);

    // Section 10
    sectionHeading('10.  Terms & Conditions');
    [`This proposal is valid for 30 days (until ${C.validUntil}).`,
     'The host institution provides venue, projector/screen, and stable internet.',
     'Refreshments during breaks are arranged and funded by the host institution.',
     'SANGALO TECH may substitute the trainer if necessary, maintaining equivalent quality.',
     'Rescheduling must be requested at least 5 business days in advance.',
     'Cancellations within 48 hours forfeit the advance payment.',
     'SANGALO TECH retains ownership of all training materials and intellectual property.'].forEach(bullet);

    // Closing banner
    doc.moveDown(0.5);
    const clY = doc.y;
    doc.rect(M, clY, CW, 34).fill(LIGHT);
    doc.moveTo(M, clY).lineTo(M + CW, clY).lineWidth(1.5).strokeColor(CYAN).stroke();
    doc.moveTo(M, clY + 34).lineTo(M + CW, clY + 34).lineWidth(1.5).strokeColor(CYAN).stroke();
    doc.fontSize(10).fillColor(NAVY).font('Helvetica-Oblique')
       .text(`We look forward to partnering with ${C.schoolName} in shaping future-ready students equipped for the AI era.`, M + 10, clY + 10, { width: CW - 20, align: 'center' });
    doc.y = clY + 42;

    // Acceptance
    doc.addPage();
    drawPageHeader();
    sectionHeading('Acceptance & Authorization');
    bodyText('By signing below, both parties agree to the terms outlined in this proposal and confirm intent to proceed.');
    doc.moveDown(0.6);

    const sigY = doc.y;
    const halfW = (CW - 20) / 2;
    [['For: SANGALO TECH', M], [`For: ${C.schoolName}`, M + halfW + 20]].forEach(([label, x]) => {
      doc.fontSize(10).fillColor(NAVY).font('Helvetica-Bold').text(label, x, sigY, { width: halfW });
      doc.moveTo(x, sigY + 50).lineTo(x + halfW, sigY + 50).lineWidth(0.5).strokeColor('#999999').stroke();
      doc.fontSize(8).fillColor(MUTED).font('Helvetica').text('Signature & Stamp', x, sigY + 53, { width: halfW });
      ['Name: _________________________', 'Designation: ___________________', 'Date: __________________________'].forEach((line, i) => {
        doc.fontSize(9).fillColor(TEXT).font('Helvetica').text(line, x, sigY + 68 + i * 16, { width: halfW });
      });
    });
    doc.y = sigY + 120;

    // Contact
    sectionHeading('Contact Information');
    doc.moveDown(0.2);

    const cY = doc.y;
    const contactH = 90;
    doc.rect(M, cY, halfW, contactH).fill(LIGHT);
    doc.rect(M + halfW + 20, cY, halfW, contactH).fill(NAVY);

    doc.fontSize(11).fillColor(NAVY).font('Helvetica-Bold').text('SANGALO TECH', M + 10, cY + 10, { width: halfW - 20 });
    [C.address, `Phone: ${C.phone}`, `Email: ${C.email}`, `Website: ${C.website}`].forEach((line, i) => {
      doc.fontSize(9).fillColor(TEXT).font('Helvetica').text(line, M + 10, cY + 28 + i * 14, { width: halfW - 20 });
    });

    doc.fontSize(11).fillColor(WHITE).font('Helvetica-Bold').text('To Accept This Proposal:', M + halfW + 30, cY + 10, { width: halfW - 20 });
    [`1. Sign the Acceptance block above`, `2. Send advance of ${C.advanceAmount}`, '3. Contact us to confirm the date', 'We confirm within 24 hours.'].forEach((line, i) => {
      doc.fontSize(9).fillColor(i === 3 ? '#A8D4EA' : '#C8E6F5').font(i === 3 ? 'Helvetica-Oblique' : 'Helvetica')
         .text(line, M + halfW + 30, cY + 28 + i * 14, { width: halfW - 20 });
    });
    doc.y = cY + contactH + 10;

    // Draw footers on all pages
    drawFooters();
    doc.end();
  });
}

module.exports = { generatePdf };
