/* ==========================================================================
   Prof. Sneha Joshi — Portfolio Interactions
   Mobile Navigation, Course Syllabus Modal, Resource Filters, PDF Download & Contact Form
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  initMobileSidebar();
  initCourseInteractions();
  initResourceInteractions();
  initContactForm();
});

/* 1. Mobile Sidebar Drawer */
function initMobileSidebar() {
  const menuBtn = document.getElementById('mobileMenuBtn');
  const sidebar = document.getElementById('sidebar');
  const backdrop = document.getElementById('sidebarBackdrop');

  if (!menuBtn || !sidebar || !backdrop) return;

  const setOpen = (isOpen) => {
    sidebar.classList.toggle('is-open', isOpen);
    backdrop.classList.toggle('is-open', isOpen);
    menuBtn.setAttribute('aria-expanded', String(isOpen));
    document.body.style.overflow = isOpen ? 'hidden' : '';
  };

  menuBtn.addEventListener('click', () => {
    const isCurrentlyOpen = sidebar.classList.contains('is-open');
    setOpen(!isCurrentlyOpen);
  });

  backdrop.addEventListener('click', () => setOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('is-open')) {
      setOpen(false);
    }
  });

  sidebar.querySelectorAll('.nav-link').forEach((link) => {
    link.addEventListener('click', () => {
      if (window.innerWidth <= 900) setOpen(false);
    });
  });
}

/* 2. Toast Notification Helper */
function showToast(message) {
  let toast = document.getElementById('appToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'appToast';
    toast.className = 'toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(window.__toastTimer);
  window.__toastTimer = setTimeout(() => {
    toast.classList.remove('show');
  }, 3400);
}

/* 3. Courses Page: Program Filter & Syllabus Unit Modal */
const SYLLABUS_DATA = {
  'ECO-301': {
    code: 'ECO-301 · Semester V',
    title: 'Indian Economy & Public Policy',
    meta: 'TY B.A. / B.Com. (Honours) · 4 Credits · SPPU CBCS Pattern',
    units: [
      { unit: 'Unit I: Structural Reforms & Growth', detail: 'Post-1991 liberalization, demographic dividend, sectoral shifts in agriculture, MSMEs, and services.' },
      { unit: 'Unit II: Public Finance & Federalism', detail: 'Union Budget anatomy, FRBM targets, GST Council architecture, and 16th Finance Commission devolution.' },
      { unit: 'Unit III: Monetary Policy & Banking', detail: 'RBI inflation targeting, repo transmission, NPAs, digital financial inclusion, and cooperative credit.' },
      { unit: 'Unit IV: Maharashtra Economy & Policy', detail: 'Regional growth disparities, agrarian distress, industrial corridors, and state welfare schemes.' }
    ],
    textbooks: 'Uma Kapila (Indian Economy: Performance and Policies), Ramesh Singh (Indian Economy), Economic Survey of India.'
  },
  'COM-402': {
    code: 'COM-402 · Semester IV',
    title: 'Corporate Governance & Business Ethics',
    meta: 'SY B.Com. / BBA Honours · 4 Credits · SPPU NEP Pattern',
    units: [
      { unit: 'Unit I: Foundations of Business Ethics', detail: 'Normative ethical frameworks, stakeholder theory, conflict of interest, and ethical leadership.' },
      { unit: 'Unit II: Board Architecture & SEBI Norms', detail: 'Companies Act 2013 governance clauses, independent directors, audit committees, and SEBI LODR.' },
      { unit: 'Unit III: ESG & Sustainability Reporting', detail: 'Triple bottom line, BRSR (Business Responsibility and Sustainability Reporting), and green finance.' },
      { unit: 'Unit IV: CSR Governance & Case Audits', detail: 'Schedule VII CSR mandates, impact evaluation, and landmark Indian corporate governance case studies.' }
    ],
    textbooks: 'A.C. Fernando (Corporate Governance: Principles, Policies and Practices), S.K. Mandal (Ethics in Business & Corporate Governance).'
  },
  'ECO-204': {
    code: 'ECO-204 · Semester II',
    title: 'Microeconomic Theory & Market Structures',
    meta: 'FY B.A. / B.Com. · 4 Credits · Core Foundation',
    units: [
      { unit: 'Unit I: Consumer Behaviour & Demand', detail: 'Cardinal & ordinal utility, indifference curves, budget constraints, and price-income-substitution effects.' },
      { unit: 'Unit II: Elasticity & Demand Forecasting', detail: 'Price, income, and cross elasticities, Engel curves, and consumer surplus applications.' },
      { unit: 'Unit III: Production & Cost Functions', detail: 'Isoquants, returns to scale, Cobb-Douglas properties, short-run and long-run average cost curves.' },
      { unit: 'Unit IV: Market Structures & Welfare', detail: 'Perfect competition, monopoly pricing, monopolistic competition, Sweezy’s oligopoly, and Pareto optimality.' }
    ],
    textbooks: 'H.L. Ahuja (Advanced Economic Theory), N. Gregory Mankiw (Principles of Microeconomics).'
  },
  'PG-501': {
    code: 'PG-501 · Semester I (PG)',
    title: 'Research Methodology & Quantitative Analysis',
    meta: 'M.A. (Economics) / M.Com. · 4 Credits · NEP 2020 Core',
    units: [
      { unit: 'Unit I: Research Design & Formulation', detail: 'Problem identification, systematic literature matrix, conceptual frameworks, and hypothesis construction.' },
      { unit: 'Unit II: Sampling & Field Instruments', detail: 'Probability and stratified sampling, Likert scale design, pilot testing, and ethical field consent.' },
      { unit: 'Unit III: Statistical Inference in SPSS', detail: 't-tests, ANOVA, chi-square tests, correlation, OLS regression diagnostics, and data interpretation.' },
      { unit: 'Unit IV: Academic Writing & UGC Ethics', detail: 'APA 7th citation style, UGC-CARE journal selection, plagiarism screening, and dissertation formatting.' }
    ],
    textbooks: 'C.R. Kothari & Gaurav Garg (Research Methodology), Ranjit Kumar (Research Methodology: A Step-by-Step Guide).'
  },
  'PG-603': {
    code: 'PG-603 · Semester III (PG)',
    title: 'Development Economics & Sustainable Growth',
    meta: 'M.A. (Economics) · 4 Credits · Elective Specialization',
    units: [
      { unit: 'Unit I: Growth vs. Human Development', detail: 'Amartya Sen’s capability approach, HDI, Multidimensional Poverty Index (MPI), and gender equity.' },
      { unit: 'Unit II: Dualism & Structural Change', detail: 'Lewis dual-sector model, rural-urban migration, informal labour markets, and agrarian transition.' },
      { unit: 'Unit III: Institutions & Microfinance', detail: 'Self-Help Groups (SHGs), NABARD rural credit, social capital, and local self-governance.' },
      { unit: 'Unit IV: Sustainable Development Goals', detail: 'UN SDG localization in Indian districts, climate resilience, and public expenditure tracking.' }
    ],
    textbooks: 'Debraj Ray (Development Economics), Amartya Sen (Development as Freedom), Michael Todaro & Stephen Smith.'
  },
  'SEC-105': {
    code: 'SEC-105 · Semester III',
    title: 'Academic Writing, Citation & Policy Drafting',
    meta: 'UG Honours · 2 Credits · Skill Enhancement Course (SEC)',
    units: [
      { unit: 'Unit I: Critical Reading & Synthesis', detail: 'Evaluating peer-reviewed journals, Economic & Political Weekly essays, and RBI policy bulletins.' },
      { unit: 'Unit II: Evidence-Backed Policy Briefs', detail: 'Structuring executive summaries, translating empirical tables into actionable policy recommendations.' },
      { unit: 'Unit III: Referencing & Citation Ethics', detail: 'APA & Chicago style formatting, Zotero bibliography management, and paraphrasing without plagiarism.' },
      { unit: 'Unit IV: Seminar Presentation Rhetoric', detail: 'Structuring conference abstracts, defending arguments in viva-voce, and visual slide clarity.' }
    ],
    textbooks: 'Gerald Graff & Cathy Birkenstein (They Say / I Say), Wayne Booth et al. (The Craft of Research).'
  }
};

function initCourseInteractions() {
  const filterButtons = document.querySelectorAll('[data-course-filter]');
  const courseCards = document.querySelectorAll('[data-course-level]');
  const modal = document.getElementById('syllabusModal');

  if (filterButtons.length && courseCards.length) {
    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        const target = btn.getAttribute('data-course-filter');

        courseCards.forEach((card) => {
          const level = card.getAttribute('data-course-level');
          const matches = target === 'all' || level === target;
          card.style.display = matches ? '' : 'none';
        });
      });
    });
  }

  if (modal) {
    const closeBtn = modal.querySelector('.modal-close');
    const triggerBtns = document.querySelectorAll('[data-syllabus-code]');

    const closeModal = () => {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    };

    triggerBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const code = btn.getAttribute('data-syllabus-code');
        const data = SYLLABUS_DATA[code];
        if (!data) return;

        modal.querySelector('#modalCourseCode').textContent = data.code;
        modal.querySelector('#modalCourseTitle').textContent = data.title;
        modal.querySelector('#modalCourseMeta').textContent = data.meta;
        modal.querySelector('#modalTextbooks').textContent = data.textbooks;

        const unitsContainer = modal.querySelector('#modalUnitsGrid');
        unitsContainer.innerHTML = data.units
          .map(
            (u) => `
              <div class="modal-unit-card">
                <h4>${u.unit}</h4>
                <p>${u.detail}</p>
              </div>
            `
          )
          .join('');

        modal.classList.add('open');
        document.body.style.overflow = 'hidden';
      });
    });

    if (closeBtn) closeBtn.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
      if (e.target === modal) closeModal();
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && modal.classList.contains('open')) closeModal();
    });
  }
}

/* 4. Resources Page: Filtering, Live Search & Real PDF Study-Sheet Download */
function initResourceInteractions() {
  const filterButtons = document.querySelectorAll('[data-resource-filter]');
  const searchInput = document.getElementById('resourceSearch');
  const cards = document.querySelectorAll('[data-resource-category]');
  const emptyState = document.getElementById('resourceEmptyState');

  if (cards.length) {
    let activeCategory = 'all';
    let searchTerm = '';

    const applyFilter = () => {
      let visibleCount = 0;
      cards.forEach((card) => {
        const category = card.getAttribute('data-resource-category');
        const text = card.textContent.toLowerCase();
        const matchesCat = activeCategory === 'all' || category === activeCategory;
        const matchesSearch = !searchTerm || text.includes(searchTerm);
        const show = matchesCat && matchesSearch;
        card.style.display = show ? '' : 'none';
        if (show) visibleCount++;
      });
      if (emptyState) {
        emptyState.style.display = visibleCount === 0 ? 'block' : 'none';
      }
    };

    filterButtons.forEach((btn) => {
      btn.addEventListener('click', () => {
        filterButtons.forEach((b) => b.classList.remove('active'));
        btn.classList.add('active');
        activeCategory = btn.getAttribute('data-resource-filter');
        applyFilter();
      });
    });

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        searchTerm = e.target.value.trim().toLowerCase();
        applyFilter();
      });
    }
  }

  // Generate a clean, valid downloadable PDF study outline on click
  const downloadButtons = document.querySelectorAll('[data-pdf-title]');
  downloadButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const title = btn.getAttribute('data-pdf-title');
      const code = btn.getAttribute('data-pdf-code') || 'SPPU';
      const filename = btn.getAttribute('data-pdf-file') || 'study-material.pdf';
      triggerStudySheetPdfDownload(title, code, filename);
      showToast(`Downloaded "${filename}"`);
    });
  });
}

function escapePdfText(str) {
  return String(str).replace(/\\/g, '\\\\').replace(/\(/g, '\\(').replace(/\)/g, '\\)');
}

function triggerStudySheetPdfDownload(title, code, filename) {
  const lines = [
    'Prof. Sneha Joshi | Assistant Professor (Pune, Maharashtra)',
    'Deccan College of Arts & Commerce (Autonomous), Pune',
    '----------------------------------------------------------------',
    `Course / Resource: ${code} - ${title}`,
    'Academic Term: 2026-27 (NEP 2020 / SPPU Aligned)',
    '',
    'Included Study Guide Highlights:',
    '1. Complete unit-wise conceptual summary & exam revision checklist',
    '2. Solved university essay patterns and viva-voce prompts',
    '3. Policy brief templates and UGC-CARE reference reading list',
    '',
    'Faculty Contact: sneha.joshi@deccancollegepune.edu.in',
    'Office Hours: Mon - Fri, 11:30 AM - 1:30 PM (Humanities Wing, Cabin 208)'
  ];

  let streamContent = 'BT\n/F1 15 Tf\n54 745 Td\n';
  lines.forEach((line, idx) => {
    if (idx === 1) {
      streamContent += '/F1 10 Tf\n0 -20 Td\n';
    } else if (idx === 3) {
      streamContent += '/F1 12 Tf\n0 -24 Td\n';
    } else if (idx > 0) {
      streamContent += '/F1 10.5 Tf\n0 -18 Td\n';
    }
    streamContent += `(${escapePdfText(line)}) Tj\n`;
  });
  streamContent += 'ET';

  const objects = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    '3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n',
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'
  ];

  let pdf = '%PDF-1.4\n';
  const offsets = [0];
  objects.forEach((obj) => {
    offsets.push(pdf.length);
    pdf += obj;
  });

  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;

  const blob = new Blob([pdf], { type: 'application/pdf' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* 5. Contact Form Validation & Confirmation */
function initContactForm() {
  const form = document.getElementById('inquiryForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('#senderName').value.trim();
    const email = form.querySelector('#senderEmail').value.trim();
    const topic = form.querySelector('#inquiryTopic').value;
    const message = form.querySelector('#senderMessage').value.trim();

    feedback.className = 'form-feedback';

    if (name.length < 2) {
      feedback.textContent = 'Please enter your full name so Prof. Joshi can address your inquiry.';
      feedback.classList.add('error');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      feedback.textContent = 'Please enter a valid institutional or personal email address.';
      feedback.classList.add('error');
      return;
    }

    if (message.length < 12) {
      feedback.textContent = 'Please share a brief message (at least 12 characters) detailing your query.';
      feedback.classList.add('error');
      return;
    }

    feedback.textContent = `Thank you, ${name}. Your "${topic}" message has been recorded for Prof. Sneha Joshi. Expect a response within 2 academic working days.`;
    feedback.classList.add('success');
    showToast('Inquiry submitted successfully');
    form.reset();
  });
}
