import './styles.css'

const icons = {
  menu: `<svg viewBox="0 0 24 24"><path d="M4 7h16M4 12h12M4 17h8"/></svg>`,
  voice: `<svg viewBox="0 0 24 24"><path d="M12 3v12M8 7v5a4 4 0 008 0V7M5 13a7 7 0 0014 0M12 20v2"/></svg>`,
  dots: `<svg viewBox="0 0 24 24"><circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/></svg>`,
  plus: `<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>`,
  home: `<svg viewBox="0 0 24 24"><path d="M3 11l9-7 9 7v9h-6v-6H9v6H3z"/></svg>`,
  face: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="10" r=".8"/><circle cx="15" cy="10" r=".8"/><path d="M8.5 15c1.8 1.7 5.2 1.7 7 0"/></svg>`,
  grid: `<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2"/><circle cx="18" cy="6" r="2"/><circle cx="6" cy="18" r="2"/><circle cx="18" cy="18" r="2"/></svg>`,
  back: `<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>`,
  trend: `<svg viewBox="0 0 24 24"><path d="M3 17l6-6 4 4 8-9M15 6h6v6"/></svg>`,
  chart: `<svg viewBox="0 0 24 24"><path d="M4 20V10M8 20V6M12 20v-7M16 20V4M20 20v-10"/></svg>`,
  cube: `<svg viewBox="0 0 24 24"><path d="M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10"/></svg>`,
  users: `<svg viewBox="0 0 24 24"><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c.5-4 3-6 6-6s5.5 2 6 6M14 15c3.5-.8 6 1 6.5 4"/></svg>`,
  gear: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2"/></svg>`,
  agent: `<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M4.9 4.9l2.8 2.8M16.3 16.3l2.8 2.8M19.1 4.9l-2.8 2.8M7.7 16.3l-2.8 2.8"/></svg>`,
  scan: `<svg viewBox="0 0 24 24"><path d="M7 3H3v4M17 3h4v4M7 21H3v-4M17 21h4v-4"/><rect x="7" y="7" width="10" height="10" rx="2"/></svg>`
}

const app = document.querySelector('#app')

app.innerHTML = `
  <main class="stage">
    <section class="phone" aria-label="Strydesmade app">
      <div class="statusbar">
        <span id="time">12:02</span>
        <div class="status-icons"><span class="signal">▮▮▮</span><span class="wifi">⌁</span><span class="battery"></span></div>
      </div>
      <header class="topbar">
        <button class="icon-btn back-btn" aria-label="Go back">${icons.back}</button>
        <div class="date-pill"><strong id="dateLabel">December 3</strong><small id="timeLabel">11:52 PM</small></div>
        <button class="icon-btn menu-btn" aria-label="More options">${icons.dots}</button>
      </header>
      <div class="screen" id="screen"></div>
      <footer class="bottom">
        <div class="compose">
          <button class="circle-btn" aria-label="Add attachment">${icons.plus}</button>
          <a class="message" href="./index.html">Open workspace</a>
          <button class="circle-btn scan-btn" aria-label="Scan">${icons.scan}</button>
        </div>
        <nav class="nav" aria-label="Primary">
          <button class="nav-btn active" data-view="home" aria-label="Home">${icons.home}</button>
          <button class="nav-btn" data-view="profile" aria-label="Profile">${icons.face}</button>
          <button class="nav-btn" data-view="products" aria-label="Products">${icons.grid}</button>
          <button class="nav-btn" data-view="settings" aria-label="Settings">${icons.grid}</button>
        </nav>
      </footer>
    </section>
  </main>
`

const views = {
  home: () => `
    <article class="card home-card">
      <div class="slide-tools">
        <button class="floating-menu" aria-label="Menu">${icons.menu}</button>
        <button class="floating-controls" aria-label="Audio controls">${icons.voice}${icons.dots}</button>
      </div>
      <h1>3. Technical infrastructure to build</h1>
      <div class="table">
        <div class="table-row"><strong>Component</strong><strong>Responsibility</strong></div>
        <div class="table-row"><span>Intervention ledger</span><span>Record every action Strydesmade takes.</span></div>
        <div class="table-row"><span>Experiment engine</span><span>Assign eligible opportunities to treatment and control groups.</span></div>
        <div class="table-row"><span>Order reconciliation</span><span>Match ERP transactions to original opportunities.</span></div>
        <div class="table-row"><span>Attribution engine</span><span>Estimate incremental revenue caused by interventions.</span></div>
        <div class="table-row"><span>Profit engine</span><span>Calculate actual financial contribution.</span></div>
        <div class="table-row"><span>Audit infrastructure</span><span>Make every calculation traceable and verifiable.</span></div>
      </div>
      <p class="closing">I'd prioritize this in our backend before expanding into additional agents and products. It also aligns with our existing approach of using deterministic Python calculations rather than allowing an AI.</p>
      <button class="down-btn" aria-label="Next">${icons.back}</button>
    </article>
  `,
  profile: () => `
    <article class="card core-card">
      <div class="slide-tools">
        <button class="floating-menu" aria-label="Menu">${icons.menu}</button>
        <button class="floating-controls" aria-label="Audio controls">${icons.voice}${icons.dots}</button>
      </div>
      <div class="eyebrow">6. 11:52 Proprietary infrastructure around this</div>
      <p class="lead">Would organize the underlying platform into eight shared engines.</p>
      <div class="core-banner"><strong><span>STRYDESMADE</span> CORE</strong><small>Enterprise intelligence infrastructure</small></div>
      <div class="engine-list">
        ${[
          ['01','Data Engine','Ingestion, normalization, validation'],
          ['02','Diagnostic Engine','Opportunity and anomaly detection'],
          ['03','Economic Engine','Financial impact and optimization'],
          ['04','Knowledge Engine','Governed retrieval and organizational context'],
          ['05','Decision Engine','Prioritization and recommended actions'],
          ['06','Execution Engine','Agent orchestration and controlled workflows'],
          ['07','Attribution Engine','Economic outcome measurement'],
          ['08','Adaptive Engine','Evidence-based continuous improvement']
        ].map(([n,title,sub]) => `<div class="engine"><b>${n}</b><div><strong>${title}</strong><small>${sub}</small></div></div>`).join('')}
      </div>
      <div class="governance"><strong>Universal governance layer</strong></div>
    </article>
  `,
  products: () => `
    <article class="card products-card">
      <div class="slide-tools">
        <button class="floating-menu" aria-label="Menu">${icons.menu}</button>
        <button class="floating-controls" aria-label="Audio controls">${icons.voice}${icons.dots}</button>
      </div>
      <div class="product-grid">
        ${[
          ['PipelineIQ','Sales, quotes, pipeline and revenue recovery',icons.trend,'blue'],
          ['Strydes EI','Executive decisions, forecasting and financial intelligence',icons.chart,'blue'],
          ['SupplyIQ','Inventory, procurement and supplier intelligence',icons.cube,'cyan'],
          ['CustomerIQ','Retention, buying patterns and account expansion',icons.users,'blue'],
          ['OpsIQ','Operational efficiency and workflow automation',icons.gear,'blue'],
          ['Strydes Agents','Specialized AI agents executing approved workflows',icons.agent,'blue']
        ].map(([title,body,icon,color]) => `
          <button class="product" data-product="${title}">
            <span class="product-icon ${color}">${icon}</span>
            <strong>${title}</strong>
            <small>${body}</small>
          </button>
        `).join('')}
      </div>
      <div class="shared-core">
        <strong>Shared Strydesmade<br>Intelligence Core</strong>
        <small>Data · Analytics · AI · Rules · Permissions · Execution · Audit</small>
      </div>
    </article>
  `,
  settings: () => `
    <article class="card insight-card">
      <div class="slide-tools">
        <button class="floating-menu" aria-label="Menu">${icons.menu}</button>
        <button class="floating-controls" aria-label="Audio controls">${icons.voice}${icons.dots}</button>
      </div>
      <p class="muted-title">The 4:12 PM 2:24</p>
      <p>The 4:12 PM system flagged 21 decisions for further review rather than proceeding with insufficient evidence.</p>
      <p>Of those, 12 had positive expected economic value in the hidden simulation.</p>
      <div class="value-box">
        <small>Potential value inside unresolved decisions</small>
        <strong>$3,343.71</strong>
        <p>Additional modeled expected gross profit before review costs, assuming the profitable cases could be correctly resolved.</p>
      </div>
      <p>This suggests a valuable new capability for Strydesmade: <mark>active evidence resolution.</mark></p>
      <p>Instead of merely saying it lacks sufficient information, the system could determine what information is missing, identify the most appropriate source, estimate the economic value of obtaining that information and prioritize the investigation.</p>
      <p>That brings us into another technical discipline: <strong>Value of Information (VOI)</strong> — determining whether acquiring additional information is economically worthwhile before making a decision.</p>
      <h2>7. Download the complete benchmark</h2>
    </article>
  `
}

const screen = document.querySelector('#screen')
const dateLabel = document.querySelector('#dateLabel')
const timeLabel = document.querySelector('#timeLabel')

function setView(view) {
  screen.innerHTML = views[view]()
  screen.scrollTop = 0
  document.querySelectorAll('.nav-btn').forEach(btn => btn.classList.toggle('active', btn.dataset.view === view))
  const meta = {
    home: ['December 3','11:52 PM'],
    profile: ['December 3','11:52 PM'],
    products: ['December 3','2:24 PM'],
    settings: ['December 3','4:12 PM']
  }
  dateLabel.textContent = meta[view][0]
  timeLabel.textContent = meta[view][1]
}

screen.addEventListener('click', event => {
  const product = event.target.closest('[data-product]')?.dataset.product
  const routes = { PipelineIQ: 'pipeline', 'Strydes EI': 'executive', SupplyIQ: 'supply', CustomerIQ: 'customer', OpsIQ: 'ops', 'Strydes Agents': 'agents' }
  if (product && routes[product]) location.href = './index.html#' + routes[product]
  if (event.target.closest('.down-btn')) {
    screen.scrollBy({ top: screen.clientHeight * 0.8, behavior: 'smooth' })
  }
})

document.querySelectorAll('.nav-btn').forEach(btn => btn.addEventListener('click', () => setView(btn.dataset.view)))
document.querySelector('.back-btn').addEventListener('click', () => setView('home'))
setView('home')
