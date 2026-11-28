/**
 * Live Cyber Stream & Numbers Typing Canvas Engine
 * Renders real-time streaming cyber numbers, memory hex, binary sequences,
 * and animated network nodes that catch attention immediately in the hero.
 */

class CyberCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.mode = 'mesh'; // 'mesh' (cyber stream + network) or 'matrix' (fast digital stream)
    
    this.nodes = [];
    this.packets = [];
    this.streamColumns = [];
    this.mouse = { x: null, y: null, radius: 150 };
    
    // Cyber stream data tokens (numbers, hex, binary, IP addresses)
    this.streamTokens = [
      '01010101', '0x7FFC', '192.168.1.1', '255.255.255.0', 'PORT:443',
      'TLSv1.3', 'AES-256', '0x00401000', 'SYN_ACK', 'PACKET#1420',
      'e3b0c442', '10.0.0.1', 'SHA256', '0xDEADBEEF', 'TCP/IP',
      'ESTABLISHED', '127.0.0.1', 'ETH0', 'BUFFER_OK', '01100010'
    ];

    this.init();
  }

  init() {
    this.resize();
    window.addEventListener('resize', () => this.resize());
    
    window.addEventListener('mousemove', (e) => {
      const rect = this.canvas.getBoundingClientRect();
      if (e.clientY <= rect.bottom) {
        this.mouse.x = e.clientX;
        this.mouse.y = e.clientY;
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
    this.height = this.canvas.height = window.innerHeight;
    this.initStreams();
  }

  initNodes() {
    this.nodes = [];
    const count = Math.min(Math.floor((this.width * this.height) / 16000), 55);
    const colors = ['#0284c7', '#059669', '#64748b', '#0ea5e9'];

    for (let i = 0; i < count; i++) {
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1.6,
        color: colors[Math.floor(Math.random() * colors.length)],
        isHub: Math.random() > 0.85
      });
    }

    this.packets = [];
    for (let p = 0; p < 7; p++) {
      this.spawnPacket();
    }
  }

  spawnPacket() {
    if (this.nodes.length < 2) return;
    const fromIdx = Math.floor(Math.random() * this.nodes.length);
    let toIdx = Math.floor(Math.random() * this.nodes.length);
    while (toIdx === fromIdx) toIdx = Math.floor(Math.random() * this.nodes.length);

    this.packets.push({
      from: fromIdx,
      to: toIdx,
      progress: 0,
      speed: 0.009 + Math.random() * 0.012,
      color: Math.random() > 0.5 ? '#0284c7' : '#059669'
    });
  }

  initStreams() {
    const colWidth = 140;
    const cols = Math.floor(this.width / colWidth);
    this.streamColumns = [];

    for (let i = 0; i < cols; i++) {
      this.streamColumns.push({
        x: i * colWidth + (Math.random() * 30),
        y: Math.random() * this.height,
        speed: 0.6 + Math.random() * 0.9,
        text: this.streamTokens[Math.floor(Math.random() * this.streamTokens.length)],
        opacity: 0.12 + Math.random() * 0.16
      });
    }
  }

  setMode(newMode) {
    this.mode = newMode;
  }

  drawStreamAndMesh() {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Draw Streaming Cyber Numbers & Code in the Background
    ctx.font = '11px "JetBrains Mono", monospace';
    for (let s = 0; s < this.streamColumns.length; s++) {
      const col = this.streamColumns[s];
      col.y += col.speed;
      if (col.y > this.height + 40) {
        col.y = -30;
        col.text = this.streamTokens[Math.floor(Math.random() * this.streamTokens.length)];
      }

      ctx.fillStyle = `rgba(2, 132, 199, ${col.opacity})`;
      ctx.fillText(col.text, col.x, col.y);

      // Trailing subtle binary
      ctx.fillStyle = `rgba(15, 23, 42, ${col.opacity * 0.6})`;
      ctx.fillText('0101', col.x + 8, col.y - 18);
    }

    // 2. Draw Network Nodes & Data Connections
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      // Mouse attraction
      if (this.mouse.x !== null) {
        const dx = this.mouse.x - node.x;
        const dy = this.mouse.y - node.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < this.mouse.radius) {
          const force = (this.mouse.radius - dist) / this.mouse.radius;
          node.x -= (dx / dist) * force * 2.2;
          node.y -= (dy / dist) * force * 2.2;
        }
      }

      ctx.beginPath();
      const r = node.isHub ? node.radius * 1.5 : node.radius;
      ctx.arc(node.x, node.y, r, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.fill();

      // Hub outer pulse
      if (node.isHub) {
        ctx.beginPath();
        ctx.arc(node.x, node.y, r + 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(2, 132, 199, 0.22)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Draw connection vectors
      for (let j = i + 1; j < this.nodes.length; j++) {
        const node2 = this.nodes[j];
        const dx = node.x - node2.x;
        const dy = node.y - node2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 125) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(node2.x, node2.y);
          const alpha = 1 - (dist / 125);
          ctx.strokeStyle = `rgba(2, 132, 199, ${alpha * 0.18})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      }
    }

    // 3. Draw Traveling Data Packets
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
          speed: 0.009 + Math.random() * 0.012,
          color: pkt.color
        };
      } else {
        const curX = fromNode.x + (toNode.x - fromNode.x) * pkt.progress;
        const curY = fromNode.y + (toNode.y - fromNode.y) * pkt.progress;

        ctx.beginPath();
        ctx.arc(curX, curY, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = pkt.color;
        ctx.shadowColor = pkt.color;
        ctx.shadowBlur = 4;
        ctx.fill();
        ctx.shadowBlur = 0;
      }
    }
  }

  drawFastMatrix() {
    const ctx = this.ctx;
    ctx.fillStyle = 'rgba(248, 250, 252, 0.2)';
    ctx.fillRect(0, 0, this.width, this.height);

    ctx.font = '12px "JetBrains Mono", monospace';
    const chars = '0123456789ABCDEF01';

    for (let s = 0; s < this.streamColumns.length; s++) {
      const col = this.streamColumns[s];
      col.y += col.speed * 2.2;
      if (col.y > this.height + 20) {
        col.y = -20;
      }

      const randomChar = chars[Math.floor(Math.random() * chars.length)];
      ctx.fillStyle = '#0284c7';
      ctx.fillText(randomChar, col.x, col.y);

      ctx.fillStyle = '#0f172a';
      ctx.fillText(col.text, col.x, col.y - 15);
    }
  }

  animate() {
    if (this.mode === 'matrix') {
      this.drawFastMatrix();
    } else {
      this.drawStreamAndMesh();
    }
    requestAnimationFrame(() => this.animate());
  }
}

window.addEventListener('DOMContentLoaded', () => {
  window.cyberCanvasInstance = new CyberCanvas('cyberCanvas');
});
