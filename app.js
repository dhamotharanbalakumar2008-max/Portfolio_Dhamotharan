/**
 * ===================================================================
 * DARK KNIGHT CIVIL CORPS // DHAMOTHARAN BALAKUMAR PORTFOLIO
 * Core Interactive System: Canvas Engine, Web Audio, Vault Security,
 * Beam Simulator, and Dynamic Responsive Controller.
 * ===================================================================
 */

// ==========================================
// 1. WEB AUDIO BAT-COMPUTER SOUND SYNTHESIZER
// ==========================================
class BatAudioSystem {
  constructor() {
    this.ctx = null;
    this.muted = localStorage.getItem('bat_sound_muted') === 'true';
    this.initContext();
  }

  initContext() {
    try {
      const AudioContext = window.AudioContext || window.webkitAudioContext;
      if (AudioContext) {
        this.ctx = new AudioContext();
      }
    } catch (e) {
      console.warn('Web Audio not supported in this browser.', e);
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    localStorage.setItem('bat_sound_muted', this.muted);
    return this.muted;
  }

  // Futuristic Bat-Tech Short Hover Pip
  playHover() {
    if (this.muted || !this.ctx) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sine';
    const now = this.ctx.currentTime;
    osc.frequency.setValueAtTime(580, now);
    osc.frequency.exponentialRampToValueAtTime(1100, now + 0.04);
    
    gain.gain.setValueAtTime(0.04, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.04);
  }

  // Tactical Mechanical Click
  playClick() {
    if (this.muted || !this.ctx) return;
    this.resume();
    const now = this.ctx.currentTime;
    
    // Sub-oscillator for mechanical punch
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(220, now);
    osc.frequency.exponentialRampToValueAtTime(80, now + 0.06);
    
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.06);
  }

  // Vault Access Granted Chime
  playUnlock() {
    if (this.muted || !this.ctx) return;
    this.resume();
    const notes = [440, 554.37, 659.25, 880]; // A major arpeggio
    notes.forEach((freq, idx) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      const now = this.ctx.currentTime + idx * 0.08;
      
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, now);
      
      gain.gain.setValueAtTime(0.1, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
      
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      
      osc.start(now);
      osc.stop(now + 0.25);
    });
  }

  // Vault Access Denied Alarm Buzz
  playDenied() {
    if (this.muted || !this.ctx) return;
    this.resume();
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, now);
    osc.frequency.setValueAtTime(110, now + 0.1);
    
    gain.gain.setValueAtTime(0.15, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.25);
    
    osc.connect(gain);
    gain.connect(this.ctx.destination);
    
    osc.start(now);
    osc.stop(now + 0.25);
  }
}

const batAudio = new BatAudioSystem();

// ==========================================
// 2. CANVAS ENGINE: GOTHAM SKYLINE & BAT-SIGNAL
// ==========================================
class GothamCanvas {
  constructor(canvasId) {
    this.canvas = document.getElementById(canvasId);
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    this.particles = [];
    this.nodes = [];
    this.mouse = { x: window.innerWidth * 0.7, y: window.innerHeight * 0.35, targetX: window.innerWidth * 0.7, targetY: window.innerHeight * 0.35 };
    this.signalAngle = 0;
    
    this.resize();
    this.initCivilNodes();
    this.initFogParticles();
    this.bindEvents();
    this.animate();
  }

  resize() {
    this.width = this.canvas.width = window.innerWidth;
    this.height = this.canvas.height = window.innerHeight;
  }

  bindEvents() {
    window.addEventListener('resize', () => {
      this.resize();
      this.initCivilNodes();
    });

    window.addEventListener('mousemove', (e) => {
      this.mouse.targetX = e.clientX;
      this.mouse.targetY = e.clientY;
    });
  }

  initCivilNodes() {
    this.nodes = [];
    const count = Math.min(Math.floor((this.width * this.height) / 28000), 55);
    for (let i = 0; i < count; i++) {
      this.nodes.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height,
        vx: (Math.random() - 0.5) * 0.45,
        vy: (Math.random() - 0.5) * 0.45,
        radius: Math.random() * 2 + 1,
        alpha: Math.random() * 0.5 + 0.2
      });
    }
  }

  initFogParticles() {
    this.particles = [];
    for (let i = 0; i < 30; i++) {
      this.particles.push({
        x: Math.random() * this.width,
        y: Math.random() * this.height * 0.65,
        vx: Math.random() * 0.25 + 0.05,
        radius: Math.random() * 80 + 40,
        alpha: Math.random() * 0.04 + 0.01
      });
    }
  }

  drawBatSignalBeam() {
    const ctx = this.ctx;
    
    // Smooth lerp towards cursor
    this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.04;
    this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.04;

    // Bat-Signal source at bottom-right of Gotham
    const sourceX = this.width * 0.85;
    const sourceY = this.height * 0.95;
    const targetX = this.mouse.x;
    const targetY = Math.min(this.mouse.y, this.height * 0.6);

    const grad = ctx.createRadialGradient(targetX, targetY, 15, targetX, targetY, 180);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.22)');
    grad.addColorStop(0.5, 'rgba(0, 160, 255, 0.08)');
    grad.addColorStop(1, 'transparent');

    // Volumetric Cone
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(sourceX - 20, sourceY);
    ctx.lineTo(targetX - 90, targetY);
    ctx.lineTo(targetX + 90, targetY);
    ctx.lineTo(sourceX + 20, sourceY);
    ctx.closePath();
    
    const coneGrad = ctx.createLinearGradient(sourceX, sourceY, targetX, targetY);
    coneGrad.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
    coneGrad.addColorStop(0.7, 'rgba(0, 140, 255, 0.08)');
    coneGrad.addColorStop(1, 'rgba(0, 240, 255, 0.15)');
    ctx.fillStyle = coneGrad;
    ctx.fill();

    // Signal Halo
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(targetX, targetY, 180, 0, Math.PI * 2);
    ctx.fill();

    // Projected Bat Emblem in the Clouds
    ctx.save();
    ctx.translate(targetX, targetY);
    ctx.scale(0.85, 0.85);
    ctx.fillStyle = 'rgba(2, 6, 18, 0.55)';
    ctx.shadowColor = 'rgba(0, 240, 255, 0.8)';
    ctx.shadowBlur = 15;
    
    // Draw stylized Bat silhouette
    ctx.beginPath();
    ctx.moveTo(0, -10);
    ctx.bezierCurveTo(8, -25, 25, -28, 45, -15);
    ctx.bezierCurveTo(38, 2, 28, 18, 0, 32);
    ctx.bezierCurveTo(-28, 18, -38, 2, -45, -15);
    ctx.bezierCurveTo(-25, -28, -8, -25, 0, -10);
    ctx.fill();
    ctx.restore();

    ctx.restore();
  }

  drawGothamSkyline() {
    const ctx = this.ctx;
    const base = this.height;
    
    ctx.save();
    ctx.fillStyle = 'rgba(2, 5, 14, 0.82)';
    
    // Procedural atmospheric buildings
    const buildings = [
      { x: 0, w: 90, h: 220 },
      { x: 80, w: 120, h: 320, spire: true },
      { x: 190, w: 70, h: 180 },
      { x: 250, w: 140, h: 280 },
      { x: 380, w: 110, h: 360, spire: true },
      { x: 480, w: 85, h: 210 },
      { x: 555, w: 130, h: 290 },
      { x: 675, w: 160, h: 390, spire: true },
      { x: 825, w: 100, h: 260 },
      { x: 915, w: 140, h: 340 },
      { x: 1045, w: 110, h: 270 },
      { x: 1145, w: 180, h: 420, spire: true },
      { x: 1315, w: 130, h: 300 },
      { x: 1435, w: 150, h: 250 }
    ];

    buildings.forEach(b => {
      const scaleX = this.width / 1600;
      const x = b.x * scaleX;
      const w = b.w * scaleX;
      const h = b.h;
      
      ctx.fillRect(x, base - h, w, h);
      
      if (b.spire) {
        ctx.beginPath();
        ctx.moveTo(x + w * 0.45, base - h);
        ctx.lineTo(x + w * 0.5, base - h - 50);
        ctx.lineTo(x + w * 0.55, base - h);
        ctx.fill();
        
        // Red warning beacon
        ctx.fillStyle = 'rgba(0, 240, 255, 0.7)';
        ctx.fillRect(x + w * 0.5 - 1.5, base - h - 52, 3, 3);
        ctx.fillStyle = 'rgba(2, 5, 14, 0.82)';
      }

      // Occasional illuminated blue blueprint window
      for (let wy = base - h + 25; wy < base - 30; wy += 35) {
        if ((b.x + wy) % 5 === 0) {
          ctx.fillStyle = 'rgba(0, 240, 255, 0.18)';
          ctx.fillRect(x + w * 0.3, wy, 8, 14);
          ctx.fillStyle = 'rgba(2, 5, 14, 0.82)';
        }
      }
    });

    ctx.restore();
  }

  drawStructuralMesh() {
    const ctx = this.ctx;
    const maxDist = 140;

    // Update and draw nodes
    for (let i = 0; i < this.nodes.length; i++) {
      const node = this.nodes[i];
      node.x += node.vx;
      node.y += node.vy;

      if (node.x < 0 || node.x > this.width) node.vx *= -1;
      if (node.y < 0 || node.y > this.height) node.vy *= -1;

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(0, 210, 255, ${node.alpha})`;
      ctx.fill();

      // Interconnect nodes like structural finite element mesh
      for (let j = i + 1; j < this.nodes.length; j++) {
        const other = this.nodes[j];
        const dx = node.x - other.x;
        const dy = node.y - other.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < maxDist) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(other.x, other.y);
          ctx.strokeStyle = `rgba(0, 210, 255, ${(1 - dist / maxDist) * 0.16})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }
  }

  animate() {
    this.ctx.clearRect(0, 0, this.width, this.height);
    this.drawBatSignalBeam();
    this.drawGothamSkyline();
    this.drawStructuralMesh();
    requestAnimationFrame(() => this.animate());
  }
}

// ==========================================
// 3. BEAM DEFLECTION SIMULATOR (CIVIL ENGINE)
// ==========================================
class BeamSimulator {
  constructor() {
    this.canvas = document.getElementById('beamCanvas');
    if (!this.canvas) return;
    this.ctx = this.canvas.getContext('2d');
    
    this.spanInput = document.getElementById('beamSpan');
    this.loadInput = document.getElementById('beamLoad');
    this.posInput = document.getElementById('loadPos');
    this.typeSelect = document.getElementById('beamType');

    this.spanVal = document.getElementById('spanVal');
    this.loadVal = document.getElementById('loadVal');
    this.posVal = document.getElementById('posVal');
    
    this.momentOut = document.getElementById('calcMoment');
    this.shearOut = document.getElementById('calcShear');

    this.bindEvents();
    this.calculateAndDraw();
  }

  bindEvents() {
    const update = () => {
      this.calculateAndDraw();
      batAudio.playHover();
    };

    if (this.spanInput) this.spanInput.addEventListener('input', update);
    if (this.loadInput) this.loadInput.addEventListener('input', update);
    if (this.posInput) this.posInput.addEventListener('input', update);
    if (this.typeSelect) this.typeSelect.addEventListener('change', update);
  }

  calculateAndDraw() {
    if (!this.canvas) return;
    const L = parseFloat(this.spanInput.value) || 6;
    const P = parseFloat(this.loadInput.value) || 30;
    let a = parseFloat(this.posInput.value) || 3;
    const type = this.typeSelect ? this.typeSelect.value : 'ssb';

    // Constrain load position inside span
    if (a > L) a = L;
    const b = L - a;

    if (this.spanVal) this.spanVal.innerText = `${L} m`;
    if (this.loadVal) this.loadVal.innerText = `${P} kN`;
    if (this.posVal) this.posVal.innerText = `${a} m`;

    let maxMoment = 0;
    let maxShear = 0;

    if (type === 'ssb') {
      // Simply Supported Beam with Point Load
      const Ra = (P * b) / L;
      const Rb = (P * a) / L;
      maxMoment = (P * a * b) / L;
      maxShear = Math.max(Ra, Rb);
      
      if (this.momentOut) this.momentOut.innerText = `${maxMoment.toFixed(2)} kN·m`;
      if (this.shearOut) this.shearOut.innerText = `${maxShear.toFixed(2)} kN`;
    } else {
      // Cantilever Beam fixed at left
      maxMoment = P * a;
      maxShear = P;
      if (this.momentOut) this.momentOut.innerText = `${maxMoment.toFixed(2)} kN·m`;
      if (this.shearOut) this.shearOut.innerText = `${maxShear.toFixed(2)} kN`;
    }

    this.renderDiagram(L, P, a, type, maxMoment);
  }

  renderDiagram(L, P, a, type, maxMoment) {
    const ctx = this.ctx;
    const w = this.canvas.width = this.canvas.parentElement.clientWidth;
    const h = this.canvas.height = 190;

    ctx.clearRect(0, 0, w, h);

    const padX = 50;
    const beamY = 55;
    const drawW = w - padX * 2;

    // 1. Draw Beam Baseline (Steel I-Beam aesthetic)
    ctx.strokeStyle = '#334155';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.moveTo(padX, beamY);
    ctx.lineTo(w - padX, beamY);
    ctx.stroke();

    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;
    ctx.stroke();

    // 2. Draw Supports
    ctx.fillStyle = '#00d2ff';
    if (type === 'ssb') {
      // Left Hinge Support
      ctx.beginPath();
      ctx.moveTo(padX, beamY);
      ctx.lineTo(padX - 10, beamY + 18);
      ctx.lineTo(padX + 10, beamY + 18);
      ctx.closePath();
      ctx.fill();

      // Right Roller Support
      const rightX = w - padX;
      ctx.beginPath();
      ctx.moveTo(rightX, beamY);
      ctx.lineTo(rightX - 10, beamY + 15);
      ctx.lineTo(rightX + 10, beamY + 15);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.arc(rightX - 5, beamY + 19, 3, 0, Math.PI * 2);
      ctx.arc(rightX + 5, beamY + 19, 3, 0, Math.PI * 2);
      ctx.fill();
    } else {
      // Fixed Support (Left Wall with Hatch)
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(padX - 14, beamY - 24, 14, 48);
      ctx.strokeStyle = '#00f0ff';
      ctx.strokeRect(padX - 14, beamY - 24, 14, 48);
    }

    // 3. Draw Point Load Vector Arrow
    const loadX = padX + (a / L) * drawW;
    ctx.strokeStyle = '#ef4444';
    ctx.fillStyle = '#ef4444';
    ctx.lineWidth = 3;

    ctx.beginPath();
    ctx.moveTo(loadX, beamY - 40);
    ctx.lineTo(loadX, beamY - 4);
    ctx.stroke();

    // Arrowhead
    ctx.beginPath();
    ctx.moveTo(loadX, beamY - 2);
    ctx.lineTo(loadX - 6, beamY - 14);
    ctx.lineTo(loadX + 6, beamY - 14);
    ctx.closePath();
    ctx.fill();

    ctx.font = '11px "JetBrains Mono", monospace';
    ctx.fillText(`${P}kN`, loadX - 15, beamY - 45);

    // 4. Draw Bending Moment Diagram (BMD Curve)
    const bmdBaseY = 145;
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(padX, bmdBaseY);
    ctx.lineTo(w - padX, bmdBaseY);
    ctx.stroke();

    ctx.fillStyle = 'rgba(0, 240, 255, 0.2)';
    ctx.strokeStyle = '#00f0ff';
    ctx.lineWidth = 2;

    ctx.beginPath();
    if (type === 'ssb') {
      const peakY = bmdBaseY + Math.min(maxMoment * 0.7, 36);
      ctx.moveTo(padX, bmdBaseY);
      ctx.lineTo(loadX, peakY);
      ctx.lineTo(w - padX, bmdBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else {
      const peakY = bmdBaseY + Math.min(maxMoment * 0.6, 36);
      ctx.moveTo(padX, peakY);
      ctx.lineTo(loadX, bmdBaseY);
      ctx.lineTo(padX, bmdBaseY);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    ctx.fillStyle = '#8ba2c4';
    ctx.font = '10px "JetBrains Mono", monospace';
    ctx.fillText('BMD (Bending Moment Diagram)', padX + 5, bmdBaseY - 8);
  }
}

// ==========================================
// 4. CONCRETE MIX PROPORTION CALCULATOR
// ==========================================
class ConcreteCalculator {
  constructor() {
    this.ratios = {
      M15: { cement: 1, sand: 2, agg: 4, strength: 15, desc: 'Lean concrete & plain flooring' },
      M20: { cement: 1, sand: 1.5, agg: 3, strength: 20, desc: 'General RCC slabs, beams & columns' },
      M25: { cement: 1, sand: 1, agg: 2, strength: 25, desc: 'Heavy structural members & water tanks' },
      M30: { cement: 1, sand: 0.8, agg: 1.6, strength: 30, desc: 'Prestressed & high-durability infrastructure' }
    };
    this.activeGrade = 'M20';
    this.volumeInput = document.getElementById('concreteVol');
    this.gradeBtns = document.querySelectorAll('.grade-btn');
    
    this.bindEvents();
    this.calculate();
  }

  bindEvents() {
    this.gradeBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        this.gradeBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeGrade = btn.dataset.grade;
        batAudio.playClick();
        this.calculate();
      });
    });

    if (this.volumeInput) {
      this.volumeInput.addEventListener('input', () => this.calculate());
    }
  }

  calculate() {
    const vol = parseFloat(this.volumeInput ? this.volumeInput.value : 1) || 1;
    const r = this.ratios[this.activeGrade];
    // Dry volume factor is typically 1.54 to 1.57 for wet concrete
    const dryVol = vol * 1.54;
    const totalParts = r.cement + r.sand + r.agg;

    const cementVol = (r.cement / totalParts) * dryVol;
    // Cement density ~ 1440 kg/m3. 1 bag = 50kg
    const cementKg = cementVol * 1440;
    const cementBags = Math.ceil(cementKg / 50);

    const sandVol = (r.sand / totalParts) * dryVol;
    const aggVol = (r.agg / totalParts) * dryVol;
    const waterLiters = cementKg * 0.48; // W/C ratio approx 0.45 - 0.50

    const setTxt = (id, txt) => {
      const el = document.getElementById(id);
      if (el) el.innerText = txt;
    };

    setTxt('resBags', `${cementBags} Bags (${Math.round(cementKg)} kg)`);
    setTxt('resSand', `${sandVol.toFixed(2)} m³ (${Math.round(sandVol * 1600)} kg)`);
    setTxt('resAgg', `${aggVol.toFixed(2)} m³ (${Math.round(aggVol * 1550)} kg)`);
    setTxt('resWater', `${Math.round(waterLiters)} L`);
    setTxt('resStrength', `${r.strength} N/mm² (28 Days)`);
  }
}

// ==========================================
// 5. ENCRYPTED PROJECT VAULT (PASSWORD PROTECTED)
// ==========================================
class ProjectVault {
  constructor() {
    this.passcode = 'dhamu2008'; // Default Master Key (also allows batman / civil)
    this.altPasscodes = ['batman', 'civil', '1234'];
    this.isAuthenticated = false;
    
    // Default initial projects with guaranteed local blueprint assets
    this.defaultProjects = [
      {
        id: 'proj-1',
        title: 'Mount Zion Campus Topographic & Contour Mapping',
        category: 'surveying',
        badge: 'Surveying & GIS',
        desc: 'Conducted high-precision total station surveying and leveling at Mount Zion College of Engineering Pudukkottai. Generated 3D contour meshes, elevation profiles, and drainage layout blueprints.',
        tags: ['Total Station', 'AutoCAD Civil 3D', 'Contour Mapping', 'QGIS'],
        img: 'assets/images/surveying_map.svg',
        link: '#',
        custom: false
      },
      {
        id: 'proj-2',
        title: 'High-Rise Steel Truss Cantilever Optimization',
        category: 'structural',
        badge: 'Structural Mechanics',
        desc: 'Finite Element structural analysis of heavy industrial cantilever trusses subjected to combined dead, live, and seismic wind loadings. Minimized bending deflection while reducing steel tonnage by 14%.',
        tags: ['Structural Mechanics', 'Bending Moment', 'Steel Trusses', 'FEA'],
        img: 'assets/images/structural_truss.svg',
        link: '#',
        custom: false
      },
      {
        id: 'proj-3',
        title: 'Sustainable Eco-Concrete with Fly Ash & GGBS',
        category: 'concrete',
        badge: 'Materials Tech',
        desc: 'Formulated high-durability green concrete composites replacing 30% Ordinary Portland Cement with industrial Fly Ash and GGBS. Tested compressive strength at 7, 14, and 28 days.',
        tags: ['Concrete Technology', 'M25 Mix', 'Green Building', 'Sustainability'],
        img: 'assets/images/concrete_tech.svg',
        link: '#',
        custom: false
      },
      {
        id: 'proj-4',
        title: 'Gotham Transit Hub: 3D BIM Architectural Blueprint',
        category: 'cad',
        badge: 'BIM & CAD',
        desc: 'Advanced structural CAD drafting of an underground multi-tier transportation terminal. Features reinforced concrete diaphragm walls, precast tunnel segments, and seismic dampeners.',
        tags: ['AutoCAD', 'Revit BIM', 'Structural Drafting', 'Urban Transit'],
        img: 'assets/images/bim_gotham.svg',
        link: '#',
        custom: false
      }
    ];

    this.projects = this.loadProjects();
    this.activeFilter = 'all';

    this.initElements();
    this.bindEvents();
    this.render();
  }

  loadProjects() {
    const saved = localStorage.getItem('dhamu_civil_projects');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        const customOnly = parsed.filter(p => p.custom);
        return [...this.defaultProjects, ...customOnly];
      } catch (e) {
        console.error('Error parsing stored projects', e);
      }
    }
    return [...this.defaultProjects];
  }

  saveCustomProject(proj) {
    const customList = this.projects.filter(p => p.custom);
    customList.unshift(proj);
    this.projects = [...this.defaultProjects, ...customList];
    localStorage.setItem('dhamu_civil_projects', JSON.stringify(customList));
    this.render();
  }

  deleteProject(id) {
    const customList = this.projects.filter(p => p.custom && p.id !== id);
    this.projects = [...this.defaultProjects, ...customList];
    localStorage.setItem('dhamu_civil_projects', JSON.stringify(customList));
    this.render();
    batAudio.playClick();
  }

  initElements() {
    this.grid = document.getElementById('projectsGrid');
    this.unlockBtn = document.getElementById('unlockVaultBtn');
    this.authModal = document.getElementById('authModal');
    this.uploadModal = document.getElementById('uploadModal');
    
    this.passInput = document.getElementById('vaultPassword');
    this.verifyBtn = document.getElementById('verifyPassBtn');
    this.authError = document.getElementById('authError');
    
    this.projectForm = document.getElementById('newProjectForm');
    this.fileInput = document.getElementById('projImageFile');
    this.fileBox = document.getElementById('fileUploadBox');
    this.fileText = document.getElementById('fileUploadText');
    this.imgDataUrl = '';
  }

  bindEvents() {
    // Open Auth Modal
    if (this.unlockBtn) {
      this.unlockBtn.addEventListener('click', () => {
        batAudio.playClick();
        if (this.isAuthenticated) {
          this.openUploadModal();
        } else {
          this.openAuthModal();
        }
      });
    }

    // Verify Password
    if (this.verifyBtn) {
      this.verifyBtn.addEventListener('click', () => this.verifyPassword());
    }
    if (this.passInput) {
      this.passInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') this.verifyPassword();
      });
    }

    // Close Modals
    document.querySelectorAll('.modal-close-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        batAudio.playClick();
        if (this.authModal) this.authModal.classList.remove('open');
        if (this.uploadModal) this.uploadModal.classList.remove('open');
      });
    });

    // File Upload handling (Converts uploaded image to Base64 data URL)
    if (this.fileBox && this.fileInput) {
      this.fileBox.addEventListener('click', () => this.fileInput.click());
      this.fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (event) => {
            this.imgDataUrl = event.target.result;
            if (this.fileText) {
              this.fileText.innerText = `Selected: ${file.name} (${Math.round(file.size / 1024)} KB)`;
              this.fileText.style.color = '#00f0ff';
            }
          };
          reader.readAsDataURL(file);
        }
      });
    }

    // Submit New Project
    if (this.projectForm) {
      this.projectForm.addEventListener('submit', (e) => {
        e.preventDefault();
        this.submitNewProject();
      });
    }

    // Filter Buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        this.activeFilter = btn.dataset.filter;
        batAudio.playHover();
        this.render();
      });
    });
  }

  openAuthModal() {
    if (this.authModal) {
      this.authModal.classList.add('open');
      if (this.passInput) {
        this.passInput.value = '';
        this.passInput.focus();
      }
      if (this.authError) this.authError.style.display = 'none';
    }
  }

  openUploadModal() {
    if (this.uploadModal) {
      this.uploadModal.classList.add('open');
    }
  }

  verifyPassword() {
    const entered = (this.passInput ? this.passInput.value : '').trim().toLowerCase();
    if (entered === this.passcode || this.altPasscodes.includes(entered)) {
      this.isAuthenticated = true;
      batAudio.playUnlock();
      if (this.authModal) this.authModal.classList.remove('open');
      this.openUploadModal();
      
      if (this.unlockBtn) {
        this.unlockBtn.innerHTML = `
          <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm-2 16l-4-4 1.41-1.41L10 14.17l6.59-6.59L18 9l-8 8z"/>
          </svg>
          + UPLOAD PROJECT (AUTHENTICATED)
        `;
      }
      this.render(); // Reveal delete actions for custom projects
    } else {
      batAudio.playDenied();
      if (this.authError) {
        this.authError.style.display = 'block';
        this.authError.innerText = 'ACCESS DENIED // INVALID ENCRYPTION KEY';
      }
      if (this.passInput) {
        this.passInput.classList.add('shake');
        setTimeout(() => this.passInput.classList.remove('shake'), 400);
      }
    }
  }

  submitNewProject() {
    const title = document.getElementById('projTitle').value.trim();
    const category = document.getElementById('projCategory').value;
    const desc = document.getElementById('projDesc').value.trim();
    const tagsRaw = document.getElementById('projTags').value.trim();
    const link = document.getElementById('projLink').value.trim() || '#';
    const fallbackUrl = document.getElementById('projImgUrl').value.trim();

    const imgSrc = this.imgDataUrl || fallbackUrl || 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=700&q=80';
    const tags = tagsRaw.split(',').map(t => t.trim()).filter(Boolean);

    const categoryNames = {
      structural: 'Structural Design',
      surveying: 'Surveying & GIS',
      concrete: 'Concrete & Materials',
      cad: 'CAD & Modeling',
      geotechnical: 'Geotechnical'
    };

    const newProj = {
      id: `proj-${Date.now()}`,
      title,
      category,
      badge: categoryNames[category] || 'Civil Project',
      desc,
      tags: tags.length ? tags : ['Civil Engineering', 'Mount Zion'],
      img: imgSrc,
      link,
      custom: true,
      timestamp: new Date().toLocaleDateString()
    };

    this.saveCustomProject(newProj);
    batAudio.playUnlock();

    if (this.uploadModal) this.uploadModal.classList.remove('open');
    if (this.projectForm) this.projectForm.reset();
    this.imgDataUrl = '';
    if (this.fileText) this.fileText.innerText = 'Drop or click to upload project image/blueprint';
  }

  render() {
    if (!this.grid) return;
    this.grid.innerHTML = '';

    const filtered = this.projects.filter(p => {
      if (this.activeFilter === 'all') return true;
      return p.category === this.activeFilter;
    });

    if (filtered.length === 0) {
      this.grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--bat-text-muted);">
          No civil projects archived under this classification. Authenticate to upload one.
        </div>
      `;
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'project-card cad-bracket-card';
      
      const tagsHtml = p.tags.map(t => `<span class="p-tag">${t}</span>`).join('');
      const deleteHtml = (p.custom && this.isAuthenticated) 
        ? `<button class="project-del-btn" style="display:block;" data-id="${p.id}" title="Delete Project">✕ Remove</button>` 
        : '';
      const customTag = p.custom ? `<span class="project-custom-tag">Verified Upload</span>` : '';

      card.innerHTML = `
        <div class="project-img-wrapper">
          <img src="${p.img}" alt="${p.title}" class="project-img" loading="lazy" onerror="this.onerror=null; this.src='assets/images/structural_truss.svg';" />
          <span class="project-badge">${p.badge}</span>
          ${customTag}
        </div>
        <div class="project-body">
          <h3 class="project-title">${p.title}</h3>
          <p class="project-desc">${p.desc}</p>
          <div class="project-tags">${tagsHtml}</div>
          <div class="project-footer">
            <a href="${p.link}" target="_blank" rel="noopener noreferrer" class="project-link-btn">
              View CAD Blueprint →
            </a>
            ${deleteHtml}
          </div>
        </div>
      `;

      // Delete listener
      const delBtn = card.querySelector('.project-del-btn');
      if (delBtn) {
        delBtn.addEventListener('click', () => {
          if (confirm(`Remove project "${p.title}" from personal vault?`)) {
            this.deleteProject(p.id);
          }
        });
      }

      this.grid.appendChild(card);
    });
  }
}

// ==========================================
// 6. 3D PROFILE PERSPECTIVE TILT CONTROLLER
// ==========================================
function initCutoutStage() {
  const stage = document.querySelector('.profile-stage-container');
  const cutout = document.querySelector('.standing-cutout-wrapper');
  if (!stage || !cutout) return;

  // 3D Parallax Tilt
  stage.addEventListener('mousemove', (e) => {
    const rect = stage.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    const rotY = (x / (rect.width / 2)) * 14;
    const rotX = -(y / (rect.height / 2)) * 10;
    
    cutout.style.transform = `perspective(1000px) rotateY(${rotY}deg) rotateX(${rotX}deg) translateZ(20px)`;
  });

  stage.addEventListener('mouseleave', () => {
    cutout.style.transform = 'perspective(1000px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
  });
}

// ==========================================
// 7. CUSTOM CURSOR & TACTICAL HUD CONTROLS
// ==========================================
function initCustomCursor() {
  const cursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.cursor-dot');
  if (!cursor || !dot) return;

  window.addEventListener('mousemove', (e) => {
    cursor.style.left = `${e.clientX}px`;
    cursor.style.top = `${e.clientY}px`;
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
  });

  // Expand cursor on interactive targets
  const interactives = document.querySelectorAll('a, button, input, select, textarea, .project-card, .file-upload-box');
  interactives.forEach(el => {
    el.addEventListener('mouseenter', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1.6)';
      cursor.style.backgroundColor = 'rgba(0, 240, 255, 0.15)';
      batAudio.playHover();
    });
    el.addEventListener('mouseleave', () => {
      cursor.style.transform = 'translate(-50%, -50%) scale(1)';
      cursor.style.backgroundColor = 'transparent';
    });
    el.addEventListener('click', () => {
      batAudio.playClick();
    });
  });
}

// Blueprint Mode Toggle
function initBlueprintToggle() {
  const toggleBtn = document.getElementById('blueprintToggle');
  if (!toggleBtn) return;

  const saved = localStorage.getItem('civil_blueprint_mode') === 'true';
  if (saved) document.body.classList.add('blueprint-mode');

  toggleBtn.addEventListener('click', () => {
    const isBp = document.body.classList.toggle('blueprint-mode');
    localStorage.setItem('civil_blueprint_mode', isBp);
    batAudio.playClick();
  });
}

// Sound FX Toggle
function initSoundToggle() {
  const soundBtn = document.getElementById('soundToggle');
  if (!soundBtn) return;

  const updateIcon = (isMuted) => {
    soundBtn.innerHTML = isMuted 
      ? `<span>🔇</span> SFX: OFF` 
      : `<span>🔊</span> SFX: ON`;
  };

  updateIcon(batAudio.muted);

  soundBtn.addEventListener('click', () => {
    const isMuted = batAudio.toggleMute();
    updateIcon(isMuted);
    if (!isMuted) batAudio.playUnlock();
  });
}

// Mobile Navigation Toggle
function initNavToggle() {
  const toggle = document.querySelector('.nav-menu-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;

  toggle.addEventListener('click', () => {
    links.classList.toggle('open');
    batAudio.playClick();
  });

  document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => links.classList.remove('open'));
  });
}

// ==========================================
// 8. INITIALIZE EVERYTHING ON DOM READY
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  new GothamCanvas('bat-canvas');
  new BeamSimulator();
  new ConcreteCalculator();
  new ProjectVault();

  initCutoutStage();
  initCustomCursor();
  initBlueprintToggle();
  initSoundToggle();
  initNavToggle();

  console.log('⚡ Dark Knight Civil Engineering Command System Loaded // Dhamotharan Balakumar');
});
