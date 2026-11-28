/**
 * Terminal Workstation Emulation (Debian / Kali Linux)
 * Real commands reflecting an educated cybersecurity student & practitioner.
 */

class CyberTerminal {
  constructor(containerId, inputId, outputId) {
    this.container = document.getElementById(containerId);
    this.input = document.getElementById(inputId);
    this.output = document.getElementById(outputId);
    this.history = [];
    this.historyIndex = -1;

    this.commands = {
      'help': () => this.cmdHelp(),
      'whoami': () => this.cmdWhoami(),
      'education': () => this.cmdEducation(),
      'edu': () => this.cmdEducation(),
      'id': () => `uid=1000(student) gid=1000(student) groups=1000(student),27(sudo),1001(wireshark)`,
      'uname': () => `Linux cyberlab-node1 6.1.0-21-amd64 #1 SMP PREEMPT_DYNAMIC Debian 6.1.90-1 x86_64 GNU/Linux`,
      'skills': () => this.cmdSkills(),
      'projects': () => this.cmdProjects(),
      'certifications': () => this.cmdCertifications(),
      'certs': () => this.cmdCertifications(),
      'nmap': (args) => this.cmdNmap(args),
      'cat': (args) => this.cmdCat(args),
      'clear': () => this.cmdClear(),
      'cls': () => this.cmdClear(),
      'contact': () => this.cmdContact(),
      'matrix': () => this.cmdMatrix(),
      'sudo': () => `student is in the sudoers group. Lab environment authenticated.`,
      'ls': () => `<span class="term-cyan">degree_transcript.pdf</span>    <span class="term-cyan">network_scanner.py</span>    <span class="term-cyan">owasp_audit_report.pdf</span>    <span class="term-green">flag.txt</span>    <span class="term-dim">id_rsa.pub</span>`,
      'date': () => `${new Date().toUTCString()}`,
      'exit': () => `Terminal session reset.`
    };

    this.init();
  }

  init() {
    if (!this.input || !this.output) return;

    this.input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        const fullCmd = this.input.value.trim();
        if (fullCmd) {
          this.history.push(fullCmd);
          this.historyIndex = this.history.length;
          this.execute(fullCmd);
        }
        this.input.value = '';
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (this.historyIndex > 0) {
          this.historyIndex--;
          this.input.value = this.history[this.historyIndex];
        }
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (this.historyIndex < this.history.length - 1) {
          this.historyIndex++;
          this.input.value = this.history[this.historyIndex];
        } else {
          this.historyIndex = this.history.length;
          this.input.value = '';
        }
      }
    });

    document.querySelectorAll('.hint-cmd').forEach(el => {
      el.addEventListener('click', () => {
        const cmd = el.getAttribute('data-cmd');
        if (cmd) {
          this.input.value = cmd;
          this.execute(cmd);
          this.input.value = '';
        }
      });
    });
  }

  execute(commandLine) {
    const parts = commandLine.trim().split(/\s+/);
    const cmd = parts[0].toLowerCase();
    const args = parts.slice(1);

    this.print(`<span class="term-prompt">student@cyberlab:~$</span> <span class="term-cyan">${this.escapeHtml(commandLine)}</span>`);

    if (window.soundFX) window.soundFX.playKey();

    if (this.commands[cmd]) {
      const result = this.commands[cmd](args);
      if (result) {
        this.print(result);
      }
    } else {
      this.print(`<span class="term-red">zsh: command not found: ${this.escapeHtml(cmd)}</span>. Type <span class="term-green">'help'</span> to view available operations.`);
    }

    this.container.scrollTop = this.container.scrollHeight;
  }

  print(html) {
    const div = document.createElement('div');
    div.className = 'terminal-output-line';
    div.innerHTML = html;
    this.output.appendChild(div);
  }

  escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  }

  cmdHelp() {
    return `
Available commands:
  <span class="term-cyan">whoami</span>          Consultant bio, role, and focus areas
  <span class="term-cyan">education</span>       Academic background, university degree & coursework
  <span class="term-cyan">skills</span>          Technical proficiencies (Networks, Pentest, SIEM, Crypto)
  <span class="term-cyan">projects</span>        Recent security labs and audit write-ups
  <span class="term-cyan">certifications</span>  Validated certifications (CompTIA Security+, eJPT, etc.)
  <span class="term-cyan">nmap</span>            Simulate port scan on local host
  <span class="term-cyan">ls</span>              List directory lab files
  <span class="term-cyan">cat &lt;file&gt;</span>     Read file (e.g. cat flag.txt)
  <span class="term-cyan">contact</span>         Verified contact info & GPG key
  <span class="term-cyan">clear</span>           Clear terminal buffer
`;
  }

  cmdWhoami() {
    return `
<span class="term-green">Identity:</span> Cybersecurity Specialist & Ethical Hacker
<span class="term-green">Education:</span> B.Sc. in Computer Science & Cybersecurity
<span class="term-green">Focus:</span> Web Penetration Testing, Network Protocol Security, Applied Cryptography, SOC
<span class="term-green">Location:</span> Morocco (Open to onsite, hybrid, or remote international contracts)
<span class="term-green">Ethical Creed:</span> "Thorough understanding of defense through practical adversarial testing."
`;
  }

  cmdEducation() {
    return `
<span class="term-cyan">[ACADEMIC BACKGROUND]</span>
  - Degree: Bachelor of Science (B.Sc.) in Cybersecurity & Computer Science
  - Relevant Coursework:
      * Network Protocols & Security (TCP/IP, Routing, Packet Inspection)
      * Applied Cryptography (Symmetric/Asymmetric Ciphers, PKI, Hashes)
      * Operating Systems & Memory Architecture (Process Isolation, Linux Internals)
      * Web Technologies & Vulnerability Analysis (OWASP ASVS)
      * Database Systems & SQL Injection Mechanics
`;
  }

  cmdSkills() {
    return `
<span class="term-cyan">Network & Protocol Security:</span>
  - Wireshark, Scapy, Suricata IDS, TCP/IP, iptables, VPNs, Packet crafting

<span class="term-cyan">Offensive Security & Web Pentest:</span>
  - Burp Suite Pro, OWASP Top 10, SQLi, XSS, CSRF, IDOR/BOLA, Metasploit, Nmap

<span class="term-cyan">Defensive SOC & System Hardening:</span>
  - Wazuh SIEM, Splunk, Windows Event Logs (Sysmon), Linux privilege separation

<span class="term-cyan">Applied Cryptography & Code:</span>
  - AES-256-GCM, RSA-2048, SHA-256, Python, Bash, C, OpenSSL
`;
  }

  cmdProjects() {
    return `
<span class="term-green">[01] Custom Network Intrusion Detection & Sniffer</span>
     - Multithreaded Python/Scapy tool detecting ARP spoofing & SYN floods in real time.

<span class="term-green">[02] Web Application Penetration Testing Audit</span>
     - OWASP Top 10 assessment report documenting IDOR and SQLi with code remediations.

<span class="term-green">[03] Active Directory Virtual Lab & Attack Emulation</span>
     - Windows Server 2022 lab testing Kerberoasting attacks and Sysmon detection rules.

<span class="term-green">[04] Hybrid Cryptographic Vault (AES-GCM + RSA)</span>
     - Command-line utility for authenticated file encryption with zero memory leak.
`;
  }

  cmdCertifications() {
    return `
<span class="term-green">[VALIDATED CREDENTIALS]</span>
  [✓] CompTIA Security+ (SY0-701) - Certified Information Security
  [✓] eJPTv2 (In Progress) - eLearnSecurity Junior Penetration Tester
  [✓] B.Sc. in Cybersecurity - Faculty of Sciences & Technologies
  [✓] Cisco CCNA - Intro to Networks & CyberOps Associate
  [✓] TryHackMe - Top 1% Global Leaderboard (120+ Rooms)
`;
  }

  cmdCat(args) {
    if (!args || args.length === 0) {
      return `<span class="term-red">cat: missing file operand</span>. Try 'cat flag.txt'`;
    }
    const file = args[0].toLowerCase();
    if (file === 'flag.txt') {
      return `<span class="term-green">[CHALLENGE SOLVED]</span> Flag: <span class="term-amber">FLAG{r34l_cyb3r_kn0wl3dg3_b34ts_g3n3r1c_41}</span>\n<span class="term-dim">Curiosity and rigorous practice define genuine cybersecurity engineers.</span>`;
    } else {
      return `<span class="term-red">cat: ${this.escapeHtml(file)}: No such file or permission denied.</span>`;
    }
  }

  cmdNmap(args) {
    return `
<span class="term-dim">Starting Nmap 7.94 ( https://nmap.org ) at 2026-11-27 20:30 UTC</span>
Nmap scan report for portfolio.local (127.0.0.1)
Host is up (0.00031s latency).
PORT     STATE SERVICE  VERSION
<span class="term-green">22/tcp   open  ssh      OpenSSH 9.3p1 (ED25519 authenticated)</span>
<span class="term-green">80/tcp   open  http     nginx/1.25.4 (HTTP/2 enabled)</span>
<span class="term-green">443/tcp  open  ssl/http nginx/1.25.4 (TLS 1.3 AES-256-GCM)</span>
<span class="term-green">8080/tcp open  http-alt Burp Suite Community Proxy</span>

Device type: Local Security Sandbox
OS details: Linux Kernel 6.1 (Debian Hardened)
Nmap done: 1 IP address (1 host up) scanned in 0.98 seconds
`;
  }

  cmdMatrix() {
    if (window.cyberCanvasInstance) {
      const newMode = window.cyberCanvasInstance.mode === 'matrix' ? 'mesh' : 'matrix';
      window.cyberCanvasInstance.setMode(newMode);
      return `<span class="term-green">[+] Canvas mode switched to: ${newMode.toUpperCase()}</span>`;
    }
    return `Canvas engine not loaded.`;
  }

  cmdClear() {
    this.output.innerHTML = '';
    return '';
  }

  cmdContact() {
    return `
<span class="term-green">Verified Channels:</span>
  - Email: security-contact@proton.me
  - GitHub: github.com/cyber-operative
  - LinkedIn: linkedin.com/in/cybersecurity-expert
  - GPG Fingerprint: 94B2 D14F 6120 E829 7B4C  33D1 83A0 4567 2E19 F820
`;
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.terminalInstance = new CyberTerminal('terminalBody', 'terminalInput', 'terminalOutput');
});
