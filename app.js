(function () {
  'use strict';

  function getLocalTodayStr() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, '0');
    const d = String(now.getDate()).padStart(2, '0');
    const ds = `${y}-${m}-${d}`;
    if (ds < '2026-11-16') return '2026-12-09';
    if (ds > '2027-03-31') return '2027-03-30';
    return ds;
  }
  let TODAY_STR = getLocalTodayStr();
  const STORAGE_KEY = 'gate2027_ae_cmd_v1';

  // =========================================================================
  // 1. GROUNDED COURSE CATALOG (VI Semester, 2024-2028 Batch, W301, AB-1)
  // =========================================================================
  const COURSE_CATALOG = {
    '23AEE311': {
      code: '23AEE311',
      name: 'Flight Dynamics & Control',
      short: 'Flight Dyn & Ctrl',
      faculty: 'Dr. Jinraj V Pushpangathan',
      room: 'W301, AB 1',
      gateSynergy: 'Flight Mechanics (Sec 2)',
      type: 'core'
    },
    '23AEE312': {
      code: '23AEE312',
      name: 'Machine Learning for Aerospace',
      short: 'ML for Aerospace',
      faculty: 'Dr. Jinraj V Pushpangathan',
      room: 'W301, AB 1',
      gateSynergy: null,
      type: 'core'
    },
    '23AEE383': {
      code: '23AEE383',
      name: 'Aero Design Lab',
      short: 'Aero Design Lab',
      faculty: 'Dr. T. Rajesh Senthil Kumar',
      room: 'W301, AB 1',
      gateSynergy: null,
      type: 'lab'
    },
    '23AEE384': {
      code: '23AEE384',
      name: 'Propulsion Lab',
      short: 'Propulsion Lab',
      faculty: 'Dr. G. Chankya Pratap / Dr. R. Kannan',
      room: 'Propulsion Lab',
      gateSynergy: 'Propulsion (Sec 5)',
      type: 'lab'
    },
    '23AEE385': {
      code: '23AEE385',
      name: 'Low-speed Aerodynamics Lab',
      short: 'Low-Speed Aero Lab',
      faculty: 'Dr. Rajesh Senthil Kumar / Dr. Dheeraj Tripathi',
      room: 'Aero Lab',
      gateSynergy: 'Aerodynamics (Sec 3)',
      type: 'lab'
    },
    '23AEE386': {
      code: '23AEE386',
      name: 'Innovations Lab',
      short: 'Innovations Lab',
      faculty: 'Dr. V. Sivakumar',
      room: 'W301, AB 1',
      gateSynergy: null,
      type: 'lab'
    },
    '23LSE311': {
      code: '23LSE311',
      name: 'Life Skills for Engineers IV',
      short: 'Life Skills IV',
      faculty: 'CIR',
      room: 'W301, AB 1',
      gateSynergy: 'General Aptitude (GA)',
      type: 'core'
    },
    '23AEE341': {
      code: '23AEE341',
      name: 'Turbulent Flows',
      short: 'Turbulent Flows (PE-II)',
      faculty: 'Dr. Anand Raj',
      room: 'W401, AB 1',
      gateSynergy: 'Aerodynamics (Sec 3)',
      type: 'pe2'
    },
    '23AEE342': {
      code: '23AEE342',
      name: 'Composite Materials & Mechanics',
      short: 'Composites (PE-II)',
      faculty: 'Dr. S. Bhowmik',
      room: 'W301, AB 1',
      gateSynergy: 'Structures (Sec 4)',
      type: 'pe2'
    },
    '23AEE343': {
      code: '23AEE343',
      name: 'Air Breathing Engines',
      short: 'Air Breathing Eng (PE-II)',
      faculty: 'Dr. G. Chankya Pratap',
      room: 'W403, AB 1',
      gateSynergy: 'Propulsion (Sec 5)',
      type: 'pe2'
    },
    '23AEE352': {
      code: '23AEE352',
      name: 'Rocket & Spacecraft Propulsion',
      short: 'Rocket Prop (PE-III)',
      faculty: 'Dr. Anand Raj',
      room: 'W301, AB 1',
      gateSynergy: 'Propulsion & Space (Sec 2/5)',
      type: 'pe3'
    },
    '23AEE354': {
      code: '23AEE354',
      name: 'Computational Methods for Engineers',
      short: 'Comp Methods (PE-III)',
      faculty: 'Dr. Krishna Kumar',
      room: 'W403, AB 1',
      gateSynergy: 'Engg Mathematics (Sec 1)',
      type: 'pe3'
    }
  };

  // Weekly timetable template (1=Mon ... 5=Fri)
  function getDayCollegeSlots(weekday, settings) {
    const pe2 = settings.pe2;
    const pe3 = settings.pe3;
    const monLab = settings.labMode === 'mon_aero_thu_prop' ? '23AEE385' : '23AEE384';
    const thuLab = settings.labMode === 'mon_aero_thu_prop' ? '23AEE384' : '23AEE385';

    const map = {
      1: [
        { slotKey: 'S3', label: 'Slot 3', start: '09:40', end: '10:30', hours: 1, course: '23AEE311' },
        { slotKey: 'S4-5', label: 'Slots 4–5', start: '10:45', end: '12:25', hours: 2, course: '23AEE383' },
        { slotKey: 'S6', label: 'Slot 6', start: '12:25', end: '13:15', hours: 1, course: pe3 },
        { slotKey: 'S8-10', label: 'Slots 8–10', start: '14:05', end: '16:35', hours: 3, course: monLab }
      ],
      2: [
        { slotKey: 'S3', label: 'Slot 3', start: '09:40', end: '10:30', hours: 1, course: '23AEE311' },
        { slotKey: 'S7', label: 'Slot 7', start: '13:15', end: '14:05', hours: 1, course: pe2 },
        { slotKey: 'S8-10', label: 'Slots 8–10', start: '14:05', end: '16:35', hours: 3, course: '23AEE386' }
      ],
      3: [
        { slotKey: 'S2', label: 'Slot 2', start: '08:50', end: '09:40', hours: 1, course: pe2 },
        { slotKey: 'S3-5', label: 'Slots 3–5', start: '09:40', end: '12:25', hours: 3, course: '23LSE311' },
        { slotKey: 'S6', label: 'Slot 6', start: '12:25', end: '13:15', hours: 1, course: pe3 },
        { slotKey: 'S8-10', label: 'Slots 8–10', start: '14:05', end: '16:35', hours: 3, course: '23AEE383' }
      ],
      4: [
        { slotKey: 'S2', label: 'Slot 2', start: '08:50', end: '09:40', hours: 1, course: pe3 },
        { slotKey: 'S3', label: 'Slot 3', start: '09:40', end: '10:30', hours: 1, course: '23AEE311' },
        { slotKey: 'S4-6', label: 'Slots 4–6', start: '10:45', end: '13:15', hours: 3, course: '23AEE312' },
        { slotKey: 'S8-10', label: 'Slots 8–10', start: '14:05', end: '16:35', hours: 3, course: thuLab }
      ],
      5: [
        { slotKey: 'S2', label: 'Slot 2', start: '08:50', end: '09:40', hours: 1, course: '23AEE311' },
        { slotKey: 'S3', label: 'Slot 3', start: '09:40', end: '10:30', hours: 1, course: pe2 },
        { slotKey: 'S5', label: 'Slot 5', start: '11:35', end: '12:25', hours: 1, course: '23AEE312' }
      ]
    };
    return map[weekday] || [];
  }

  // =========================================================================
  // 2. GROUNDED AY 2026-2027 EVEN SEM CALENDAR (III Yr: Nov 16 – Mar 31)
  // =========================================================================
  const SAT_OVERRIDES = {
    '2026-11-21': { ttDay: 1, note: "Monday's Timetable" },
    '2026-12-05': { ttDay: 2, note: "Tuesday's Timetable" },
    '2026-12-19': { ttDay: 3, note: "Wednesday's Timetable" },
    '2027-01-09': { ttDay: 4, note: "Thursday's Timetable · Pongal Feast" },
    '2027-01-30': { ttDay: 5, note: "Friday's Timetable" },
    '2027-02-06': { ttDay: 1, note: "Monday's Timetable (Anokha Postponed)" },
    '2027-02-20': { ttDay: 2, note: "Tuesday's Timetable" },
    '2027-03-06': { ttDay: 3, note: "Wednesday's Timetable · Maha Sivarathri" },
    '2027-03-20': { ttDay: 4, note: "Thursday's Timetable · Ugadi Feast" }
  };

  const HOLIDAYS = {
    '2026-12-25': 'Christmas',
    '2027-01-01': 'New Year',
    '2027-01-15': 'Pongal',
    '2027-01-16': 'Uzhavar Thirunal',
    '2027-01-22': 'Thai Poosam (Revised)',
    '2027-01-26': 'Republic Day',
    '2027-03-10': 'Ramzan',
    '2027-03-26': 'Good Friday'
  };

  const WINTER_BREAK = new Set([
    '2027-01-11','2027-01-12','2027-01-13','2027-01-14',
    '2027-01-18','2027-01-19','2027-01-20','2027-01-21',
    '2027-01-23','2027-01-25'
  ]);

  const GATE_EXAM_DATES = new Set(['2027-02-14']);

  const SPECIAL_EVENTS = {
    '2026-11-16': 'Commencement of Even Sem (III Yr)',
    '2027-01-04': 'GATE 2027 City Allotment Notification',
    '2027-01-08': 'Pongal Celebration (Culturals)',
    '2027-01-27': 'Classes Resume (Post-Winter Break)',
    '2027-02-01': 'Mid-Term Exams Commence (Revised)',
    '2027-02-14': 'GATE 2027 Aerospace Engineering (AE) Exam',
    '2027-03-04': 'Amritotsavam',
    '2027-03-05': 'Amritotsavam',
    '2027-03-12': 'Institution Day',
    '2027-03-19': 'Ugadi Culturals · GATE 2027 Results',
    '2027-03-22': 'Campus Holi Celebration',
    '2027-03-30': 'Last Instruction Day (III Yr)',
    '2027-03-31': 'End-Semester Exams Commence (III Yr)'
  };

  function buildAcademicCalendar() {
    const cal = {};
    let cd = 0;
    const start = new Date('2026-11-16T00:00:00');
    const end = new Date('2027-03-31T00:00:00');
    for (let d = new Date(start); d <= end; d.setDate(d.getDate() + 1)) {
      const y = d.getFullYear();
      const m = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const ds = `${y}-${m}-${day}`;
      const dow = d.getDay(); // 0=Sun, 6=Sat

      let kind = 'holiday';
      let ttDay = null;
      let cdNum = null;
      let label = '';

      if (ds === '2027-03-31') {
        kind = 'exam';
        label = 'End-Semester Exams Commence';
      } else if (WINTER_BREAK.has(ds)) {
        kind = 'winter_break';
        label = 'Winter Break · GATE Sprint Day';
      } else if (HOLIDAYS[ds]) {
        kind = 'holiday';
        label = `Holiday · ${HOLIDAYS[ds]}`;
      } else if (dow === 0) {
        kind = 'holiday';
        label = 'Sunday Holiday';
      } else if (dow === 6) {
        if (SAT_OVERRIDES[ds]) {
          cd += 1;
          cdNum = cd;
          kind = 'sat_override';
          ttDay = SAT_OVERRIDES[ds].ttDay;
          label = SAT_OVERRIDES[ds].note;
        } else {
          kind = 'holiday';
          label = 'Saturday Holiday';
        }
      } else {
        cd += 1;
        cdNum = cd;
        kind = 'working';
        ttDay = dow;
        label = SPECIAL_EVENTS[ds] || 'Regular Instruction Day';
      }

      cal[ds] = {
        date: ds,
        dow,
        kind,
        cd: cdNum,
        ttDay,
        label,
        event: SPECIAL_EVENTS[ds] || null,
        isGateWeekend: GATE_EXAM_DATES.has(ds)
      };
    }
    return cal;
  }

  const ACADEMIC_CAL = buildAcademicCalendar();

  // =========================================================================
  // 3. GROUNDED GATE 2027 AE OFFICIAL SYLLABUS (IIT MADRAS)
  // =========================================================================
  const GATE_SYLLABUS = [
    {
      id: 'ga',
      title: 'General Aptitude (GA)',
      marks: '15 Marks',
      color: '#38bdf8',
      synergy: '23LSE311 Life Skills IV',
      topics: [
        { id: 'ga_1', name: 'Verbal Aptitude: Grammar, Vocabulary, Reading Comprehension', tier: 'Core' },
        { id: 'ga_2', name: 'Quantitative Aptitude: Data Interpretation, Ratios, Percentages, Powers', tier: 'Core' },
        { id: 'ga_3', name: 'Analytical Aptitude: Logic, Deduction, Numerical Relations', tier: 'Core' },
        { id: 'ga_4', name: 'Spatial Aptitude: Transformations, Paper Folding, Patterns', tier: 'Core' }
      ]
    },
    {
      id: 'math',
      title: 'Section 1: Engineering Mathematics',
      marks: '13–15 Marks',
      color: '#818cf8',
      synergy: '23AEE354 Comp. Methods (if opted)',
      topics: [
        { id: 'm_1', name: 'Linear Algebra: Matrices, Rank, Systems of Equations, Eigenvalues & Eigenvectors', tier: 'Core' },
        { id: 'm_2', name: 'Calculus: Limits, Maxima/Minima, Partial Derivatives, Gradient, Divergence, Curl', tier: 'Core' },
        { id: 'm_3', name: 'Vector Integral Calculus: Line/Surface/Volume Integrals, Stokes, Gauss & Green', tier: 'Core' },
        { id: 'm_4', name: 'Differential Equations: First-Order Linear ODEs, Higher-Order Constant-Coeff ODEs', tier: 'Core' },
        { id: 'm_5', name: 'Fourier Series, Complex Variables & Analytic Functions (Cauchy-Riemann)', tier: 'Special' },
        { id: 'm_6', name: 'Probability & Statistics: Bayes Theorem, Mean/Variance, Binomial/Normal/Poisson', tier: 'Special' }
      ]
    },
    {
      id: 'fm',
      title: 'Section 2: Flight Mechanics & Space Dynamics',
      marks: '15–20 Marks',
      color: '#34d399',
      synergy: '23AEE311 Flight Dynamics & Control',
      topics: [
        { id: 'fm_1', name: 'Standard Atmosphere, Pressure Altitude, EAS/CAS/IAS/TAS & Flight Instruments', tier: 'Core' },
        { id: 'fm_2', name: 'Airplane Performance: Drag Polar, Level Flight, Climb, Glide, Range & Endurance', tier: 'Core' },
        { id: 'fm_3', name: 'V-n Diagram, Load Factor, Turning Flight & Takeoff/Landing Performance', tier: 'Core' },
        { id: 'fm_4', name: 'Static Stability & Control: Longitudinal (Neutral Point, Static Margin) & Lateral-Directional', tier: 'Core' },
        { id: 'fm_5', name: 'Space Dynamics: Central Force Motion, Keplerian Orbits, Kepler Laws, Escape Velocity', tier: 'Core' },
        { id: 'fm_6', name: 'Dynamic Stability: EOM, Euler Angles, Longitudinal & Lateral Modes (Phugoid, Dutch Roll)', tier: 'Special' },
        { id: 'fm_7', name: 'Hohmann Orbital Transfers & Rigid Body Angular Momentum Balance', tier: 'Special' }
      ]
    },
    {
      id: 'aero',
      title: 'Section 3: Aerodynamics',
      marks: '20–25 Marks',
      color: '#f472b6',
      synergy: '23AEE341 Turbulent Flows & 23AEE385 Aero Lab',
      topics: [
        { id: 'ae_1', name: 'Basic Fluid Mechanics: Continuity, Momentum, Navier-Stokes, Stream/Potential Functions', tier: 'Core' },
        { id: 'ae_2', name: 'Potential Flows: Elementary Flows, Kutta-Joukowski Theorem, Circulation & Vorticity', tier: 'Core' },
        { id: 'ae_3', name: 'Airfoil Theory: Thin Airfoil Theory (Symmetric & Cambered), Aerodynamic Center', tier: 'Core' },
        { id: 'ae_4', name: 'Finite Wing Theory: Prandtl Lifting Line, Induced Drag, Elliptic Lift Distribution', tier: 'Core' },
        { id: 'ae_5', name: 'Viscous & Boundary Layer Flows: Blasius, Displacement/Momentum Thickness, Separation', tier: 'Core' },
        { id: 'ae_6', name: 'Compressible Flows: Isentropic Flow, Normal & Oblique Shocks, Prandtl-Meyer Expansion', tier: 'Core' },
        { id: 'ae_7', name: 'Nozzles & Diffusers: Converging-Diverging Nozzles, Choked Flow, Shock in Nozzle', tier: 'Core' },
        { id: 'ae_8', name: 'Fanno Flow, Rayleigh Flow & Pressure Measurement (U-tube Manometers, Pitot Probe)', tier: 'Special' }
      ]
    },
    {
      id: 'struct',
      title: 'Section 4: Aircraft Structures',
      marks: '15–20 Marks',
      color: '#fbbf24',
      synergy: '23AEE342 Composite Materials (if opted)',
      topics: [
        { id: 'st_1', name: 'Strength of Materials: Stress-Strain, Mohr Circle, Principal Stresses, Failure Theories', tier: 'Core' },
        { id: 'st_2', name: 'Beams & Columns: Bending, Shear Stress, Deflection, Euler Buckling of Columns', tier: 'Core' },
        { id: 'st_3', name: 'Energy Methods: Castigliano Theorems, Principle of Virtual Work, Trusses & Frames', tier: 'Core' },
        { id: 'st_4', name: 'Thin-Walled Flight Vehicle Structures: Shear Flow, Shear Center, Open & Closed Torsion (Bredt-Batho)', tier: 'Core' },
        { id: 'st_5', name: 'Structural Dynamics: Free & Forced Vibrations of SDOF (Undamped/Damped) & 2-DOF Systems', tier: 'Core' },
        { id: 'st_6', name: '2D Elasticity: Equilibrium & Compatibility Equations', tier: 'Special' }
      ]
    },
    {
      id: 'prop',
      title: 'Section 5: Propulsion',
      marks: '12–15 Marks',
      color: '#fb7185',
      synergy: '23AEE343 Air Breathing, 23AEE352 Rocket Prop, 23AEE384 Lab',
      topics: [
        { id: 'pr_1', name: 'Thermodynamics & Brayton Cycle: 1st/2nd Law, Entropy, Ideal & Real Gas Turbine Cycles', tier: 'Core' },
        { id: 'pr_2', name: 'Aircraft Engines: Thrust, Propulsive/Thermal Efficiency, Turbojet, Turbofan, Ramjet, Afterburners', tier: 'Core' },
        { id: 'pr_3', name: 'Non-Rotating Components: Subsonic/Supersonic Intakes, Nozzles, Combustors & Stoichiometry', tier: 'Core' },
        { id: 'pr_4', name: 'Turbomachinery: Axial & Centrifugal Compressors, Velocity Triangles, Degree of Reaction, Axial Turbines', tier: 'Core' },
        { id: 'pr_5', name: 'Rocket Propulsion: Thrust Equation, Specific Impulse, Delta-V, Multi-Staging, Solid & Liquid Rockets', tier: 'Core' },
        { id: 'pr_6', name: 'Turbine Blade Cooling & Compressor-Turbine Matching', tier: 'Special' }
      ]
    }
  ];

  // =========================================================================
  // 4. STATE & PERSISTENCE
  // =========================================================================
  const DEFAULT_STATE = {
    settings: {
      pe2: '23AEE343',
      pe3: '23AEE352',
      labMode: 'mon_prop_thu_aero',
      minAttendance: 75,
      gateTargetDate: '2027-02-14',
      cloudSyncUrl: ''
    },
    updatedAt: 0,
    selectedDate: TODAY_STR,
    activeTab: 'daily',
    calendarMonth: '2026-12',
    syllabusFilter: 'all',
    attendance: {},      // { 'YYYY-MM-DD': { slotKey: 'present'|'absent'|'cancelled' } }
    manualOffset: {},    // { courseCode: { attended: number, conducted: number } }
    studyDone: {},       // { 'YYYY-MM-DD': { blockId: boolean } }
    syllabus: {          // GA first pass marked done; { topicId: { concept: bool, pyq: bool, rev: bool } }
      ga_1: { concept: true, pyq: false, rev: false },
      ga_2: { concept: true, pyq: false, rev: false },
      ga_3: { concept: true, pyq: false, rev: false },
      ga_4: { concept: true, pyq: false, rev: false }
    },
    extraClasses: {},    // { 'YYYY-MM-DD': [ { id, start, end, hours, course, note } ] }
    customTasks: {},     // { 'YYYY-MM-DD': [ { id, start, end, title, note, done } ] }
    skippedGate: {},     // { 'YYYY-MM-DD': { blockId: 'skipped' | 'pushed' } }
    carriedGate: {}      // { 'YYYY-MM-DD': [ { id, start, end, hours, title, detail, tag, fromDate } ] }
  };

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return structuredClone(DEFAULT_STATE);
      const parsed = JSON.parse(raw);
      const merged = {
        ...structuredClone(DEFAULT_STATE),
        ...parsed,
        settings: { ...DEFAULT_STATE.settings, ...(parsed.settings || {}) }
      };
      // One-time migration to confirmed Feb 14 GATE AE date & current real local date
      if (!parsed.gateAeFeb14Migrated) {
        merged.settings.gateTargetDate = '2027-02-14';
        merged.gateAeFeb14Migrated = true;
      }
      if (!parsed.gaDoneDec24Migrated) {
        ['ga_1', 'ga_2', 'ga_3', 'ga_4'].forEach(id => {
          if (!merged.syllabus[id]) merged.syllabus[id] = { concept: true, pyq: false, rev: false };
          else merged.syllabus[id].concept = true;
        });
        merged.gaDoneDec24Migrated = true;
      }
      merged.selectedDate = getLocalTodayStr();
      merged.calendarMonth = merged.selectedDate.slice(0, 7);
      return merged;
    } catch (e) {
      return structuredClone(DEFAULT_STATE);
    }
  }

  let state = loadState();

  let syncDebounceTimer = null;

  function setSyncBadge(statusText, tone) {
    const hdrLbl = document.getElementById('headerSyncLabel');
    const modLbl = document.getElementById('modalSyncStatus');
    const hdrBtn = document.getElementById('headerSyncBtn');
    if (hdrLbl) hdrLbl.textContent = statusText;
    if (modLbl) modLbl.textContent = statusText;
    if (hdrBtn) {
      hdrBtn.classList.remove('text-slate-400', 'text-emerald-300', 'text-sky-300', 'text-rose-300', 'border-emerald-500/35', 'border-rose-500/35');
      if (tone === 'ok') hdrBtn.classList.add('text-emerald-300', 'border-emerald-500/35');
      else if (tone === 'busy') hdrBtn.classList.add('text-sky-300');
      else if (tone === 'err') hdrBtn.classList.add('text-rose-300', 'border-rose-500/35');
      else hdrBtn.classList.add('text-slate-400');
    }
  }

  async function pushToCloud(silent) {
    const url = (state.settings.cloudSyncUrl || '').trim();
    if (!url || !url.startsWith('https://')) {
      if (!silent) showToast('Enter a valid https:// Apps Script URL first.');
      return;
    }
    setSyncBadge('Syncing...', 'busy');
    try {
      const res = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(state)
      });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      setSyncBadge('Synced ✓', 'ok');
      if (!silent) showToast('Pushed latest logs to Cloud Sheet!');
    } catch (err) {
      setSyncBadge('Sync Err', 'err');
      if (!silent) showToast('Cloud push failed — check Apps Script deployment.');
    }
  }

  let isSyncBusy = false;

  async function pullFromCloud(forceOverwrite, silent) {
    const url = (state.settings.cloudSyncUrl || '').trim();
    if (!url || !url.startsWith('https://')) {
      if (!silent) showToast('Enter a valid https:// Apps Script URL first.');
      return;
    }
    if (isSyncBusy && silent) return;
    isSyncBusy = true;
    setSyncBadge('Pulling...', 'busy');
    try {
      const sep = url.includes('?') ? '&' : '?';
      const res = await fetch(url + sep + '_t=' + Date.now(), { method: 'GET', cache: 'no-store' });
      if (!res.ok) throw new Error('HTTP ' + res.status);
      const remote = await res.json();
      if (remote && remote.settings && (forceOverwrite || (remote.updatedAt || 0) > (state.updatedAt || 0))) {
        const keepUrl = state.settings.cloudSyncUrl;
        const keepTab = state.activeTab;
        const keepDate = state.selectedDate;
        const keepMonth = state.calendarMonth;
        const keepFilter = state.syllabusFilter;
        state = {
          ...structuredClone(DEFAULT_STATE),
          ...remote,
          activeTab: keepTab,
          selectedDate: keepDate,
          calendarMonth: keepMonth,
          syllabusFilter: keepFilter,
          settings: { ...DEFAULT_STATE.settings, ...(remote.settings || {}), cloudSyncUrl: keepUrl }
        };
        try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch (e) {}
        renderAll();
        if (!silent) showToast('Pulled latest logs from Cloud Sheet!');
      } else if (!silent) {
        showToast('Already up to date with Cloud Sheet.');
      }
      setSyncBadge('Synced ✓', 'ok');
    } catch (err) {
      setSyncBadge('Sync Err', 'err');
      if (!silent) showToast('Cloud pull failed — check Apps Script access is "Anyone".');
    } finally {
      isSyncBusy = false;
    }
  }

  // UI-only navigation state: never bumps updatedAt and never overwrites cloud data
  function saveUiState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  function saveState(skipCloud) {
    state.updatedAt = Date.now();
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Safe fallback in restricted sandbox
    }
    if (!skipCloud && state.settings.cloudSyncUrl && state.settings.cloudSyncUrl.startsWith('https://')) {
      clearTimeout(syncDebounceTimer);
      syncDebounceTimer = setTimeout(() => pushToCloud(true), 800);
    }
  }

  // =========================================================================
  // 5. DAILY GATE AE STUDY BLOCK GENERATOR (STARTS DAY 1 = DEC 9, 2026)
  // =========================================================================
  const GATE_START_STR = '2026-12-24';

  // Structured Day-by-Day Core Sprint starting Day 1 (Dec 24, 2026) — 53 days inclusive to Sun, Feb 14, 2027
  // Order: Flight Dynamics -> Propulsion -> Aerodynamics & Thermodynamics -> Structures & Vibrations (+ parallel Engg Math)
  const SPRINT_CURRICULUM = [
    // Stage 1: Days 1–7 (Dec 24–30) — Flight Dynamics & Space Dynamics (Parallel Math: Linear Algebra)
    { sub: 'Flight Dynamics · Atmosphere & Airspeeds', focus: 'ISA Standard Atmosphere, Pressure Altitude, IAS/CAS/EAS/TAS & Instruments', tag: 'Sec 2 · FD' },
    { sub: 'Flight Dynamics · Level Flight Performance', focus: 'Drag Polar, Thrust/Power Required & Available, Min Drag/Power Conditions', tag: 'Sec 2 · FD' },
    { sub: 'Flight Dynamics · Climb, Glide & Range', focus: 'Rate of Climb, Ceiling, Glide Angle, Breguet Range & Endurance', tag: 'Sec 2 · FD' },
    { sub: 'Flight Dynamics · V-n Diagram & Turns', focus: 'Load Factor, Level Turn Radius/Rate, Pull-Up & Takeoff/Landing', tag: 'Sec 2 · FD' },
    { sub: 'Flight Dynamics · Longitudinal Static Stability', focus: 'Neutral Point, Static Margin, Stick-Fixed/Free & Elevator Control', tag: 'Sec 2 · FD' },
    { sub: 'Flight Dynamics · Lateral-Directional & Dynamic', focus: 'Directional/Roll Stability, EOM, Phugoid, Short-Period & Dutch Roll Modes', tag: 'Sec 2 · FD' },
    { sub: 'Space Dynamics · Orbits & FD PYQs', focus: 'Central Force, Kepler Laws, Vis-Viva, Hohmann Transfer + Timed FD PYQs', tag: 'Sec 2 · PYQ' },

    // Stage 2: Days 8–14 (Dec 31 – Jan 6) — Propulsion (Parallel Math: Calculus & Vector Calculus)
    { sub: 'Propulsion · Thrust & Engine Cycles', focus: 'Thrust Equation, Propulsive/Thermal Efficiency, Ramjet & Turbojet', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · Turbofan, Turboprop & Afterburner', focus: 'Bypass Ratio, TSFC, Real Cycle Losses & Afterburner Analysis', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · Intakes, Nozzles & Combustors', focus: 'Subsonic/Supersonic Diffusers, Nozzle Efficiency & Stoichiometry', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · Axial Compressors', focus: 'Velocity Triangles, Work Done Factor, Degree of Reaction & Stall/Surge', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · Axial Turbines & Centrifugal', focus: 'Impulse vs Reaction Stages, Blade Cooling & Centrifugal Compressors', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · Rocket Propulsion & Staging', focus: 'Specific Impulse, Tsiolkovsky Delta-V, Multi-Staging & Solid/Liquid Rockets', tag: 'Sec 5 · Prop' },
    { sub: 'Propulsion · 15-Yr PYQ Consolidation', focus: 'Timed Propulsion PYQ Set + NAT Virtual Calculator Drills', tag: 'Sec 5 · PYQ' },

    // Stage 3: Days 15–23 (Jan 7–15) — Aerodynamics & Thermodynamics (Parallel Math: ODEs & PDEs)
    { sub: 'Thermodynamics · Laws, Entropy & Brayton', focus: '1st/2nd Law, Entropy, Ideal & Real Gas Turbine / Brayton Cycles', tag: 'Thermo · Core' },
    { sub: 'Aerodynamics · Fluid Kinematics & Potential Flow', focus: 'Continuity, Momentum, Navier-Stokes, Stream/Potential Functions & Circulation', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Kutta-Joukowski & Airfoil Theory', focus: 'Thin Airfoil Theory (Symmetric & Cambered), Lift Slope & Aero Center', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Finite Wing Theory', focus: 'Prandtl Lifting Line, Induced Drag, Aspect Ratio & Elliptic Distribution', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Boundary Layer & Viscous Flow', focus: 'Blasius Solution, Displacement/Momentum Thickness & Flow Separation', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Isentropic Compressible Flow', focus: 'Mach Relations, Stagnation Properties & Area-Mach Relation', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Normal & Oblique Shocks', focus: 'Normal Shock Relations, θ-β-M Diagram & Prandtl-Meyer Expansion Fans', tag: 'Sec 3 · Aero' },
    { sub: 'Aerodynamics · Nozzles, Fanno & Rayleigh', focus: 'C-D Nozzles, Choked Flow, Shock in Nozzle + Fanno/Rayleigh Flow', tag: 'Sec 3 · Aero' },
    { sub: 'Aero + Thermo · PYQ Consolidation', focus: 'Timed Aerodynamics & Thermodynamics PYQ Marathon', tag: 'Sec 3 · PYQ' },

    // Stage 4: Days 24–31 (Jan 16–23) — Structures & Vibrations (Parallel Math: Complex, Prob & Stats)
    { sub: 'Structures · Stress, Strain & Mohr Circle', focus: 'Principal Stresses, Mohr Circle, Hooke Law & Failure Theories', tag: 'Sec 4 · Struct' },
    { sub: 'Structures · Beam Bending & Deflection', focus: 'Euler-Bernoulli Bending, Shear Stress Distribution & Beam Deflections', tag: 'Sec 4 · Struct' },
    { sub: 'Structures · Buckling & Energy Methods', focus: 'Euler Column Buckling, Castigliano Theorems, Virtual Work & Trusses', tag: 'Sec 4 · Struct' },
    { sub: 'Structures · Thin-Walled Shear Flow', focus: 'Open & Closed Section Shear Flow, Shear Center & Wing Box Idealization', tag: 'Sec 4 · Struct' },
    { sub: 'Structures · Thin-Walled Torsion & 2D Elasticity', focus: 'Bredt-Batho Torsion, Multi-Cell Twist Rate & 2D Compatibility Eqns', tag: 'Sec 4 · Struct' },
    { sub: 'Vibrations · SDOF Free & Forced', focus: 'Undamped/Damped Free Vibration, Resonance, Harmonic Excitation & Transmissibility', tag: 'Sec 4 · Vib' },
    { sub: 'Vibrations · 2-DOF Modes & Frequencies', focus: 'Mass/Stiffness Matrices, Eigenvalues, Mode Shapes & Continuous Beams', tag: 'Sec 4 · Vib' },
    { sub: 'Structures & Vibrations · PYQ Set', focus: 'Timed Structures & Vibrations PYQ Marathon + Formula Sheet', tag: 'Sec 4 · PYQ' }
  ];

  const WINTER_SPRINT_PLAN = [
    { sub: 'Full Mock #1 + Aerodynamics PYQs', focus: 'Full 3-Hr GATE AE CBT Mock #1 (9:30 AM) + Aerodynamics 15-Yr PYQ Review', tag: 'Mock #1' },
    { sub: 'Special Topics · Fanno & Rayleigh', focus: 'Fanno/Rayleigh Flow, Pitot/Manometers + Error-Log Patching from Mock #1', tag: 'Special · Sec 3' },
    { sub: 'Full Mock #2 + Structures PYQs', focus: 'Full 3-Hr GATE AE CBT Mock #2 (2:30 PM Shift) + Thin-Walled Structures PYQs', tag: 'Mock #2' },
    { sub: 'Special Topics · Dynamic Stability', focus: 'EOM, Euler Angles, Phugoid/Short-Period/Dutch Roll Modes + Hohmann Transfers', tag: 'Special · Sec 2' },
    { sub: 'Full Mock #3 + Flight Mech PYQs', focus: 'Full 3-Hr GATE AE CBT Mock #3 (9:30 AM) + Performance & Stability PYQ Marathon', tag: 'Mock #3' },
    { sub: 'Special Topics · Math & Elasticity', focus: 'Probability/Statistics, Fourier/Complex + 2D Elasticity Compatibility Eqns', tag: 'Special · Sec 1/4' },
    { sub: 'Full Mock #4 + Propulsion PYQs', focus: 'Full 3-Hr GATE AE CBT Mock #4 (2:30 PM) + Compressors, Brayton & Rocket PYQs', tag: 'Mock #4' },
    { sub: 'NAT Accuracy & Virtual Calc Day', focus: 'Zero-negative-marking NAT marathon across all 5 AE sections using GATE virtual calc', tag: 'NAT Marathon' },
    { sub: 'Full Mock #5 + Weak-Area Repair', focus: 'Full 3-Hr GATE AE CBT Mock #5 (9:30 AM) + Deep Error Notebook Surgery', tag: 'Mock #5' }
  ];

  function getTotalSprintDays() {
    const target = (state && state.settings && state.settings.gateTargetDate) || '2027-02-14';
    return Math.max(1, Math.floor((new Date(target + 'T00:00:00') - new Date(GATE_START_STR + 'T00:00:00')) / 86400000) + 1);
  }

  function getGateSprintDay(dateStr) {
    const target = (state && state.settings && state.settings.gateTargetDate) || '2027-02-14';
    if (dateStr < GATE_START_STR || dateStr > target) return null;
    return Math.floor((new Date(dateStr + 'T00:00:00') - new Date(GATE_START_STR + 'T00:00:00')) / 86400000) + 1;
  }

  function getStudyPhase(dateStr) {
    const target = (state && state.settings && state.settings.gateTargetDate) || '2027-02-14';
    if (dateStr < GATE_START_STR) return 'pre_gate';
    if (dateStr > target) return 'post_gate';
    // Last 6 days before exam day = Exam Taper
    const taperStart = shiftDate(target, -5);
    if (dateStr >= taperStart) return 'exam';
    if (dateStr >= '2027-02-01' && dateStr <= '2027-02-08') return 'midterm';
    if (dateStr >= '2027-01-10' && dateStr <= '2027-01-26') return 'winter';
    return 'core';
  }

  function getDailyRoutineAnchors(calDay) {
    const phase = getStudyPhase(calDay.date);
    if (phase === 'pre_gate' || phase === 'post_gate') return [];
    return [
      {
        sortTime: '07:00',
        start: '07:00', end: '08:00',
        title: 'Wake Up & Slow Start (Zero Morning Study)',
        detail: 'Freshen up, hydrate, light review only if needed — save cognitive fuel for night prime',
        tag: 'Wake 7 AM',
        icon: 'sunrise'
      },
      {
        sortTime: '08:00',
        start: '08:00', end: '08:40',
        title: 'Breakfast Anchor (Fixed 8:00 AM)',
        detail: calDay.ttDay ? 'Eat right at 8:00 AM before heading to AB-1 classes' : 'Eat right at 8:00 AM before your daytime sprint',
        tag: 'Meal · 8 AM',
        icon: 'utensils'
      },
      {
        sortTime: '20:00',
        start: '20:00', end: '20:45',
        title: 'Dinner Anchor (Fixed 8:00 PM)',
        detail: 'Strict 8:00 PM dinner break & mental reset before Night Owl Prime Sessions',
        tag: 'Meal · 8 PM',
        icon: 'utensils'
      },
      {
        sortTime: '26:00',
        start: '02:00', end: '02:30',
        title: 'Wind Down & Lights Out (2:00–3:00 AM)',
        detail: 'Close notes, set tomorrow’s target, and get solid sleep until 7:00 AM wake-up',
        tag: 'Sleep Window',
        icon: 'moon'
      }
    ];
  }

  function getDailyGateBlocks(calDay) {
    const phase = getStudyPhase(calDay.date);
    // No GATE blocks before Day 1 (Dec 24, 2026) or after GATE exam window (Feb 21, 2027)
    if (phase === 'pre_gate' || phase === 'post_gate') return [];

    const sprintDay = getGateSprintDay(calDay.date); // Day 1 = Dec 9, 2026
    const curr = sprintDay <= SPRINT_CURRICULUM.length
      ? SPRINT_CURRICULUM[sprintDay - 1]
      : WINTER_SPRINT_PLAN[(sprintDay - 1) % WINTER_SPRINT_PLAN.length];

    // Phase 4: GATE 2027 Exam Window (Feb 6 – Feb 21) -> Calm Night-Owl Taper
    if (phase === 'exam') {
      return [
        {
          id: 'g_taper_eve',
          sortTime: '18:30',
          start: '18:30', end: '19:45', hours: 1.25,
          title: calDay.isGateWeekend ? 'Pre-Dinner Calm Formula Scan' : 'High-Yield Formula & Error-Log Refresh',
          detail: calDay.isGateWeekend
            ? 'Light glance at standard atmosphere, shock tables, Bredt-Batho & Brayton relations before 8 PM dinner'
            : 'Quick 1.25h revision of weak NAT formulas & virtual calculator speed',
          tag: 'Exam Taper'
        },
        {
          id: 'g_taper_night',
          sortTime: '21:15',
          start: '21:15', end: '22:45', hours: 1.5,
          title: 'Night Light Mixed PYQs (15 Qs) + General Aptitude',
          detail: 'Keep pattern recognition sharp; wind down early if your AE shift is next morning',
          tag: 'Stay Sharp'
        }
      ];
    }

    // Non-college day (Holiday or 17-Day Winter Break) -> Night-Owl Full Sprint (Zero pre-8AM study!)
    if (!calDay.ttDay) {
      const isWinter = calDay.kind === 'winter_break' || phase === 'winter';
      const plan = isWinter ? WINTER_SPRINT_PLAN[(sprintDay - 33 + 90) % WINTER_SPRINT_PLAN.length] : curr;
      return [
        {
          id: 'g_cbt',
          sortTime: '09:30',
          start: '09:30', end: '12:30', hours: 3.0,
          title: isWinter ? 'Timed 3-Hr GATE AE CBT Mock (Forenoon Shift)' : `Daytime Deep PYQ Block: ${curr.sub}`,
          detail: isWinter ? 'Post-8AM breakfast simulation of official IIT Madras shift (9:30–12:30) with virtual calculator' : `Solve 25–30 GATE AE PYQs on ${curr.focus}`,
          tag: isWinter ? 'CBT Shift 1' : 'PYQ Set'
        },
        {
          id: 'g_ana',
          sortTime: '14:30',
          start: '14:30', end: '16:30', hours: 2.0,
          title: isWinter ? 'Mock Error-Log Analysis & Weak-Topic Patching' : 'NAT Precision & Virtual Calculator Drill',
          detail: 'Log conceptual vs silly errors; re-solve missed numericals without looking at solutions',
          tag: 'Accuracy Drill'
        },
        {
          id: 'g_pre_din',
          sortTime: '18:00',
          start: '18:00', end: '19:45', hours: 1.75,
          title: 'Pre-Dinner Sprint: Parallel Engg Math + GA Rev',
          detail: 'GA done once! 20m timed GA maintenance + 85m Engg Math & NAT practice (wraps before 8 PM dinner)',
          tag: 'Math + GA Rev'
        },
        {
          id: 'g_night1',
          sortTime: '21:00',
          start: '21:00', end: '23:30', hours: 2.5,
          title: `Night Owl Prime Block 1: ${plan.sub}`,
          detail: `Peak night-focus deep dive: ${plan.focus}`,
          tag: plan.tag
        },
        {
          id: 'g_night2',
          sortTime: '23:45',
          start: '23:45', end: '01:45', hours: 2.0,
          title: 'Late-Night Prime Block 2: PYQs + Formula Sheet Recall',
          detail: 'High-silence late-night problem solving + update 1-page formula sheet before 2 AM wind-down',
          tag: 'Night Owl Peak'
        }
      ];
    }

    // College Working Day -> Night-Owl Schedule (Zero Morning Study! Fixed 8 AM & 8 PM Meals!)
    const blocks = [];

    // Tuesday golden midday window (Slots 4, 5, 6 free: 10:45–13:15)
    if (calDay.ttDay === 2) {
      blocks.push({
        id: 'g_tue_gap',
        sortTime: '10:45',
        start: '10:45', end: '12:30', hours: 1.75,
        title: 'Tuesday Midday Gap Sprint (Slots 4–5 Free)',
        detail: `Quiet-room PYQ drill on ${curr.sub}, then early lunch before 1:15 PM PE-II`,
        tag: 'Golden Gap'
      });
    }

    // Friday golden afternoon window (Slots 6–10 free: 12:25–16:35)
    if (calDay.ttDay === 5) {
      blocks.push({
        id: 'g_fri_gap',
        sortTime: '14:00',
        start: '14:00', end: '16:30', hours: 2.5,
        title: 'Friday Afternoon GATE Mini-Mock / PYQ Marathon (Slots 8–10 Free)',
        detail: 'Matches official Afternoon CBT shift window! Timed subject test or 30 mixed AE PYQs',
        tag: 'CBT Shift 2'
      });
    }

    const mathFocus = sprintDay <= 7 ? 'Linear Algebra (Matrices, Rank, Eigenvalues)'
      : sprintDay <= 14 ? 'Calculus & Vector Calculus (Stokes, Gauss, Green)'
      : sprintDay <= 23 ? 'Differential Equations (1st/Higher-Order ODEs)'
      : 'Complex Variables, Fourier, Prob & Stats + Math PYQs';

    // Pre-Dinner Parallel Math + GA Maintenance (GA done once!)
    blocks.push({
      id: 'g_pre_din',
      sortTime: '18:15',
      start: '18:15', end: '19:45', hours: 1.5,
      title: phase === 'midterm' ? 'Pre-Dinner: Mid-Term + GATE Overlap Prep' : 'Parallel Engg Math (70m) + GA Maintenance (20m)',
      detail: phase === 'midterm'
        ? 'Cover VI Sem Mid-Term topics with GATE overlap (Flight Dynamics, Propulsion, Aero/Structures) before 8 PM dinner'
        : `GA first pass done! 20m light GA PYQs + 70m Math: ${mathFocus} (wraps by 7:45 PM for 8 PM dinner)`,
      tag: phase === 'midterm' ? 'Mid-Term Sync' : 'Math + GA Rev'
    });

    // Night Owl Prime Block 1 (21:00 – 23:30)
    blocks.push({
      id: 'g_night1',
      sortTime: '21:00',
      start: '21:00', end: '23:30', hours: 2.5,
      title: phase === 'midterm' ? `Day ${sprintDay} Night Revision: High-Yield NATs & Error Log` : `Day ${sprintDay} Night Prime 1: ${curr.sub}`,
      detail: phase === 'midterm'
        ? 'Targeted GATE AE formula & NAT accuracy session alongside Mid-Term prep'
        : `Your peak focus window! Deep Core concepts + short notes on ${curr.focus}`,
      tag: phase === 'midterm' ? 'Mid-Term Balance' : curr.tag
    });

    // Late-Night Prime Block 2 (23:45 – 01:45 AM)
    blocks.push({
      id: 'g_night2',
      sortTime: '23:45',
      start: '23:45', end: '01:45', hours: 2.0,
      title: phase === 'midterm' ? 'Late-Night Formula Recall & 10 Mixed PYQs' : `Late-Night Prime 2: PYQ Drill (${curr.sub})`,
      detail: phase === 'midterm'
        ? 'Light active recall + virtual calculator drills before 2 AM wind-down'
        : `Zero-distraction 15–20 GATE AE PYQs on today’s topic + formula sheet update before 2 AM sleep`,
      tag: 'Night Owl Peak'
    });

    return blocks;
  }

  // =========================================================================
  // 6. ATTENDANCE ENGINE (ACROSS ALL 90 CLASS DAYS)
  // =========================================================================
  function getActiveCourses() {
    return [
      '23AEE311',
      '23AEE312',
      state.settings.pe2,
      state.settings.pe3,
      '23AEE383',
      '23AEE384',
      '23AEE385',
      '23AEE386',
      '23LSE311'
    ];
  }

  function computeAttendanceStats() {
    const active = getActiveCourses();
    const stats = {};
    active.forEach(code => {
      const offset = state.manualOffset[code] || { attended: 0, conducted: 0 };
      stats[code] = {
        code,
        course: COURSE_CATALOG[code],
        totalSemHours: 0,
        conducted: Number(offset.conducted) || 0,
        attended: Number(offset.attended) || 0,
        absent: Math.max(0, (Number(offset.conducted) || 0) - (Number(offset.attended) || 0)),
        cancelled: 0
      };
    });

    Object.values(ACADEMIC_CAL).forEach(day => {
      const baseSlots = day.ttDay ? getDayCollegeSlots(day.ttDay, state.settings) : [];
      const extras = (state.extraClasses && state.extraClasses[day.date]) ? state.extraClasses[day.date].map(ex => ({
        slotKey: ex.id,
        hours: Number(ex.hours) || 1,
        course: ex.course
      })) : [];
      const allSlots = [...baseSlots, ...extras];
      if (allSlots.length === 0) return;

      const dayLog = state.attendance[day.date] || {};
      allSlots.forEach(slot => {
        if (!stats[slot.course]) return;
        const status = dayLog[slot.slotKey];
        if (status !== 'cancelled') {
          stats[slot.course].totalSemHours += slot.hours;
        } else {
          stats[slot.course].cancelled += slot.hours;
        }
        if (status === 'present') {
          stats[slot.course].conducted += slot.hours;
          stats[slot.course].attended += slot.hours;
        } else if (status === 'absent') {
          stats[slot.course].conducted += slot.hours;
          stats[slot.course].absent += slot.hours;
        }
      });
    });

    const minPct = state.settings.minAttendance;
    const minFrac = minPct / 100;

    Object.values(stats).forEach(s => {
      s.currentPct = s.conducted > 0 ? (s.attended / s.conducted) * 100 : null;
      s.maxAbsentAllowed = Math.floor(s.totalSemHours * (1 - minFrac));
      s.safeBunksLeft = Math.max(0, s.maxAbsentAllowed - s.absent);
      if (s.conducted > 0 && s.currentPct < minPct) {
        s.recoverNeeded = Math.max(1, Math.ceil((minFrac * s.conducted - s.attended) / (1 - minFrac)));
      } else {
        s.recoverNeeded = 0;
      }
      s.isSafe = s.currentPct === null ? true : s.currentPct >= minPct;
    });

    return stats;
  }

  // =========================================================================
  // 7. HELPER UTILITIES
  // =========================================================================
  function formatDateHuman(dateStr) {
    const d = new Date(dateStr + 'T00:00:00');
    return d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' });
  }

  function weekdayName(ttDay) {
    return ['', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'][ttDay] || '';
  }

  function shiftDate(dateStr, delta) {
    const d = new Date(dateStr + 'T00:00:00');
    d.setDate(d.getDate() + delta);
    const minD = new Date('2026-11-16T00:00:00');
    const maxD = new Date('2027-03-31T00:00:00');
    if (d < minD || d > maxD) return dateStr;
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  }

  let toastTimer = null;
  function showToast(msg) {
    const box = document.getElementById('toastBox');
    const txt = document.getElementById('toastText');
    txt.textContent = msg;
    box.classList.remove('opacity-0', 'translate-y-2');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      box.classList.add('opacity-0', 'translate-y-2');
    }, 2600);
  }

  // =========================================================================
  // 8. RENDERERS
  // =========================================================================
  let attendanceChartInst = null;
  let syllabusChartInst = null;

  function updateLiveClockAndCountdown() {
    const now = new Date();
    const dateEl = document.getElementById('headerLiveDate');
    const clockEl = document.getElementById('headerLiveClock');
    const cdEl = document.getElementById('headerCountdown');
    if (dateEl) {
      dateEl.textContent = now.toLocaleDateString('en-IN', { weekday: 'short', day: '2-digit', month: 'short' });
    }
    if (clockEl) {
      clockEl.textContent = now.toLocaleTimeString('en-IN', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' });
    }
    if (cdEl) {
      const targetStr = (state && state.settings && state.settings.gateTargetDate) || '2027-02-14';
      const targetMs = new Date(targetStr + 'T09:30:00').getTime();
      const diff = Math.max(0, targetMs - now.getTime());
      const d = Math.floor(diff / 86400000);
      const h = Math.floor((diff % 86400000) / 3600000);
      const m = Math.floor((diff % 3600000) / 60000);
      const s = Math.floor((diff % 60000) / 1000);
      cdEl.textContent = diff === 0 ? 'EXAM TIME!' : `${d}d ${String(h).padStart(2,'0')}h ${String(m).padStart(2,'0')}m ${String(s).padStart(2,'0')}s`;
    }
    // Midnight rollover check
    const freshToday = getLocalTodayStr();
    if (freshToday !== TODAY_STR) {
      TODAY_STR = freshToday;
      if (state.selectedDate < TODAY_STR) state.selectedDate = TODAY_STR;
      renderAll();
    }
  }

  function renderHeaderAndKPIs() {
    updateLiveClockAndCountdown();
    document.getElementById('headerTargetDate').textContent = formatDateHuman(state.settings.gateTargetDate);

    // Attendance KPIs
    const stats = computeAttendanceStats();
    const list = Object.values(stats);
    const totalAtt = list.reduce((a, b) => a + b.attended, 0);
    const totalCond = list.reduce((a, b) => a + b.conducted, 0);
    const overallPct = totalCond > 0 ? ((totalAtt / totalCond) * 100).toFixed(1) : null;

    document.getElementById('kpiAttendancePct').textContent = overallPct !== null ? `${overallPct}%` : '—';
    document.getElementById('kpiAttendanceNote').textContent = totalCond > 0 ? `${totalAtt}/${totalCond} hrs logged` : 'Sync CD 1–19 to start';

    const safeCount = list.filter(s => s.isSafe).length;
    document.getElementById('kpiSafeCourses').textContent = `${safeCount} / ${list.length}`;
    document.getElementById('kpiThresholdLabel').textContent = `Target ≥ ${state.settings.minAttendance}%`;

    // Syllabus KPIs
    let totalChecks = 0;
    let doneChecks = 0;
    GATE_SYLLABUS.forEach(sec => {
      sec.topics.forEach(t => {
        totalChecks += 3;
        const rec = state.syllabus[t.id] || {};
        if (rec.concept) doneChecks++;
        if (rec.pyq) doneChecks++;
        if (rec.rev) doneChecks++;
      });
    });
    const sylPct = totalChecks > 0 ? Math.round((doneChecks / totalChecks) * 100) : 0;
    document.getElementById('kpiSyllabusPct').textContent = `${sylPct}%`;
    document.getElementById('kpiSyllabusCount').textContent = `${doneChecks} / ${totalChecks} checks`;

    // Selected Day Study KPI (respects skipped/pushed + carried-over blocks)
    const calDay = ACADEMIC_CAL[state.selectedDate] || ACADEMIC_CAL[TODAY_STR];
    const baseGate = getDailyGateBlocks(calDay);
    const carried = (state.carriedGate && state.carriedGate[calDay.date]) ? state.carriedGate[calDay.date] : [];
    const skipMap = (state.skippedGate && state.skippedGate[calDay.date]) ? state.skippedGate[calDay.date] : {};
    const activeGate = [...baseGate, ...carried].filter(b => !skipMap[b.id]);
    const doneMap = state.studyDone[calDay.date] || {};
    const doneBlocks = activeGate.filter(b => doneMap[b.id]).length;
    const plannedHrs = activeGate.reduce((acc, b) => acc + (Number(b.hours) || 0), 0);
    document.getElementById('kpiDayStudy').textContent = `${doneBlocks} / ${activeGate.length}`;
    document.getElementById('kpiDayStudyHrs').textContent = `${plannedHrs.toFixed(1)}h active`;
  }

  function renderDailyView() {
    const calDay = ACADEMIC_CAL[state.selectedDate] || ACADEMIC_CAL[TODAY_STR];
    document.getElementById('datePickerInput').value = calDay.date;

    // Banner
    const badgeStyles = {
      working: 'bg-sky-500/15 text-sky-300 border-sky-500/35',
      sat_override: 'bg-amber-500/15 text-amber-300 border-amber-500/35',
      winter_break: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40',
      holiday: 'bg-slate-700/60 text-slate-300 border-slate-600',
      exam: 'bg-rose-500/15 text-rose-300 border-rose-500/35'
    };
    const badgeText = calDay.cd ? `CD ${calDay.cd} / 90` : (calDay.kind === 'winter_break' ? 'WINTER BREAK' : 'NO CLASSES');
    const sprintDay = getGateSprintDay(calDay.date);
    const phase = getStudyPhase(calDay.date);
    const totalSprint = getTotalSprintDays();
    const gateDayBadge = sprintDay && sprintDay <= totalSprint
      ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">GATE DAY ${sprintDay} / ${totalSprint}</span>`
      : phase === 'pre_gate'
        ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-slate-800 text-slate-400 border border-slate-700">PRE-GATE (STARTS DEC 24)</span>`
        : phase === 'post_gate'
          ? `<span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-500/35">POST-GATE · END-SEM FOCUS</span>`
          : '';
    const ttNote = calDay.ttDay
      ? `Follows ${weekdayName(calDay.ttDay)}'s Timetable`
      : (phase === 'pre_gate' || phase === 'post_gate' ? 'Holiday / No College Classes' : 'Full-Day GATE AE Sprint Mode');

    document.getElementById('dayMetaBanner').innerHTML = `
      <div>
        <div class="flex flex-wrap items-center gap-2">
          <h2 class="text-base sm:text-lg font-bold text-white">${formatDateHuman(calDay.date)}</h2>
          <span class="px-2.5 py-0.5 rounded-full text-[11px] font-mono font-bold border ${badgeStyles[calDay.kind]}">${badgeText}</span>
          ${gateDayBadge}
          ${calDay.isGateWeekend ? '<span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/40">GATE 2027 EXAM WINDOW</span>' : ''}
        </div>
        <p class="text-xs text-slate-400 mt-1">${ttNote} · <span class="text-slate-200">${calDay.label}</span></p>
      </div>
    `;

    // Quick actions: + Extra Class, + Other Work, plus All Present / All Absent
    const baseCollegeSlots = calDay.ttDay ? getDayCollegeSlots(calDay.ttDay, state.settings) : [];
    const dayExtras = (state.extraClasses && state.extraClasses[calDay.date]) ? state.extraClasses[calDay.date].map(ex => ({
      slotKey: ex.id,
      label: ex.note || 'Extra Class',
      start: ex.start,
      end: ex.end,
      hours: Number(ex.hours) || 1,
      course: ex.course,
      isExtra: true
    })) : [];
    const collegeSlots = [...baseCollegeSlots, ...dayExtras];

    const quickBox = document.getElementById('dailyQuickActions');
    quickBox.innerHTML = `
      <button type="button" id="openExtraClassBtn" class="px-2.5 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/35 text-amber-300 text-[11px] font-semibold transition">+ Extra Class</button>
      <button type="button" id="openOtherWorkBtn" class="px-2.5 py-1.5 rounded-lg bg-fuchsia-500/15 hover:bg-fuchsia-500/25 border border-fuchsia-500/35 text-fuchsia-300 text-[11px] font-semibold transition">+ Other Work</button>
      ${collegeSlots.length > 0 ? `
        <button type="button" id="markDayPresentBtn" class="px-2.5 py-1.5 rounded-lg bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/35 text-emerald-300 text-[11px] font-semibold transition">All P</button>
        <button type="button" id="markDayAbsentBtn" class="px-2.5 py-1.5 rounded-lg bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/35 text-rose-300 text-[11px] font-semibold transition">All A</button>
      ` : ''}
    `;
    document.getElementById('openExtraClassBtn').addEventListener('click', openExtraClassModal);
    document.getElementById('openOtherWorkBtn').addEventListener('click', openOtherWorkModal);
    if (collegeSlots.length > 0) {
      document.getElementById('markDayPresentBtn').addEventListener('click', () => setWholeDayAttendance(calDay.date, collegeSlots, 'present'));
      document.getElementById('markDayAbsentBtn').addEventListener('click', () => setWholeDayAttendance(calDay.date, collegeSlots, 'absent'));
    }

    // Merge & sort timeline items (college + extra classes + GATE + carried GATE + other work + routine anchors)
    const baseGateBlocks = getDailyGateBlocks(calDay);
    const carriedBlocks = (state.carriedGate && state.carriedGate[calDay.date]) ? state.carriedGate[calDay.date].map(c => ({ ...c, isCarried: true })) : [];
    const gateBlocks = [...baseGateBlocks, ...carriedBlocks];
    const otherWorkList = (state.customTasks && state.customTasks[calDay.date]) ? state.customTasks[calDay.date] : [];
    const routineAnchors = getDailyRoutineAnchors(calDay);
    const dayAtt = state.attendance[calDay.date] || {};
    const dayStudy = state.studyDone[calDay.date] || {};
    const daySkipped = (state.skippedGate && state.skippedGate[calDay.date]) ? state.skippedGate[calDay.date] : {};

    function toSortKey(hhmm) {
      if (!hhmm) return '12:00';
      const h = parseInt(hhmm.slice(0, 2), 10);
      // Treat 00:00–05:59 as late-night after 23:59 so night-owl chronology stays intact
      if (h < 6) return String(h + 24).padStart(2, '0') + hhmm.slice(2);
      return hhmm;
    }

    const timeline = [
      ...collegeSlots.map(s => ({ kind: 'college', sortTime: toSortKey(s.start), data: s })),
      ...gateBlocks.map(g => ({ kind: 'gate', sortTime: g.sortTime || toSortKey(g.start), data: g })),
      ...otherWorkList.map(w => ({ kind: 'work', sortTime: toSortKey(w.start), data: w })),
      ...routineAnchors.map(r => ({ kind: 'routine', sortTime: r.sortTime, data: r }))
    ].sort((a, b) => a.sortTime.localeCompare(b.sortTime));

    const isViewingToday = calDay.date === TODAY_STR;
    const nowObj = new Date();
    let nowMins = nowObj.getHours() * 60 + nowObj.getMinutes();
    if (nowObj.getHours() < 6) nowMins += 24 * 60; // align 00:00–05:59 with night-owl timeline

    function getTimeStatus(startStr, endStr) {
      if (!isViewingToday || !startStr || !endStr) return 'upcoming';
      const parseM = (str) => {
        const [hh, mm] = str.split(':').map(Number);
        return (hh < 6 ? hh + 24 : hh) * 60 + mm;
      };
      const sM = parseM(startStr);
      let eM = parseM(endStr);
      if (eM < sM) eM += 24 * 60;
      if (nowMins >= sM && nowMins < eM) return 'live';
      if (nowMins >= eM) return 'past';
      return 'upcoming';
    }

    const listEl = document.getElementById('dailyTimelineList');
    if (timeline.length === 0) {
      listEl.innerHTML = `
        <div class="rounded-xl p-6 text-center bg-slate-900/60 border border-slate-800 space-y-2">
          <div class="text-sm font-semibold text-slate-200">${phase === 'pre_gate' ? 'Pre-GATE Holiday (No Classes)' : 'Post-GATE Holiday'}</div>
          <p class="text-xs text-slate-400">${phase === 'pre_gate' ? 'Your structured 59-day GATE AE sprint starts on Day 1 (Thu, Dec 24, 2026).' : 'GATE 2027 window has wrapped — recharge or prep for VI Sem End-Sems (Mar 31).'}</p>
        </div>
      `;
    } else {
    listEl.innerHTML = timeline.map(item => {
      const tStatus = getTimeStatus(item.data.start, item.data.end);
      const liveBadge = tStatus === 'live'
        ? '<span class="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-400/50 animate-pulse">● LIVE NOW</span>'
        : '';
      const liveRing = tStatus === 'live' ? 'ring-2 ring-emerald-400/60 shadow-lg shadow-emerald-500/10' : (tStatus === 'past' ? 'opacity-70' : '');

      if (item.kind === 'college') {
        const s = item.data;
        const c = COURSE_CATALOG[s.course];
        const st = dayAtt[s.slotKey] || 'unmarked';
        const isOff = st === 'cancelled';
        return `
          <div class="rounded-xl p-3.5 bg-slate-900/80 border ${st === 'present' ? 'border-emerald-500/40' : st === 'absent' ? 'border-rose-500/40' : isOff ? 'border-slate-700/60 opacity-60' : s.isExtra ? 'border-amber-500/40' : 'border-slate-800'} ${liveRing} flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition">
            <div class="flex items-start gap-3">
              <div class="w-24 shrink-0">
                <div class="font-mono text-xs font-bold text-slate-200">${s.start}–${s.end}</div>
                <div class="text-[10px] text-slate-400">${s.label} (${s.hours}h)</div>
              </div>
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${liveBadge}${s.isExtra ? '<span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40">EXTRA</span>' : ''}
                  <span class="font-mono text-[11px] font-bold px-1.5 py-0.5 rounded bg-slate-800 text-sky-300">${c.code}</span>
                  <span class="text-sm font-semibold ${isOff ? 'line-through text-slate-400' : 'text-white'}">${c.name}</span>
                  ${isOff ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">No Class</span>' : ''}
                  ${c.gateSynergy && !isOff ? `<span class="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/35">GATE: ${c.gateSynergy}</span>` : ''}
                </div>
                <div class="text-[11px] text-slate-400">${c.faculty} · ${c.room}</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
              <button type="button" data-att-slot="${s.slotKey}" data-att-val="present" class="att-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${st === 'present' ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-emerald-500/50'}">P</button>
              <button type="button" data-att-slot="${s.slotKey}" data-att-val="absent" class="att-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${st === 'absent' ? 'bg-rose-500 text-white border-rose-400' : 'bg-slate-800/80 text-slate-300 border-slate-700 hover:border-rose-500/50'}">A</button>
              <button type="button" data-att-slot="${s.slotKey}" data-att-val="cancelled" title="Class cancelled / not taken" class="att-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${isOff ? 'bg-slate-600 text-white border-slate-500' : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:border-slate-500'}">No Class</button>
              ${s.isExtra ? `<button type="button" data-del-extra="${s.slotKey}" title="Remove extra class" class="del-extra-btn px-2 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-rose-500/25 text-slate-400 hover:text-rose-300 border border-slate-700 transition">×</button>` : ''}
            </div>
          </div>
        `;
      } else if (item.kind === 'routine') {
        const r = item.data;
        const isMeal = r.icon === 'utensils';
        return `
          <div class="rounded-xl px-3.5 py-2.5 ${isMeal ? 'bg-amber-950/25 border-amber-500/30' : 'bg-slate-900/50 border-slate-800/80'} border flex items-center justify-between gap-3">
            <div class="flex items-center gap-3">
              <div class="w-24 shrink-0">
                <div class="font-mono text-xs font-bold ${isMeal ? 'text-amber-300' : 'text-slate-400'}">${r.start}–${r.end}</div>
                <div class="text-[10px] ${isMeal ? 'text-amber-400/80' : 'text-slate-500'}">${r.tag}</div>
              </div>
              <div class="flex items-center gap-2.5">
                <i data-lucide="${r.icon}" class="w-4 h-4 shrink-0 ${isMeal ? 'text-amber-400' : 'text-indigo-400'}"></i>
                <div>
                  <div class="flex flex-wrap items-center gap-1.5">${liveBadge}<span class="text-xs font-semibold ${isMeal ? 'text-amber-100' : 'text-slate-300'}">${r.title}</span></div>
                  <div class="text-[11px] text-slate-400">${r.detail}</div>
                </div>
              </div>
            </div>
          </div>
        `;
      } else if (item.kind === 'work') {
        const w = item.data;
        return `
          <div class="rounded-xl p-3.5 bg-fuchsia-950/25 border ${w.done ? 'border-emerald-500/40 opacity-75' : 'border-fuchsia-500/35'} flex flex-col sm:flex-row sm:items-center justify-between gap-3 transition">
            <div class="flex items-start gap-3">
              <div class="w-24 shrink-0">
                <div class="font-mono text-xs font-bold text-fuchsia-300">${w.start}–${w.end}</div>
                <div class="text-[10px] text-fuchsia-400/80">Other Work</div>
              </div>
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${liveBadge}<span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/35">OTHER WORK</span>
                  <span class="text-sm font-semibold ${w.done ? 'line-through text-slate-400' : 'text-fuchsia-50'}">${w.title}</span>
                </div>
                ${w.note ? `<div class="text-[11px] text-slate-300/90">${w.note}</div>` : ''}
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
              <button type="button" data-work-done="${w.id}" class="work-done-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${w.done ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-fuchsia-400'}">${w.done ? '✓ Done' : 'Done'}</button>
              <button type="button" data-work-del="${w.id}" title="Remove task" class="work-del-btn px-2 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-rose-500/25 text-slate-400 hover:text-rose-300 border border-slate-700 transition">×</button>
            </div>
          </div>
        `;
      } else {
        const g = item.data;
        const done = !!dayStudy[g.id];
        const skipState = daySkipped[g.id]; // 'skipped' | 'pushed' | undefined
        return `
          <div class="rounded-xl p-3.5 bg-gradient-to-r from-sky-950/45 to-indigo-950/35 border ${done ? 'border-emerald-500/45 opacity-80' : skipState ? 'border-slate-700/60 opacity-55' : g.isCarried ? 'border-amber-500/40' : 'border-sky-500/25'} ${liveRing} flex flex-col sm:flex-row sm:items-start justify-between gap-3 transition">
            <div class="flex items-start gap-3">
              <div class="w-24 shrink-0">
                <div class="font-mono text-xs font-bold text-sky-300">${g.start}–${g.end}</div>
                <div class="text-[10px] text-sky-400/80">${g.hours}h GATE</div>
              </div>
              <div class="space-y-1">
                <div class="flex flex-wrap items-center gap-1.5">
                  ${liveBadge}${g.isCarried ? '<span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/35">MOVED</span>' : ''}
                  <span class="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300 border border-sky-500/30">${g.tag}</span>
                  <span class="text-sm font-semibold ${done || skipState ? 'line-through text-slate-400' : 'text-sky-50'}">${g.title}</span>
                  ${skipState === 'pushed' ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300">Pushed to Next Day</span>' : ''}
                  ${skipState === 'skipped' ? '<span class="text-[10px] font-semibold px-1.5 py-0.5 rounded bg-slate-700 text-slate-300">Skipped (Busy)</span>' : ''}
                </div>
                <div class="text-[11px] text-slate-300/90">${g.detail}</div>
              </div>
            </div>
            <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
              ${skipState ? `
                <button type="button" data-gate-restore="${g.id}" class="gate-restore-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-800 hover:bg-slate-700 text-sky-300 border border-slate-700 transition">Restore</button>
              ` : `
                <button type="button" data-study-id="${g.id}" class="study-toggle-btn px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border transition ${done ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-slate-900/90 text-slate-300 border-slate-700 hover:border-sky-400'}">${done ? '✓ Done' : 'Done'}</button>
                <button type="button" data-gate-push="${g.id}" title="Push this GATE block to tomorrow" class="gate-push-btn px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-900/90 hover:bg-amber-500/20 text-amber-300 border border-slate-700 hover:border-amber-500/40 transition">Push →</button>
                <button type="button" data-gate-skip="${g.id}" title="Skip today (busy with other work)" class="gate-skip-btn px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-slate-900/90 hover:bg-slate-700 text-slate-400 border border-slate-700 transition">Skip</button>
              `}
              ${g.isCarried ? `<button type="button" data-carried-del="${g.id}" title="Remove moved block" class="carried-del-btn px-2 py-1.5 rounded-lg text-[11px] font-bold bg-slate-800 hover:bg-rose-500/25 text-slate-400 hover:text-rose-300 border border-slate-700 transition">×</button>` : ''}
            </div>
          </div>
        `;
      }
    }).join('');
    }

    // Attach listeners for timeline buttons
    listEl.querySelectorAll('.att-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const slotKey = btn.dataset.attSlot;
        const val = btn.dataset.attVal;
        if (!state.attendance[calDay.date]) state.attendance[calDay.date] = {};
        if (state.attendance[calDay.date][slotKey] === val) {
          delete state.attendance[calDay.date][slotKey];
        } else {
          state.attendance[calDay.date][slotKey] = val;
        }
        saveState();
        renderAll();
      });
    });

    listEl.querySelectorAll('.study-toggle-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const bid = btn.dataset.studyId;
        if (!state.studyDone[calDay.date]) state.studyDone[calDay.date] = {};
        state.studyDone[calDay.date][bid] = !state.studyDone[calDay.date][bid];
        saveState();
        renderAll();
      });
    });

    listEl.querySelectorAll('.del-extra-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const exId = btn.dataset.delExtra;
        if (state.extraClasses && state.extraClasses[calDay.date]) {
          state.extraClasses[calDay.date] = state.extraClasses[calDay.date].filter(x => x.id !== exId);
        }
        if (state.attendance[calDay.date]) delete state.attendance[calDay.date][exId];
        saveState();
        renderAll();
        showToast('Removed extra class.');
      });
    });

    listEl.querySelectorAll('.work-done-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const wid = btn.dataset.workDone;
        const arr = (state.customTasks && state.customTasks[calDay.date]) || [];
        const item = arr.find(x => x.id === wid);
        if (item) item.done = !item.done;
        saveState();
        renderAll();
      });
    });

    listEl.querySelectorAll('.work-del-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const wid = btn.dataset.workDel;
        if (state.customTasks && state.customTasks[calDay.date]) {
          state.customTasks[calDay.date] = state.customTasks[calDay.date].filter(x => x.id !== wid);
        }
        saveState();
        renderAll();
        showToast('Removed task.');
      });
    });

    listEl.querySelectorAll('.gate-skip-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.gateSkip;
        if (!state.skippedGate) state.skippedGate = {};
        if (!state.skippedGate[calDay.date]) state.skippedGate[calDay.date] = {};
        state.skippedGate[calDay.date][gid] = 'skipped';
        saveState();
        renderAll();
        showToast('Marked GATE block as skipped for today.');
      });
    });

    listEl.querySelectorAll('.gate-restore-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.gateRestore;
        if (state.skippedGate && state.skippedGate[calDay.date]) {
          delete state.skippedGate[calDay.date][gid];
        }
        saveState();
        renderAll();
        showToast('Restored GATE block.');
      });
    });

    listEl.querySelectorAll('.gate-push-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const gid = btn.dataset.gatePush;
        const block = gateBlocks.find(b => b.id === gid);
        const nextDate = shiftDate(calDay.date, 1);
        if (!block || nextDate === calDay.date) return;
        if (!state.skippedGate) state.skippedGate = {};
        if (!state.skippedGate[calDay.date]) state.skippedGate[calDay.date] = {};
        state.skippedGate[calDay.date][gid] = 'pushed';
        if (!state.carriedGate) state.carriedGate = {};
        if (!state.carriedGate[nextDate]) state.carriedGate[nextDate] = [];
        state.carriedGate[nextDate].push({
          id: 'moved_' + Date.now(),
          start: block.start,
          end: block.end,
          hours: block.hours,
          title: block.title,
          detail: `Moved from ${formatDateHuman(calDay.date)} · ${block.detail}`,
          tag: block.tag,
          fromDate: calDay.date
        });
        saveState();
        renderAll();
        showToast(`Pushed block to ${formatDateHuman(nextDate)}!`);
      });
    });

    listEl.querySelectorAll('.carried-del-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const cid = btn.dataset.carriedDel;
        if (state.carriedGate && state.carriedGate[calDay.date]) {
          state.carriedGate[calDay.date] = state.carriedGate[calDay.date].filter(x => x.id !== cid);
        }
        saveState();
        renderAll();
        showToast('Removed moved GATE block.');
      });
    });

    // Strategy Box
    const strategyEl = document.getElementById('dayStrategyBox');
    const synergyCourses = collegeSlots
      .map(s => COURSE_CATALOG[s.course])
      .filter(c => c.gateSynergy);

    const uniqueSynergy = [...new Map(synergyCourses.map(c => [c.code, c])).values()];
    let strategyHtml = '';
    if (phase === 'pre_gate') {
      strategyHtml = `
        <p>This date is <span class="text-slate-200 font-semibold">before Day 1 (Dec 24, 2026)</span>. Use it strictly to log past college attendance (CD 1–19).</p>
        <p>Click <span class="text-sky-300 font-semibold">Today (Dec 9)</span> above to jump straight into Day 1 of your GATE AE sprint.</p>
      `;
    } else if (phase === 'post_gate') {
      strategyHtml = `
        <p><span class="text-emerald-300 font-semibold">Post-GATE Phase:</span> Shift full focus to VI Semester coursework, labs, and End-Semester Exams commencing <span class="font-mono text-white">Mar 31, 2027</span> (GATE Results: Mar 19).</p>
      `;
    } else if (!calDay.ttDay) {
      strategyHtml = `
        <p><span class="text-indigo-300 font-semibold">Night-Owl Sprint Day:</span> Zero morning cramming — eat right at <span class="font-mono text-amber-300">8:00 AM</span> &amp; <span class="font-mono text-amber-300">8:00 PM</span>, knock out a timed CBT mock mid-morning, then crush your deepest Core &amp; PYQ blocks from <span class="font-mono text-sky-300">9:00 PM – 1:45 AM</span>.</p>
      `;
    } else {
      strategyHtml = `
        <p><span class="text-indigo-300 font-semibold">Night-Owl Rhythm:</span> Wake 7 AM → Breakfast <span class="font-mono text-amber-300">8:00 AM</span> → College → Pre-dinner GA/Math → Dinner <span class="font-mono text-amber-300">8:00 PM</span> → Peak GATE Core &amp; PYQs (<span class="font-mono text-sky-300">9:00 PM – 1:45 AM</span>).</p>
        <p><span class="text-sky-300 font-semibold">Double-Dip Synergy:</span> ${
          uniqueSynergy.length > 0
            ? 'Today’s classes overlap directly with GATE AE: ' + uniqueSynergy.map(c => `<span class="text-white font-medium">${c.short}</span> (${c.gateSynergy})`).join(', ') + '.'
            : 'Today is lab/ML heavy — save your mental energy for your 9 PM – 1:45 AM night prime blocks.'
        }</p>
        ${calDay.ttDay === 2 ? '<p class="text-emerald-300">Tuesday Bonus: Slots 4–6 (10:45–1:15) are completely free — ideal for 1.75h of uninterrupted PYQs.</p>' : ''}
        ${calDay.ttDay === 5 ? '<p class="text-emerald-300">Friday Bonus: Classes end at 12:25 PM! Use 2:00–4:30 PM for a timed afternoon shift mock test.</p>' : ''}
      `;
    }
    strategyEl.innerHTML = strategyHtml;

    // Active Loadout Summary
    const pe2 = COURSE_CATALOG[state.settings.pe2];
    const pe3 = COURSE_CATALOG[state.settings.pe3];
    document.getElementById('activeLoadoutSummary').innerHTML = `
      <div class="flex justify-between gap-2"><span class="text-slate-400">PE-II:</span><span class="text-slate-200 font-medium text-right">${pe2.code} · ${pe2.name}</span></div>
      <div class="flex justify-between gap-2"><span class="text-slate-400">PE-III:</span><span class="text-slate-200 font-medium text-right">${pe3.code} · ${pe3.name}</span></div>
      <div class="flex justify-between gap-2"><span class="text-slate-400">Labs (@):</span><span class="text-slate-200 font-medium text-right">${state.settings.labMode === 'mon_aero_thu_prop' ? 'Mon Aero · Thu Prop' : 'Mon Prop · Thu Aero'}</span></div>
    `;
  }

  function setWholeDayAttendance(dateStr, slots, status) {
    if (!state.attendance[dateStr]) state.attendance[dateStr] = {};
    slots.forEach(s => { state.attendance[dateStr][s.slotKey] = status; });
    saveState();
    renderAll();
    showToast(`Marked all classes on ${formatDateHuman(dateStr)} as ${status.toUpperCase()}`);
  }

  function renderAttendanceView() {
    const stats = computeAttendanceStats();
    const rows = Object.values(stats);
    document.getElementById('chartThresholdBadge').textContent = `Min: ${state.settings.minAttendance}%`;

    const tbody = document.getElementById('attendanceTableBody');
    tbody.innerHTML = rows.map(s => {
      const pctDisplay = s.currentPct !== null ? `${s.currentPct.toFixed(1)}%` : '—';
      const pctColor = s.currentPct === null ? 'text-slate-400' : s.isSafe ? 'text-emerald-400' : 'text-rose-400';
      const statusChip = s.recoverNeeded > 0
        ? `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-rose-500/20 text-rose-300 border border-rose-500/35 font-mono font-semibold">Attend next ${s.recoverNeeded}h</span>`
        : `<span class="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono font-semibold">${s.safeBunksLeft}h safe bunks</span>`;

      return `
        <tr class="hover:bg-slate-800/40 transition">
          <td class="py-3 pr-3">
            <div class="flex items-center gap-1.5">
              <span class="font-mono text-[11px] font-bold text-sky-300">${s.code}</span>
              ${s.course.gateSynergy ? '<span class="w-1.5 h-1.5 rounded-full bg-indigo-400" title="GATE AE Overlap"></span>' : ''}
            </div>
            <div class="text-slate-200 font-medium">${s.course.short}</div>
          </td>
          <td class="py-3 px-2 text-right font-mono text-slate-300">${s.attended}/${s.conducted}</td>
          <td class="py-3 px-2 text-right font-mono font-bold ${pctColor}">${pctDisplay}</td>
          <td class="py-3 px-2 text-right font-mono text-slate-400">${s.totalSemHours}h</td>
          <td class="py-3 pl-2 text-right">${statusChip}</td>
        </tr>
      `;
    }).join('');

    // Chart.js Horizontal Bar Chart
    const ctx = document.getElementById('attendanceChart');
    if (attendanceChartInst) attendanceChartInst.destroy();
    attendanceChartInst = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: rows.map(r => r.code),
        datasets: [{
          label: 'Current %',
          data: rows.map(r => r.currentPct !== null ? Number(r.currentPct.toFixed(1)) : 0),
          backgroundColor: rows.map(r => {
            if (r.currentPct === null) return 'rgba(148,163,184,0.25)';
            return r.isSafe ? 'rgba(16,185,129,0.75)' : 'rgba(244,63,94,0.8)';
          }),
          borderRadius: 6,
          borderSkipped: false
        }]
      },
      options: {
        indexAxis: 'y',
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          x: {
            min: 0,
            max: 100,
            grid: { color: 'rgba(148,163,184,0.1)' },
            ticks: { color: '#94a3b8', callback: v => v + '%' }
          },
          y: {
            grid: { display: false },
            ticks: { color: '#e2e8f0', font: { family: 'JetBrains Mono', size: 11 } }
          }
        },
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: ctxItem => {
                const r = rows[ctxItem.dataIndex];
                return r.conducted > 0
                  ? ` ${r.currentPct.toFixed(1)}% (${r.attended}/${r.conducted}h · ${r.safeBunksLeft}h bunks left)`
                  : ' No classes logged yet';
              }
            }
          }
        }
      }
    });
  }

  function renderSyllabusView() {
    // Filter bar
    const filterBar = document.getElementById('syllabusFilterBar');
    const filters = [{ id: 'all', label: 'All Sections' }, ...GATE_SYLLABUS.map(s => ({ id: s.id, label: s.title.replace(/^Section \d: /, '') }))];
    filterBar.innerHTML = filters.map(f => `
      <button type="button" data-syl-filter="${f.id}" class="syl-filter-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
        state.syllabusFilter === f.id
          ? 'bg-sky-500/20 text-sky-200 border-sky-500/45'
          : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200'
      }">${f.label}</button>
    `).join('');

    filterBar.querySelectorAll('.syl-filter-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.syllabusFilter = btn.dataset.sylFilter;
        saveUiState();
        renderSyllabusView();
      });
    });

    // Section cards
    const container = document.getElementById('syllabusSectionsContainer');
    const visibleSections = state.syllabusFilter === 'all'
      ? GATE_SYLLABUS
      : GATE_SYLLABUS.filter(s => s.id === state.syllabusFilter);

    container.innerHTML = visibleSections.map(sec => {
      let secDone = 0;
      const secTotal = sec.topics.length * 3;
      sec.topics.forEach(t => {
        const rec = state.syllabus[t.id] || {};
        if (rec.concept) secDone++;
        if (rec.pyq) secDone++;
        if (rec.rev) secDone++;
      });
      const pct = Math.round((secDone / secTotal) * 100);

      return `
        <div class="glass-panel rounded-2xl p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <h3 class="text-sm sm:text-base font-bold text-white">${sec.title}</h3>
                <span class="px-2 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-slate-800 text-sky-300">${sec.marks}</span>
                <span class="px-2 py-0.5 rounded-full text-[11px] bg-indigo-500/15 text-indigo-300 border border-indigo-500/30">VI Sem: ${sec.synergy}</span>
              </div>
            </div>
            <div class="font-mono text-xs font-bold text-slate-200">${pct}% (${secDone}/${secTotal})</div>
          </div>
          <div class="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
            <div class="h-full rounded-full transition-all duration-300" style="width:${pct}%; background-color:${sec.color}"></div>
          </div>
          <div class="space-y-2 pt-1">
            ${sec.topics.map(t => {
              const rec = state.syllabus[t.id] || {};
              return `
                <div class="rounded-xl p-3 bg-slate-900/75 border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
                  <div class="flex items-start gap-2">
                    <span class="mt-0.5 shrink-0 px-1.5 py-0.5 rounded text-[10px] font-mono font-bold ${
                      t.tier === 'Core' ? 'bg-sky-500/15 text-sky-300 border border-sky-500/30' : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                    }">${t.tier}</span>
                    <span class="text-xs sm:text-sm text-slate-200">${t.name}</span>
                  </div>
                  <div class="flex items-center gap-1.5 shrink-0 self-end sm:self-center">
                    <button type="button" data-tid="${t.id}" data-field="concept" class="syl-check-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${rec.concept ? 'bg-sky-500 text-slate-950 border-sky-400' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-sky-500/50'}">Concept</button>
                    <button type="button" data-tid="${t.id}" data-field="pyq" class="syl-check-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${rec.pyq ? 'bg-indigo-500 text-white border-indigo-400' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-indigo-500/50'}">PYQs</button>
                    <button type="button" data-tid="${t.id}" data-field="rev" class="syl-check-btn px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition ${rec.rev ? 'bg-emerald-500 text-slate-950 border-emerald-400' : 'bg-slate-800 text-slate-400 border-slate-700 hover:border-emerald-500/50'}">Rev</button>
                  </div>
                </div>
              `;
            }).join('')}
          </div>
        </div>
      `;
    }).join('');

    container.querySelectorAll('.syl-check-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.tid;
        const field = btn.dataset.field;
        if (!state.syllabus[tid]) state.syllabus[tid] = { concept: false, pyq: false, rev: false };
        state.syllabus[tid][field] = !state.syllabus[tid][field];
        saveState();
        renderHeaderAndKPIs();
        renderSyllabusView();
      });
    });

    // Syllabus Readiness Chart
    const secPcts = GATE_SYLLABUS.map(sec => {
      let d = 0;
      sec.topics.forEach(t => {
        const r = state.syllabus[t.id] || {};
        if (r.concept) d++;
        if (r.pyq) d++;
        if (r.rev) d++;
      });
      return Math.round((d / (sec.topics.length * 3)) * 100);
    });

    const ctx = document.getElementById('syllabusChart');
    if (syllabusChartInst) syllabusChartInst.destroy();
    syllabusChartInst = new Chart(ctx, {
      type: 'bar',
      data: {
        labels: ['GA', 'Math', 'Flight Mech', 'Aero', 'Structures', 'Propulsion'],
        datasets: [{
          label: 'Readiness %',
          data: secPcts,
          backgroundColor: GATE_SYLLABUS.map(s => s.color + 'cc'),
          borderRadius: 6
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
          y: {
            min: 0,
            max: 100,
            grid: { color: 'rgba(148,163,184,0.1)' },
            ticks: { color: '#94a3b8', callback: v => v + '%' }
          },
          x: {
            grid: { display: false },
            ticks: { color: '#e2e8f0', font: { size: 11 } }
          }
        },
        plugins: { legend: { display: false } }
      }
    });
  }

  function renderCalendarView() {
    const months = [
      { key: '2026-11', label: 'Nov 2026' },
      { key: '2026-12', label: 'Dec 2026' },
      { key: '2027-01', label: 'Jan 2027' },
      { key: '2027-02', label: 'Feb 2027' },
      { key: '2027-03', label: 'Mar 2027' }
    ];

    const tabsEl = document.getElementById('calendarMonthTabs');
    tabsEl.innerHTML = months.map(m => `
      <button type="button" data-month="${m.key}" class="cal-month-btn px-3 py-1.5 rounded-lg text-xs font-semibold border transition ${
        state.calendarMonth === m.key
          ? 'bg-sky-500/20 text-sky-200 border-sky-500/45'
          : 'bg-slate-800/80 text-slate-400 border-slate-700 hover:text-slate-200'
      }">${m.label}</button>
    `).join('');

    tabsEl.querySelectorAll('.cal-month-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.calendarMonth = btn.dataset.month;
        saveUiState();
        renderCalendarView();
      });
    });

    const [yr, mo] = state.calendarMonth.split('-').map(Number);
    const firstDay = new Date(yr, mo - 1, 1);
    const daysInMonth = new Date(yr, mo, 0).getDate();
    const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0 ... Sun=6

    const gridEl = document.getElementById('calendarGrid');
    let cells = '';
    for (let i = 0; i < startOffset; i++) {
      cells += `<div class="rounded-xl bg-slate-950/40 min-h-[78px]"></div>`;
    }

    for (let d = 1; d <= daysInMonth; d++) {
      const ds = `${yr}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      const info = ACADEMIC_CAL[ds];
      if (!info) {
        cells += `
          <div class="rounded-xl p-2 bg-slate-950/50 border border-slate-900 text-slate-600 min-h-[78px]">
            <div class="font-mono text-xs font-semibold">${d}</div>
            <div class="text-[10px] mt-1">Pre-Sem</div>
          </div>
        `;
        continue;
      }

      let borderCls = 'border-slate-800 bg-slate-900/70';
      let pill = '';
      if (info.isGateWeekend) {
        borderCls = 'border-rose-500/50 bg-rose-950/35';
        pill = `<span class="text-[9px] font-bold text-rose-300">GATE Wk</span>`;
      } else if (info.kind === 'winter_break') {
        borderCls = 'border-indigo-500/40 bg-indigo-950/40';
        pill = `<span class="text-[9px] font-bold text-indigo-300">Sprint</span>`;
      } else if (info.kind === 'sat_override') {
        borderCls = 'border-amber-500/45 bg-amber-950/30';
        pill = `<span class="text-[9px] font-bold text-amber-300">${weekdayName(info.ttDay).slice(0,3)} TT</span>`;
      } else if (info.kind === 'holiday') {
        borderCls = 'border-slate-800/70 bg-slate-950/70 opacity-75';
      }

      const isToday = ds === TODAY_STR;
      const isSelected = ds === state.selectedDate;
      const gDay = getGateSprintDay(ds);
      const totalSprint = getTotalSprintDays();
      const gTag = isToday && gDay
        ? `<span class="text-[9px] font-mono font-bold text-sky-300">TODAY D${gDay}</span>`
        : (gDay && gDay <= totalSprint ? `<span class="text-[9px] font-mono text-indigo-300/90">D${gDay}</span>` : '');

      cells += `
        <button type="button" data-cal-date="${ds}" class="cal-day-btn text-left rounded-xl p-2 border ${borderCls} ${isSelected ? 'ring-2 ring-sky-400' : ''} hover:border-sky-400/70 transition min-h-[82px] flex flex-col justify-between">
          <div class="flex items-center justify-between w-full">
            <span class="font-mono text-xs font-bold ${isToday ? 'px-1.5 py-0.5 rounded bg-sky-500 text-slate-950' : 'text-slate-200'}">${d}</span>
            ${info.cd ? `<span class="font-mono text-[10px] text-sky-400">CD${info.cd}</span>` : ''}
          </div>
          <div class="space-y-0.5 mt-1">
            <div class="flex items-center gap-1 flex-wrap">${gTag}${pill}</div>
            <div class="text-[10px] text-slate-400 leading-tight line-clamp-2">${info.event || (info.kind === 'holiday' ? info.label.replace('Holiday · ', '') : '')}</div>
          </div>
        </button>
      `;
    }

    gridEl.innerHTML = cells;
    gridEl.querySelectorAll('.cal-day-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedDate = btn.dataset.calDate;
        switchTab('daily');
      });
    });
  }

  // =========================================================================
  // 9. TAB SWITCHING & MODALS
  // =========================================================================
  function switchTab(tabName) {
    state.activeTab = tabName;
    saveUiState();
    document.querySelectorAll('.tab-view').forEach(v => v.classList.add('hidden'));
    const activeEl = document.getElementById(`view-${tabName}`);
    if (activeEl) activeEl.classList.remove('hidden');

    document.querySelectorAll('.tab-btn').forEach(btn => {
      if (btn.dataset.tab === tabName) {
        btn.classList.add('tab-btn-active');
      } else {
        btn.classList.remove('tab-btn-active');
      }
    });

    renderAll();
  }

  function renderAll() {
    renderHeaderAndKPIs();
    if (state.activeTab === 'daily') renderDailyView();
    if (state.activeTab === 'attendance') renderAttendanceView();
    if (state.activeTab === 'syllabus') renderSyllabusView();
    if (state.activeTab === 'calendar') renderCalendarView();
    if (window.lucide) window.lucide.createIcons();
  }

  // =========================================================================
  // 10. FOCUS TIMER
  // =========================================================================
  let timerTotalSec = 50 * 60;
  let timerRemSec = 50 * 60;
  let timerInterval = null;

  function updateTimerUI() {
    const hrs = Math.floor(timerRemSec / 3600);
    const mins = Math.floor((timerRemSec % 3600) / 60);
    const secs = timerRemSec % 60;
    const disp = hrs > 0
      ? `${String(hrs).padStart(2, '0')}:${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`
      : `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    document.getElementById('timerDisplay').textContent = disp;
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    document.getElementById('timerStatusBadge').textContent = 'READY';
    document.getElementById('timerToggleBtn').innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Start Session</span>`;
    if (window.lucide) window.lucide.createIcons();
  }

  function setupTimerControls() {
    document.querySelectorAll('.timer-preset').forEach(btn => {
      btn.addEventListener('click', () => {
        stopTimer();
        const mins = Number(btn.dataset.timerMins);
        timerTotalSec = mins * 60;
        timerRemSec = timerTotalSec;
        document.querySelectorAll('.timer-preset').forEach(b => {
          b.className = 'timer-preset px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-800/80 hover:bg-slate-700 border border-slate-700 text-slate-300 transition';
        });
        btn.className = 'timer-preset px-2 py-1.5 rounded-lg text-xs font-semibold bg-sky-500/20 border border-sky-500/40 text-sky-200 transition';
        document.getElementById('timerModeLabel').textContent =
          mins === 180 ? 'Full 3-Hour GATE AE CBT Mock' : mins === 50 ? 'Deep Concept / PYQ Session' : 'Rapid Formula / Aptitude Drill';
        updateTimerUI();
      });
    });

    document.getElementById('timerToggleBtn').addEventListener('click', () => {
      if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        document.getElementById('timerStatusBadge').textContent = 'PAUSED';
        document.getElementById('timerToggleBtn').innerHTML = `<i data-lucide="play" class="w-4 h-4"></i><span>Resume</span>`;
        if (window.lucide) window.lucide.createIcons();
      } else {
        document.getElementById('timerStatusBadge').textContent = 'ACTIVE';
        document.getElementById('timerToggleBtn').innerHTML = `<i data-lucide="pause" class="w-4 h-4"></i><span>Pause</span>`;
        if (window.lucide) window.lucide.createIcons();
        timerInterval = setInterval(() => {
          if (timerRemSec > 0) {
            timerRemSec--;
            updateTimerUI();
          } else {
            stopTimer();
            showToast('GATE Focus Session Complete! Take a short break.');
          }
        }, 1000);
      }
    });

    document.getElementById('timerResetBtn').addEventListener('click', () => {
      stopTimer();
      timerRemSec = timerTotalSec;
      updateTimerUI();
    });
  }

  // =========================================================================
  // 11. EVENT WIRING
  // =========================================================================
  function openSettingsModal() {
    document.getElementById('settingPE2').value = state.settings.pe2;
    document.getElementById('settingPE3').value = state.settings.pe3;
    document.getElementById('settingLabMode').value = state.settings.labMode;
    document.getElementById('settingGateDate').value = state.settings.gateTargetDate;
    document.getElementById('settingMinAtt').value = state.settings.minAttendance;
    document.getElementById('settingMinAttVal').textContent = `${state.settings.minAttendance}%`;
    document.getElementById('settingCloudUrl').value = state.settings.cloudSyncUrl || '';
    const modal = document.getElementById('settingsModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeSettingsModal() {
    const modal = document.getElementById('settingsModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openBaselineModal() {
    const active = getActiveCourses();
    const container = document.getElementById('baselineFieldsList');
    container.innerHTML = active.map(code => {
      const c = COURSE_CATALOG[code];
      const off = state.manualOffset[code] || { attended: 0, conducted: 0 };
      return `
        <div class="grid grid-cols-12 items-center gap-2 p-2.5 rounded-xl bg-slate-900/80 border border-slate-800">
          <div class="col-span-6">
            <div class="font-mono text-[11px] font-bold text-sky-300">${code}</div>
            <div class="text-slate-200 truncate">${c.short}</div>
          </div>
          <div class="col-span-3">
            <label class="block text-[10px] text-slate-400">Attended</label>
            <input type="number" min="0" max="150" data-off-code="${code}" data-off-field="attended" value="${off.attended || 0}" class="w-full px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 font-mono text-white" />
          </div>
          <div class="col-span-3">
            <label class="block text-[10px] text-slate-400">Conducted</label>
            <input type="number" min="0" max="150" data-off-code="${code}" data-off-field="conducted" value="${off.conducted || 0}" class="w-full px-2 py-1 rounded-lg bg-slate-950 border border-slate-700 font-mono text-white" />
          </div>
        </div>
      `;
    }).join('');

    const modal = document.getElementById('baselineModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeBaselineModal() {
    const modal = document.getElementById('baselineModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openExtraClassModal() {
    const sel = document.getElementById('extraCourseSelect');
    const active = getActiveCourses();
    sel.innerHTML = active.map(code => {
      const c = COURSE_CATALOG[code];
      return `<option value="${code}">${code} · ${c.name}</option>`;
    }).join('');
    document.getElementById('extraNote').value = '';
    const modal = document.getElementById('extraClassModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }

  function closeExtraClassModal() {
    const modal = document.getElementById('extraClassModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function openOtherWorkModal() {
    document.getElementById('workTitleInput').value = '';
    document.getElementById('workNoteInput').value = '';
    const modal = document.getElementById('otherWorkModal');
    modal.classList.remove('hidden');
    modal.classList.add('flex');
    setTimeout(() => document.getElementById('workTitleInput').focus(), 40);
  }

  function closeOtherWorkModal() {
    const modal = document.getElementById('otherWorkModal');
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }

  function init() {
    // Tabs
    document.querySelectorAll('.tab-btn').forEach(btn => {
      btn.addEventListener('click', () => switchTab(btn.dataset.tab));
    });

    // Date navigation
    document.getElementById('prevDayBtn').addEventListener('click', () => {
      state.selectedDate = shiftDate(state.selectedDate, -1);
      saveUiState();
      renderAll();
    });
    document.getElementById('nextDayBtn').addEventListener('click', () => {
      state.selectedDate = shiftDate(state.selectedDate, 1);
      saveUiState();
      renderAll();
    });
    document.getElementById('datePickerInput').addEventListener('change', (e) => {
      if (ACADEMIC_CAL[e.target.value]) {
        state.selectedDate = e.target.value;
        saveUiState();
        renderAll();
      }
    });
    document.getElementById('jumpTodayBtn').addEventListener('click', () => {
      state.selectedDate = TODAY_STR;
      saveUiState();
      renderAll();
    });
    document.querySelectorAll('.jump-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        state.selectedDate = btn.dataset.jump;
        saveUiState();
        renderAll();
      });
    });

    // Mark CD 1–19 Present
    document.getElementById('markPastPresentBtn').addEventListener('click', () => {
      Object.values(ACADEMIC_CAL).forEach(day => {
        if (day.cd && day.cd >= 1 && day.cd <= 19 && day.ttDay) {
          const slots = getDayCollegeSlots(day.ttDay, state.settings);
          if (!state.attendance[day.date]) state.attendance[day.date] = {};
          slots.forEach(s => {
            if (!state.attendance[day.date][s.slotKey]) {
              state.attendance[day.date][s.slotKey] = 'present';
            }
          });
        }
      });
      saveState();
      renderAll();
      showToast('Synced CD 1–19 (Nov 16 – Dec 8) as Present!');
    });

    // Settings modal
    document.getElementById('openSettingsBtn').addEventListener('click', openSettingsModal);
    document.getElementById('quickConfigLink').addEventListener('click', openSettingsModal);
    document.getElementById('closeSettingsBtn').addEventListener('click', closeSettingsModal);
    document.getElementById('settingMinAtt').addEventListener('input', (e) => {
      document.getElementById('settingMinAttVal').textContent = `${e.target.value}%`;
    });
    document.getElementById('saveSettingsBtn').addEventListener('click', () => {
      state.settings.pe2 = document.getElementById('settingPE2').value;
      state.settings.pe3 = document.getElementById('settingPE3').value;
      state.settings.labMode = document.getElementById('settingLabMode').value;
      state.settings.gateTargetDate = document.getElementById('settingGateDate').value;
      state.settings.minAttendance = Number(document.getElementById('settingMinAtt').value);
      state.settings.cloudSyncUrl = document.getElementById('settingCloudUrl').value.trim();
      saveState();
      closeSettingsModal();
      renderAll();
      setSyncBadge(state.settings.cloudSyncUrl ? 'Ready' : 'Local', state.settings.cloudSyncUrl ? 'ok' : 'idle');
      showToast('Settings & Cloud Sync URL saved.');
    });

    function copyTextWithFallback(text, okMsg) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => showToast(okMsg)).catch(() => {
          const ta = document.createElement('textarea');
          ta.value = text;
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          try { document.execCommand('copy'); showToast(okMsg); } catch (e) { showToast('Copy failed — use Download instead.'); }
          document.body.removeChild(ta);
        });
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); showToast(okMsg); } catch (e) { showToast('Copy failed — use Download instead.'); }
        document.body.removeChild(ta);
      }
    }

    function getCleanHtmlExport() {
      const clone = document.documentElement.cloneNode(true);
      const modal = clone.querySelector('#settingsModal');
      if (modal) { modal.classList.add('hidden'); modal.classList.remove('flex'); }
      const bmodal = clone.querySelector('#baselineModal');
      if (bmodal) { bmodal.classList.add('hidden'); bmodal.classList.remove('flex'); }
      return '<!DOCTYPE html>\n' + clone.outerHTML;
    }

    document.getElementById('copyAppsScriptBtn').addEventListener('click', () => {
      const scriptCode = [
        'function doGet() {',
        "  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];",
        "  const raw = sheet.getRange('A1').getValue() || '{}';",
        '  return ContentService.createTextOutput(raw).setMimeType(ContentService.MimeType.JSON);',
        '}',
        '',
        'function doPost(e) {',
        '  const sheet = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];',
        "  sheet.getRange('A1').setValue(e.postData.contents);",
        '  return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);',
        '}'
      ].join('\n');
      copyTextWithFallback(scriptCode, 'Copied Google Apps Script to clipboard!');
    });

    document.getElementById('downloadHtmlBtn').addEventListener('click', () => {
      const html = getCleanHtmlExport();
      const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'index.html';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Downloaded index.html — ready for GitHub Pages!');
    });

    document.getElementById('copyHtmlBtn').addEventListener('click', () => {
      copyTextWithFallback(getCleanHtmlExport(), 'Copied full HTML code to clipboard!');
    });

    // Export / Import / Reset
    document.getElementById('exportJsonBtn').addEventListener('click', () => {
      const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'gate2027_ae_backup.json';
      a.click();
      URL.revokeObjectURL(url);
      showToast('Exported backup JSON.');
    });

    document.getElementById('importJsonInput').addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(reader.result);
          state = { ...structuredClone(DEFAULT_STATE), ...imported, settings: { ...DEFAULT_STATE.settings, ...(imported.settings || {}) } };
          saveState();
          closeSettingsModal();
          renderAll();
          showToast('Backup restored successfully.');
        } catch (err) {
          showToast('Invalid JSON backup file.');
        }
      };
      reader.readAsText(file);
    });

    document.getElementById('resetAllDataBtn').addEventListener('click', () => {
      state = structuredClone(DEFAULT_STATE);
      saveState();
      closeSettingsModal();
      renderAll();
      showToast('All logs reset to clean state.');
    });

    // Extra Class Modal
    document.getElementById('closeExtraClassBtn').addEventListener('click', closeExtraClassModal);
    document.getElementById('cancelExtraClassBtn').addEventListener('click', closeExtraClassModal);
    document.getElementById('saveExtraClassBtn').addEventListener('click', () => {
      const course = document.getElementById('extraCourseSelect').value;
      const start = document.getElementById('extraStartTime').value || '10:45';
      const end = document.getElementById('extraEndTime').value || '11:35';
      const hours = Number(document.getElementById('extraHours').value) || 1;
      const note = document.getElementById('extraNote').value.trim();
      const ds = state.selectedDate;
      if (!state.extraClasses) state.extraClasses = {};
      if (!state.extraClasses[ds]) state.extraClasses[ds] = [];
      state.extraClasses[ds].push({
        id: 'extra_' + Date.now(),
        course, start, end, hours, note
      });
      saveState();
      closeExtraClassModal();
      renderAll();
      showToast(`Added extra ${course} class (${hours}h) to ${formatDateHuman(ds)}.`);
    });

    // Other Work Modal
    document.getElementById('closeOtherWorkBtn').addEventListener('click', closeOtherWorkModal);
    document.getElementById('cancelOtherWorkBtn').addEventListener('click', closeOtherWorkModal);
    document.getElementById('saveOtherWorkBtn').addEventListener('click', () => {
      const title = document.getElementById('workTitleInput').value.trim();
      if (!title) { showToast('Enter a task title first.'); return; }
      const start = document.getElementById('workStartTime').value || '18:15';
      const end = document.getElementById('workEndTime').value || '19:45';
      const note = document.getElementById('workNoteInput').value.trim();
      const ds = state.selectedDate;
      if (!state.customTasks) state.customTasks = {};
      if (!state.customTasks[ds]) state.customTasks[ds] = [];
      state.customTasks[ds].push({
        id: 'work_' + Date.now(),
        title, start, end, note, done: false
      });
      saveState();
      closeOtherWorkModal();
      renderAll();
      showToast(`Added "${title}" to ${formatDateHuman(ds)}.`);
    });

    // Baseline Modal
    document.getElementById('openBaselineModalBtn').addEventListener('click', openBaselineModal);
    document.getElementById('closeBaselineBtn').addEventListener('click', closeBaselineModal);
    document.getElementById('clearBaselineBtn').addEventListener('click', () => {
      state.manualOffset = {};
      saveState();
      closeBaselineModal();
      renderAll();
      showToast('Manual offsets cleared.');
    });
    document.getElementById('saveBaselineBtn').addEventListener('click', () => {
      const nextOffsets = {};
      document.querySelectorAll('#baselineFieldsList input').forEach(inp => {
        const code = inp.dataset.offCode;
        const field = inp.dataset.offField;
        if (!nextOffsets[code]) nextOffsets[code] = { attended: 0, conducted: 0 };
        nextOffsets[code][field] = Math.max(0, Number(inp.value) || 0);
      });
      Object.keys(nextOffsets).forEach(code => {
        if (nextOffsets[code].attended > nextOffsets[code].conducted) {
          nextOffsets[code].conducted = nextOffsets[code].attended;
        }
      });
      state.manualOffset = nextOffsets;
      saveState();
      closeBaselineModal();
      renderAll();
      showToast('Manual attendance offsets saved.');
    });

    document.getElementById('cloudPullBtn').addEventListener('click', () => {
      state.settings.cloudSyncUrl = document.getElementById('settingCloudUrl').value.trim();
      saveState(true);
      pullFromCloud(true, false);
    });
    document.getElementById('cloudPushBtn').addEventListener('click', () => {
      state.settings.cloudSyncUrl = document.getElementById('settingCloudUrl').value.trim();
      saveState(true);
      pushToCloud(false);
    });
    document.getElementById('headerSyncBtn').addEventListener('click', () => {
      if (state.settings.cloudSyncUrl && state.settings.cloudSyncUrl.startsWith('https://')) {
        pullFromCloud(true, false);
      } else {
        openSettingsModal();
      }
    });

    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && state.settings.cloudSyncUrl && state.settings.cloudSyncUrl.startsWith('https://')) {
        pullFromCloud(false, true);
      }
    });

    setInterval(() => {
      if (!document.hidden && state.settings.cloudSyncUrl && state.settings.cloudSyncUrl.startsWith('https://')) {
        pullFromCloud(false, true);
      }
    }, 20000);

    setupTimerControls();
    updateTimerUI();
    updateLiveClockAndCountdown();
    setInterval(updateLiveClockAndCountdown, 1000);
    setInterval(() => {
      if (state.activeTab === 'daily' && state.selectedDate === TODAY_STR) {
        renderDailyView();
        if (window.lucide) window.lucide.createIcons();
      }
    }, 30000);
    switchTab(state.activeTab || 'daily');
    if (state.settings.cloudSyncUrl && state.settings.cloudSyncUrl.startsWith('https://')) {
      pullFromCloud(false, true);
    }
  }

  window.addEventListener('DOMContentLoaded', init);
})();
