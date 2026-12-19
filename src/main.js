import '../style.css';

const menuToggle = document.querySelector('#menuToggle');
const siteNav = document.querySelector('#siteNav');
const navLinks = [...document.querySelectorAll('.site-nav a')];

menuToggle?.addEventListener('click', () => {
  const open = menuToggle.getAttribute('aria-expanded') !== 'true';
  menuToggle.setAttribute('aria-expanded', String(open));
  menuToggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
  siteNav.classList.toggle('open', open);
  document.body.classList.toggle('menu-open', open);
});

navLinks.forEach((link) => link.addEventListener('click', () => {
  menuToggle?.setAttribute('aria-expanded', 'false');
  menuToggle?.setAttribute('aria-label', 'Open navigation');
  siteNav.classList.remove('open');
  document.body.classList.remove('menu-open');
}));

document.querySelector('#year').textContent = new Date().getFullYear();

const progress = document.querySelector('#scrollProgress');
const updateProgress = () => {
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = `${max > 0 ? (window.scrollY / max) * 100 : 0}%`;
};
window.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach((node) => revealObserver.observe(node));

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    const active = `#${entry.target.id}`;
    navLinks.forEach((link) => link.classList.toggle('active', link.getAttribute('href') === active));
  });
}, { rootMargin: '-32% 0px -58% 0px' });
document.querySelectorAll('main section[id]').forEach((section) => sectionObserver.observe(section));

const filters = [...document.querySelectorAll('.filter-button')];
const cards = [...document.querySelectorAll('.work-card')];
filters.forEach((button) => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filters.forEach((item) => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  cards.forEach((card) => {
    const show = filter === 'all' || card.dataset.category === filter || (filter === 'business' && card.dataset.category === 'business');
    card.hidden = !show;
  });
}));

const projectDetails = {
  nestle: {
    eyebrow: '01 / MARKETING · FMCG INTERNSHIP',
    title: 'Reading the retail shelf',
    summary: 'NPD & Premiumization internship · Nestlé (Metro Outlets) · June–August 2026',
    body: '<h3>The context</h3><p>Working with cross-functional sales and marketing teams on New Product Development and premiumization initiatives across Metro Cash & Carry outlets.</p><h3>What I worked on</h3><ul><li>On-ground market visits and shelf audits.</li><li>Observing product placement, pricing and competitor assortment.</li><li>Summarising retailer and consumer insights into recommendations for internal teams.</li></ul><h3>What it helped me build</h3><p>Field-research discipline, stakeholder coordination, communication and a practical understanding of FMCG retail execution.</p>'
  },
  hr: {
    eyebrow: '02 / PEOPLE OPERATIONS · HR INTERNSHIP',
    title: 'Making the candidate journey smoother',
    summary: 'HR Intern · YoursThatSenior · September–October 2026',
    body: '<h3>The focus</h3><p>Supporting recruitment and people operations with careful coordination and process follow-through.</p><h3>What I supported</h3><ul><li>Candidate sourcing, profile screening and interview scheduling.</li><li>Candidate-tracker upkeep and recruitment coordination.</li><li>Onboarding documentation, employee-data maintenance and follow-ups.</li><li>HR operations and engagement activities, applying POSH training and confidentiality practices.</li></ul><h3>What it helped me build</h3><p>Organisation, candidate communication, process accuracy and an appreciation for thoughtful employee experience.</p>'
  },
  pausepay: {
    eyebrow: '03 / PITCH CONCEPT · FINTECH',
    title: 'PausePay',
    summary: 'Pitch Perfect · Smart spending-control app concept',
    body: '<h3>The idea</h3><p>PausePay was co-created as a smart spending-control app concept that introduces a behavioural decision delay before non-essential purchases made through UPI or cards.</p><h3>The thinking</h3><p>The concept explores how a small pause at the point of purchase could help people make more intentional spending decisions.</p><h3>My takeaway</h3><p>Turning a relatable user behaviour into a clear problem statement, shaping a concept with a team and communicating the idea through a pitch.</p>'
  },
  kirana: {
    eyebrow: '04 / TEAM MINI PROJECT · AI & RETAIL',
    title: 'AI-driven inventory concept',
    summary: 'A student team mini project exploring inventory management for small kirana stores',
    body: '<h3>The problem explored</h3><p>Small neighbourhood stores face practical challenges around stock visibility, inventory handling and avoidable losses.</p><h3>The concept</h3><p>The team explored an AI-driven inventory management platform intended to simplify stock management and improve day-to-day efficiency for kirana stores.</p><h3>My takeaway</h3><p>Thinking about how a business problem at the grassroots level can be framed as a practical product opportunity. This is presented as a student mini-project concept, not a deployed commercial product.</p>'
  },
  banking: {
    eyebrow: '05 / ACADEMIC RESEARCH',
    title: 'Banking sector, in context',
    summary: 'Industry analysis · PESTLE and SWOT',
    body: '<h3>The question</h3><p>What external forces and internal dynamics shape the banking sector and its opportunities?</p><h3>Approach</h3><ul><li>Used PESTLE analysis to organise key external industry drivers.</li><li>Used SWOT analysis to examine strengths, weaknesses, opportunities and threats.</li><li>Considered talent dynamics and market opportunities as part of the wider business context.</li></ul><h3>Outcome</h3><p>A structured academic analysis intended to support clearer, data-informed business thinking.</p>'
  },
  dashboards: {
    eyebrow: '06 / ANALYTICS PRACTICE',
    title: 'Turning data into dashboards',
    summary: 'Two learning dashboards · Excel / Power BI',
    body: '<h3>The work</h3><p>Created two dashboards as part of an ongoing data analytics and business intelligence learning journey.</p><h3>Areas explored</h3><ul><li>Data visualisation and analysis.</li><li>Interactive charts and KPIs.</li><li>Identifying patterns and trends.</li><li>Presenting information in a clearer, more useful way.</li></ul><h3>Why it matters</h3><p>For HR and marketing, data can help frame better questions about people, customers and business performance.</p>'
  }
};

const dialog = document.querySelector('#projectDialog');
const dialogTitle = document.querySelector('#dialogTitle');
const dialogEyebrow = document.querySelector('#dialogEyebrow');
const dialogSummary = document.querySelector('#dialogSummary');
const dialogBody = document.querySelector('#dialogBody');
const closeDialog = () => dialog.close();
document.querySelectorAll('.project-open').forEach((button) => button.addEventListener('click', () => {
  const card = button.closest('[data-project]');
  const details = projectDetails[card.dataset.project];
  if (!details) return;
  dialogEyebrow.textContent = details.eyebrow;
  dialogTitle.textContent = details.title;
  dialogSummary.textContent = details.summary;
  dialogBody.innerHTML = details.body;
  dialog.showModal();
}));
document.querySelector('#dialogClose').addEventListener('click', closeDialog);
document.querySelector('#dialogDone').addEventListener('click', closeDialog);
dialog.addEventListener('click', (event) => {
  if (event.target === dialog) closeDialog();
});
