const {
  Document, Packer, Paragraph, TextRun, Table, TableRow, TableCell,
  Header, Footer, AlignmentType, LevelFormat, BorderStyle, WidthType,
  ShadingType, PageNumber, TabStopType, TabStopPosition
} = require('docx');

const NAVY  = '1A3557';
const CYAN  = '0D7EA8';
const LIGHT = 'E8F4FA';
const WHITE = 'FFFFFF';
const GRAY  = 'F5F7FA';
const TEXT  = '2C2C2C';
const MUTED = '666666';

const nb         = { style: BorderStyle.NONE, size: 0, color: 'FFFFFF' };
const noBorders  = { top: nb, bottom: nb, left: nb, right: nb };
const tb         = { style: BorderStyle.SINGLE, size: 4, color: 'DDDDDD' };
const thinBorders = { top: tb, bottom: tb, left: tb, right: tb };
const cp         = { top: 100, bottom: 100, left: 140, right: 140 };
const cpL        = { top: 120, bottom: 120, left: 200, right: 140 };
const sp = (b, a) => ({ spacing: { before: b, after: a } });

const sh   = (t) => new Paragraph({ ...sp(320,120), border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: CYAN, space: 4 } }, children: [new TextRun({ text: t, font: 'Arial', bold: true, size: 26, color: NAVY })] });
const subH = (t) => new Paragraph({ ...sp(200,60),  children: [new TextRun({ text: t, font: 'Arial', bold: true, size: 22, color: CYAN })] });
const body = (t, o={}) => new Paragraph({ ...sp(60,60), children: [new TextRun({ text: t, font: 'Arial', size: 22, color: TEXT, ...o })] });
const bull = (t) => new Paragraph({ ...sp(40,40), numbering: { reference: 'bullets', level: 0 }, children: [new TextRun({ text: t, font: 'Arial', size: 22, color: TEXT })] });
const spc  = (b=80) => new Paragraph({ spacing: { before: b, after: 0 }, children: [new TextRun('')] });

function banner() {
  const top = new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [9026], rows: [new TableRow({ children: [new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: { top: 220, bottom: 220, left: 300, right: 300 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'SANGALO TECH', font: 'Arial', bold: true, size: 40, color: WHITE })] }), new Paragraph({ alignment: AlignmentType.CENTER, ...sp(40,0), children: [new TextRun({ text: 'Technology Training & Digital Solutions', font: 'Arial', size: 22, color: 'A8D4EA' })] })] })] })] });
  const acc = new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [9026], rows: [new TableRow({ children: [new TableCell({ borders: noBorders, shading: { fill: CYAN, type: ShadingType.CLEAR }, margins: { top: 60, bottom: 60, left: 300, right: 300 }, children: [new Paragraph({ alignment: AlignmentType.CENTER, children: [new TextRun({ text: 'TRAINING PROPOSAL', font: 'Arial', bold: true, size: 24, color: WHITE })] })] })] })] });
  return [top, spc(0), acc];
}

function detailsTable(C) {
  const rows = [['Prepared By','SANGALO TECH'],['Prepared For',C.schoolName],['Program','Artificial Intelligence Training for Students'],['Training Duration','5 Hours'],['Total Investment',C.totalAmount],['Proposal Date',C.proposalDate],['Valid Until',C.validUntil]];
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [3000, 6026], rows: rows.map((r,i) => new TableRow({ children: [new TableCell({ borders: thinBorders, shading: { fill: i%2===0?LIGHT:WHITE, type: ShadingType.CLEAR }, margins: cp, width: { size: 3000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[0], font: 'Arial', bold: true, size: 21, color: NAVY })] })] }), new TableCell({ borders: thinBorders, shading: { fill: i%2===0?LIGHT:WHITE, type: ShadingType.CLEAR }, margins: cp, width: { size: 6026, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[1], font: 'Arial', size: 21, color: TEXT })] })] })] })) });
}

function quoteBox() {
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [360, 8666], rows: [new TableRow({ children: [new TableCell({ borders: noBorders, shading: { fill: CYAN, type: ShadingType.CLEAR }, margins: { top:0,bottom:0,left:0,right:0 }, width: { size: 360, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun('')] })] }), new TableCell({ borders: noBorders, shading: { fill: LIGHT, type: ShadingType.CLEAR }, margins: { top:180,bottom:180,left:240,right:240 }, width: { size: 8666, type: WidthType.DXA }, children: [new Paragraph({ ...sp(0,80), children: [new TextRun({ text: '\u201CAI will not replace people, but people who use AI will replace those who do not.\u201D', font: 'Arial', size: 24, italics: true, color: NAVY, bold: true })] }), new Paragraph({ ...sp(0,0), children: [new TextRun({ text: '\u2014 Sam Altman, CEO of OpenAI', font: 'Arial', size: 19, color: MUTED })] })] })] })] });
}

function scheduleTable() {
  const rows = [['0:00\u20130:30','Welcome & Icebreaker \u2014 Introduction to SANGALO TECH, trainer introductions, and a fun AI quiz.'],['0:30\u20131:15','Module 1: What is AI? \u2014 Core concepts of AI, machine learning basics, and how computers learn.'],['1:15\u20131:30','Short Break (15 minutes)'],['1:30\u20132:30','Module 2: AI in Our Daily Lives \u2014 Voice assistants, recommendation systems, image recognition.'],['2:30\u20133:00','Module 3: Hands-On Activity \u2014 Students experiment with Teachable Machine and AI chatbots.'],['3:00\u20133:15','Break & Refreshments (15 minutes) \u2014 Provided by the host institution.'],['3:15\u20134:00','Module 4: AI, Ethics & the Future \u2014 Responsible AI, bias, and career opportunities.'],['4:00\u20134:40','Module 5: Group Activity & Mini Project \u2014 Teams build a simple AI concept project.'],['4:40\u20135:00','Wrap-Up, Q&A & Certificate Distribution \u2014 Feedback, certificates, closing remarks.']];
  const hRow = new TableRow({ tableHeader: true, children: ['Time','Module / Activity'].map((h,i) => new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cp, width: { size: i===0?2000:7026, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: h, font: 'Arial', bold: true, size: 21, color: WHITE })] })] })) });
  const dRows = rows.map((r,i) => { const isB = r[0].includes('1:15')||r[0].includes('3:00'); return new TableRow({ children: [new TableCell({ borders: thinBorders, shading: { fill: isB?GRAY:i%2===0?WHITE:LIGHT, type: ShadingType.CLEAR }, margins: cp, width: { size: 2000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[0], font: 'Arial', bold: true, size: 20, color: NAVY })] })] }), new TableCell({ borders: thinBorders, shading: { fill: isB?GRAY:i%2===0?WHITE:LIGHT, type: ShadingType.CLEAR }, margins: cp, width: { size: 7026, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[1], font: 'Arial', size: 20, color: TEXT, italics: isB })] })] })] }); });
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [2000, 7026], rows: [hRow, ...dRows] });
}

function costTable(C) {
  const rows = [['Professional Trainer Fee','5-hour facilitated session by certified trainer',C.trainerFee],['Training Materials','Printed handouts, activity sheets, reference guides',C.materialsFee],['Post-Training Resource Pack','Curated PDF learning kit for students (digital)',C.resourcePackFee],['Group Activity Materials','Supplies for hands-on activities and mini project',C.activityFee],['Administration & Coordination','Pre-event planning, communication, logistics',C.adminFee]];
  const hRow = new TableRow({ tableHeader: true, children: ['Description','Details','Amount (NPR)'].map((h,i) => new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cp, width: { size: [3000,4426,1600][i], type: WidthType.DXA }, children: [new Paragraph({ alignment: i===2?AlignmentType.RIGHT:AlignmentType.LEFT, children: [new TextRun({ text: h, font: 'Arial', bold: true, size: 21, color: WHITE })] })] })) });
  const dRows = rows.map((r,i) => new TableRow({ children: [new TableCell({ borders: thinBorders, shading: { fill: i%2===0?WHITE:LIGHT, type: ShadingType.CLEAR }, margins: cp, width: { size: 3000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[0], font: 'Arial', bold: true, size: 20, color: NAVY })] })] }), new TableCell({ borders: thinBorders, shading: { fill: i%2===0?WHITE:LIGHT, type: ShadingType.CLEAR }, margins: cp, width: { size: 4426, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun({ text: r[1], font: 'Arial', size: 20, color: TEXT })] })] }), new TableCell({ borders: thinBorders, shading: { fill: i%2===0?WHITE:LIGHT, type: ShadingType.CLEAR }, margins: cp, width: { size: 1600, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: r[2], font: 'Arial', size: 20, color: TEXT })] })] })] }));
  const totRow = new TableRow({ children: [new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cp, width: { size: 3000, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun('')] })] }), new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cp, width: { size: 4426, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: 'TOTAL INVESTMENT', font: 'Arial', bold: true, size: 22, color: WHITE })] })] }), new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cp, width: { size: 1600, type: WidthType.DXA }, children: [new Paragraph({ alignment: AlignmentType.RIGHT, children: [new TextRun({ text: C.totalAmount, font: 'Arial', bold: true, size: 22, color: WHITE })] })] })] });
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [3000, 4426, 1600], rows: [hRow, ...dRows, totRow] });
}

function sigTable(C) {
  const mkCol = (lbl) => new TableCell({ borders: noBorders, margins: { top:100,bottom:100,left:100,right:100 }, width: { size: 4313, type: WidthType.DXA }, children: [new Paragraph({ ...sp(0,200), children: [new TextRun({ text: lbl, font: 'Arial', bold: true, size: 22, color: NAVY })] }), new Paragraph({ border: { bottom: { style: BorderStyle.SINGLE, size: 4, color: '999999' } }, ...sp(300,60), children: [new TextRun('')] }), new Paragraph({ children: [new TextRun({ text: 'Signature & Stamp', font: 'Arial', size: 18, color: MUTED })] }), new Paragraph({ ...sp(80,0), children: [new TextRun({ text: 'Name: ___________________________', font: 'Arial', size: 20, color: TEXT })] }), new Paragraph({ ...sp(60,0), children: [new TextRun({ text: 'Designation: _____________________', font: 'Arial', size: 20, color: TEXT })] }), new Paragraph({ ...sp(60,0), children: [new TextRun({ text: 'Date: ___________________________', font: 'Arial', size: 20, color: TEXT })] })] });
  return new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [4313, 400, 4313], rows: [new TableRow({ children: [mkCol('For: SANGALO TECH'), new TableCell({ borders: noBorders, width: { size: 400, type: WidthType.DXA }, children: [new Paragraph({ children: [new TextRun('')] })] }), mkCol(`For: ${C.schoolName}`)] })] });
}

async function generateDocx(C) {
  const docHeader = new Header({ children: [new Paragraph({ ...sp(0,0), border: { bottom: { style: BorderStyle.SINGLE, size: 6, color: CYAN, space: 4 } }, tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }], children: [new TextRun({ text: 'SANGALO TECH', font: 'Arial', bold: true, size: 18, color: NAVY }), new TextRun({ text: '\tAI Training Proposal \u2014 Confidential', font: 'Arial', size: 18, color: MUTED })] })] });
  const docFooter = new Footer({ children: [new Paragraph({ ...sp(0,0), border: { top: { style: BorderStyle.SINGLE, size: 6, color: CYAN, space: 4 } }, tabStops: [{ type: TabStopType.RIGHT, position: TabStopPosition.MAX }], children: [new TextRun({ text: `${C.email}  |  ${C.phone}  |  ${C.address}`, font: 'Arial', size: 17, color: MUTED }), new TextRun({ text: '\tPage ', font: 'Arial', size: 17, color: MUTED }), new TextRun({ children: [PageNumber.CURRENT], font: 'Arial', size: 17, color: MUTED }), new TextRun({ text: ' of ', font: 'Arial', size: 17, color: MUTED }), new TextRun({ children: [PageNumber.TOTAL_PAGES], font: 'Arial', size: 17, color: MUTED })] })] });

  const [topBar, sp0, accBar] = banner();

  const doc = new Document({
    numbering: { config: [{ reference: 'bullets', levels: [{ level: 0, format: LevelFormat.BULLET, text: '\u2022', alignment: AlignmentType.LEFT, style: { paragraph: { indent: { left: 560, hanging: 280 } } } }] }] },
    styles: { default: { document: { run: { font: 'Arial', size: 22, color: TEXT } } } },
    sections: [{
      properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1080, right: 1080, bottom: 1080, left: 1080 } } },
      headers: { default: docHeader },
      footers: { default: docFooter },
      children: [
        topBar, spc(80), accBar, spc(240),
        detailsTable(C), spc(320),
        sh('1.  Executive Summary'), spc(80),
        body(`SANGALO TECH is pleased to present this proposal for an Artificial Intelligence (AI) Training Program tailored for the students of ${C.schoolName}. In an era where AI is reshaping industries, career paths, and everyday life, equipping students with foundational AI knowledge gives them a decisive edge \u2014 academically and professionally.`),
        spc(60),
        body('This 5-hour, hands-on training program is designed to take students from zero AI knowledge to a confident understanding of core AI concepts, real-world applications, and ethical considerations. AI literacy is rapidly becoming an essential 21st-century skill.'),
        spc(160), quoteBox(), spc(240),
        sh('2.  About SANGALO TECH'), spc(80),
        body('SANGALO TECH is a technology training and digital solutions company committed to making modern technology accessible to students, educators, and professionals across Nepal. We specialize in:'), spc(60),
        bull('Student-focused technology training programs'), bull('AI, coding, and digital literacy workshops'), bull('Custom curriculum development for schools and institutions'), bull('Hands-on, project-based learning experiences'),
        spc(60), body('Our team of experienced trainers is passionate about bridging the technology gap in education, ensuring students in Nepal are prepared for the opportunities of a technology-driven future.'), spc(240),
        sh('3.  Program Objectives'), spc(80), body('At the conclusion of this training, students will be able to:'), spc(60),
        bull('Understand what Artificial Intelligence is and how it works in simple terms'), bull('Recognize AI in everyday tools \u2014 Google, YouTube, smartphones, and more'), bull('Distinguish between traditional software and AI-powered systems'), bull('Explore real-world applications of AI in education, healthcare, business, and government'), bull('Interact with beginner-level AI tools and complete guided hands-on activities'), bull('Think critically about the ethical use and societal impact of AI'), spc(240),
        sh('4.  Training Schedule (5 Hours)'), spc(80), body('The program is structured into focused modules with scheduled breaks to maintain student engagement.'), spc(120), scheduleTable(), spc(240),
        sh('5.  Training Methodology'), spc(80), body('SANGALO TECH follows a student-centered, interactive approach to maximize learning outcomes.'), spc(100),
        subH('5.1  Hands-On Learning'), body('Students will not simply listen \u2014 each module includes activities and experiments designed to reinforce concepts through direct experience.'), spc(60),
        subH('5.2  Relatable, Local Examples'), body('All AI concepts are explained using examples familiar to Nepali students \u2014 local apps, everyday scenarios, and culturally relevant use cases.'), spc(60),
        subH('5.3  Group Collaboration'), body('Team activities encourage communication, problem-solving, and collaborative thinking.'), spc(60),
        subH('5.4  Open Q&A and Discussion'), body('A dedicated Q&A session at the end ensures all topics are fully addressed.'), spc(240),
        sh("6.  What's Included"), spc(80), body('SANGALO TECH ensures a complete, end-to-end experience for both the institution and its students:'), spc(60),
        bull('Professional trainer(s) for the full 5-hour session'), bull('Printed training materials: handouts, activity sheets, and reference guides'), bull('Live demonstrations and interactive AI tool sessions'), bull('Group activity materials and supplies for the mini project'), bull('Post-training resource pack (PDF) \u2014 curated learning links for home study'), bull('Pre-event coordination and communication with school administration'),
        spc(60), body('Note: The host institution is responsible for venue, projector/screen, stable internet, and refreshments.', { italics: true, color: MUTED }), spc(240),
        sh('7.  Investment & Cost Breakdown'), spc(80), body(`The total investment is ${C.totalAmount} (inclusive of all items below):`), spc(120), costTable(C), spc(60), body('All amounts are inclusive. No additional charges will apply.', { bold: true }), spc(240),
        sh('8.  Payment Terms'), spc(80),
        bull(`50% advance payment (${C.advanceAmount}) required upon confirmation.`), bull(`Remaining 50% (${C.advanceAmount}) to be settled on or before the day of training.`), bull('Payment via bank transfer or eSewa/Khalti — details provided upon confirmation.'), spc(240),
        sh('9.  Why Choose SANGALO TECH?'), spc(80),
        bull('Student-First Approach: Curriculum designed specifically for young learners.'), bull('Practical Focus: Real-world applications over abstract theory.'), bull('Experienced Trainers: Hands-on experience in AI, technology education, and youth engagement.'), bull('Affordable & Transparent: No hidden charges.'), bull('Local Understanding: We understand the Nepali education context.'), spc(240),
        sh('10.  Terms & Conditions'), spc(80),
        bull(`This proposal is valid for 30 days (until ${C.validUntil}).`), bull('The host institution provides venue, projector/screen, and stable internet.'), bull('Refreshments during breaks are arranged and funded by the host institution.'), bull('SANGALO TECH may substitute the trainer if necessary, maintaining equivalent quality.'), bull('Rescheduling must be requested at least 5 business days in advance.'), bull('Cancellations within 48 hours forfeit the advance payment.'), bull('SANGALO TECH retains ownership of all training materials and intellectual property.'), spc(240),
        new Paragraph({ ...sp(80,80), alignment: AlignmentType.CENTER, border: { top: { style: BorderStyle.SINGLE, size: 6, color: CYAN }, bottom: { style: BorderStyle.SINGLE, size: 6, color: CYAN } }, children: [new TextRun({ text: `We look forward to partnering with ${C.schoolName} in shaping future-ready students equipped for the AI era.`, font: 'Arial', size: 22, italics: true, color: NAVY })] }),
        spc(240),
        sh('Acceptance & Authorization'), spc(100), body('By signing below, both parties agree to the terms outlined in this proposal.'), spc(160), sigTable(C), spc(240),
        sh('Contact Information'), spc(80),
        new Table({ width: { size: 9026, type: WidthType.DXA }, columnWidths: [4513, 4513], rows: [new TableRow({ children: [new TableCell({ borders: noBorders, shading: { fill: LIGHT, type: ShadingType.CLEAR }, margins: cpL, width: { size: 4513, type: WidthType.DXA }, children: [new Paragraph({ ...sp(0,60), children: [new TextRun({ text: 'SANGALO TECH', font: 'Arial', bold: true, size: 22, color: NAVY })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: C.address, font: 'Arial', size: 20, color: TEXT })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: `Phone: ${C.phone}`, font: 'Arial', size: 20, color: TEXT })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: `Email: ${C.email}`, font: 'Arial', size: 20, color: TEXT })] }), new Paragraph({ ...sp(0,0), children: [new TextRun({ text: `Website: ${C.website}`, font: 'Arial', size: 20, color: TEXT })] })] }), new TableCell({ borders: noBorders, shading: { fill: NAVY, type: ShadingType.CLEAR }, margins: cpL, width: { size: 4513, type: WidthType.DXA }, children: [new Paragraph({ ...sp(0,60), children: [new TextRun({ text: 'To Accept This Proposal:', font: 'Arial', bold: true, size: 22, color: WHITE })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: '1. Sign the Acceptance block above', font: 'Arial', size: 20, color: 'C8E6F5' })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: `2. Send advance payment of ${C.advanceAmount}`, font: 'Arial', size: 20, color: 'C8E6F5' })] }), new Paragraph({ ...sp(0,40), children: [new TextRun({ text: '3. Contact us to confirm the date', font: 'Arial', size: 20, color: 'C8E6F5' })] }), new Paragraph({ ...sp(60,0), children: [new TextRun({ text: 'We will confirm within 24 hours.', font: 'Arial', size: 20, italics: true, color: 'A8D4EA' })] })] })] })] })
      ]
    }]
  });

  return Packer.toBuffer(doc);
}

module.exports = { generateDocx };
