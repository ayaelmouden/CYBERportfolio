/**
 * Live Cyber Stream & Dark Hacker Video Atmosphere Engine
 * Procedural HTML5 Canvas rendering:
 * - Dark tactical cyber grid with scanning radar line
 * - Streaming numbers, hex addresses (0x7FFF...), IP packets, and red [URGENT] alerts
 * - Red attack packets traversing interconnected network nodes
 * - Red glitch pulses & critical threat warnings
 * - Interactive mouse repulsion & decrypting hex ring
 */

class CyberCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.nodes = [];
    this.packets = [];
    this.streamColumns = [];
    this.mode = 'mesh';
    this.glitchAlerts = [
      'CRITICAL: CVE-2024-30078 DETECTED',
      '[URGENT] UNAUTHORIZED PRIVILEGE ESCALATION',
      'FAULT: BUFFER_OVERFLOW AT 0x7FFF5FBFF8C0',
      'ALERT: EDR HOOK BYPASS IN PROGRESS',
      'ATTACK: NTLM RELAY & DCSYNC INITIATED',
      'ZERO-DAY WEAPONIZATION: SYSTEM COMPROMISE'
    ];
    this.activeGlitch = null;
    this.glitchTimer = 0;
    
    this.mouse = { x: null, y: null, radius: 140 };
    this.scanlineY = 0;
    this.scanlineSpeed = 1.6;
    
    // High-tech cyber & hacker tokens: Hex, IPs, Ports, Assembly, and Urgent Alerts
    this.streamTokens = [
      { text: '[URGENT]', color: '#f43f5e', bold: true },
      { text: '0xDEADBEEF', color: '#ff1e56', bold: true },
      { text: 'CVE-2024-30078', color: '#ff4d6d', bold: true },
      { text: '0x7FFF5FBFF8C0', color: '#38bdf8', bold: false },
      { text: '192.168.1.104', color: '#38bdf8', bold: false },
      { text: 'PORT:445/SMB', color: '#f43f5e', bold: false },
      { text: 'NT AUTHORITY\\SYSTEM', color: '#10b981', bold: true },
      { text: '0x004018A0', color: '#64748b', bold: false },
      { text: 'SYN_ACK_FLOOD', color: '#f59e0b', bold: false },
      { text: 'TLS_AES_256_GCM', color: '#38bdf8', bold: false },
      { text: '01011101', color: '#475569', bold: false },
      { text: 'EIP_OVERWRITE', color: '#ff1e56', bold: true },
      { text: 'PACKET_INJECT#94', color: '#0ea5e9', bold: false },
      { text: 'MEM_CORRUPT:0x88', color: '#f43f5e', bold: true },
      { text: '10.10.11.42', color: '#38bdf8', bold: false },
      { text: 'HELL_GATE_SYSCALL', color: '#10b981', bold: false },
      { text: '0x90 0x90 0x90', color: '#64748b', bold: false },
      { text: '[ERROR 500]', color: '#ff1e56', bold: true },
      { text: 'EDR_UNHOOK_SUCCESS', color: '#10b981', bold: false },
      { text: 'DCSYNC_NTDS_DIT', color: '#f59e0b', bold: false }
    ];

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());

    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (e.clientY <= rect.bottom && e.clientY >= rect.top) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY - rect.top;
      } else {
        this.mouse.x = null;
        this.mouse.y = null;
      }
    });

    window.addEventListener('mouseleave', () => {
      this.mouse.x = null;
      this.mouse.y = null;
    });

    this.initNodes();
    this.initStreams();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = this.canvas.parentElement ? this.canvas.parentElement.offsetHeight : window.innerHeight;
    this.initStreams();
    if (this.nodes.length === 0) {
      this.initNodes();
    }
  }

  setMode(newMode) {
    this.mode = newMode === 'matrix' ? 'matrix' : 'mesh';
  }

  initNodes() {
    this.nodes = [];
    const count = Math.min(Math.floor((this.width * this.height) / 18000), 45);
    const colors = ['#f43f5e', '#38bdf8', '#0ea5e9', '#64748b', '#10b981'];

    for (let i = 0; i < count; i++) {
      const isBreachNode = Math.random() > 0.8;
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: isBreachNode ? 2.8 : (Math.random() * 1.8 + 1.2),
        color: isBreachNode ? '#f43f5e' : colors[Math.floor(Math.random() * colors.length)],
        isBreach: isBreachNode,
        pulseAngle: Math.random() * Math.PI * 2
      });
    }

    this.packets = [];
    for (let p = 0; p < 9; p++) {
      this.spawnPacket();
    }
  }

  spawnPacket() {
    if (this.nodes.length < 2) return;
    const fromIdx = Math.floor(Math.random() * this.nodes.length);
    let toIdx = Math.floor(Math.random() * this.nodes.length);
    while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * this.nodes.length);

    const isRedAttack = Math.random() > 0.45;
    this.packets.push({
      from: fromIdx,
      to: toIdx,
      progress: 0,
      speed: 0.012 + Math.random() * 0.018,
      color: isRedAttack ? '#ff1e56' : '#38bdf8',
      size: isRedAttack ? 3 : 2
    });
  }

  initStreams() {
    const colWidth = 135;
    const cols = Math.floor(this.width / colWidth);
    this.streamColumns = [];

    for (let i = 0; i < cols; i++) {
      const token = this.streamTokens[Math.floor(Math.random() * this.streamTokens.length)];
      this.streamColumns.push({
        x: i * colWidth + (Math.random() * 25) + 10,
        y: Math.random() * this.height,
        speed: 0.85 + Math.random() * 1.4,
        token: token,
        binaryLag: Math.random() > 0.5 ? '10110' : '01001',
        opacity: 0.25 + Math.random() * 0.35
      });
    }
  }

  triggerGlitchBurst() {
    const text = this.glitchAlerts[Math.floor(Math.random() * this.glitchAlerts.length)];
    this.activeGlitch = {
      text: text,
      y: Math.random() * (this.height * 0.7) + (this.height * 0.15),
      duration: 35,
      opacity: 0.95
    };
  }

  render() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Dark Vignette & Background Atmosphere
    const bgGrad = ctx.createRadialGradient(
      this.width * 0.5, this.height * 0.4, 100,
      this.width * 0.5, this.height * 0.5, this.width * 0.85
    );
    bgGrad.addColorStop(0, 'rgba(8, 14, 28, 0.45)');
    bgGrad.addColorStop(1, 'rgba(3, 7, 18, 0.85)');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, this.width, this.height);

    // 2. Downward Scanning Radar Line (Like military/hacker satellite feed)
    this.scanlineY += this.scanlineSpeed;
    if (this.scanlineY > this.height) {
      this.scanlineY = 0;
    }
    const scanGrad = ctx.createLinearGradient(0, this.scanlineY - 30, 0, this.scanlineY);
    scanGrad.addColorStop(0, 'rgba(244, 63, 94, 0)');
    scanGrad.addColorStop(0.7, 'rgba(244, 63, 94, 0.08)');
    scanGrad.addColorStop(1, 'rgba(244, 63, 94, 0.35)');
    ctx.fillStyle = scanGrad;
    ctx.fillRect(0, this.scanlineY - 30, this.width, 30);

    // 3. Render Streaming Numbers, Hex & Red Urgent Alerts
    const streamSpeedFactor = this.mode === 'matrix' ? 2.1 : 1;
    ctx.font = '11.5px "JetBrains Mono", Consolas, monospace';
    for (let s = 0; s < this.streamColumns.length; s++) {
      const col = this.streamColumns[s];
      col.y += col.speed * streamSpeedFactor;
      if (col.y > this.height + 30) {
        col.y = -25;
        col.token = this.streamTokens[Math.floor(Math.random() * this.streamTokens.length)];
      }

      ctx.save();
      ctx.globalAlpha = this.mode === 'matrix' ? Math.min(0.85, col.opacity * 1.45) : col.opacity;
      ctx.fillStyle = col.token.color;
      if (col.token.bold) {
        ctx.font = 'bold 12px "JetBrains Mono", monospace';
        ctx.shadowColor = col.token.color;
        ctx.shadowBlur = 8;
      }
      ctx.fillText(col.token.text, col.x, col.y);
      ctx.restore();

      // Trailing subtle cyber binary byte
      ctx.fillStyle = this.mode === 'matrix' ? 'rgba(56, 189, 248, 0.35)' : 'rgba(71, 85, 105, 0.35)';
      ctx.fillText(col.binaryLag, col.x + 6, col.y - 16);
    }

    // 4. Render Network Nodes, Threat Hubs & Connections
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      // Mouse disruption force
      if (this.mouse.x !== null) {
        const dx = this.mouse.x - node.x;
        const dy = this.mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          node.x -= (dx / dist) * force * 2.5;
          node.y -= (dy / dist) * force * 2.5;
        }
      }

      // Draw node circle
      node.pulseAngle += 0.05;
      const pulseSize = node.isBreach ? Math.sin(node.pulseAngle) * 1.8 : 0;
      
      ctx.beginPath();
      ctx.arc(node.x, node.y, Math.max(1, node.radius + pulseSize), 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      if (node.isBreach) {
        ctx.shadowColor = '#f43f5e';
        ctx.shadowBlur = 10;
      }
      ctx.fill();
      ctx.shadowBlur = 0;

      // Connecting lines between nearby nodes
      for (let j = i + 1; j < this.nodes.length; j++) {
        const node2 = this.nodes[j];
        const dx = node.x - node2.x;
        const dy = node.y - node2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 130) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(node2.x, node2.y);
          const alpha = (1 - dist / 130) * 0.28;
          ctx.strokeStyle = (node.isBreach || node2.isBreach)
            ? `rgba(244, 63, 94, ${alpha * 1.3})`
            : `rgba(56, 189, 248, ${alpha})`;
          ctx.lineWidth = node.isBreach ? 1.2 : 0.8;
          ctx.stroke();
        }
      }
    }

    // 5. Draw Traveling Data & Attack Packets
    for (let p = 0; p < this.packets.length; p++) {
      const pkt = this.packets[p];
      const fromNode = this.nodes[pkt.from];
      const toNode = this.nodes[pkt.to];

      if (!fromNode || !toNode) continue;

      pkt.progress += pkt.speed;

      if (pkt.progress >= 1) {
        this.packets[p] = {
          from: pkt.to,
          to: Math.floor(Math.random() * this.nodes.length),
          progress: 0,
          speed: 0.012 + Math.random() * 0.018,
          color: Math.random() > 0.4 ? '#ff1e56' : '#38bdf8',
          size: Math.random() > 0.5 ? 2.8 : 2
        };
      } else {
        const curX = fromNode.x + (toNode.x - fromNode.x) * pkt.progress;
        const curY = fromNode.y + (toNode.y - fromNode.y) * pkt.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, pkt.size, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 6;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }

    // 6. Occasional Red Breach Glitch Alert Banner
    this.glitchTimer++;
    if (this.glitchTimer > 320 && Math.random() > 0.75) {
      this.triggerGlitchBurst();
      this.glitchTimer = 0;
    }

    if (this.activeGlitch) {
      this.activeGlitch.duration--;
      ctx.save();
      ctx.fillStyle = 'rgba(255, 30, 86, 0.12)';
      ctx.fillRect(0, this.activeGlitch.y - 12, this.width, 24);
      ctx.fillStyle = '#ff1e56';
      ctx.font = 'bold 12px "JetBrains Mono", monospace';
      ctx.shadowColor = '#ff1e56';
      ctx.shadowBlur = 12;
      ctx.fillText(this.activeGlitch.text, 20, this.activeGlitch.y + 4);
      ctx.restore();

      if (this.activeGlitch.duration <= 0) {
        this.activeGlitch = null;
      }
    }

    // 7. Decrypting Hex Cluster around Mouse Cursor
    if (this.mouse.x !== null) {
      ctx.save();
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.4)';
      ctx.lineWidth = 1;
      ctx.strokeRect(this.mouse.x - 25, this.mouse.y - 25, 50, 50);
      ctx.font = '9px "JetBrains Mono", monospace';
      ctx.fillStyle = '#f43f5e';
      ctx.fillText(`0x${Math.floor(this.mouse.x).toString(16).toUpperCase()}`, this.mouse.x + 30, this.mouse.y - 10);
      ctx.fillText(`0x${Math.floor(this.mouse.y).toString(16).toUpperCase()}`, this.mouse.x + 30, this.mouse.y + 5);
      ctx.restore();
    }
  }

  animate() {
    this.render();
    requestAnimationFrame(() => this.animate());
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.cyberCanvasInstance = new CyberCanvas('cyberCanvas');
});
