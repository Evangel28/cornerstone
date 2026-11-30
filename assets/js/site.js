// Shared header, footer, live countdown, mobile menu and modal behavior.
(function () {
  const IMG = "assets/img/";
  const PUSHPAY = "https://pushpay.com/g/cornerstoneonline?src=hpp";
  const page = document.body.dataset.page || "";

  const header = `
  <div class="livebar"><div class="container">
    <span>Watch live in: <span class="count" id="countdown">--</span></span>
    <a href="live.html">Click to watch live now &rarr;</a>
  </div></div>
  <header class="site-header"><div class="container">
    <a class="logo" href="index.html" aria-label="Cornerstone Church home">
      <img src="${IMG}cs_logo.svg" alt="" onerror="this.style.display='none'">
      <span>Cornerstone</span>
    </a>
    <button class="menu-toggle" aria-label="Open menu" aria-expanded="false">&#9776;</button>
    <nav class="nav" aria-label="Main">
      <div class="item"><a href="adults.html" class="${["adults","kids"].includes(page) ? "active" : ""}">Get Connected</a>
        <div class="dropdown">
          <a href="iam-new.html">Next Steps</a>
          <a href="https://my.cornerstoneaz.com/care">Care</a>
          <a href="adults.html">Adults</a>
          <a href="kids.html">Kids</a>
          <a href="https://cornerstoneaz.com/students">Students</a>
          <a href="https://cornerstoneaz.com/groups">Groups</a>
          <a href="https://cornerstoneaz.com/adults/groups/the-mine">The Mine</a>
        </div></div>
      <div class="item"><a href="about.html" class="${page === "about" ? "active" : ""}">About Us</a>
        <div class="dropdown">
          <a href="iam-new.html#times">Times &amp; Location</a>
          <a href="about.html">Purpose &amp; Beliefs</a>
          <a href="about.html#history">Our History</a>
          <a href="about.html#team">Leadership Team</a>
        </div></div>
      <div class="item"><a href="index.html#series">Watch</a>
        <div class="dropdown">
          <a href="index.html#series">Current Series</a>
          <a href="live.html">Watch Live</a>
          <a href="https://cornerstoneaz.com/archive">Message Archive</a>
        </div></div>
      <div class="item"><a href="adults.html#events">Events</a></div>
      <div class="item"><a href="give.html" class="${page === "give" ? "active" : ""}">Give</a>
        <div class="dropdown">
          <a href="${PUSHPAY}">Give Now</a>
          <a href="give.html">Giving at Cornerstone</a>
        </div></div>
      <div class="item"><a href="contact.html" class="${page === "contact" ? "active" : ""}">Contact</a></div>
      <a class="btn" href="iam-new.html#times">Visit Us</a>
    </nav>
  </div></header>`;

  const icon = {
    fb: '<svg viewBox="0 0 24 24"><path d="M14 8V6c0-.9.6-1 1-1h2V2h-3c-3 0-4 2-4 4v2H8v3h2v11h4V11h3l.5-3H14z"/></svg>',
    ig: '<svg viewBox="0 0 24 24"><path d="M12 7a5 5 0 100 10 5 5 0 000-10zm0 8a3 3 0 110-6 3 3 0 010 6zm5.5-9.5a1.2 1.2 0 100 2.4 1.2 1.2 0 000-2.4zM12 2c-2.7 0-3 0-4.1.1C4.3 2.3 2.3 4.3 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.6 2.2 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.6-.2 5.6-2.2 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.6-2.2-5.6-5.8-5.8C15 2 14.7 2 12 2z"/></svg>',
    yt: '<svg viewBox="0 0 24 24"><path d="M23 7.2a3 3 0 00-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 001 7.2 31 31 0 00.5 12 31 31 0 001 16.8a3 3 0 002.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 002.1-2.1c.4-1.6.5-4.8.5-4.8s0-3.2-.5-4.8zM9.8 15V9l5.7 3-5.7 3z"/></svg>'
  };

  const footer = `
  <footer class="site-footer"><div class="container">
    <div class="cols">
      <div>
        <span class="logo"><span style="color:#fff">Cornerstone</span></span>
        <p class="tag">Real Answers to Life, True to God&rsquo;s Word.</p>
        <div class="social">
          <a href="https://www.facebook.com/CornerstoneChandler" aria-label="Facebook">${icon.fb}</a>
          <a href="https://www.instagram.com/cornerstoneonline/" aria-label="Instagram">${icon.ig}</a>
          <a href="https://www.youtube.com/channel/UCP6JAkqxIS_T1qWtbneYINw" aria-label="YouTube">${icon.yt}</a>
        </div>
        <p style="margin-top:18px"><a href="https://my.cornerstoneaz.com/OnlineConnect">Connect with CS &rarr;</a></p>
      </div>
      <div><h4>Visit Us</h4><ul>
        <li><a href="iam-new.html#times">I&rsquo;m New</a></li>
        <li><a href="about.html">Who We Are</a></li>
        <li><a href="iam-new.html#expect">What to Expect</a></li>
      </ul></div>
      <div><h4>New Here</h4><ul>
        <li><a href="about.html">Purpose &amp; Beliefs</a></li>
        <li><a href="kids.html">Kids</a></li>
        <li><a href="adults.html">Adults</a></li>
        <li><a href="https://my.cornerstoneaz.com/campus">Serve</a></li>
      </ul></div>
      <div><h4>Media</h4><ul>
        <li><a href="index.html#series">Current Series</a></li>
        <li><a href="live.html">Watch Live</a></li>
        <li><a href="https://cornerstoneaz.com/archive">Archive</a></li>
      </ul></div>
      <div><h4>More</h4><ul>
        <li><a href="contact.html">Contact Us</a></li>
        <li><a href="give.html">Give</a></li>
        <li><a href="https://cornerstoneaz.com/jobs">Careers</a></li>
        <li><a href="https://cornerstoneaz.com/intern">Internships</a></li>
      </ul></div>
    </div>
    <div class="footer-bottom">
      <span>Copyright &copy; ${new Date().getFullYear()} Cornerstone Church</span>
      <span>1595 S Alma School Rd, Chandler, AZ 85286 &middot; 480.726.8000</span>
    </div>
  </div></footer>`;

  document.body.insertAdjacentHTML("afterbegin", header);
  document.body.insertAdjacentHTML("beforeend", footer);

  // Mobile menu
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav");
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open);
    toggle.innerHTML = open ? "&times;" : "&#9776;";
  });

  // Countdown to next Sunday stream (9:00 AM or 10:35 AM, Arizona time = UTC-7, no DST)
  const el = document.getElementById("countdown");
  function nextStream() {
    const now = new Date();
    const az = new Date(now.getTime() - 7 * 3600e3); // AZ wall clock in UTC fields
    for (let d = 0; d < 8; d++) {
      const day = new Date(Date.UTC(az.getUTCFullYear(), az.getUTCMonth(), az.getUTCDate() + d));
      if (day.getUTCDay() !== 0) continue;
      for (const [h, m] of [[9, 0], [10, 35]]) {
        const t = Date.UTC(day.getUTCFullYear(), day.getUTCMonth(), day.getUTCDate(), h + 7, m);
        if (t > now.getTime()) return t;
      }
    }
  }
  function tick() {
    const ms = nextStream() - Date.now();
    const d = Math.floor(ms / 864e5), h = Math.floor(ms / 36e5) % 24, m = Math.floor(ms / 6e4) % 60, s = Math.floor(ms / 1e3) % 60;
    const p = n => String(n).padStart(2, "0");
    el.textContent = `${d}d ${p(h)}h ${p(m)}m ${p(s)}s`;
  }
  tick(); setInterval(tick, 1000);

  // Modal (homepage Christmas popup), shown once per browser session
  const modal = document.getElementById("promo");
  if (modal) {
    let seen = false;
    try { seen = sessionStorage.getItem("promoSeen"); } catch (e) {}
    if (!seen) setTimeout(() => modal.classList.add("open"), 900);
    const close = () => { modal.classList.remove("open"); try { sessionStorage.setItem("promoSeen", 1); } catch (e) {} };
    modal.querySelector(".close").addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  }

  // Tithe calculator (give page)
  const calc = document.getElementById("tithe-form");
  if (calc) {
    calc.addEventListener("submit", e => {
      e.preventDefault();
      const amt = parseFloat(calc.querySelector("#gross").value.replace(/[^0-9.]/g, ""));
      const out = document.getElementById("tithe-result");
      out.textContent = isNaN(amt) ? "Enter a paycheck amount." :
        `Your tithe: ${(amt * 0.1).toLocaleString("en-US", { style: "currency", currency: "USD" })}`;
    });
  }

  // Contact form (static demo)
  const cf = document.getElementById("contact-form");
  if (cf) {
    cf.addEventListener("submit", e => {
      e.preventDefault();
      cf.innerHTML = '<h3>Thanks for reaching out!</h3><p>Someone from our team will be in touch soon.</p>';
    });
  }
})();
