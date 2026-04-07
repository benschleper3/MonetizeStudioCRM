/* ============================================================
   MonetizeStudio CRM — app.js
   Full client-side app. Data stored in localStorage.
   ============================================================ */

// ── DEFAULT DATA ─────────────────────────────────────────────────────────────
const DEFAULT_DATA = {
  clients: [
    {
      id: 1, name: "Jake Austin", handle: "@jakeaustin", niche: "UGC Education",
      platform: "Instagram", followers: 7800, engagement: 0.4,
      offer: "UGC Creator Accelerator", price: 3000, share: 30,
      status: "Active", monthlyRev: 3000, msEarnings: 2700, totalRev: 9000,
      ghl: "Jake Austin Sub-Account", keyword: "BRANDS",
      landingPage: "https://jakeaustin.github.io/accelerator",
      calendly: "https://calendly.com/jakeaustin/blueprint",
      contractStart: "2026-02-01", notes: "8-week cohort, 10 seats"
    }
  ],
  outreach: [
    { id: 1, name: "Alex Rivera", niche: "Freelancing", platform: "Instagram", followers: 28000, engagement: 2.1, stage: "DM Sent", date: "2026-04-01", source: "Apify Scrape", profileUrl: "", notes: "" },
    { id: 2, name: "Maya Chen", niche: "Agency", platform: "Instagram", followers: 45000, engagement: 1.8, stage: "Replied", date: "2026-04-03", source: "Manual Search", profileUrl: "", notes: "Very interested, has 3yr agency" },
    { id: 3, name: "Jordan Lee", niche: "E-Commerce", platform: "TikTok", followers: 92000, engagement: 3.2, stage: "Call Booked", date: "2026-03-28", source: "Referral", profileUrl: "", notes: "Call Apr 8 at 2pm EST" },
    { id: 4, name: "Dani Park", niche: "Coaching", platform: "Instagram", followers: 18000, engagement: 1.4, stage: "Ghosted", date: "2026-03-20", source: "Manual Search", profileUrl: "", notes: "" }
  ],
  revenue: [
    { id: 1, month: "Feb 2026", client: "Jake Austin", collected: 9000, share: 30, msEarnings: 2700, adSpend: 0, toolCosts: 150, otherExpenses: 0, netProfit: 2550, closes: 3, avgDeal: 3000, status: "Collected", notes: "" },
    { id: 2, month: "Mar 2026", client: "Jake Austin", collected: 3000, share: 30, msEarnings: 900, adSpend: 0, toolCosts: 150, otherExpenses: 0, netProfit: 750, closes: 1, avgDeal: 3000, status: "Collected", notes: "" }
  ],
  tasks: [
    { id: 1, task: "Build ManyChat qualifier flow", client: "Jake Austin", category: "Tech/Automation", priority: "🔴 Urgent", status: "In Progress", due: "2026-04-08", timeEst: 3, notes: "" },
    { id: 2, task: "Write 14-day story sequence scripts", client: "Jake Austin", category: "Copywriting", priority: "🟠 High", status: "Not Started", due: "2026-04-10", timeEst: 4, notes: "" },
    { id: 3, task: "Resolve Calendly OAuth issue", client: "Jake Austin", category: "Tech/Automation", priority: "🔴 Urgent", status: "In Progress", due: "2026-04-07", timeEst: 2, notes: "GHL support contact required" },
    { id: 4, task: "Set up GHL pipeline stages", client: "Jake Austin", category: "Tech/Automation", priority: "🟠 High", status: "Done", due: "2026-04-05", timeEst: 1, notes: "" }
  ],
  content: [
    { id: 1, hook: "I reviewed 47 UGC portfolios — here's what separates the ones getting paid", platform: "Instagram Reel", pillar: "Pillar 1 - Authority", stage: "TOF", type: "Insider Reveal", date: "2026-04-01", views: 18400, likes: 892, comments: 134, shares: 267, saves: 1840, newFollowers: 89, dms: 12, engagement: 2.1, rating: "🔥 Top Performer", boosted: false, adSpend: 0, notes: "" },
    { id: 2, hook: "Day in my life making $3K this month creating UGC content", platform: "Instagram Reel", pillar: "Pillar 2 - Relatability", stage: "TOF", type: "Day in the Life", date: "2026-04-02", views: 9200, likes: 445, comments: 67, shares: 89, saves: 420, newFollowers: 34, dms: 4, engagement: 1.1, rating: "✅ Good", boosted: false, adSpend: 0, notes: "" },
    { id: 3, hook: "She had zero brand deals. Here's what happened in week 3.", platform: "Instagram Reel", pillar: "Pillar 3 - Social Proof", stage: "MOF", type: "Social Proof Drop", date: "2026-04-03", views: 6800, likes: 312, comments: 89, shares: 145, saves: 280, newFollowers: 22, dms: 8, engagement: 1.2, rating: "✅ Good", boosted: false, adSpend: 0, notes: "" },
    { id: 4, hook: "You don't need 10K followers to get brand deals", platform: "TikTok", pillar: "Pillar 1 - Authority", stage: "TOF", type: "Myth Bust", date: "2026-04-04", views: 24100, likes: 1240, comments: 203, shares: 890, saves: 1100, newFollowers: 145, dms: 0, engagement: 3.4, rating: "🔥 Top Performer", boosted: false, adSpend: 0, notes: "" }
  ],
  dms: [
    { id: 1, name: "Sarah M.", stage: "Closed Won", trigger: "2026-04-01", keyword: "BRANDS", source: "Instagram Story", qualified: true, qualAnswers: "Has audience, wants to monetize, budget confirmed", callDate: "2026-04-04", showed: true, outcome: "Closed", revenue: 3000, paymentPlan: false, closer: "Jake", objection: "", followUpDate: "", notes: "Enrolled immediately after call" },
    { id: 2, name: "Tyler K.", stage: "Call Booked", trigger: "2026-04-03", keyword: "BRANDS", source: "Instagram Reel", qualified: true, qualAnswers: "Freelancer 2yrs, ready to go", callDate: "2026-04-07", showed: false, outcome: "", revenue: 0, paymentPlan: false, closer: "Jake", objection: "", followUpDate: "", notes: "" },
    { id: 3, name: "Priya R.", stage: "Qualifying", trigger: "2026-04-04", keyword: "BRANDS", source: "Instagram Story", qualified: false, qualAnswers: "", callDate: "", showed: false, outcome: "", revenue: 0, paymentPlan: false, closer: "Jake", objection: "", followUpDate: "", notes: "Still qualifying via ManyChat" },
    { id: 4, name: "Marcus D.", stage: "Not Qualified", trigger: "2026-04-02", keyword: "BRANDS", source: "Instagram Story", qualified: false, qualAnswers: "Just starting out, 0 clients", callDate: "", showed: false, outcome: "", revenue: 0, paymentPlan: false, closer: "Jake", objection: "Just starting out", followUpDate: "", notes: "" },
    { id: 5, name: "Emma L.", stage: "Follow Up", trigger: "2026-04-03", keyword: "BRANDS", source: "Instagram Story", qualified: true, qualAnswers: "Good fit, hesitant on price", callDate: "2026-04-05", showed: true, outcome: "Objection - Price", revenue: 0, paymentPlan: false, closer: "Jake", objection: "Price concern - $3K feels high", followUpDate: "2026-04-09", notes: "Send payment plan options" }
  ],
  students: [
    { id: 1, name: "Sarah M.", enroll: "2026-04-04", offer: "UGC Creator Accelerator", price: 3000, payment: "Paid in Full", stage: "Week 1", result: true, resultDetails: "First brand pitch response day 3", resultAmount: 0, resultTimeframe: "Day 3", testimonial: false, testimonialType: "None", testimonialText: "", referrals: 0, nps: "Promoter (9-10)", churn: "Low", notes: "" }
  ],
  stories: [
    { id: 1, date: "2026-04-01", views: 387, replies: 8, polls: 12, triggers: 3, qualified: 1, calls: 0, phase: "Problem Awareness", topic: "Most UGC creators leaving $3-5K/mo on table", notes: "" },
    { id: 2, date: "2026-04-02", views: 412, replies: 11, polls: 18, triggers: 5, qualified: 2, calls: 1, phase: "Proof Drop", topic: "Sarah's result — $1,200 brand deal", notes: "" },
    { id: 3, date: "2026-04-03", views: 398, replies: 6, polls: 9, triggers: 2, qualified: 1, calls: 0, phase: "Myth Bust", topic: "You don't need 10K followers", notes: "" },
    { id: 4, date: "2026-04-04", views: 445, replies: 14, polls: 0, triggers: 8, qualified: 3, calls: 2, phase: "Direct CTA", topic: "Opening 8 spots — DM me BRANDS", notes: "" }
  ],
  funnel: [
    { id: 1, date: "2026-04-01", source: "Instagram Story", lpVisits: 48, vslPlays: 31, vsl25: 28, vsl50: 22, vsl75: 16, vsl100: 11, ctaClicks: 9, formStarts: 8, formCompletes: 6, calViews: 6, booked: 3, notes: "Best day so far — story CTA driving solid traffic" },
    { id: 2, date: "2026-04-02", source: "Instagram Reel", lpVisits: 34, vslPlays: 19, vsl25: 17, vsl50: 12, vsl75: 8, vsl100: 5, ctaClicks: 5, formStarts: 4, formCompletes: 3, calViews: 3, booked: 2, notes: "Reel traffic lower intent but solid VSL rate" },
    { id: 3, date: "2026-04-03", source: "Instagram Story", lpVisits: 52, vslPlays: 38, vsl25: 35, vsl50: 28, vsl75: 21, vsl100: 15, ctaClicks: 12, formStarts: 10, formCompletes: 7, calViews: 7, booked: 4, notes: "Story sequence day 3 — highest LP traffic yet" },
    { id: 4, date: "2026-04-04", source: "Instagram Story", lpVisits: 67, vslPlays: 51, vsl25: 48, vsl50: 39, vsl75: 30, vsl100: 21, ctaClicks: 18, formStarts: 15, formCompletes: 11, calViews: 11, booked: 7, notes: "Direct CTA day — best single day numbers" }
  ],
  ads: [],
  kpis: [
    { id: 1, week: "Mar 30 – Apr 5", start: "2026-03-30", followers: 7800, newFollowers: 112, engagement: 0.6, reels: 4, tiktoks: 4, youtube: 0, storyDays: 6, avgStoryViews: 411, storyReplies: 39, triggers: 18, dms: 12, qualified: 7, callsBooked: 3, showed: 2, showRate: 67, closes: 1, closeRate: 50, revenue: 3000, adSpend: 0, cpCall: 0, topContent: "UGC portfolio reel (18.4K views)", win: "First close at $3K — Sarah M.", problem: "0.4% engagement rate — need 5-7 reels/wk", health: "⚠️ Needs Attention" }
  ]
};

// ── STATE ─────────────────────────────────────────────────────────────────────
let state = {
  ws: 'op',
  sec: 'opdash',
  data: null,
  modalType: null,
  editId: null
};

// ── STORAGE ───────────────────────────────────────────────────────────────────
function loadData() {
  try {
    const saved = localStorage.getItem('ms_crm_data');
    state.data = saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(DEFAULT_DATA));
  } catch (e) {
    state.data = JSON.parse(JSON.stringify(DEFAULT_DATA));
  }
}

function saveData() {
  try {
    localStorage.setItem('ms_crm_data', JSON.stringify(state.data));
  } catch (e) {
    console.warn('Could not save data:', e);
  }
}

function exportData() {
  const blob = new Blob([JSON.stringify(state.data, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'monetizestudio-crm-backup.json';
  a.click();
  showToast('Data exported!', 'success');
}

function nextId(arr) {
  return arr.length > 0 ? Math.max(...arr.map(x => x.id)) + 1 : 1;
}

// ── NAVIGATION ────────────────────────────────────────────────────────────────
const OP_NAV = [
  { id: 'opdash', label: 'Overview', icon: '📊' },
  { id: 'clients', label: 'Client Roster', icon: '👥' },
  { id: 'outreach', label: 'Outreach Pipeline', icon: '📨' },
  { id: 'revenue', label: 'Revenue Tracker', icon: '💰' },
  { id: 'tasks', label: 'Deliverables', icon: '✅' }
];
const CL_NAV = [
  { id: 'cldash', label: 'Dashboard', icon: '📊' },
  { id: 'funnel', label: 'Funnel & VSL', icon: '🔽' },
  { id: 'content', label: 'Content Tracker', icon: '🎬' },
  { id: 'dms', label: 'DM Pipeline', icon: '💬' },
  { id: 'students', label: 'Students', icon: '🎓' },
  { id: 'stories', label: 'Story Metrics', icon: '📖' },
  { id: 'ads', label: 'Ad Campaigns', icon: '📣' },
  { id: 'kpis', label: 'Weekly KPIs', icon: '📈' }
];

function buildNav() {
  const nav = document.getElementById('nav');
  const items = state.ws === 'op' ? OP_NAV : CL_NAV;
  const label = state.ws === 'op' ? 'Operator' : 'Client Tools';
  nav.innerHTML = `<div class="nav-section-label">${label}</div>` +
    items.map(item => `
      <button class="nav-item ${state.sec === item.id ? 'active' : ''}" onclick="navigate('${item.id}')">
        <span class="nav-icon">${item.icon}</span>
        ${item.label}
      </button>
    `).join('');
}

function navigate(sec) {
  state.sec = sec;
  buildNav();
  renderView();
  closeWsDropdown();
  const navItems = state.ws === 'op' ? OP_NAV : CL_NAV;
  const current = navItems.find(n => n.id === sec);
  const wsName = state.ws === 'op' ? 'MonetizeStudio' : getActiveClientName();
  document.getElementById('bc-ws').textContent = wsName;
  document.getElementById('bc-page').textContent = current ? current.label : sec;
}

function getActiveClientName() {
  const c = state.data.clients.find(c => c.status === 'Active');
  return c ? c.name : 'Client';
}

function toggleWsDropdown() {
  const dd = document.getElementById('ws-dropdown');
  const btn = document.getElementById('ws-toggle');
  const chevron = document.getElementById('ws-chevron');
  dd.classList.toggle('open');
  btn.classList.toggle('open');
  chevron.classList.toggle('open');
}

function closeWsDropdown() {
  document.getElementById('ws-dropdown').classList.remove('open');
  document.getElementById('ws-toggle').classList.remove('open');
  document.getElementById('ws-chevron').classList.remove('open');
}

function switchWorkspace(ws) {
  state.ws = ws;
  state.sec = ws === 'op' ? 'opdash' : 'cldash';
  document.getElementById('ws-ico').textContent = ws === 'op' ? '🏢' : '🎬';
  document.getElementById('ws-label').textContent = ws === 'op' ? 'MonetizeStudio' : getActiveClientName();
  document.getElementById('ws-sub-label').textContent = ws === 'op' ? 'Operator View' : 'UGC Creator';
  document.getElementById('check-op').classList.toggle('hidden', ws !== 'op');
  document.getElementById('check-cl').classList.toggle('hidden', ws !== 'cl');
  closeWsDropdown();
  buildNav();
  navigate(state.sec);
}

// ── HELPERS ───────────────────────────────────────────────────────────────────
const $ = id => document.getElementById(id);
const money = n => n ? '$' + Number(n).toLocaleString() : '$0';
const kilo = n => n >= 1000 ? (n / 1000).toFixed(1) + 'K' : String(n || 0);
const pct = n => Number(n || 0).toFixed(1) + '%';
const pr = (n, t) => t ? Math.round(n / t * 100) : 0;

const BADGE_MAP = {
  'Active': 'badge-green', 'Signed': 'badge-green', 'Closed Won': 'badge-green',
  'Collected': 'badge-green', 'Done': 'badge-green', 'Paid in Full': 'badge-green',
  'Low': 'badge-green', 'Promoter (9-10)': 'badge-green',
  '🔥 Top Performer': 'badge-amber', '🔥 Firing': 'badge-amber',
  'In Progress': 'badge-blue', 'Call Booked': 'badge-blue', 'DM Sent': 'badge-blue',
  'Replied': 'badge-blue', 'Qualifying': 'badge-blue', 'Qualified': 'badge-blue',
  'Payment Plan': 'badge-blue', 'Onboarding': 'badge-blue',
  'Follow Up': 'badge-orange', 'Not Started': 'badge-orange', 'Medium': 'badge-orange',
  '⚠️ Needs Attention': 'badge-orange', 'Partial': 'badge-orange',
  'Ghosted': 'badge-red', 'Not Qualified': 'badge-red', 'High': 'badge-red',
  '📉 Low': 'badge-red', '🚨 Off Track': 'badge-red', 'Closed Lost': 'badge-red',
  'Churned': 'badge-red', 'Dropped Off': 'badge-red', 'Refunded': 'badge-red',
  'TOF': 'badge-blue', 'MOF': 'badge-amber', 'BOF': 'badge-red',
  'Problem Awareness': 'badge-blue', 'Proof Drop': 'badge-green',
  'Myth Bust': 'badge-amber', 'Direct CTA': 'badge-red',
  '✅ Good': 'badge-green', '✅ On Track': 'badge-green',
  'Instagram Reel': 'badge-purple', 'Instagram Story': 'badge-purple',
  'TikTok': 'badge-orange', 'YouTube Long-Form': 'badge-red', 'YouTube Short': 'badge-red'
};

function badge(label) {
  const cls = BADGE_MAP[label] || 'badge-gray';
  return `<span class="badge ${cls}">${label}</span>`;
}

function engColor(e) {
  if (e >= 2) return 'td-gn';
  if (e >= 1) return 'td-am';
  return 'td-rd';
}

function barChart(items) {
  const max = Math.max(...items.map(i => i.value), 1);
  return `<div class="bar-chart">` + items.map(i => `
    <div class="bar-row">
      <div class="bar-label">${i.label}</div>
      <div class="bar-track"><div class="bar-fill ${i.color || 'bar-am'}" style="width:${pr(i.value, max)}%"></div></div>
      <div class="bar-val ${i.valColor || ''}">${i.display}</div>
    </div>
  `).join('') + `</div>`;
}

function actionBtns(type, id) {
  return `<div class="table-actions">
    <button class="btn-ghost btn-sm" onclick="editEntry('${type}',${id})">Edit</button>
    <button class="btn-danger" onclick="deleteEntry('${type}',${id})">Del</button>
  </div>`;
}

// ── RENDER ENGINE ─────────────────────────────────────────────────────────────
function renderView() {
  const content = $('content');
  content.className = 'content view-enter';
  setTimeout(() => content.classList.remove('view-enter'), 200);

  const views = {
    opdash: renderOpDash,
    clients: renderClients,
    outreach: renderOutreach,
    revenue: renderRevenue,
    tasks: renderTasks,
    cldash: renderClDash,
    funnel: renderFunnel,
    content: renderContent,
    dms: renderDMs,
    students: renderStudents,
    stories: renderStories,
    ads: renderAds,
    kpis: renderKPIs
  };

  const fn = views[state.sec];
  content.innerHTML = fn ? fn() : '<div class="empty-state"><div class="empty-icon">🔍</div><div class="empty-title">View not found</div></div>';
}

// ── OPERATOR VIEWS ────────────────────────────────────────────────────────────
function renderOpDash() {
  const d = state.data;
  const rev = d.revenue.reduce((s, r) => s + r.collected, 0);
  const earn = d.revenue.reduce((s, r) => s + r.msEarnings, 0);
  const active = d.clients.filter(c => c.status === 'Active').length;
  const leads = d.outreach.filter(o => !['Ghosted', 'Not a Fit', 'Signed'].includes(o.stage)).length;
  const net = d.revenue.reduce((s, r) => s + r.netProfit, 0);
  const tasks_urgent = d.tasks.filter(t => t.status !== 'Done' && t.priority === '🔴 Urgent').length;

  const revMonths = d.revenue.slice(-6);
  const revMax = Math.max(...revMonths.map(r => r.collected), 1);

  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">MonetizeStudio Overview</div>
        <div class="page-sub">Operator dashboard — clients, revenue, pipeline</div>
      </div>
    </div>
    <div class="stats-grid stats-4">
      <div class="stat-card stat-am"><div class="stat-label">Total Revenue Generated</div><div class="stat-value">${money(rev)}</div><div class="stat-sub">all clients combined</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">MS Earnings</div><div class="stat-value">${money(earn)}</div><div class="stat-sub">your revenue share</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">Active Clients</div><div class="stat-value">${active}</div><div class="stat-sub">on rev share</div></div>
      <div class="stat-card stat-pu"><div class="stat-label">Open Pipeline</div><div class="stat-value">${leads}</div><div class="stat-sub">prospects</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-label">Revenue by month</div>
        ${barChart(revMonths.map(r => ({
          label: r.month.slice(0, 3) + ' ' + r.month.slice(-2),
          value: r.collected,
          display: money(r.collected),
          color: 'bar-am',
          valColor: 'td-am'
        })))}
        <div style="margin-top:12px;font-size:10px;color:var(--tx2);">Net profit: ${money(net)}</div>
      </div>
      <div class="card">
        <div class="card-label">Outreach stages</div>
        ${barChart(['DM Sent','Replied','Call Booked','Call Done','Proposal Sent'].map(st => ({
          label: st,
          value: d.outreach.filter(o => o.stage === st).length,
          display: String(d.outreach.filter(o => o.stage === st).length),
          color: 'bar-bl'
        })))}
        <div style="margin-top:12px;font-size:10px;color:var(--tx2);">${leads} active leads in pipeline</div>
      </div>
    </div>
    ${tasks_urgent > 0 ? `
    <div class="card" style="border-color:var(--am-glow);background:var(--am-dim);">
      <div class="card-label" style="color:var(--am);">⚡ Urgent tasks (${tasks_urgent})</div>
      ${d.tasks.filter(t => t.status !== 'Done' && t.priority === '🔴 Urgent').map(t => `
        <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 0;border-bottom:1px solid var(--br);">
          <div>
            <div style="font-size:12px;font-weight:500;">${t.task}</div>
            <div style="font-size:10px;color:var(--tx2);">${t.client} · Due ${t.due}</div>
          </div>
          ${badge(t.status)}
        </div>
      `).join('')}
    </div>
    ` : ''}
  `;
}

function renderClients() {
  const d = state.data.clients;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Client Roster</div>
        <div class="page-sub">All creator clients on revenue share</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('client')">+ Add Client</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Client</th><th>Niche</th><th>Followers</th><th>Engagement</th>
          <th>Offer</th><th>Price</th><th>Rev Share</th><th>Monthly Rev</th>
          <th>Status</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.length === 0 ? `<tr><td colspan="10"><div class="empty-state"><div class="empty-icon">👥</div><div class="empty-title">No clients yet</div><div class="empty-desc">Add your first creator client to get started</div></div></td></tr>` :
        d.map(c => `<tr>
          <td><div class="td-name">${c.name}</div><div class="td-sub">${c.handle || ''}</div></td>
          <td>${badge(c.niche)}</td>
          <td class="td-am">${kilo(c.followers)}</td>
          <td class="${engColor(c.engagement)}">${pct(c.engagement)}</td>
          <td class="td-truncate td-muted">${c.offer}</td>
          <td class="td-am">${money(c.price)}</td>
          <td>${pct(c.share)}</td>
          <td class="td-gn">${money(c.monthlyRev)}</td>
          <td>${badge(c.status)}</td>
          <td>${actionBtns('client', c.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderOutreach() {
  const d = state.data.outreach;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Outreach Pipeline</div>
        <div class="page-sub">Prospect tracking from first DM to signed</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('prospect')">+ Add Prospect</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Name</th><th>Platform</th><th>Followers</th><th>Engagement</th>
          <th>Stage</th><th>Source</th><th>Date</th><th>Notes</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.length === 0 ? `<tr><td colspan="9"><div class="empty-state"><div class="empty-icon">📨</div><div class="empty-title">No prospects yet</div></div></td></tr>` :
        d.map(p => `<tr>
          <td><div class="td-name">${p.name}</div><div class="td-sub">${p.niche}</div></td>
          <td>${badge(p.platform)}</td>
          <td class="td-am">${kilo(p.followers)}</td>
          <td class="${engColor(p.engagement)}">${pct(p.engagement)}</td>
          <td>${badge(p.stage)}</td>
          <td class="td-muted">${p.source}</td>
          <td class="td-muted">${p.date}</td>
          <td class="td-truncate td-muted">${p.notes || '—'}</td>
          <td>${actionBtns('prospect', p.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderRevenue() {
  const d = state.data.revenue;
  const tot = d.reduce((s, r) => s + r.collected, 0);
  const earn = d.reduce((s, r) => s + r.msEarnings, 0);
  const net = d.reduce((s, r) => s + r.netProfit, 0);
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Revenue Tracker</div>
        <div class="page-sub">Monthly revenue, MS earnings, net profit</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('revenue')">+ Add Month</button>
      </div>
    </div>
    <div class="stats-grid stats-3">
      <div class="stat-card stat-am"><div class="stat-label">Total Revenue</div><div class="stat-value">${money(tot)}</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">MS Earnings</div><div class="stat-value">${money(earn)}</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">Net Profit</div><div class="stat-value">${money(net)}</div></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Month</th><th>Client</th><th>Revenue</th><th>MS Earn</th>
          <th>Ad Spend</th><th>Tools</th><th>Net Profit</th><th>Closes</th>
          <th>Status</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(r => `<tr>
          <td class="td-bold">${r.month}</td>
          <td class="td-muted">${r.client}</td>
          <td class="td-am">${money(r.collected)}</td>
          <td class="td-gn">${money(r.msEarnings)}</td>
          <td class="${r.adSpend > 0 ? 'td-rd' : 'td-muted'}">${money(r.adSpend)}</td>
          <td class="td-muted">${money(r.toolCosts)}</td>
          <td class="td-gn td-bold">${money(r.netProfit)}</td>
          <td class="td-am">${r.closes}</td>
          <td>${badge(r.status)}</td>
          <td>${actionBtns('revenue', r.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderTasks() {
  const d = state.data.tasks;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Deliverables & Tasks</div>
        <div class="page-sub">Track work across all clients</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('task')">+ Add Task</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Task</th><th>Client</th><th>Category</th><th>Priority</th>
          <th>Status</th><th>Due</th><th>Est. hrs</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(t => `<tr>
          <td class="td-bold">${t.task}</td>
          <td class="td-muted">${t.client}</td>
          <td>${badge(t.category)}</td>
          <td>${t.priority}</td>
          <td>${badge(t.status)}</td>
          <td class="${t.status !== 'Done' && t.due <= '2026-04-07' ? 'td-rd' : 'td-muted'}">${t.due}</td>
          <td class="td-muted">${t.timeEst || '—'}h</td>
          <td>${actionBtns('task', t.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ── CLIENT VIEWS ──────────────────────────────────────────────────────────────
function renderClDash() {
  const d = state.data;
  const rev = d.dms.filter(x => x.outcome === 'Closed').reduce((s, x) => s + x.revenue, 0);
  const closes = d.dms.filter(x => x.stage === 'Closed Won').length;
  const avgSv = d.stories.length ? Math.round(d.stories.reduce((s, x) => s + x.views, 0) / d.stories.length) : 0;
  const totLP = d.funnel.reduce((s, x) => s + x.lpVisits, 0);
  const totBook = d.funnel.reduce((s, x) => s + x.booked, 0);
  const avgVSL = d.funnel.length ? Math.round(d.funnel.reduce((s, x) => s + pr(x.vslPlays, x.lpVisits), 0) / d.funnel.length) : 0;
  const top = [...d.content].sort((a, b) => b.views - a.views)[0];
  const latest = d.kpis[d.kpis.length - 1];

  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Jake Austin Dashboard</div>
        <div class="page-sub">Live performance — funnel, content, DMs, stories</div>
      </div>
    </div>
    <div class="stats-grid stats-4">
      <div class="stat-card stat-am"><div class="stat-label">Revenue this launch</div><div class="stat-value">${money(rev)}</div><div class="stat-sub">${closes} close${closes !== 1 ? 's' : ''}</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">LP Visits (funnel)</div><div class="stat-value">${totLP}</div><div class="stat-sub">${totBook} calls booked</div></div>
      <div class="stat-card stat-pu"><div class="stat-label">Avg VSL play rate</div><div class="stat-value">${avgVSL}%</div><div class="stat-sub">of visitors</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">Avg story views</div><div class="stat-value">${avgSv}</div><div class="stat-sub">per day</div></div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-label">Funnel conversion (overall)</div>
        ${barChart([
          { label: 'LP Visits', value: totLP, display: String(totLP), color: 'bar-bl', valColor: 'td-bl' },
          { label: 'VSL Plays', value: d.funnel.reduce((s,x)=>s+x.vslPlays,0), display: String(d.funnel.reduce((s,x)=>s+x.vslPlays,0)), color: 'bar-am', valColor: 'td-am' },
          { label: 'CTA Clicks', value: d.funnel.reduce((s,x)=>s+x.ctaClicks,0), display: String(d.funnel.reduce((s,x)=>s+x.ctaClicks,0)), color: 'bar-pu', valColor: 'td-pu' },
          { label: 'Form Done', value: d.funnel.reduce((s,x)=>s+x.formCompletes,0), display: String(d.funnel.reduce((s,x)=>s+x.formCompletes,0)), color: 'bar-gn', valColor: 'td-gn' },
          { label: 'Calls Booked', value: totBook, display: String(totBook), color: 'bar-am', valColor: 'td-am' }
        ])}
      </div>
      <div class="card">
        <div class="card-label">DM pipeline</div>
        ${barChart(['Closed Won','Call Booked','Follow Up','Qualifying','Not Qualified'].map(st => ({
          label: st,
          value: d.dms.filter(x => x.stage === st).length,
          display: String(d.dms.filter(x => x.stage === st).length),
          color: st === 'Closed Won' ? 'bar-gn' : st === 'Not Qualified' ? 'bar-rd' : 'bar-am'
        })))}
      </div>
    </div>
    ${top ? `
    <div class="card">
      <div class="card-label">🔥 Top content this week</div>
      <div style="display:flex;justify-content:space-between;align-items:center;gap:16px;">
        <div style="flex:1;">
          <div style="font-weight:500;font-size:12px;margin-bottom:3px;">${top.hook}</div>
          <div style="color:var(--tx2);font-size:10px;">${top.platform} · ${top.type} · ${top.date}</div>
        </div>
        <div style="display:flex;gap:20px;flex-shrink:0;">
          <div style="text-align:right;"><div style="font-size:9px;color:var(--tx2);">Views</div><div style="color:var(--am);font-weight:600;">${kilo(top.views)}</div></div>
          <div style="text-align:right;"><div style="font-size:9px;color:var(--tx2);">Saves</div><div style="color:var(--bl);font-weight:600;">${top.saves}</div></div>
          <div style="text-align:right;"><div style="font-size:9px;color:var(--tx2);">DMs</div><div style="color:var(--gn);font-weight:600;">${top.dms}</div></div>
        </div>
      </div>
    </div>
    ` : ''}
    ${latest ? `
    <div class="highlight-box">
      <div class="hl-label">Latest week — ${latest.week}</div>
      <div class="hl-grid">
        ${[['Engagement',pct(latest.engagement)],['Story Views',latest.avgStoryViews],['Triggers',latest.triggers],['Calls',latest.callsBooked],['Closes',latest.closes],['Revenue',money(latest.revenue)]].map(([l,v])=>`<div class="hl-item"><div class="hl-item-label">${l}</div><div class="hl-item-val">${v}</div></div>`).join('')}
      </div>
      <div class="hl-footer">
        <span><span class="hl-win-label">WIN: </span>${latest.win}</span>
        <span><span class="hl-problem-label">PROBLEM: </span>${latest.problem}</span>
      </div>
    </div>
    ` : ''}
  `;
}

function renderFunnel() {
  const f = state.data.funnel;
  const totLP = f.reduce((s,x)=>s+x.lpVisits,0);
  const totVSL = f.reduce((s,x)=>s+x.vslPlays,0);
  const totCTA = f.reduce((s,x)=>s+x.ctaClicks,0);
  const totForm = f.reduce((s,x)=>s+x.formCompletes,0);
  const totBook = f.reduce((s,x)=>s+x.booked,0);
  const tot25 = f.reduce((s,x)=>s+x.vsl25,0);
  const tot50 = f.reduce((s,x)=>s+x.vsl50,0);
  const tot75 = f.reduce((s,x)=>s+x.vsl75,0);
  const tot100 = f.reduce((s,x)=>s+x.vsl100,0);
  const avgComp = totVSL ? Math.round(tot100/totVSL*100) : 0;
  const avgPlay = totLP ? Math.round(totVSL/totLP*100) : 0;

  const stepColor = (i) => ['bl','','pu','gn',''][i];

  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Funnel & VSL Tracker</div>
        <div class="page-sub">Landing page → VSL → application → calendar → call</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('funnel')">+ Log Day</button>
      </div>
    </div>
    <div class="stats-grid stats-4">
      <div class="stat-card stat-am"><div class="stat-label">Avg VSL play rate</div><div class="stat-value">${avgPlay}%</div><div class="stat-sub">visitors who play</div></div>
      <div class="stat-card stat-pu"><div class="stat-label">Avg VSL completion</div><div class="stat-value">${avgComp}%</div><div class="stat-sub">watched to end</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">Total LP visits</div><div class="stat-value">${totLP}</div><div class="stat-sub">all sources</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">Calls booked</div><div class="stat-value">${totBook}</div><div class="stat-sub">LP→Book: ${pr(totBook,totLP)}%</div></div>
    </div>
    <div class="card">
      <div class="card-label">Conversion flow</div>
      <div class="funnel-flow">
        ${[
          {name:'Landing Page Visits', value:totLP, prev:null, sub:'unique visitors', cls:'bl'},
          {name:'VSL Plays', value:totVSL, prev:totLP, sub:pr(totVSL,totLP)+'% play rate', cls:''},
          {name:'CTA Clicks', value:totCTA, prev:totVSL, sub:pr(totCTA,totVSL)+'% of viewers clicked', cls:'pu'},
          {name:'Application Completed', value:totForm, prev:totCTA, sub:pr(totForm,totCTA)+'% form rate', cls:'gn'},
          {name:'Calls Booked', value:totBook, prev:totForm, sub:pr(totBook,totForm)+'% booking rate', cls:''}
        ].map((step, i) => `
          <div class="funnel-step ${step.cls}">
            <div class="funnel-step-left">
              <div class="step-name">${step.name}</div>
              <div class="step-sub">${step.sub}</div>
              ${step.prev ? `<div class="funnel-bar-wrap"><div class="funnel-bar-track"><div class="funnel-bar-fill ${step.cls === 'bl' ? 'bar-bl' : step.cls === 'pu' ? 'bar-pu' : step.cls === 'gn' ? 'bar-gn' : 'bar-am'}" style="width:${pr(step.value,step.prev)}%"></div></div></div>` : ''}
            </div>
            <div class="funnel-step-right">
              <div class="funnel-val" style="color:${step.cls === 'bl' ? 'var(--bl)' : step.cls === 'pu' ? 'var(--pu)' : step.cls === 'gn' ? 'var(--gn)' : 'var(--am)'}">${step.value}</div>
              ${step.prev ? `<div class="funnel-from">from ${step.prev}</div>` : '<div class="funnel-from">100%</div>'}
            </div>
          </div>
          ${i < 4 ? '<div class="funnel-arrow">↓</div>' : ''}
        `).join('')}
      </div>
    </div>
    <div class="grid-2">
      <div class="card">
        <div class="card-label">VSL watch depth (% of LP visitors)</div>
        ${barChart([
          {label:'Pressed Play', value:totVSL, display:pr(totVSL,totLP)+'%', color:'bar-am', valColor:'td-am'},
          {label:'Watched 25%', value:tot25, display:pr(tot25,totLP)+'%', color:'bar-bl', valColor:'td-bl'},
          {label:'Watched 50%', value:tot50, display:pr(tot50,totLP)+'%', color:'bar-bl', valColor:'td-bl'},
          {label:'Watched 75%', value:tot75, display:pr(tot75,totLP)+'%', color:'bar-pu', valColor:'td-pu'},
          {label:'Completed VSL', value:tot100, display:pr(tot100,totLP)+'%', color:'bar-gn', valColor:'td-gn'},
          {label:'CTA Clicked', value:totCTA, display:pr(totCTA,totLP)+'%', color:'bar-am', valColor:'td-am'}
        ])}
      </div>
      <div class="card">
        <div class="card-label">Key conversion rates</div>
        ${[
          ['LP → VSL Play', pr(totVSL,totLP)+'%', 'var(--am)'],
          ['VSL → CTA Click', pr(totCTA,totVSL)+'%', 'var(--pu)'],
          ['CTA → Form Done', pr(totForm,totCTA)+'%', 'var(--bl)'],
          ['Form → Call Booked', pr(totBook,totForm)+'%', 'var(--gn)'],
          ['LP → Call Booked (E2E)', pr(totBook,totLP)+'%', 'var(--am)'],
          ['VSL Completion Rate', avgComp+'%', 'var(--pu)']
        ].map(([l,v,c]) => `
          <div class="rate-row">
            <span class="rate-label">${l}</span>
            <span class="rate-val" style="color:${c}">${v}</span>
          </div>
        `).join('')}
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Date</th><th>Source</th><th>LP Visits</th><th>VSL Plays</th>
          <th>Play Rate</th><th>25%</th><th>50%</th><th>75%</th><th>100%</th>
          <th>Completion</th><th>CTA Clicks</th><th>CTA Rate</th>
          <th>Form Done</th><th>Form Rate</th><th>Cal Views</th>
          <th>Booked</th><th>Book Rate</th><th>Notes</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${f.map(r => `<tr>
          <td class="td-muted">${r.date}</td>
          <td>${badge(r.source)}</td>
          <td class="td-bl">${r.lpVisits}</td>
          <td class="td-am">${r.vslPlays}</td>
          <td class="${pr(r.vslPlays,r.lpVisits) >= 60 ? 'td-gn' : pr(r.vslPlays,r.lpVisits) >= 40 ? 'td-am' : 'td-rd'}">${pr(r.vslPlays,r.lpVisits)}%</td>
          <td class="td-muted">${r.vsl25}</td>
          <td class="td-muted">${r.vsl50}</td>
          <td class="td-muted">${r.vsl75}</td>
          <td class="td-muted">${r.vsl100}</td>
          <td class="${pr(r.vsl100,r.vslPlays) >= 35 ? 'td-gn' : 'td-am'}">${pr(r.vsl100,r.vslPlays)}%</td>
          <td class="td-pu">${r.ctaClicks}</td>
          <td class="${pr(r.ctaClicks,r.vslPlays) >= 30 ? 'td-gn' : 'td-am'}">${pr(r.ctaClicks,r.vslPlays)}%</td>
          <td class="td-gn">${r.formCompletes}</td>
          <td class="${pr(r.formCompletes,r.ctaClicks) >= 70 ? 'td-gn' : 'td-am'}">${pr(r.formCompletes,r.ctaClicks)}%</td>
          <td class="td-muted">${r.calViews}</td>
          <td class="td-gn td-bold">${r.booked}</td>
          <td class="${pr(r.booked,r.formCompletes) >= 50 ? 'td-gn' : 'td-am'}">${pr(r.booked,r.formCompletes)}%</td>
          <td class="td-truncate td-muted">${r.notes || '—'}</td>
          <td>${actionBtns('funnel', r.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderContent() {
  const d = state.data.content;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Content Tracker</div>
        <div class="page-sub">Every piece of content — platform, pillar, performance</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('content')">+ Log Content</button>
      </div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Hook</th><th>Platform</th><th>Pillar</th><th>Stage</th><th>Date</th>
          <th>Views</th><th>Saves</th><th>Shares</th><th>DMs</th><th>Followers</th>
          <th>ER%</th><th>Rating</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.length === 0 ? `<tr><td colspan="13"><div class="empty-state"><div class="empty-icon">🎬</div><div class="empty-title">No content logged yet</div></div></td></tr>` :
        d.map(c => `<tr>
          <td style="max-width:220px;"><div class="td-truncate" style="font-size:11px;font-weight:500;">${c.hook}</div><div class="td-sub">${c.type}</div></td>
          <td>${badge(c.platform)}</td>
          <td>${badge(c.pillar.split(' ').slice(0,2).join(' '))}</td>
          <td>${badge(c.stage)}</td>
          <td class="td-muted">${c.date}</td>
          <td class="td-am">${kilo(c.views)}</td>
          <td class="td-bl">${c.saves}</td>
          <td class="td-pu">${c.shares}</td>
          <td class="${c.dms > 5 ? 'td-gn' : 'td-muted'}">${c.dms}</td>
          <td class="td-gn">${c.newFollowers}</td>
          <td class="${engColor(c.engagement)}">${pct(c.engagement)}</td>
          <td>${badge(c.rating)}</td>
          <td>${actionBtns('content', c.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderDMs() {
  const d = state.data.dms;
  const board = ['Qualifying', 'Call Booked', 'Follow Up', 'Closed Won'];
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">DM Pipeline</div>
        <div class="page-sub">Every lead from keyword trigger to close</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('dm')">+ Add Lead</button>
      </div>
    </div>
    <div class="kanban">
      ${board.map(st => {
        const leads = d.filter(x => x.stage === st);
        return `
        <div class="kan-col">
          <div class="kan-header">
            ${badge(st)}
            <span class="kan-count">${leads.length}</span>
          </div>
          ${leads.map(l => `
          <div class="kan-card">
            <div class="kan-name">${l.name}</div>
            <div class="kan-source">${l.source}</div>
            ${l.revenue > 0 ? `<div class="kan-revenue">${money(l.revenue)}</div>` : ''}
            ${l.callDate ? `<div class="kan-date">Call: ${l.callDate}</div>` : ''}
          </div>
          `).join('')}
        </div>`;
      }).join('')}
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Name</th><th>Stage</th><th>Source</th><th>Trigger Date</th>
          <th>Qualified</th><th>Call Date</th><th>Showed</th><th>Outcome</th>
          <th>Revenue</th><th>Objection</th><th>Follow Up</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(dm => `<tr>
          <td class="td-bold">${dm.name}</td>
          <td>${badge(dm.stage)}</td>
          <td class="td-muted">${dm.source}</td>
          <td class="td-muted">${dm.trigger}</td>
          <td>${dm.qualified ? '<span style="color:var(--gn)">✓</span>' : '<span style="color:var(--tx3)">—</span>'}</td>
          <td class="td-muted">${dm.callDate || '—'}</td>
          <td>${dm.showed ? '<span style="color:var(--gn)">✓</span>' : dm.callDate ? '<span style="color:var(--rd)">✗</span>' : '<span style="color:var(--tx3)">—</span>'}</td>
          <td>${dm.outcome ? badge(dm.outcome) : '<span style="color:var(--tx3)">—</span>'}</td>
          <td class="${dm.revenue > 0 ? 'td-gn td-bold' : 'td-muted'}">${dm.revenue > 0 ? money(dm.revenue) : '—'}</td>
          <td class="td-truncate td-muted">${dm.objection || '—'}</td>
          <td class="td-muted">${dm.followUpDate || '—'}</td>
          <td>${actionBtns('dm', dm.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderStudents() {
  const d = state.data.students;
  const totEnrolled = d.reduce((s, x) => s + x.price, 0);
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Student Tracker</div>
        <div class="page-sub">Enrollment, progress, results, testimonials</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('student')">+ Add Student</button>
      </div>
    </div>
    <div class="stats-grid stats-4">
      <div class="stat-card stat-am"><div class="stat-label">Total Students</div><div class="stat-value">${d.length}</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">With Results</div><div class="stat-value">${d.filter(s=>s.result).length}</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">Testimonials</div><div class="stat-value">${d.filter(s=>s.testimonial).length}</div></div>
      <div class="stat-card stat-pu"><div class="stat-label">Total Enrolled</div><div class="stat-value">${money(totEnrolled)}</div></div>
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Student</th><th>Enrolled</th><th>Price</th><th>Payment</th>
          <th>Progress</th><th>First Result</th><th>Testimonial</th>
          <th>NPS</th><th>Churn Risk</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.length === 0 ? `<tr><td colspan="10"><div class="empty-state"><div class="empty-icon">🎓</div><div class="empty-title">No students enrolled yet</div></div></td></tr>` :
        d.map(s => `<tr>
          <td class="td-bold">${s.name}</td>
          <td class="td-muted">${s.enroll}</td>
          <td class="td-am">${money(s.price)}</td>
          <td>${badge(s.payment)}</td>
          <td>${badge(s.stage)}</td>
          <td>${s.result ? `<span style="color:var(--gn)">✓ </span><span style="color:var(--tx2);font-size:10px;">${s.resultDetails}</span>` : '<span style="color:var(--tx3)">Not yet</span>'}</td>
          <td>${badge(s.testimonialType)}</td>
          <td>${badge(s.nps)}</td>
          <td>${badge(s.churn)}</td>
          <td>${actionBtns('student', s.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderStories() {
  const d = state.data.stories;
  const avg = d.length ? Math.round(d.reduce((s,x)=>s+x.views,0)/d.length) : 0;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Story Metrics</div>
        <div class="page-sub">Daily story performance and DM trigger tracking</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('story')">+ Log Day</button>
      </div>
    </div>
    <div class="stats-grid stats-4">
      <div class="stat-card stat-am"><div class="stat-label">Avg Story Views</div><div class="stat-value">${avg}</div><div class="stat-sub">per day</div></div>
      <div class="stat-card stat-bl"><div class="stat-label">Total Triggers</div><div class="stat-value">${d.reduce((s,x)=>s+x.triggers,0)}</div><div class="stat-sub">keyword DMed</div></div>
      <div class="stat-card stat-gn"><div class="stat-label">Total Qualified</div><div class="stat-value">${d.reduce((s,x)=>s+x.qualified,0)}</div><div class="stat-sub">from stories</div></div>
      <div class="stat-card stat-pu"><div class="stat-label">Days Tracked</div><div class="stat-value">${d.length}</div></div>
    </div>
    <div class="card" style="margin-bottom:14px;">
      <div class="card-label">Views trend (all days)</div>
      ${barChart(d.map(s => ({
        label: s.date.slice(5),
        value: s.views,
        display: String(s.views),
        color: 'bar-am',
        valColor: 'td-am'
      })))}
    </div>
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Date</th><th>Phase</th><th>Views</th><th>Replies</th><th>Polls</th>
          <th>Triggers</th><th>Qualified</th><th>Calls Booked</th>
          <th>Topic</th><th>Notes</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(s => `<tr>
          <td class="td-muted">${s.date}</td>
          <td>${badge(s.phase)}</td>
          <td class="td-am">${s.views}</td>
          <td class="td-bl">${s.replies}</td>
          <td class="td-pu">${s.polls}</td>
          <td class="${s.triggers > 3 ? 'td-gn' : 'td-muted'}">${s.triggers}</td>
          <td class="${s.qualified > 0 ? 'td-gn' : 'td-muted'}">${s.qualified}</td>
          <td class="${s.calls > 0 ? 'td-gn' : 'td-muted'}">${s.calls}</td>
          <td class="td-truncate td-muted">${s.topic}</td>
          <td class="td-truncate td-muted">${s.notes || '—'}</td>
          <td>${actionBtns('story', s.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderAds() {
  const d = state.data.ads;
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Ad Campaigns</div>
        <div class="page-sub">Paid campaign performance and ROI tracking</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('ad')">+ Add Campaign</button>
      </div>
    </div>
    ${d.length === 0 ? `
    <div class="card">
      <div class="empty-state">
        <div class="empty-icon">📣</div>
        <div class="empty-title">Ads activate in Phase 2</div>
        <div class="empty-desc">Profile ads turn on Month 2 once 3+ reels are proven organic. Cost per call booked is the north star metric. Target $50–80 CPCall before scaling.</div>
      </div>
    </div>
    ` : `
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Campaign</th><th>Platform</th><th>Phase</th><th>Status</th>
          <th>Spend</th><th>CPF</th><th>DMs</th><th>Calls</th>
          <th>Cost/Call</th><th>Closes</th><th>Revenue</th><th>ROAS</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(a => `<tr>
          <td class="td-bold">${a.name}</td>
          <td>${badge(a.platform)}</td>
          <td>${badge(a.phase)}</td>
          <td>${badge(a.status)}</td>
          <td class="td-rd">${money(a.spend)}</td>
          <td class="td-muted">${money(a.cpf)}</td>
          <td class="td-bl">${a.dms}</td>
          <td class="td-am">${a.calls}</td>
          <td class="${a.costPerCall <= 80 ? 'td-gn' : 'td-rd'}">${money(a.costPerCall)}</td>
          <td class="td-gn">${a.closes}</td>
          <td class="td-gn td-bold">${money(a.revenue)}</td>
          <td class="${a.roas >= 5 ? 'td-gn' : a.roas >= 2 ? 'td-am' : 'td-rd'}">${a.roas}x</td>
          <td>${actionBtns('ad', a.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
    `}
  `;
}

function renderKPIs() {
  const d = state.data.kpis;
  const latest = d[d.length - 1];
  return `
    <div class="page-header">
      <div class="page-title-wrap">
        <div class="page-title syne">Weekly KPIs</div>
        <div class="page-sub">Full rollup — content, DMs, funnel, sales</div>
      </div>
      <div class="page-actions">
        <button class="btn-primary" onclick="openModal('kpi')">+ Log Week</button>
      </div>
    </div>
    ${latest ? `
    <div class="highlight-box">
      <div class="hl-label">Latest — ${latest.week}</div>
      <div class="hl-grid">
        ${[['Engagement',pct(latest.engagement)],['Story Views',latest.avgStoryViews],['Triggers',latest.triggers],['Calls Booked',latest.callsBooked],['Closes',latest.closes],['Revenue',money(latest.revenue)]].map(([l,v])=>`<div class="hl-item"><div class="hl-item-label">${l}</div><div class="hl-item-val">${v}</div></div>`).join('')}
      </div>
      <div class="hl-footer">
        <span><span class="hl-win-label">WIN: </span>${latest.win}</span>
        <span><span class="hl-problem-label">PROBLEM: </span>${latest.problem}</span>
      </div>
    </div>
    ` : ''}
    <div class="table-wrap">
      <table>
        <thead><tr>
          <th>Week</th><th>Followers</th><th>New</th><th>ER%</th>
          <th>Reels</th><th>Avg Views</th><th>Triggers</th><th>Qualified</th>
          <th>Calls</th><th>Show%</th><th>Closes</th><th>Close%</th>
          <th>Revenue</th><th>Health</th><th>Actions</th>
        </tr></thead>
        <tbody>
        ${d.map(k => `<tr>
          <td style="font-size:10px;white-space:nowrap;font-weight:500;">${k.week}</td>
          <td class="td-am">${kilo(k.followers)}</td>
          <td class="${k.newFollowers > 100 ? 'td-gn' : 'td-muted'}">+${k.newFollowers}</td>
          <td class="${k.engagement > 1.5 ? 'td-gn' : k.engagement > 0.8 ? 'td-am' : 'td-rd'}">${pct(k.engagement)}</td>
          <td class="${k.reels >= 5 ? 'td-gn' : 'td-am'}">${k.reels}</td>
          <td class="td-am">${k.avgStoryViews}</td>
          <td class="${k.triggers > 10 ? 'td-gn' : 'td-muted'}">${k.triggers}</td>
          <td class="td-bl">${k.qualified}</td>
          <td>${k.callsBooked}</td>
          <td class="${k.showRate > 60 ? 'td-gn' : 'td-rd'}">${pct(k.showRate)}</td>
          <td class="${k.closes > 0 ? 'td-gn' : 'td-muted'}">${k.closes}</td>
          <td class="${k.closeRate > 20 ? 'td-gn' : 'td-am'}">${pct(k.closeRate)}</td>
          <td class="td-gn td-bold">${money(k.revenue)}</td>
          <td>${badge(k.health)}</td>
          <td>${actionBtns('kpi', k.id)}</td>
        </tr>`).join('')}
        </tbody>
      </table>
    </div>
  `;
}

// ── MODAL SYSTEM ──────────────────────────────────────────────────────────────
const MODAL_CONFIGS = {
  client: {
    title: 'Add Client',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Client Name*</label><input id="f-name" placeholder="e.g. Jake Austin" required></div>
        <div class="field"><label>Instagram Handle</label><input id="f-handle" placeholder="@handle"></div>
        <div class="field"><label>Niche</label>
          <select id="f-niche"><option>UGC Education</option><option>Freelancing</option><option>Agency</option><option>E-Commerce</option><option>Trading</option><option>Coaching</option><option>Other</option></select>
        </div>
        <div class="field"><label>Platform</label>
          <select id="f-platform"><option>Instagram</option><option>TikTok</option><option>YouTube</option></select>
        </div>
        <div class="field"><label>Followers</label><input id="f-followers" type="number" placeholder="7800"></div>
        <div class="field"><label>Engagement %</label><input id="f-engagement" type="number" step="0.1" placeholder="2.1"></div>
        <div class="field form-full"><label>Offer Name</label><input id="f-offer" placeholder="e.g. UGC Creator Accelerator"></div>
        <div class="field"><label>Offer Price ($)</label><input id="f-price" type="number" placeholder="3000"></div>
        <div class="field"><label>Revenue Share %</label><input id="f-share" type="number" placeholder="30"></div>
        <div class="field"><label>Status</label>
          <select id="f-status"><option>Active</option><option>Onboarding</option><option>Paused</option><option>Churned</option></select>
        </div>
        <div class="field"><label>Contract Start</label><input id="f-contractStart" type="date"></div>
        <div class="field"><label>ManyChat Keyword</label><input id="f-keyword" placeholder="BRANDS"></div>
        <div class="field form-full"><label>Landing Page URL</label><input id="f-landingPage" placeholder="https://..."></div>
        <div class="field form-full"><label>Calendly URL</label><input id="f-calendly" placeholder="https://calendly.com/..."></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      name: $('f-name').value, handle: $('f-handle').value,
      niche: $('f-niche').value, platform: $('f-platform').value,
      followers: +$('f-followers').value || 0,
      engagement: +$('f-engagement').value || 0,
      offer: $('f-offer').value, price: +$('f-price').value || 0,
      share: +$('f-share').value || 0, status: $('f-status').value,
      contractStart: $('f-contractStart').value,
      keyword: $('f-keyword').value,
      landingPage: $('f-landingPage').value,
      calendly: $('f-calendly').value,
      notes: $('f-notes').value,
      monthlyRev: 0, msEarnings: 0, totalRev: 0
    }),
    collection: 'clients',
    required: ['f-name']
  },

  prospect: {
    title: 'Add Prospect',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Name*</label><input id="f-name" placeholder="Creator name" required></div>
        <div class="field"><label>Niche</label>
          <select id="f-niche"><option>Freelancing</option><option>Agency</option><option>E-Commerce</option><option>Trading</option><option>Coaching</option><option>Other</option></select>
        </div>
        <div class="field"><label>Platform</label>
          <select id="f-platform"><option>Instagram</option><option>TikTok</option><option>YouTube</option></select>
        </div>
        <div class="field"><label>Stage</label>
          <select id="f-stage"><option>Not Contacted</option><option>DM Sent</option><option>Replied</option><option>Call Booked</option><option>Call Done</option><option>Proposal Sent</option><option>Signed</option><option>Ghosted</option><option>Not a Fit</option></select>
        </div>
        <div class="field"><label>Followers</label><input id="f-followers" type="number" placeholder="25000"></div>
        <div class="field"><label>Engagement %</label><input id="f-engagement" type="number" step="0.1" placeholder="2.1"></div>
        <div class="field"><label>Outreach Date</label><input id="f-date" type="date"></div>
        <div class="field"><label>Source</label>
          <select id="f-source"><option>Manual Search</option><option>Apify Scrape</option><option>Referral</option><option>Inbound</option></select>
        </div>
        <div class="field form-full"><label>Profile URL</label><input id="f-profileUrl" placeholder="https://instagram.com/..."></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      name: $('f-name').value, niche: $('f-niche').value,
      platform: $('f-platform').value, stage: $('f-stage').value,
      followers: +$('f-followers').value || 0,
      engagement: +$('f-engagement').value || 0,
      date: $('f-date').value, source: $('f-source').value,
      profileUrl: $('f-profileUrl').value, notes: $('f-notes').value
    }),
    collection: 'outreach',
    required: ['f-name']
  },

  revenue: {
    title: 'Add Revenue Month',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Month*</label><input id="f-month" placeholder="Apr 2026" required></div>
        <div class="field"><label>Client</label><input id="f-client" placeholder="Jake Austin"></div>
        <div class="field"><label>Revenue Collected ($)*</label><input id="f-collected" type="number" placeholder="9000" required></div>
        <div class="field"><label>Revenue Share %</label><input id="f-share" type="number" placeholder="30"></div>
        <div class="field"><label>Ad Spend ($)</label><input id="f-adSpend" type="number" placeholder="0"></div>
        <div class="field"><label>Tool Costs ($)</label><input id="f-toolCosts" type="number" placeholder="150"></div>
        <div class="field"><label>Other Expenses ($)</label><input id="f-otherExpenses" type="number" placeholder="0"></div>
        <div class="field"><label>Number of Closes</label><input id="f-closes" type="number" placeholder="3"></div>
        <div class="field"><label>Status</label>
          <select id="f-status"><option>Collected</option><option>Pending</option><option>Partial</option><option>Overdue</option></select>
        </div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => {
      const collected = +$('f-collected').value || 0;
      const share = +$('f-share').value || 0;
      const msEarnings = Math.round(collected * share / 100);
      const adSpend = +$('f-adSpend').value || 0;
      const toolCosts = +$('f-toolCosts').value || 0;
      const other = +$('f-otherExpenses').value || 0;
      return {
        month: $('f-month').value, client: $('f-client').value,
        collected, share, msEarnings,
        adSpend, toolCosts, otherExpenses: other,
        netProfit: msEarnings - adSpend - toolCosts - other,
        closes: +$('f-closes').value || 0,
        avgDeal: +$('f-closes').value ? Math.round(collected / +$('f-closes').value) : 0,
        status: $('f-status').value, notes: $('f-notes').value
      };
    },
    collection: 'revenue',
    required: ['f-month', 'f-collected']
  },

  task: {
    title: 'Add Task',
    fields: () => `
      <div class="form-grid">
        <div class="field form-full"><label>Task*</label><input id="f-task" placeholder="Describe the task" required></div>
        <div class="field"><label>Client</label><input id="f-client" placeholder="Jake Austin"></div>
        <div class="field"><label>Category</label>
          <select id="f-category"><option>Tech/Automation</option><option>Copywriting</option><option>Funnel Build</option><option>Content</option><option>Design</option><option>Strategy</option><option>Admin</option><option>Outreach</option></select>
        </div>
        <div class="field"><label>Priority</label>
          <select id="f-priority"><option>🔴 Urgent</option><option>🟠 High</option><option>🟡 Medium</option><option>🟢 Low</option></select>
        </div>
        <div class="field"><label>Status</label>
          <select id="f-status"><option>Not Started</option><option>In Progress</option><option>Review</option><option>Done</option><option>Blocked</option></select>
        </div>
        <div class="field"><label>Due Date</label><input id="f-due" type="date"></div>
        <div class="field"><label>Time Estimate (hrs)</label><input id="f-timeEst" type="number" placeholder="2"></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      task: $('f-task').value, client: $('f-client').value,
      category: $('f-category').value, priority: $('f-priority').value,
      status: $('f-status').value, due: $('f-due').value,
      timeEst: +$('f-timeEst').value || 0, notes: $('f-notes').value
    }),
    collection: 'tasks',
    required: ['f-task']
  },

  funnel: {
    title: 'Log Funnel Day',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Date*</label><input id="f-date" type="date" required></div>
        <div class="field"><label>Traffic Source</label>
          <select id="f-source"><option>Instagram Story</option><option>Instagram Reel</option><option>TikTok</option><option>YouTube</option><option>Bio Link</option><option>Other</option></select>
        </div>
        <div class="form-section-label">Landing Page & VSL</div>
        <div class="field"><label>LP Visits</label><input id="f-lpVisits" type="number" placeholder="0"></div>
        <div class="field"><label>VSL Plays</label><input id="f-vslPlays" type="number" placeholder="0"></div>
        <div class="field"><label>Watched 25%</label><input id="f-vsl25" type="number" placeholder="0"></div>
        <div class="field"><label>Watched 50%</label><input id="f-vsl50" type="number" placeholder="0"></div>
        <div class="field"><label>Watched 75%</label><input id="f-vsl75" type="number" placeholder="0"></div>
        <div class="field"><label>Watched 100%</label><input id="f-vsl100" type="number" placeholder="0"></div>
        <div class="form-section-label">Application & Booking</div>
        <div class="field"><label>CTA Clicks</label><input id="f-ctaClicks" type="number" placeholder="0"></div>
        <div class="field"><label>Form Starts</label><input id="f-formStarts" type="number" placeholder="0"></div>
        <div class="field"><label>Form Completes</label><input id="f-formCompletes" type="number" placeholder="0"></div>
        <div class="field"><label>Calendar Views</label><input id="f-calViews" type="number" placeholder="0"></div>
        <div class="field"><label>Calls Booked</label><input id="f-booked" type="number" placeholder="0"></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      date: $('f-date').value, source: $('f-source').value,
      lpVisits: +$('f-lpVisits').value||0, vslPlays: +$('f-vslPlays').value||0,
      vsl25: +$('f-vsl25').value||0, vsl50: +$('f-vsl50').value||0,
      vsl75: +$('f-vsl75').value||0, vsl100: +$('f-vsl100').value||0,
      ctaClicks: +$('f-ctaClicks').value||0, formStarts: +$('f-formStarts').value||0,
      formCompletes: +$('f-formCompletes').value||0, calViews: +$('f-calViews').value||0,
      booked: +$('f-booked').value||0, notes: $('f-notes').value
    }),
    collection: 'funnel',
    required: ['f-date']
  },

  content: {
    title: 'Log Content',
    fields: () => `
      <div class="form-grid">
        <div class="field form-full"><label>Hook / Title*</label><input id="f-hook" placeholder="Enter the hook..." required></div>
        <div class="field"><label>Platform</label>
          <select id="f-platform"><option>Instagram Reel</option><option>Instagram Story</option><option>TikTok</option><option>YouTube Long-Form</option><option>YouTube Short</option></select>
        </div>
        <div class="field"><label>Pillar</label>
          <select id="f-pillar"><option>Pillar 1 - Authority</option><option>Pillar 2 - Relatability</option><option>Pillar 3 - Social Proof</option><option>Pillar 4 - Direct Response</option></select>
        </div>
        <div class="field"><label>Stage</label>
          <select id="f-stage"><option>TOF</option><option>MOF</option><option>BOF</option></select>
        </div>
        <div class="field"><label>Content Type</label>
          <select id="f-type"><option>Contrarian Take</option><option>Insider Reveal</option><option>Relatable Story</option><option>Day in the Life</option><option>Case Study</option><option>Framework Breakdown</option><option>Myth Bust</option><option>Direct CTA</option><option>Social Proof Drop</option><option>Behind the Scenes</option></select>
        </div>
        <div class="field"><label>Date Posted</label><input id="f-date" type="date"></div>
        <div class="form-section-label">Performance Metrics</div>
        <div class="field"><label>Views</label><input id="f-views" type="number" placeholder="0"></div>
        <div class="field"><label>Likes</label><input id="f-likes" type="number" placeholder="0"></div>
        <div class="field"><label>Comments</label><input id="f-comments" type="number" placeholder="0"></div>
        <div class="field"><label>Shares</label><input id="f-shares" type="number" placeholder="0"></div>
        <div class="field"><label>Saves</label><input id="f-saves" type="number" placeholder="0"></div>
        <div class="field"><label>DMs Generated</label><input id="f-dms" type="number" placeholder="0"></div>
        <div class="field"><label>New Followers</label><input id="f-newFollowers" type="number" placeholder="0"></div>
        <div class="field form-full"><label>Notes / Learnings</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => {
      const views = +$('f-views').value||0, likes = +$('f-likes').value||0, comments = +$('f-comments').value||0;
      const eng = views > 0 ? +((likes + comments) / views * 100).toFixed(1) : 0;
      const saves = +$('f-saves').value||0;
      return {
        hook: $('f-hook').value, platform: $('f-platform').value,
        pillar: $('f-pillar').value, stage: $('f-stage').value,
        type: $('f-type').value, date: $('f-date').value,
        views, likes, comments, shares: +$('f-shares').value||0,
        saves, dms: +$('f-dms').value||0,
        newFollowers: +$('f-newFollowers').value||0,
        engagement: eng,
        rating: (views > 15000 || saves > 1000) ? '🔥 Top Performer' : eng > 1.5 ? '✅ Good' : '😐 Average',
        boosted: false, adSpend: 0, notes: $('f-notes').value
      };
    },
    collection: 'content',
    required: ['f-hook']
  },

  dm: {
    title: 'Add DM Lead',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Lead Name*</label><input id="f-name" placeholder="First name + last initial" required></div>
        <div class="field"><label>Stage</label>
          <select id="f-stage"><option>Keyword Triggered</option><option>Qualifying</option><option>Qualified</option><option>Call Booked</option><option>Call Showed</option><option>Follow Up</option><option>Closed Won</option><option>Closed Lost</option><option>Not Qualified</option></select>
        </div>
        <div class="field"><label>Source</label>
          <select id="f-source"><option>Instagram Story</option><option>Instagram Reel</option><option>TikTok</option><option>DM Outbound</option><option>YouTube</option></select>
        </div>
        <div class="field"><label>Keyword Used</label><input id="f-keyword" value="BRANDS"></div>
        <div class="field"><label>Trigger Date</label><input id="f-trigger" type="date"></div>
        <div class="field"><label>Call Date</label><input id="f-callDate" type="date"></div>
        <div class="field"><label>Outcome</label>
          <select id="f-outcome"><option value="">—</option><option>Closed</option><option>Follow Up</option><option>Not Interested</option><option>No Show</option><option>Objection - Price</option><option>Objection - Timing</option><option>Objection - Spouse/Partner</option><option>Objection - Need to Think</option></select>
        </div>
        <div class="field"><label>Revenue ($)</label><input id="f-revenue" type="number" placeholder="0"></div>
        <div class="field"><label>Closer</label><input id="f-closer" placeholder="e.g. Jake"></div>
        <div class="field"><label>Follow Up Date</label><input id="f-followUpDate" type="date"></div>
        <div class="field form-full"><label>Qualification Answers</label><textarea id="f-qualAnswers" rows="2" placeholder="Key qualifying info..."></textarea></div>
        <div class="field form-full"><label>Objection / Notes</label><textarea id="f-objection" rows="2" placeholder="Objections raised or notes..."></textarea></div>
      </div>
    `,
    getData: () => ({
      name: $('f-name').value, stage: $('f-stage').value,
      source: $('f-source').value, keyword: $('f-keyword').value,
      trigger: $('f-trigger').value, callDate: $('f-callDate').value,
      outcome: $('f-outcome').value, revenue: +$('f-revenue').value||0,
      closer: $('f-closer').value, followUpDate: $('f-followUpDate').value,
      qualAnswers: $('f-qualAnswers').value, objection: $('f-objection').value,
      qualified: !!$('f-qualAnswers').value, showed: false, paymentPlan: false, notes: ''
    }),
    collection: 'dms',
    required: ['f-name']
  },

  student: {
    title: 'Add Student',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Student Name*</label><input id="f-name" placeholder="Full name" required></div>
        <div class="field"><label>Enroll Date</label><input id="f-enroll" type="date"></div>
        <div class="field"><label>Offer</label><input id="f-offer" value="UGC Creator Accelerator"></div>
        <div class="field"><label>Price Paid ($)</label><input id="f-price" type="number" value="3000"></div>
        <div class="field"><label>Payment Type</label>
          <select id="f-payment"><option>Paid in Full</option><option>Payment Plan</option><option>Refunded</option></select>
        </div>
        <div class="field"><label>Progress Stage</label>
          <select id="f-stage"><option>Just Enrolled</option><option>Week 1</option><option>Week 2</option><option>Week 3</option><option>Week 4</option><option>Week 5</option><option>Week 6</option><option>Week 7</option><option>Week 8</option><option>Completed</option><option>Dropped Off</option></select>
        </div>
        <div class="field"><label>NPS Score</label>
          <select id="f-nps"><option>Promoter (9-10)</option><option>Passive (7-8)</option><option>Detractor (0-6)</option></select>
        </div>
        <div class="field"><label>Churn Risk</label>
          <select id="f-churn"><option>Low</option><option>Medium</option><option>High</option></select>
        </div>
        <div class="field form-full"><label>First Result / Win</label><textarea id="f-resultDetails" rows="2" placeholder="Describe their first win if any..."></textarea></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      name: $('f-name').value, enroll: $('f-enroll').value,
      offer: $('f-offer').value, price: +$('f-price').value||0,
      payment: $('f-payment').value, stage: $('f-stage').value,
      nps: $('f-nps').value, churn: $('f-churn').value,
      result: !!$('f-resultDetails').value,
      resultDetails: $('f-resultDetails').value,
      resultAmount: 0, resultTimeframe: '',
      testimonial: false, testimonialType: 'None', testimonialText: '',
      referrals: 0, notes: $('f-notes').value
    }),
    collection: 'students',
    required: ['f-name']
  },

  story: {
    title: 'Log Story Day',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Date*</label><input id="f-date" type="date" required></div>
        <div class="field"><label>Story Phase</label>
          <select id="f-phase"><option>Problem Awareness</option><option>Proof Drop</option><option>Myth Bust</option><option>Direct CTA</option></select>
        </div>
        <div class="field"><label>Views</label><input id="f-views" type="number" placeholder="0"></div>
        <div class="field"><label>Replies</label><input id="f-replies" type="number" placeholder="0"></div>
        <div class="field"><label>Poll Responses</label><input id="f-polls" type="number" placeholder="0"></div>
        <div class="field"><label>Keyword Triggers</label><input id="f-triggers" type="number" placeholder="0"></div>
        <div class="field"><label>Qualified Leads</label><input id="f-qualified" type="number" placeholder="0"></div>
        <div class="field"><label>Calls Booked</label><input id="f-calls" type="number" placeholder="0"></div>
        <div class="field form-full"><label>Story Topic / Focus</label><input id="f-topic" placeholder="What was the story sequence about?"></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => ({
      date: $('f-date').value, phase: $('f-phase').value,
      views: +$('f-views').value||0, replies: +$('f-replies').value||0,
      polls: +$('f-polls').value||0, triggers: +$('f-triggers').value||0,
      qualified: +$('f-qualified').value||0, calls: +$('f-calls').value||0,
      topic: $('f-topic').value, notes: $('f-notes').value
    }),
    collection: 'stories',
    required: ['f-date']
  },

  ad: {
    title: 'Add Ad Campaign',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Campaign Name*</label><input id="f-name" placeholder="e.g. IG Reel Boost - Apr" required></div>
        <div class="field"><label>Platform</label>
          <select id="f-platform"><option>Instagram</option><option>YouTube</option><option>TikTok</option><option>Meta Ads Manager</option></select>
        </div>
        <div class="field"><label>Phase</label>
          <select id="f-phase"><option>Phase 2 - Boost Proven Reels</option><option>Phase 3 - Ads Manager Scale</option><option>Phase 3 - Retargeting</option><option>Phase 4 - YouTube Ads</option></select>
        </div>
        <div class="field"><label>Status</label>
          <select id="f-status"><option>Active</option><option>Paused</option><option>Completed</option><option>Killed</option></select>
        </div>
        <div class="field"><label>Ad Spend ($)</label><input id="f-spend" type="number" placeholder="0"></div>
        <div class="field"><label>New Followers</label><input id="f-followers" type="number" placeholder="0"></div>
        <div class="field"><label>DMs Generated</label><input id="f-dms" type="number" placeholder="0"></div>
        <div class="field"><label>Calls Booked</label><input id="f-calls" type="number" placeholder="0"></div>
        <div class="field"><label>Closes</label><input id="f-closes" type="number" placeholder="0"></div>
        <div class="field"><label>Revenue Generated ($)</label><input id="f-revenue" type="number" placeholder="0"></div>
        <div class="field form-full"><label>Content Used</label><input id="f-content" placeholder="Which reel/post was boosted?"></div>
        <div class="field form-full"><label>Notes</label><textarea id="f-notes" rows="2"></textarea></div>
      </div>
    `,
    getData: () => {
      const spend = +$('f-spend').value||0;
      const calls = +$('f-calls').value||0;
      const rev = +$('f-revenue').value||0;
      const followers = +$('f-followers').value||0;
      return {
        name: $('f-name').value, platform: $('f-platform').value,
        phase: $('f-phase').value, status: $('f-status').value,
        spend, followers, dms: +$('f-dms').value||0,
        calls, closes: +$('f-closes').value||0, revenue: rev,
        cpf: followers ? +(spend/followers).toFixed(2) : 0,
        costPerCall: calls ? Math.round(spend/calls) : 0,
        roas: spend ? +(rev/spend).toFixed(1) : 0,
        content: $('f-content').value, notes: $('f-notes').value
      };
    },
    collection: 'ads',
    required: ['f-name']
  },

  kpi: {
    title: 'Log Weekly KPIs',
    fields: () => `
      <div class="form-grid">
        <div class="field"><label>Week Label*</label><input id="f-week" placeholder="Apr 6 – Apr 12" required></div>
        <div class="field"><label>Week Start Date</label><input id="f-start" type="date"></div>
        <div class="form-section-label">Growth</div>
        <div class="field"><label>Follower Count</label><input id="f-followers" type="number" placeholder="7800"></div>
        <div class="field"><label>New Followers</label><input id="f-newFollowers" type="number" placeholder="0"></div>
        <div class="field"><label>Engagement %</label><input id="f-engagement" type="number" step="0.1" placeholder="0.6"></div>
        <div class="field"><label>Reels Posted</label><input id="f-reels" type="number" placeholder="0"></div>
        <div class="field"><label>TikToks Posted</label><input id="f-tiktoks" type="number" placeholder="0"></div>
        <div class="field"><label>YouTube Videos</label><input id="f-youtube" type="number" placeholder="0"></div>
        <div class="form-section-label">Stories & DMs</div>
        <div class="field"><label>Story Days Active</label><input id="f-storyDays" type="number" placeholder="0"></div>
        <div class="field"><label>Avg Story Views</label><input id="f-avgStoryViews" type="number" placeholder="0"></div>
        <div class="field"><label>Story Replies</label><input id="f-storyReplies" type="number" placeholder="0"></div>
        <div class="field"><label>Keyword Triggers</label><input id="f-triggers" type="number" placeholder="0"></div>
        <div class="field"><label>DM Conversations</label><input id="f-dms" type="number" placeholder="0"></div>
        <div class="field"><label>Qualified Leads</label><input id="f-qualified" type="number" placeholder="0"></div>
        <div class="form-section-label">Sales</div>
        <div class="field"><label>Calls Booked</label><input id="f-callsBooked" type="number" placeholder="0"></div>
        <div class="field"><label>Calls Showed</label><input id="f-showed" type="number" placeholder="0"></div>
        <div class="field"><label>Closes</label><input id="f-closes" type="number" placeholder="0"></div>
        <div class="field"><label>Revenue ($)</label><input id="f-revenue" type="number" placeholder="0"></div>
        <div class="field"><label>Ad Spend ($)</label><input id="f-adSpend" type="number" placeholder="0"></div>
        <div class="field"><label>Health</label>
          <select id="f-health"><option>🔥 Firing</option><option>✅ On Track</option><option>⚠️ Needs Attention</option><option>🚨 Off Track</option></select>
        </div>
        <div class="field form-full"><label>Top Performing Content</label><input id="f-topContent" placeholder="e.g. UGC portfolio reel (18K views)"></div>
        <div class="field form-full"><label>Biggest Win</label><input id="f-win" placeholder="e.g. First close at $3K"></div>
        <div class="field form-full"><label>Biggest Problem</label><input id="f-problem" placeholder="e.g. Engagement rate dropped"></div>
      </div>
    `,
    getData: () => {
      const cb = +$('f-callsBooked').value||0;
      const sh = +$('f-showed').value||0;
      const cl = +$('f-closes').value||0;
      const adSpend = +$('f-adSpend').value||0;
      return {
        week: $('f-week').value, start: $('f-start').value,
        followers: +$('f-followers').value||0,
        newFollowers: +$('f-newFollowers').value||0,
        engagement: +$('f-engagement').value||0,
        reels: +$('f-reels').value||0,
        tiktoks: +$('f-tiktoks').value||0,
        youtube: +$('f-youtube').value||0,
        storyDays: +$('f-storyDays').value||0,
        avgStoryViews: +$('f-avgStoryViews').value||0,
        storyReplies: +$('f-storyReplies').value||0,
        triggers: +$('f-triggers').value||0,
        dms: +$('f-dms').value||0,
        qualified: +$('f-qualified').value||0,
        callsBooked: cb, showed: sh,
        showRate: cb ? Math.round(sh/cb*100) : 0,
        closes: cl, closeRate: cb ? Math.round(cl/cb*100) : 0,
        revenue: +$('f-revenue').value||0,
        adSpend, cpCall: cb && adSpend ? Math.round(adSpend/cb) : 0,
        health: $('f-health').value,
        topContent: $('f-topContent').value,
        win: $('f-win').value,
        problem: $('f-problem').value
      };
    },
    collection: 'kpis',
    required: ['f-week']
  }
};

let currentModalConfig = null;

function openModal(type, editId = null) {
  const config = MODAL_CONFIGS[type];
  if (!config) return;
  state.modalType = type;
  state.editId = editId;
  currentModalConfig = config;

  $('modal-title').textContent = editId ? config.title.replace('Add', 'Edit').replace('Log', 'Edit') : config.title;
  $('modal-body').innerHTML = config.fields();

  // Pre-fill if editing
  if (editId !== null) {
    const item = state.data[config.collection].find(x => x.id === editId);
    if (item) {
      prefillForm(item);
    }
  }

  $('modal-overlay').classList.remove('hidden');
  // Focus first input
  setTimeout(() => {
    const first = $('modal-body').querySelector('input, select');
    if (first) first.focus();
  }, 50);
}

function prefillForm(item) {
  Object.keys(item).forEach(key => {
    const el = document.getElementById('f-' + key);
    if (el) {
      if (el.tagName === 'SELECT') {
        const opt = Array.from(el.options).find(o => o.value === String(item[key]));
        if (opt) el.value = item[key];
      } else {
        el.value = item[key];
      }
    }
  });
}

function closeModal() {
  $('modal-overlay').classList.add('hidden');
  $('modal-body').innerHTML = '';
  state.modalType = null;
  state.editId = null;
  currentModalConfig = null;
}

function handleOverlayClick(e) {
  if (e.target === $('modal-overlay')) closeModal();
}

function saveModal() {
  if (!currentModalConfig) return;
  const config = currentModalConfig;

  // Validate required
  for (const reqId of (config.required || [])) {
    const el = $(reqId);
    if (el && !el.value.trim()) {
      el.focus();
      el.style.borderColor = 'var(--rd)';
      setTimeout(() => el.style.borderColor = '', 1500);
      showToast('Please fill in required fields', 'error');
      return;
    }
  }

  const newData = config.getData();
  const coll = config.collection;

  if (state.editId !== null) {
    const idx = state.data[coll].findIndex(x => x.id === state.editId);
    if (idx !== -1) {
      state.data[coll][idx] = { ...state.data[coll][idx], ...newData };
      showToast('Updated successfully', 'success');
    }
  } else {
    newData.id = nextId(state.data[coll]);
    state.data[coll].push(newData);
    showToast('Added successfully', 'success');
  }

  saveData();
  closeModal();
  renderView();
}

function editEntry(type, id) {
  // Map collection type to modal type
  const typeMap = {
    client: 'client', outreach: 'prospect', revenue: 'revenue',
    task: 'task', funnel: 'funnel', content: 'content',
    dm: 'dm', student: 'student', story: 'story', ad: 'ad', kpi: 'kpi'
  };
  openModal(typeMap[type] || type, id);
}

function deleteEntry(type, id) {
  if (!confirm('Delete this entry? This cannot be undone.')) return;
  const coll = {
    client: 'clients', prospect: 'outreach', outreach: 'outreach',
    revenue: 'revenue', task: 'tasks', funnel: 'funnel',
    content: 'content', dm: 'dms', student: 'students',
    story: 'stories', ad: 'ads', kpi: 'kpis'
  }[type] || type + 's';
  state.data[coll] = state.data[coll].filter(x => x.id !== id);
  saveData();
  renderView();
  showToast('Deleted', 'success');
}

// ── TOAST ─────────────────────────────────────────────────────────────────────
let toastTimer;
function showToast(msg, type = 'success') {
  const t = $('toast');
  t.textContent = msg;
  t.className = `toast ${type}`;
  t.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.add('hidden'), 2800);
}

// ── KEYBOARD SHORTCUTS ────────────────────────────────────────────────────────
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeModal();
  if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
    if (!$('modal-overlay').classList.contains('hidden')) saveModal();
  }
});

// Close ws dropdown on outside click
document.addEventListener('click', e => {
  if (!e.target.closest('.ws-switcher')) closeWsDropdown();
});

// ── INIT ──────────────────────────────────────────────────────────────────────
function init() {
  loadData();
  buildNav();
  navigate('opdash');
}

init();
