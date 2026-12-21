// Builds the website pages: each page body below is wrapped in the shared header and footer.
// Run: node tools/build-pages.js   (writes the .html files next to style.css)
const fs = require('fs'), path = require('path');
const OUT = path.join(__dirname, '..');
const DOMAIN = 'https://www.saarbi.in';

const icon = {
  chart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  lock: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/></svg>',
  users: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><path d="M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.9.7 3.1 2.5 3.5 5.2"/></svg>',
  upload: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M12 16V4M7 9l5-5 5 5M4 20h16"/></svg>',
  rupee: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 4h12M6 9h12M9 4c4 0 6 1.7 6 5s-2.5 5-6 5H6l8 7"/></svg>',
  screen: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4"/></svg>',
  target: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/></svg>',
  cart: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M3 4h2l2.4 11h11L21 8H6.2"/><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/></svg>',
  log: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/></svg>',
  phone: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2z"/></svg>',
  mail: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="M22 6l-10 7L2 6"/></svg>',
  chat: '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.5L3 21l2-5.5A8.4 8.4 0 1 1 21 11.5z"/></svg>'
};
// SaarBI logo: lotus ring (8 petals around an orange centre) inside a circle
const lotus = (bg, fg, ac) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><circle cx="24" cy="24" r="24" fill="${bg}"/><g transform="translate(8.6 8.6) scale(.64)" fill="none" stroke="${fg}" stroke-width="2.6">${[0,45,90,135,180,225,270,315].map(r => `<ellipse cx="24" cy="14" rx="5.2" ry="10" transform="rotate(${r} 24 24)"/>`).join('')}<circle cx="24" cy="24" r="3.8" fill="${ac}" stroke="none"/></g></svg>`;
const markSvg = lotus('#ffffff', '#14532d', '#ea580c').replace('<svg ', '<svg width="36" height="36" aria-hidden="true" ');

const NAV = [['index.html', 'Home'], ['features.html', 'Features'], ['pricing.html', 'Pricing'], ['about.html', 'About'], ['contact.html', 'Contact']];

function page({ file, title, desc, body }) {
  const nav = NAV.map(([h, t]) => `<a href="${h}"${h === file ? ' aria-current="page"' : ''}>${t}</a>`).join('');
  const url = DOMAIN + '/' + (file === 'index.html' ? '' : file.replace('.html', ''));
  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:type" content="website">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${DOMAIN}/img/share.jpg">
<meta name="theme-color" content="#14532d">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/favicon.ico" sizes="48x48">
<link rel="icon" href="img/icon-96.png" type="image/png" sizes="96x96">
<link rel="icon" href="img/icon-192.png" type="image/png" sizes="192x192">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="manifest" href="/site.webmanifest">
<link rel="apple-touch-icon" href="img/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Outfit:wght@500;600&family=Inter:wght@400;500;600&display=swap" rel="stylesheet">
<link rel="stylesheet" href="style.css">
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  <div class="wrap">
    <a class="brand" href="index.html" aria-label="SaarBI home"><span class="mark">${markSvg}</span><span class="word"><b>Saar</b><span>BI</span></span></a>
    <button class="menu" aria-controls="nav" aria-expanded="false">Menu</button>
    <nav class="nav" id="nav" aria-label="Main">${nav}<a class="btn" href="contact.html#book">Book a demo</a></nav>
  </div>
</header>
<main id="main">
${body.trim()}
</main>
<footer>
  <div class="wrap">
    <div class="cols">
      <div>
        <a class="brand" href="index.html"><span class="mark">${markSvg}</span><span class="word"><b>Saar</b><span>BI</span></span></a>
        <p>Your sales, purchase and business numbers as clear dashboards, from the data you already keep. Made in India for Indian businesses.</p>
      </div>
      <div><h4>Product</h4><a href="features.html">Features</a><a href="pricing.html">Pricing</a><a href="demo/" target="_blank" rel="noopener">Live demo</a></div>
      <div><h4>Company</h4><a href="about.html">About</a><a href="contact.html">Contact</a><a href="contact.html#book">Book a demo</a></div>
      <div><h4>Legal</h4><a href="privacy.html">Privacy policy</a><a href="terms.html">Terms of use</a></div>
    </div>
    <div class="legalline"><span>© <span data-year>2026</span> SaarBI. All rights reserved.</span><span>Sample screens use made-up data.</span></div>
  </div>
</footer>
<script src="site.js"></script>
</body>
</html>
`;
}

const SIZES = { 'roles.jpg': [1500, 660] };
const shot = (img, label, alt) => { const [w, h] = SIZES[img] || [1875, 1140]; return `<div class="shot"><div class="bar"><i></i><i></i><i></i><span>${label}</span></div><img src="img/${img}" alt="${alt}" width="${w}" height="${h}"${img === 'overview.jpg' ? '' : ' loading="lazy"'}></div>`; };
const cta = `
<section class="band center">
  <div class="wrap">
    <h2>See your own numbers in SaarBI</h2>
    <p class="lead" style="margin:0 auto">Book a free 30 minute demo. Share a sample of your sales, purchase or accounts data and we will show it to you as dashboards.</p>
    <div class="btns" style="justify-content:center"><a class="btn" href="contact.html#book">Book a free demo</a><a class="btn ghost" href="demo/" target="_blank" rel="noopener">Try the live demo</a></div>
  </div>
</section>`;

const pages = [];

// ---------------- HOME ----------------
pages.push({ file: 'index.html', title: 'SaarBI: Business dashboards for Indian companies', desc: 'SaarBI turns your sales, purchase and finance data from Tally, Busy, SQL databases, Excel and Google Sheets into clear dashboards. Every employee sees only the numbers they are allowed to see.', body: `
<section class="hero">
  <div class="wrap grid">
    <div>
      <span class="eyebrow">Right Data. Right People. Better Decisions.</span>
      <h1>Your whole business, <em>in one clear summary</em></h1>
      <p class="lead">Turn your sales, purchase, and financial data into unified, real-time dashboards with role-based access.</p>
      <p class="lead">Business owners get a complete overview of business performance, purchase managers track procurement, salespeople monitor their individual performance, and finance teams manage P&amp;L, GST, ITR, and other key financial insights.</p>
      <div class="btns"><a class="btn" href="contact.html#book">Book a free demo</a><a class="btn ghost" href="demo/" target="_blank" rel="noopener">Try the live demo</a></div>
      <ul class="points"><li>No software to install</li><li>Works with Tally, Busy, databases and Excel</li><li>Amounts in lakh and crore</li></ul>
    </div>
    ${shot('overview.jpg', 'Sales Dashboard · Overview', 'SaarBI sales overview: sales this year, invoices, clients billed, monthly sales and year on year charts')}
  </div>
</section>

<section class="after-hero">
  <div class="wrap center">
    <span class="eyebrow">Why SaarBI</span>
    <h2>Stop waiting for reports. Just open the dashboard.</h2>
    <p class="lead">Most companies still build sales, purchase and finance reports by hand in Excel every month. SaarBI does it for you, the same way every time, and keeps it up to date.</p>
  </div>
  <div class="wrap cards">
    <div class="card"><div class="ico">${icon.chart}</div><h3>Ready-made reports</h3><p>Sales by zone, salesperson, client and product. Targets against achieved. Purchases by supplier. Profit and loss, GST, tax and cash.</p></div>
    <div class="card"><div class="ico">${icon.lock}</div><h3>Everyone sees only their part</h3><p>Give each employee a login. Rahul sees only Rahul's sales. The East zone manager sees only East. You see everything.</p></div>
    <div class="card"><div class="ico">${icon.upload}</div><h3>From the data you already have</h3><p>Connect directly to Tally, Busy or your database server, or use Excel and Google Sheets. No need to change how your team works today.</p></div>
    <div class="card"><div class="ico">${icon.rupee}</div><h3>Built for Indian business</h3><p>Lakh and crore, April to March financial years, GST amounts, and the way Indian sales teams are set up.</p></div>
  </div>
</section>

<section class="alt">
  <div class="wrap center">
    <span class="eyebrow">How it works</span>
    <h2>Up and running in a day</h2>
  </div>
  <div class="wrap steps">
    <div class="step"><h3>Share your data</h3><p class="mute">We connect to your Tally, Busy or database, or you upload Excel or link a Google Sheet.</p></div>
    <div class="step"><h3>We set up your dashboards</h3><p class="mute">We match your columns and set up the reports your business needs.</p></div>
    <div class="step"><h3>Add your team</h3><p class="mute">Create logins for your employees and choose what each person can see.</p></div>
    <div class="step"><h3>Decide faster</h3><p class="mute">Open SaarBI on any laptop or smartphone and see where your business stands today: sales, purchase and finance, each person seeing their own part.</p></div>
  </div>
</section>

<section>
  <div class="wrap split">
    <div class="txt">
      <span class="eyebrow">Sales</span>
      <h2>Know which zone, salesperson and client is growing</h2>
      <p class="mute">Ten ready pages of sales reports, from the overview down to each product. Filter by year, zone or salesperson in one click.</p>
      <ul class="ticks"><li>Zone and segment wise sales, year on year</li><li>Monthly targets against achieved for every salesperson</li><li>New clients, lost clients, top cities</li></ul>
      <p style="margin-top:20px"><a href="features.html">See all features →</a></p>
    </div>
    ${shot('zones.jpg', 'Sales Dashboard · Zones', 'Sales by zone, year on year, and monthly sales by zone')}
  </div>
</section>

<section class="alt">
  <div class="wrap split rev">
    <div class="txt">
      <span class="eyebrow">Finance</span>
      <h2>Profit, GST, tax and cash, without waiting for month end</h2>
      <p class="mute">Your finance team sees profit and loss, expenses, GST, income tax and TDS, cash and bank, and what is due to collect and pay, all in one place.</p>
      <ul class="ticks"><li>Profit and loss by month, against last year</li><li>GST on sales against input credit, like GSTR-3B</li><li>Overdue amounts from customers and bills to pay</li><li>A branch accountant can see only their own branch</li></ul>
    </div>
    ${shot('finance.jpg', 'Finance Dashboard · Overview', 'Finance overview with sales, gross profit, profit before tax, cash and bank, amounts to collect and pay, and monthly charts')}
  </div>
</section>

<section class="tint">
  <div class="wrap split">
    <div class="txt">
      <span class="eyebrow">Access control</span>
      <h2>Your data stays private, even inside your company</h2>
      <p class="mute">Each company's data is kept completely separate. Inside your company, you decide who sees which dashboard and which entries.</p>
      <ul class="ticks"><li>Separate login and password for every employee</li><li>Roles like "North sales team" or "Buyer, raw material only"</li><li>Change or remove access any time, it applies at once</li><li>Activity log of who did what</li></ul>
    </div>
    ${shot('roles.jpg', 'Roles and access', 'Roles and access screen with Purchase team and Sales team roles')}
  </div>
</section>

<section>
  <div class="wrap center">
    <span class="eyebrow">Your data sources</span>
    <h2>Works with what you use today</h2>
    <p class="lead">SaarBI connects directly to your accounting software and database server, so your dashboards show the latest data without anyone exporting files.</p>
    <h3 style="margin-top:28px">Accounting and billing software</h3>
    <div class="chips" style="justify-content:center"><span class="chip">Tally Prime</span><span class="chip">Tally ERP 9</span><span class="chip">Busy</span><span class="chip">Marg ERP</span><span class="chip">Zoho Books</span><span class="chip">SAP Business One</span><span class="chip">Other ERP and billing software</span></div>
    <h3 style="margin-top:28px">Database servers</h3>
    <div class="chips" style="justify-content:center"><span class="chip">Microsoft SQL Server</span><span class="chip">MySQL</span><span class="chip">PostgreSQL</span><span class="chip">Oracle</span><span class="chip">MariaDB</span></div>
    <h3 style="margin-top:28px">Files and sheets</h3>
    <div class="chips" style="justify-content:center"><span class="chip">Excel (.xlsx)</span><span class="chip">CSV files</span><span class="chip">Google Sheets</span></div>
  </div>
</section>

<section class="alt">
  <div class="wrap center"><h2>Common questions</h2></div>
  <div class="wrap faq">
    <details><summary>Do I need to install anything?</summary><p>No. SaarBI works in your web browser. You and your team just log in.</p></details>
    <details><summary>Can my salespeople see each other's numbers?</summary><p>Only if you allow it. You decide, person by person, which dashboards and which entries they can see.</p></details>
    <details><summary>We use Tally. Can SaarBI read our data?</summary><p>Yes. SaarBI connects directly to Tally Prime and Tally ERP 9 (and to Busy) and reads your vouchers and registers, so your dashboards stay up to date by themselves. You can also export to Excel and upload if you prefer.</p></details>
    <details><summary>Our data is in our own software or database. Can you connect?</summary><p>Yes. We connect to database servers like Microsoft SQL Server, MySQL, PostgreSQL and Oracle with a read-only login, so SaarBI can only read your data and never change it.</p></details>
    <details><summary>Can you make a report that is special to my business?</summary><p>Yes. Tell us what you look at today and we can set up dashboards to match.</p></details>
    <details><summary>How much does it cost?</summary><p>It depends on how many people use it and which reports you need. <a href="pricing.html">See plans</a> or book a demo for a quote.</p></details>
  </div>
</section>
${cta}` });

// ---------------- FEATURES ----------------
pages.push({ file: 'features.html', title: 'Features: SaarBI sales, purchase, finance and access control dashboards', desc: 'Ready-made sales, purchase and finance dashboards, employee logins with role based access, Excel and Google Sheets data, and custom reports for your business.', body: `
<section class="hero" style="padding-bottom:72px">
  <div class="wrap">
    <span class="eyebrow">Features</span>
    <h1>Everything you need to see your business clearly</h1>
    <p class="lead">Ready-made dashboards for sales, purchase and finance, logins for your whole team, and full control over who sees what.</p>
    <div class="btns"><a class="btn" href="contact.html#book">Book a free demo</a><a class="btn ghost" href="demo/" target="_blank" rel="noopener">Try the live demo</a></div>
  </div>
</section>

<section>
  <div class="wrap split">
    <div class="txt">
      <span class="eyebrow">Sales dashboard</span>
      <h2>Ten pages of sales reports, ready on day one</h2>
      <ul class="ticks">
        <li><b>Overview:</b> sales, invoices, clients billed and average invoice, against last year</li>
        <li><b>Zones and segments:</b> dealer, distributor, online and more</li>
        <li><b>Salespeople:</b> who is ahead and who needs help</li>
        <li><b>Clients:</b> top clients, new clients, new against existing</li>
        <li><b>Locations:</b> sales by state and city</li>
        <li><b>Products:</b> item wise and brand wise sales</li>
      </ul>
    </div>
    ${shot('overview.jpg', 'Sales Dashboard · Overview', 'Sales overview with headline numbers and monthly chart')}
  </div>
</section>

<section class="alt">
  <div class="wrap split rev">
    <div class="txt">
      <span class="eyebrow">Targets</span>
      <h2>Targets against achieved, for every salesperson</h2>
      <p class="mute">Load monthly targets once. SaarBI shows who has hit their target this month and how far ahead or behind each person is for the year.</p>
    </div>
    ${shot('targets.jpg', 'Sales Dashboard · Targets', 'Monthly target against achieved for each salesperson and year so far table')}
  </div>
</section>

<section>
  <div class="wrap split">
    <div class="txt">
      <span class="eyebrow">Purchase dashboard</span>
      <h2>Know what you buy, from whom, and at what price</h2>
      <ul class="ticks"><li>Purchases and GST paid, against last year</li><li>Spend by item group, supplier and item</li><li>Price trends for each item</li><li>Buyers can be limited to their own item groups</li></ul>
    </div>
    ${shot('purchase.jpg', 'Purchase Dashboard · Overview', 'Purchase overview with GST paid, bills, suppliers, monthly purchases and item groups')}
  </div>
</section>

<section class="tint">
  <div class="wrap split rev">
    <div class="txt">
      <span class="eyebrow">Finance dashboard</span>
      <h2>Seven pages for your finance team</h2>
      <ul class="ticks">
        <li><b>Overview:</b> sales, profit, cash, dues and taxes at a glance</li>
        <li><b>Profit and loss:</b> income, costs and profit, line by line, against last year</li>
        <li><b>Expenses:</b> what the company spends on, month by month</li>
        <li><b>GST:</b> GST on sales, input credit and cash paid, like GSTR-3B</li>
        <li><b>Income tax and TDS:</b> estimated tax, advance tax instalments, TDS cut and deposited</li>
        <li><b>Cash and bank:</b> money in and out, and the balance in each account</li>
        <li><b>To collect and pay:</b> overdue customers and bills due</li>
      </ul>
    </div>
    ${shot('gst.jpg', 'Finance Dashboard · GST', 'GST page with GST on sales, input credit, GST paid in cash and amount due')}
  </div>
</section>

<section class="alt">
  <div class="wrap center"><span class="eyebrow">For the whole company</span><h2>Built for owners, managers and teams</h2></div>
  <div class="wrap cards">
    <div class="card"><div class="ico">${icon.users}</div><h3>Employee logins</h3><p>Every employee gets their own login and password. Forgot password? Reset it with an OTP on their mobile.</p></div>
    <div class="card"><div class="ico">${icon.lock}</div><h3>Roles and access</h3><p>Choose which dashboards a role sees, and which entries inside them, like one zone, one segment or one salesperson.</p></div>
    <div class="card"><div class="ico">${icon.log}</div><h3>Activity log</h3><p>See who logged in, who uploaded data and who changed access.</p></div>
    <div class="card"><div class="ico">${icon.upload}</div><h3>Direct data connections</h3><p>Connect Tally, Busy, your ERP or database server (SQL Server, MySQL, PostgreSQL, Oracle), or upload Excel and Google Sheets. SaarBI shows the date of the latest data.</p></div>
    <div class="card"><div class="ico">${icon.screen}</div><h3>Full screen for meetings</h3><p>Open any chart full screen for your monthly review. Switch any chart to a table in one click.</p></div>
    <div class="card"><div class="ico">${icon.target}</div><h3>Reports made for you</h3><p>Need a report that is special to your business? We set up dashboards for your company's own needs.</p></div>
  </div>
</section>
${cta}` });

// ---------------- PRICING ----------------
const ticks = a => '<ul class="ticks">' + a.map(x => `<li>${x}</li>`).join('') + '</ul>';
pages.push({ file: 'pricing.html', title: 'Pricing: SaarBI plans', desc: 'Simple monthly or yearly SaarBI plans based on the number of users and reports you need. Book a free demo for a quote.', body: `
<section class="hero" style="padding-bottom:40px">
  <div class="wrap center">
    <span class="eyebrow">Pricing</span>
    <h1>Simple plans that grow with you</h1>
    <p class="lead">Pay for the people who use SaarBI and the reports you need. Every plan starts with a free demo on your own data.</p>
  </div>
</section>
<section style="padding-top:24px">
  <div class="wrap plans">
    <div class="plan"><h3>Starter</h3><p class="mute">For small teams starting with one report.</p><div class="price">Price on request</div><p class="small mute">Monthly or yearly</p>
      ${ticks(['Up to 5 logins', 'One dashboard: Sales, Purchase or Finance', 'Excel and CSV upload', 'Email support'])}<a class="btn ghost" href="contact.html#book">Get a quote</a></div>
    <div class="plan pop"><h3>Business</h3><p class="mute">For growing companies with sales teams.</p><div class="price">Price on request</div><p class="small mute">Monthly or yearly</p>
      ${ticks(['Up to 25 logins', 'Sales, Purchase and Finance dashboards', 'Tally, Busy, Excel and Google Sheets', 'Roles and access for each employee', 'Targets and activity log', 'Phone and WhatsApp support'])}<a class="btn" href="contact.html#book">Book a demo</a></div>
    <div class="plan"><h3>Enterprise</h3><p class="mute">For larger companies with special needs.</p><div class="price">Custom</div><p class="small mute">Yearly</p>
      ${ticks(['Unlimited logins', 'Reports made for your business', 'Direct Tally, Busy and database link', 'Help with setting up your data', 'Priority support'])}<a class="btn ghost" href="contact.html#book">Talk to us</a></div>
  </div>
  <div class="wrap"><p class="center mute small" style="margin-top:28px">Need more logins? Add extra users to any plan.</p></div>
</section>
<section class="alt">
  <div class="wrap center"><h2>Pricing questions</h2></div>
  <div class="wrap faq">
    <details><summary>Is there a free trial?</summary><p>We start with a free demo on a sample of your own data, so you can see exactly what you will get before you decide.</p></details>
    <details><summary>Can I add more users later?</summary><p>Yes. Add or remove users at any time as your team changes.</p></details>
    <details><summary>Do you charge for setting up?</summary><p>Standard dashboards are set up as part of your plan. Reports made specially for your business are quoted separately.</p></details>
  </div>
</section>
${cta}` });

// ---------------- ABOUT ----------------
pages.push({ file: 'about.html', title: 'About SaarBI', desc: 'SaarBI is a business dashboard product made in India, for Indian companies that want clear numbers without manual reports.', body: `
<section class="hero" style="padding-bottom:72px">
  <div class="wrap">
    <span class="eyebrow">About us</span>
    <h1>Saar means summary</h1>
    <p class="lead">SaarBI gives business owners and their teams a clear summary of the numbers that matter, without waiting for someone to make a report in Excel.</p>
  </div>
</section>
<section>
  <div class="wrap split">
    <div class="txt">
      <h2>Why we built SaarBI</h2>
      <p class="mute">In most Indian companies, the sales and purchase data already exists in Tally, Busy or Excel. But turning it into a useful report takes hours every month, and the report is old by the time it is ready.</p>
      <p class="mute">Big BI tools are made for data experts and cost a lot. We wanted something a business owner and a salesperson can open and understand in a minute, priced for Indian companies.</p>
    </div>
    <div class="cards" style="margin-top:0;grid-template-columns:1fr">
      <div class="card"><h3>Simple first</h3><p class="mute">Plain words, lakh and crore, and only the charts that help you decide.</p></div>
      <div class="card"><h3>Your data is yours</h3><p class="mute">Each company's data is kept separate, and you control who sees what.</p></div>
      <div class="card"><h3>Made for India</h3><p class="mute">Built around Indian financial years, GST and the software Indian businesses use.</p></div>
    </div>
  </div>
</section>
${cta}` });

// ---------------- CONTACT ----------------
pages.push({ file: 'contact.html', title: 'Contact SaarBI and book a demo', desc: 'Book a free SaarBI demo or contact us. Tell us about your business and we will call you to fix a time.', body: `
<section class="hero" style="padding-bottom:88px">
  <div class="wrap split" style="align-items:start">
    <div class="txt">
      <span class="eyebrow">Contact</span>
      <h1 id="book">Book a free demo</h1>
      <p class="lead">Tell us a little about your business. We will call you to fix a time, and show you SaarBI on data like yours.</p>
      <ul class="ticks"><li>30 minutes, online or in person</li><li>No payment, no commitment</li><li>Bring a sample of your sales register if you like</li></ul>
      <ul class="contact-list">
        <li data-contact-row><span class="ico">${icon.phone}</span><div><b>Call us</b><br><a data-contact="phone" href="#"></a></div></li>
        <li data-contact-row><span class="ico">${icon.chat}</span><div><b>WhatsApp</b><br><a data-contact="whatsapp" href="#" target="_blank" rel="noopener">Chat with us</a></div></li>
        <li data-contact-row><span class="ico">${icon.mail}</span><div><b>Email</b><br><a data-contact="email" href="#"></a></div></li>
      </ul>
    </div>
    <form class="form" id="demo-form">
      <div class="row">
        <div><label for="f-name">Your name</label><input id="f-name" name="name" required autocomplete="name"></div>
        <div><label for="f-company">Company name</label><input id="f-company" name="company" required autocomplete="organization"></div>
      </div>
      <div class="row">
        <div><label for="f-phone">Mobile number</label><input id="f-phone" name="phone" type="tel" required autocomplete="tel" inputmode="tel"></div>
        <div><label for="f-email">Email <span class="opt">(optional)</span></label><input id="f-email" name="email" type="email" autocomplete="email"></div>
      </div>
      <div class="row">
        <div><label for="f-city">City <span class="opt">(optional)</span></label><input id="f-city" name="city" autocomplete="address-level2"></div>
        <div><label for="f-software">Accounting software</label><select id="f-software" name="software"><option value="">Choose one</option><option>Tally ERP 9 / Prime</option><option>Busy</option><option>Excel only</option><option>Google Sheets</option><option>Other ERP or billing software</option></select></div>
      </div>
      <div><label for="f-users">How many people need dashboards?</label><select id="f-users" name="users"><option value="">Choose one</option><option>1 to 5</option><option>6 to 25</option><option>26 to 100</option><option>More than 100</option></select></div>
      <div><label for="f-message">What would you like to see? <span class="opt">(optional)</span></label><textarea id="f-message" name="message" placeholder="For example: sales by salesperson against target, purchase by supplier"></textarea></div>
      <div class="hp" aria-hidden="true"><label for="f-website">Leave empty</label><input id="f-website" name="website" tabindex="-1" autocomplete="off"></div>
      <p class="small mute" style="margin:0">We use these details only to contact you about SaarBI. See our <a href="privacy.html">privacy policy</a>.</p>
      <button class="btn" type="submit">Request a demo</button>
      <div id="form-msg" tabindex="-1" role="status" hidden></div>
    </form>
  </div>
</section>` });

// ---------------- PRIVACY ----------------
pages.push({ file: 'privacy.html', title: 'Privacy policy: SaarBI', desc: 'How SaarBI handles the personal details you share on this website.', body: `
<section><div class="wrap legal">
  <h1>Privacy policy</h1>
  <p class="mute">Last updated: 20 December 2026</p>
  <p>This policy explains what personal details we collect on the SaarBI website (saarbi.in), why we collect them and what we do with them. It covers this website only. Use of the SaarBI app by our customers is covered by the agreement we sign with each customer.</p>
  <h2>What we collect</h2>
  <ul><li>Details you type into the "Book a demo" form: your name, company name, mobile number, and if you choose to give them, your email, city, the software you use, team size and your message.</li><li>Details you share when you call, WhatsApp or email us.</li></ul>
  <p>We do not use advertising or tracking cookies on this website.</p>
  <h2>Why we use it</h2>
  <p>Only to reply to you, arrange and give the demo you asked for, and send you information about SaarBI that you asked for. We do not sell or rent your details to anyone.</p>
  <h2>Who else handles it</h2>
  <p>The website is hosted on GitHub Pages and uses Google Fonts, which see basic technical details such as your IP address when the page loads. If you contact us on WhatsApp or by email, those services carry your message. We may use a form service to deliver demo requests to us.</p>
  <h2>How long we keep it</h2>
  <p>We keep enquiry details for as long as we are in touch about SaarBI, and delete them within 12 months after the last contact unless you become a customer.</p>
  <h2>Your rights</h2>
  <p>Under India's Digital Personal Data Protection Act, 2023 you can ask us to show, correct or delete the personal details we hold about you, and withdraw your consent at any time. Write to us using the details on our <a href="contact.html">contact page</a> and we will reply within 30 days.</p>
  <h2>Changes</h2>
  <p>If we change this policy, we will update it on this page with a new date.</p>
</div></section>` });

// ---------------- TERMS ----------------
pages.push({ file: 'terms.html', title: 'Terms of use: SaarBI', desc: 'Terms for using the SaarBI website and live demo.', body: `
<section><div class="wrap legal">
  <h1>Terms of use</h1>
  <p class="mute">Last updated: 20 December 2026</p>
  <p>These terms cover your use of the SaarBI website (saarbi.in) and the live demo on it. Use of the SaarBI app by customers is covered by a separate agreement signed with each customer.</p>
  <h2>The website and demo</h2>
  <ul><li>The website gives general information about SaarBI. Features, plans and screens may change as the product grows.</li><li>The live demo uses only made-up companies, people and figures. It runs in your browser, and anything you enter in it stays on your device.</li><li>Nothing on this website is an offer of sale. Plans and prices are confirmed only in a written quote or agreement.</li></ul>
  <h2>Fair use</h2>
  <p>Please do not try to break, overload or copy the website or the demo, or use them for anything unlawful.</p>
  <h2>Our content</h2>
  <p>The SaarBI name, logo, text, screens and code on this website belong to us. You may share links to the website, but please do not copy its content without asking.</p>
  <h2>No warranty</h2>
  <p>The website and demo are provided "as is". We try to keep them accurate and available, but cannot promise they will always be error free or online. To the extent the law allows, we are not responsible for any loss from using this website.</p>
  <h2>Law</h2>
  <p>These terms are governed by the laws of India.</p>
  <h2>Questions</h2>
  <p>Reach us using the details on our <a href="contact.html">contact page</a>.</p>
</div></section>` });

// Clean addresses: link to /features instead of features.html (GitHub Pages serves both).
const clean = html => html.replace(/href="([a-z0-9-]+)\.html(#[a-z0-9-]+)?"/g, (m, f, h) => `href="/${f === 'index' ? '' : f}${h || ''}"`)
  .replace(/(href|src)="(style\.css|site\.js|favicon\.svg|img\/|demo\/)/g, '$1="/$2');
for (const p of pages) fs.writeFileSync(path.join(OUT, p.file), clean(page(p)));
fs.writeFileSync(path.join(OUT, '404.html'), clean(page({ file: '404.html', title: 'Page not found: SaarBI', desc: 'Page not found', body: `<section class="center"><div class="wrap"><h1>Page not found</h1><p class="lead">This page does not exist. It may have moved.</p><div class="btns" style="justify-content:center"><a class="btn" href="/">Go to the home page</a></div></div></section>` })));
fs.writeFileSync(path.join(OUT, 'favicon.svg'), lotus('#14532d', '#ffffff', '#fb923c'));
fs.writeFileSync(path.join(OUT, 'img', 'logo.svg'), lotus('#14532d', '#ffffff', '#fb923c'));
fs.writeFileSync(path.join(OUT, 'robots.txt'), `User-agent: *\nAllow: /\nDisallow: /demo/\nSitemap: ${DOMAIN}/sitemap.xml\n`);
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` + pages.map(p => `  <url><loc>${DOMAIN}/${p.file === 'index.html' ? '' : p.file.replace('.html', '')}</loc></url>`).join('\n') + `\n</urlset>\n`);
console.log('built', pages.length, 'pages');
