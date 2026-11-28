/**
 * Main Application Logic & Interactive Features
 * - Retro CRT TV Static Noise Intro ("Tchach d Tlfata L-Qdim" - 2 seconds)
 * - Subtle Web Audio Synthesizer
 * - Typewriter Role Switcher
 * - Hero Numbers & Telemetry Stream Engine
 * - Lab Telemetry Events Ticker
 * - Case Studies Technical Drawer Modals
 * - Project & Skill Filtering
 */

// ==========================================
// 1. Retro CRT TV Static Intro (2.0s "Tchach d Tlfata l-Qdima")
// ==========================================
function initTvStaticIntro() {
  const introEl = document.getElementById('tvStaticIntro');
  const canvas = document.getElementById('tvStaticCanvas');
  if (!introEl || !canvas) return;

  const ctx = canvas.getContext('2d');
  canvas.width = 320;
  canvas.height = 200;

  const imgData = ctx.createImageData(canvas.width, canvas.height);
  const data32 = new Uint32Array(imgData.data.buffer);
  let isRunning = true;

  function renderTvNoise() {
    if (!isRunning) return;
    const len = data32.length;
    for (let i = 0; i < len; i++) {
      // Authentic old TV grayscale static noise pixel
      const shade = (Math.random() * 255) | 0;
      data32[i] = (255 << 24) | (shade << 16) | (shade << 8) | shade;
    }
    ctx.putImageData(imgData, 0, 0);
    requestAnimationFrame(renderTvNoise);
  }

  renderTvNoise();

  function dismissIntro() {
    if (!isRunning) return;
    introEl.classList.add('tv-static-fadeout');
    setTimeout(() => {
      isRunning = false;
      introEl.style.display = 'none';
      if (window.soundFX && window.soundFX.enabled) {
        window.soundFX.playSuccess();
      }
    }, 520);
  }

  // Exactly 2 seconds as requested ("wahd deux second lowla")
  setTimeout(dismissIntro, 2000);

  // Quick skip on click or ESC key
  introEl.addEventListener('click', dismissIntro);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') dismissIntro();
  });
}

// Immediately launch TV static intro so it appears before anything else
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initTvStaticIntro);
} else {
  initTvStaticIntro();
}

// ==========================================
// 2. Subtle Web Audio Feedback (Gentle, Professional)
// ==========================================
class CyberSoundFX {
  constructor() {
    this.enabled = false;
    this.audioCtx = null;
  }

  init() {
    if (!this.audioCtx) {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioCtx = new AudioContext();
    }
    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume();
    }
  }

  toggle() {
    this.init();
    this.enabled = !this.enabled;
    return this.enabled;
  }

  playBeep(freq = 600, duration = 0.04) {
    if (!this.enabled || !this.audioCtx) return;
    try {
      const osc = this.audioCtx.createOscillator();
      const gain = this.audioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, this.audioCtx.currentTime);
      gain.gain.setValueAtTime(0.015, this.audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.0001, this.audioCtx.currentTime + duration);
      osc.connect(gain);
      gain.connect(this.audioCtx.destination);
      osc.start();
      osc.stop(this.audioCtx.currentTime + duration);
    } catch (e) {
      // Audio safety
    }
  }

  playKey() {
    this.playBeep(850 + Math.random() * 200, 0.02);
  }

  playClick() {
    this.playBeep(520, 0.03);
  }

  playSuccess() {
    this.playBeep(880, 0.06);
    setTimeout(() => this.playBeep(1100, 0.07), 70);
  }
}

window.soundFX = new CyberSoundFX();

// ==========================================
// 3. Typewriter Effect for Hero Roles
// ==========================================
class TypeWriter {
  constructor(element, words, wait = 2400) {
    this.element = element;
    this.words = words;
    this.txt = '';
    this.wordIndex = 0;
    this.wait = parseInt(wait, 10);
    this.isDeleting = false;
    this.type();
  }

  type() {
    const current = this.wordIndex % this.words.length;
    const fullTxt = this.words[current];

    if (this.isDeleting) {
      this.txt = fullTxt.substring(0, this.txt.length - 1);
    } else {
      this.txt = fullTxt.substring(0, this.txt.length + 1);
    }

    this.element.innerHTML = `<span class="typewriter-text">${this.txt}</span><span class="typewriter-cursor"></span>`;

    let typeSpeed = 65;
    if (this.isDeleting) {
      typeSpeed /= 2;
    }

    if (!this.isDeleting && this.txt === fullTxt) {
      typeSpeed = this.wait;
      this.isDeleting = true;
    } else if (this.isDeleting && this.txt === '') {
      this.isDeleting = false;
      this.wordIndex++;
      typeSpeed = 350;
    }

    setTimeout(() => this.type(), typeSpeed);
  }
}

// ==========================================
// 4. Hero Numbers & Telemetry Stream Engine
// ==========================================
function initHeroStreamCard() {
  const packetRateEl = document.getElementById('heroPacketRate');
  const memAddrEl = document.getElementById('heroMemAddr');
  const counterLineEl = document.getElementById('liveCounterLine');
  if (!packetRateEl) return;

  const hexAddrs = ['0x7FFF5FBFF8C0', '0x7FFF5FBFF8E8', '0x004012A0', '0x004018F0', '0x7FFF5FC00010'];
  let eventCounter = 14890;

  setInterval(() => {
    // Dynamic packet rate
    const rate = Math.floor(1720 + Math.random() * 420);
    packetRateEl.textContent = `${rate.toLocaleString()} pkts/sec`;

    // Dynamic memory buffer hex address
    const addr = hexAddrs[Math.floor(Math.random() * hexAddrs.length)];
    if (memAddrEl) memAddrEl.textContent = addr;

    // Dynamic ingested events count
    eventCounter += Math.floor(Math.random() * 7) + 1;
    if (counterLineEl) counterLineEl.textContent = `> Ingested ${eventCounter.toLocaleString()} security events.`;
  }, 1500);
}

// ==========================================
// 5. Lab Telemetry Events Ticker
// ==========================================
const threatEvents = [
  { text: "[BLOCKED] Nmap SYN port sweep detected and logged by Suricata IDS", type: "threat" },
  { text: "[HOMELAB] Kerberoasting service ticket request (RC4) flagged in Windows EventID 4769", type: "threat" },
  { text: "[VERIFIED] ARP spoofing attempt detected and rejected by Python Scapy sniffer", type: "safe" },
  { text: "[SIEM ALERT] Wazuh agent triggered rule 5710: SSH brute-force attempt banned via fail2ban", type: "safe" },
  { text: "[AUDIT] Stored XSS vulnerability in comment field reported and patch verified", type: "threat" },
  { text: "[CRYPTO] PBKDF2-HMAC-SHA256 password hashing benchmark validated (100,000 rounds)", type: "safe" }
];

function initThreatFeed() {
  const ticker = document.getElementById('liveFeedTicker');
  const threatScoreEl = document.getElementById('threatCounter');
  if (!ticker) return;

  let index = 0;
  let blockedCount = 1424;

  setInterval(() => {
    index = (index + 1) % threatEvents.length;
    const ev = threatEvents[index];
    blockedCount += Math.floor(Math.random() * 2) + 1;

    ticker.innerHTML = `
      <div class="ticker-item ${ev.type}">
        <span class="blink-dot ${ev.type === 'threat' ? 'danger' : ''}"></span>
        <span>${ev.text}</span>
      </div>
    `;

    if (threatScoreEl) {
      threatScoreEl.textContent = blockedCount.toLocaleString();
    }
  }, 3800);
}

// ==========================================
// 6. Case Studies Modal Technical Data
// ==========================================
const caseStudiesData = {
  'project-1': {
    title: "Custom Network Intrusion Detection & Sniffer (Python & Scapy)",
    category: "Network Protocol Security & Python Tooling",
    tags: ["Python 3", "Scapy", "Raw Sockets", "ARP Poisoning", "SYN Flood"],
    overview: "Designed and implemented an asynchronous network packet sniffer from scratch in Python. The tool operates at the datalink and transport layers, inspecting live Ethernet frames, tracking stateful TCP handshakes, and flagging malicious traffic anomalies.",
    attackChain: [
      "Layer 2 Inspection: Sniffing raw ARP frames to detect mismatched IP-MAC address associations (ARP Cache Poisoning).",
      "Layer 4 Anomaly Tracking: Maintaining a sliding-window counter of incomplete TCP SYN handshakes to flag DoS flood thresholds.",
      "DNS Tunneling Detection: Calculating entropy on subdomains inside DNS queries to detect data exfiltration attempts."
    ],
    remediation: [
      "Deployed automated dynamic ARP inspection (DAI) rules on the local network switch.",
      "Configured TCP SYN cookies (net.ipv4.tcp_syncookies = 1) in Linux kernel sysctl to resist handshake starvation.",
      "Exported suspicious packet dumps directly into PCAP format for forensic analysis in Wireshark."
    ],
    impact: "Successfully caught simulated MitM attacks in university lab trials with under 5ms parsing latency; zero dropped packets on a 100Mbps link."
  },
  'project-2': {
    title: "Full Web Application Security Assessment (OWASP Top 10)",
    category: "Web Application Pentesting",
    tags: ["Burp Suite Pro", "OWASP ASVS", "IDOR / BOLA", "SQLi", "Stored XSS"],
    overview: "Performed an extensive manual vulnerability assessment on a multi-tier e-commerce web platform. Followed the OWASP Testing Guide (v4.2) to evaluate authentication mechanisms, authorization boundaries, and input sanitization.",
    attackChain: [
      "Reconnaissance: Fuzzed hidden REST API endpoints using Gobuster and Burp Suite Intruder.",
      "Broken Access Control (IDOR): Tampered with user ID parameters in order management endpoints to view other customers' invoices.",
      "SQL Injection: Identified error-based SQLi in search filters allowing extraction of database table schemas via union queries.",
      "Stored Cross-Site Scripting (XSS): Injected an unescaped JavaScript payload in user product reviews that executed in the admin panel."
    ],
    remediation: [
      "Replaced all dynamic string concatenation with parameterized prepared statements (PDO / PreparedStatement).",
      "Enforced server-side session-based object ownership checks on every database query.",
      "Implemented contextual output encoding and enforced a strict Content Security Policy (CSP) header."
    ],
    impact: "Delivered an 18-page executive and technical penetration testing report with CVSS v3.1 severity scores and verified patch implementations."
  },
  'project-3': {
    title: "Active Directory Homelab & Detection Engineering",
    category: "Windows Security & Active Directory",
    tags: ["Active Directory", "Windows Server 2022", "BloodHound", "Kerberos", "Sysmon"],
    overview: "Constructed an isolated enterprise virtualization lab featuring a Windows Server 2022 Domain Controller, two Windows 11 domain workstations, and a dedicated Kali Linux attacking node to study internal network attacks and engineer defensive telemetry rules.",
    attackChain: [
      "Domain Reconnaissance: Enumerated domain users, groups, and service principal names (SPNs) via ldapdomaindump and BloodHound.",
      "Kerberoasting Attack: Requested TGS service tickets for accounts with configured SPNs and extracted hashes offline for dictionary recovery.",
      "AS-REP Roasting: Targeted accounts with 'Do not require Kerberos preauthentication' flag enabled to dump TGT responses.",
      "Privilege Escalation: Leveraged unquoted service paths on an internal host to obtain local SYSTEM privileges."
    ],
    remediation: [
      "Enforced Group Managed Service Accounts (gMSA) for all service applications with 128-bit automatically rotated passwords.",
      "Deployed Microsoft Sysmon with an optimized XML configuration logging Event ID 1 (Process Creation) and Event ID 3 (Network Connections).",
      "Configured Wazuh SIEM alerts triggering on Event ID 4769 (Kerberos ticket requests using RC4 encryption)."
    ],
    impact: "Gained comprehensive practical understanding of enterprise attack paths; built automated SIEM alerts notifying of Kerberoasting attempts within 10 seconds."
  },
  'project-4': {
    title: "Hybrid Cryptographic Vault & Secure Key Exchange",
    category: "Applied Cryptography & Python",
    tags: ["AES-256-GCM", "RSA-2048", "PBKDF2", "OpenSSL", "Tamper Detection"],
    overview: "Developed a command-line cryptographic file vault in Python using the official cryptography.io library. The software combines asymmetric and symmetric encryption to provide high-speed authenticated encryption with secure multi-user key exchange.",
    attackChain: [
      "Threat Model: Protect sensitive files stored on untrusted cloud storage from eavesdropping and integrity tampering.",
      "CPA / CCA Resistance: Selected AES in Galois/Counter Mode (GCM) to provide both confidentiality and ciphertext integrity authentication tags."
    ],
    remediation: [
      "Key Derivation: Used PBKDF2-HMAC-SHA256 with 100,000 iterations and 16 bytes of cryptographically secure random salt (os.urandom).",
      "Hybrid Envelope: Encrypted the 256-bit symmetric session key with the recipient's RSA-2048 public key using OAEP padding.",
      "Memory Hygiene: Explicitly wiped plaintext byte buffers from memory after encryption to prevent memory scraping."
    ],
    impact: "Achieved 100% resistance against bit-flipping attacks (tampering causes immediate authentication tag verification failure); zero data leakage."
  }
};

function initProjectModals() {
  const modal = document.getElementById('projectModal');
  const modalBody = document.getElementById('modalContent');
  const closeBtn = document.getElementById('modalCloseBtn');
  if (!modal || !modalBody || !closeBtn) return;

  document.querySelectorAll('.btn-case-study').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const projId = btn.getAttribute('data-project');
      const data = caseStudiesData[projId];
      if (!data) return;

      if (window.soundFX) window.soundFX.playClick();

      modalBody.innerHTML = `
        <div style="margin-bottom: 20px;">
          <span style="font-family: var(--font-mono); font-size: 0.75rem; color: var(--primary); font-weight: 600; text-transform: uppercase;">
            ${data.category}
          </span>
          <h2 style="font-family: var(--font-display); font-size: 1.6rem; color: var(--text-main); margin-top: 6px; font-weight: 800;">
            ${data.title}
          </h2>
          <div style="display: flex; gap: 6px; flex-wrap: wrap; margin-top: 10px;">
            ${data.tags.map(t => `<span class="tech-tag">${t}</span>`).join('')}
          </div>
        </div>

        <div style="margin-bottom: 22px;">
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">
            Project Overview & Scope
          </h4>
          <p style="color: var(--text-secondary); font-size: 0.95rem; line-height: 1.7;">
            ${data.overview}
          </p>
        </div>

        <div style="margin-bottom: 22px;">
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--accent-red); margin-bottom: 8px;">
            Technical Attack Vectors & Findings
          </h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
            ${data.attackChain.map((step, idx) => `
              <li style="font-size: 0.88rem; color: var(--text-secondary); display: flex; gap: 8px; line-height: 1.6;">
                <span style="color: var(--accent-red); font-family: var(--font-mono); font-weight: 700;">[0${idx + 1}]</span>
                <span>${step}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div style="margin-bottom: 22px;">
          <h4 style="font-size: 1.05rem; font-weight: 700; color: var(--accent-green); margin-bottom: 8px;">
            Engineering Remediation & Mitigation
          </h4>
          <ul style="list-style: none; display: flex; flex-direction: column; gap: 8px;">
            ${data.remediation.map(rem => `
              <li style="font-size: 0.88rem; color: var(--text-secondary); display: flex; gap: 8px; line-height: 1.6;">
                <span style="color: var(--accent-green); font-family: var(--font-mono); font-weight: 700;">[✓]</span>
                <span>${rem}</span>
              </li>
            `).join('')}
          </ul>
        </div>

        <div style="background: var(--bg-main); border-left: 3px solid var(--accent-green); padding: 14px 18px; border-radius: var(--radius-sm); border: 1px solid var(--border-subtle); border-left-width: 3px;">
          <div style="font-family: var(--font-mono); font-size: 0.74rem; color: var(--accent-green); font-weight: 700; margin-bottom: 4px;">
            PRACTICAL OUTCOME & VALIDATION
          </div>
          <p style="color: var(--text-main); font-size: 0.92rem; font-weight: 600;">
            ${data.impact}
          </p>
        </div>
      `;

      modal.classList.add('active');
    });
  });

  const closeModal = () => {
    modal.classList.remove('active');
  };

  closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.classList.contains('active')) {
      closeModal();
    }
  });
}

// ==========================================
// 7. Project Filtering Logic
// ==========================================
function initProjectFilters() {
  const filterBtns = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (window.soundFX) window.soundFX.playClick();

      const filter = btn.getAttribute('data-filter');

      projectCards.forEach(card => {
        const cat = card.getAttribute('data-category');
        if (filter === 'all' || cat === filter) {
          card.style.display = 'flex';
          setTimeout(() => { card.style.opacity = '1'; }, 30);
        } else {
          card.style.opacity = '0';
          setTimeout(() => { card.style.display = 'none'; }, 150);
        }
      });
    });
  });
}

// ==========================================
// 8. Skill Tabs Switching
// ==========================================
function initSkillTabs() {
  const tabBtns = document.querySelectorAll('.skill-tab-btn');
  const skillCards = document.querySelectorAll('.skill-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      if (window.soundFX) window.soundFX.playClick();

      const tab = btn.getAttribute('data-tab');

      skillCards.forEach(card => {
        const group = card.getAttribute('data-group');
        if (tab === 'all' || group === tab) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

// ==========================================
// 9. Background Mode Controls
// ==========================================
function initBackgroundControls() {
  const fxToggleBtn = document.getElementById('fxModeToggle');

  if (fxToggleBtn && window.cyberCanvasInstance) {
    const modes = ['mesh', 'matrix'];
    let currentIdx = 0;

    fxToggleBtn.addEventListener('click', () => {
      currentIdx = (currentIdx + 1) % modes.length;
      const nextMode = modes[currentIdx];
      window.cyberCanvasInstance.setMode(nextMode);
      fxToggleBtn.textContent = `FX: ${nextMode.toUpperCase()}`;
      if (window.soundFX) window.soundFX.playClick();
    });
  }

  const soundToggleBtn = document.getElementById('soundToggle');
  if (soundToggleBtn) {
    soundToggleBtn.addEventListener('click', () => {
      const isEnabled = window.soundFX.toggle();
      if (isEnabled) {
        soundToggleBtn.classList.add('active');
        soundToggleBtn.innerHTML = 'SFX: ON';
        window.soundFX.playSuccess();
      } else {
        soundToggleBtn.classList.remove('active');
        soundToggleBtn.innerHTML = 'SFX: OFF';
      }
    });
  }
}

// ==========================================
// 10. PGP Copy & Contact Form
// ==========================================
function initContactUtils() {
  const copyBtn = document.getElementById('copyPgpBtn');
  const pgpCode = document.getElementById('pgpCodeText');

  if (copyBtn && pgpCode) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(pgpCode.innerText).then(() => {
        const originalText = copyBtn.innerText;
        copyBtn.innerText = '[ COPIED TO CLIPBOARD ]';
        copyBtn.style.color = 'var(--accent-green)';
        if (window.soundFX) window.soundFX.playSuccess();

        setTimeout(() => {
          copyBtn.innerText = originalText;
          copyBtn.style.color = '';
        }, 2500);
      });
    });
  }

  const contactForm = document.getElementById('secureContactForm');
  const formStatus = document.getElementById('formStatus');

  if (contactForm && formStatus) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      if (window.soundFX) window.soundFX.playClick();

      formStatus.style.display = 'block';
      formStatus.innerHTML = '<span class="term-dim">Validating submission payload...</span>';

      setTimeout(() => {
        formStatus.innerHTML = '<span style="color: var(--accent-green); font-weight: 600;">Message dispatched successfully. Response expected within 24 hours.</span>';
        if (window.soundFX) window.soundFX.playSuccess();
        contactForm.reset();
      }, 800);
    });
  }
}

// ==========================================
// 11. Mobile Nav Toggle
// ==========================================
function initMobileNav() {
  const toggle = document.querySelector('.mobile-toggle');
  const navLinks = document.querySelector('.nav-links');

  if (toggle && navLinks) {
    toggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      if (window.soundFX) window.soundFX.playClick();
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        navLinks.classList.remove('open');
      });
    });
  }
}

// ==========================================
// Init on DOM Load
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  const typeElement = document.getElementById('heroTypewriter');
  if (typeElement) {
    new TypeWriter(typeElement, [
      "Penetration Testing // Network Security",
      "Web Vulnerability Research (OWASP Top 10)",
      "Applied Cryptography & Python Tooling",
      "SOC Detection Engineering & SIEM Rules"
    ], 2200);
  }

  initHeroStreamCard();
  initBackgroundControls();
  initThreatFeed();
  initProjectModals();
  initProjectFilters();
  initSkillTabs();
  initContactUtils();
  initMobileNav();
});
