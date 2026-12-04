import { jsPDF } from 'jspdf';
import {
  DEV_TOOLS,
  FEATURED_PROJECTS,
  INITIAL_SKILL_CATEGORIES,
  PORTFOLIO_CONFIG,
} from '../data/portfolioData';

export function downloadResumePdf(): void {
  const doc = new jsPDF({ unit: 'pt', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const margin = 44;
  const maxWidth = pageWidth - margin * 2;
  let y = 48;

  const ensureSpace = (needed: number) => {
    if (y + needed > 790) {
      doc.addPage();
      y = 48;
    }
  };

  // Header
  doc.setFillColor(8, 11, 20);
  doc.rect(0, 0, pageWidth, 108, 'F');

  doc.setTextColor(34, 211, 238);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.text(PORTFOLIO_CONFIG.personal.name, margin, 44);

  doc.setTextColor(226, 232, 240);
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(11);
  doc.text(PORTFOLIO_CONFIG.personal.headlineRoleLine, margin, 64);

  doc.setTextColor(148, 163, 184);
  doc.setFontSize(9.5);
  doc.text(
    `${PORTFOLIO_CONFIG.personal.college}  |  ${PORTFOLIO_CONFIG.personal.location}  |  Age: ${PORTFOLIO_CONFIG.personal.age}`,
    margin,
    82,
  );
  doc.text(
    `Phone: ${PORTFOLIO_CONFIG.personal.phoneDisplay}  |  Email: ${PORTFOLIO_CONFIG.personal.email}  |  GitHub / LinkedIn: [Update in portfolioData.ts]`,
    margin,
    96,
  );

  y = 132;

  const addSectionTitle = (title: string) => {
    ensureSpace(32);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11.5);
    doc.setTextColor(30, 64, 175);
    doc.text(title.toUpperCase(), margin, y);
    y += 6;
    doc.setDrawColor(56, 189, 248);
    doc.setLineWidth(1);
    doc.line(margin, y, pageWidth - margin, y);
    y += 14;
  };

  // Summary
  addSectionTitle('Profile Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.8);
  doc.setTextColor(30, 41, 59);
  const summaryLines = doc.splitTextToSize(
    PORTFOLIO_CONFIG.about.paragraphs.join(' '),
    maxWidth,
  );
  doc.text(summaryLines, margin, y);
  y += summaryLines.length * 13 + 10;

  // Education
  addSectionTitle('Education');
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(15, 23, 42);
  doc.text(PORTFOLIO_CONFIG.about.education.institution, margin, y);
  y += 14;
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `${PORTFOLIO_CONFIG.about.education.location} — ${PORTFOLIO_CONFIG.about.education.degreePlaceholder}`,
    margin,
    y,
  );
  y += 18;

  // Technical Skills
  addSectionTitle('Technical Skills & Tooling');
  for (const cat of INITIAL_SKILL_CATEGORIES) {
    ensureSpace(26);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(15, 23, 42);
    const label = `${cat.title}: `;
    doc.text(label, margin, y);

    doc.setFont('helvetica', 'normal');
    doc.setTextColor(51, 65, 85);
    const skillNames = cat.skills.map((s) => s.name).join(', ');
    const wrapped = doc.splitTextToSize(skillNames, maxWidth - 140);
    doc.text(wrapped, margin + 140, y);
    y += Math.max(14, wrapped.length * 12 + 4);
  }
  ensureSpace(20);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9.5);
  doc.setTextColor(15, 23, 42);
  doc.text('Developer Environment: ', margin, y);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(51, 65, 85);
  doc.text(DEV_TOOLS.map((t) => t.name).join(', '), margin + 140, y);
  y += 20;

  // Featured Project Templates
  addSectionTitle('Portfolio Project Focus Areas (Editable Templates)');
  for (const proj of FEATURED_PROJECTS) {
    ensureSpace(46);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10);
    doc.setTextColor(15, 23, 42);
    doc.text(
      `${proj.number}. ${proj.title} [${proj.technologies.join(' • ')}]`,
      margin,
      y,
    );
    y += 13;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(9.2);
    doc.setTextColor(71, 85, 105);
    const descLines = doc.splitTextToSize(proj.description, maxWidth);
    doc.text(descLines, margin, y);
    y += descLines.length * 12 + 8;
  }

  // Experience & Certifications placeholder note
  addSectionTitle('Experience & Certifications');
  doc.setFont('helvetica', 'italic');
  doc.setFontSize(9.3);
  doc.setTextColor(100, 116, 139);
  doc.text(
    '[Placeholder: Add verified internships, freelance work, or completed certifications here before sharing with recruiters.]',
    margin,
    y,
  );

  doc.save('Om_Makwana_Data_Analyst_Resume.pdf');
}
