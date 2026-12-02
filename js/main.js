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
// 4. Live Hacker Exploit Console & Breach Simulation
// Simulates real-time code injection, CVE weaponization, red alerts & root shell
// ==========================================
function initHackerConsole() {
  const consoleBody = document.getElementById('hackerConsoleBody');
  const btnRestart = document.getElementById('btnRestartExploit');
  const hudTargetIp = document.getElementById('hudTargetIp');
  const hudBufferAddr = document.getElementById('hudBufferAddr');
  const hudPrivLevel = document.getElementById('hudPrivLevel');

  if (!consoleBody) return;

  let currentTimer = null;
  let isRunning = false;

  const hexBuffers = ['0x7FFF5FBFF8C0', '0x7FFF5FBFF910', '0x7FFF5FBFFA40', '0x004018A0', '0x7FFF5FC00200'];

  // Realistic exploit stages sequence
  const exploitStages = [
    {
      type: 'command',
      prompt: 'root@shadow-kali:~/recon# ',
      text: 'nmap -sV -sC -Pn -p 80,443,445 10.10.11.42',
      speed: 28,
      postDelay: 350
    },
    {
      type: 'output',
      lines: [
        { text: '[+] Starting Nmap 7.94 scan at target 10.10.11.42...', cls: 'cyan-cmd' },
        { text: '[+] 80/tcp   OPEN  nginx/1.24.0 (Ubuntu)', cls: '' },
        { text: '[+] 443/tcp  OPEN  ssl/https (TLS 1.3)', cls: '' },
        { text: '[+] 445/tcp  OPEN  Microsoft-DS Windows Server 2022', cls: '' },
        { text: '[!] CRITICAL VULNERABILITY DETECTED: CVE-2024-30078 [URGENT]', cls: 'red-urgent' }
      ],
      postDelay: 700
    },
    {
      type: 'command',
      prompt: 'root@shadow-kali:~/exploits# ',
      text: 'python3 weaponize_cve.py -t 10.10.11.42 --payload win64_rev_tcp',
      speed: 25,
      postDelay: 350
    },
    {
      type: 'output',
      lines: [
        { text: '[*] Packaging exploit buffer (512 bytes shellcode)...', cls: 'cyan-cmd' },
        { text: '0000: 48 31 C0 48 89 C2 48 89 C1 49 C7 C2 00 00 00 00  H1.H..H..I......', cls: '' },
        { text: '0010: 48 89 44 24 20 48 8D 4C 24 20 49 89 CA 48 31 D2  H.D$ H.L$ I..H1.', cls: '' },
        { text: '[!] CRITICAL ERROR: EDR HOOK DETECTED AT NtAllocateVirtualMemory', cls: 'red-urgent' },
        { text: '[*] Evading Defender: Unhooking NTDLL via Hell\'s Gate Direct Syscall (0x18)...', cls: 'amber-warn' },
        { text: '[✓] SUCCESS: EDR Bypassed. Staged payload delivered to 0x7FFF5FBFF8C0', cls: 'green-success' }
      ],
      postDelay: 800
    },
    {
      type: 'command',
      prompt: 'root@shadow-kali:~/exploits# ',
      text: 'nc -lvnp 4444',
      speed: 30,
      postDelay: 350
    },
    {
      type: 'output',
      lines: [
        { text: '[*] Listening on [0.0.0.0] (family 0, port 4444)...', cls: 'cyan-cmd' },
        { text: '[+] Connection received from 10.10.11.42:49821 [ESTABLISHED]', cls: 'green-success' },
        { text: 'Microsoft Windows [Version 10.0.20348.1] (c) Corporation. All rights reserved.', cls: '' },
        { text: 'C:\\Windows\\System32> whoami', cls: 'cyan-cmd' },
        { text: 'nt authority\\system', cls: 'green-success' },
        { text: '[!] URGENT ALERT: SYSTEM COMPROMISED // PRIVILEGE LEVEL: ROOT/SYSTEM', cls: 'red-urgent' }
      ],
      postDelay: 900
    },
    {
      type: 'command',
      prompt: 'C:\\Windows\\System32> ',
      text: 'secretsdump.py CORP.LOCAL/Administrator@10.10.11.42',
      speed: 25,
      postDelay: 400
    },
    {
      type: 'output',
      lines: [
        { text: '[*] Dumping Domain Controller NTDS.dit hashes...', cls: 'cyan-cmd' },
        { text: '[+] Administrator:500:aad3b435b51404eeaad3...:31d6cfe0d16ae931b...::: [PWNED]', cls: 'green-success' },
        { text: '[✓] EXPLOITATION COMPLETE: FULL ACTIVE DIRECTORY DOMAIN COMPROMISE', cls: 'green-success' }
      ],
      postDelay: 3600
    }
  ];

  function runSimulation() {
    clearTimeout(currentTimer);
    consoleBody.innerHTML = '';
    isRunning = true;

    if (hudPrivLevel) {
      hudPrivLevel.textContent = 'RESTRICTED USER';
      hudPrivLevel.style.color = '#38bdf8';
    }
    if (hudBufferAddr) {
      hudBufferAddr.textContent = hexBuffers[0];
    }

    let stageIdx = 0;

    function nextStage() {
      if (stageIdx >= exploitStages.length) {
        // Pulse completed banner, then loop
        const loopNotice = document.createElement('div');
        loopNotice.className = 'console-line cyan-cmd';
        loopNotice.style.opacity = '0.8';
        loopNotice.style.marginTop = '10px';
        loopNotice.innerHTML = `[⚡] Exploit cycle complete. Resetting simulation in 3s...`;
        consoleBody.appendChild(loopNotice);
        consoleBody.scrollTop = consoleBody.scrollHeight;

        currentTimer = setTimeout(() => {
          runSimulation();
        }, 3200);
        return;
      }

      const stage = exploitStages[stageIdx++];

      if (stage.type === 'command') {
        typeCommand(stage.prompt, stage.text, stage.speed, () => {
          currentTimer = setTimeout(nextStage, stage.postDelay);
        });
      } else if (stage.type === 'output') {
        renderOutputLines(stage.lines, () => {
          // Update HUD dynamically
          if (stageIdx >= 4 && hudBufferAddr) {
            hudBufferAddr.textContent = hexBuffers[Math.floor(Math.random() * hexBuffers.length)];
          }
          if (stageIdx >= 6 && hudPrivLevel) {
            hudPrivLevel.textContent = 'SYSTEM [ROOT]';
            hudPrivLevel.style.color = '#ff1e56';
          }
          currentTimer = setTimeout(nextStage, stage.postDelay);
        });
      }
    }

    nextStage();
  }

  function typeCommand(promptText, cmdText, charSpeed, callback) {
    const lineEl = document.createElement('div');
    lineEl.className = 'console-line';
    
    const promptSpan = document.createElement('span');
    promptSpan.className = 'cyan-cmd';
    promptSpan.textContent = promptText;
    lineEl.appendChild(promptSpan);

    const cmdSpan = document.createElement('span');
    lineEl.appendChild(cmdSpan);

    const cursorSpan = document.createElement('span');
    cursorSpan.className = 'typewriter-cursor';
    cursorSpan.style.width = '6px';
    cursorSpan.style.height = '12px';
    cursorSpan.style.marginLeft = '2px';
    lineEl.appendChild(cursorSpan);

    consoleBody.appendChild(lineEl);
    consoleBody.scrollTop = consoleBody.scrollHeight;

    let charIdx = 0;
    function typeChar() {
      if (charIdx < cmdText.length) {
        cmdSpan.textContent += cmdText[charIdx++];
        consoleBody.scrollTop = consoleBody.scrollHeight;
        if (window.soundFX && window.soundFX.enabled && Math.random() > 0.6) {
          window.soundFX.playKey();
        }
        currentTimer = setTimeout(typeChar, charSpeed + Math.random() * 15);
      } else {
        cursorSpan.remove();
        if (callback) callback();
      }
    }
    typeChar();
  }

  function renderOutputLines(lines, callback) {
    let lineIdx = 0;
    function outputNext() {
      if (lineIdx < lines.length) {
        const item = lines[lineIdx++];
        const el = document.createElement('div');
        el.className = `console-line ${item.cls}`;
        el.innerHTML = item.text;
        consoleBody.appendChild(el);
        consoleBody.scrollTop = consoleBody.scrollHeight;

        if (item.cls.includes('red-urgent') && window.soundFX && window.soundFX.enabled) {
          window.soundFX.playBeep(450, 0.08);
        }

        currentTimer = setTimeout(outputNext, 90 + Math.random() * 60);
      } else {
        if (callback) callback();
      }
    }
    outputNext();
  }

  // Hook button
  if (btnRestart) {
    btnRestart.addEventListener('click', () => {
      if (window.soundFX) window.soundFX.playClick();
      runSimulation();
    });
  }

  runSimulation();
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
  const header = document.querySelector('.cyber-header');

  if (toggle && navLinks) {
    const closeMenu = () => {
      navLinks.classList.remove('open');
      toggle.textContent = '☰';
      toggle.setAttribute('aria-expanded', 'false');
    };

    toggle.setAttribute('aria-expanded', 'false');

    toggle.addEventListener('click', (e) => {
      e.stopPropagation();
      const isOpen = navLinks.classList.toggle('open');
      toggle.textContent = isOpen ? '✕' : '☰';
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (window.soundFX) window.soundFX.playClick();
    });

    document.querySelectorAll('.nav-link').forEach(link => {
      link.addEventListener('click', () => {
        closeMenu();
      });
    });

    document.addEventListener('click', (e) => {
      if (navLinks.classList.contains('open') && header && !header.contains(e.target)) {
        closeMenu();
      }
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
      "Penetration Testing // Offensive Security",
      "Active Directory Adversary Simulation",
      "Exploit Development & EDR Evasion",
      "Zero-Day Analysis & Vulnerability Research",
      "Applied Cryptography & Python Tooling",
      "SOC Detection Engineering & SIEM Rules"
    ], 2100);
  }

  initHackerConsole();
  initBackgroundControls();
  initThreatFeed();
  initProjectModals();
  initProjectFilters();
  initSkillTabs();
  initContactUtils();
  initMobileNav();
});
