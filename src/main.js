import './style.css';
import {
  CAT_NAMES, ELEMENTS, EL_MAP, REAGENTS, REAGENT_MAP, PRESETS, CLEANING_PRESETS, ATOM_HEX_CSS, solveReaction
} from './data/chemistryData.js';
import { ChemistryLab3D } from './scene/labScene.js';
import { BohrAtom3D } from './scene/bohrScene.js';
import { playReactionSound, stopReactionSound, syncReactionSound } from './audio/reactionAudio.js';

const state = {
  tab: 'lab', // Start on 3D Lab so user immediately sees Three.js 3D scene!
  selectedEl: EL_MAP['Na'],
  filterCat: 'all',
  slotA: 'Na',
  slotB: 'Cl',
  cond: 'auto',
  sceneMode: 'macro', // 'macro' | 'micro'
  currentRx: null
};

// Realistic temperature profiles (°C) per reaction animation type
const TEMP_PROFILES = {
  mg_flash: { target: 1800, label: '極劇烈放熱 🔥', color: '#ef4444' },
  alloy_mix: { target: 950, label: '高溫熔融 🔥', color: '#f97316' },
  carbon_burn: { target: 850, label: '燃燒放熱 🔥', color: '#f97316' },
  blue_flame: { target: 820, label: '燃燒放熱 🔥', color: '#38bdf8' },
  water_synth: { target: 680, label: '燃燒放熱 🔥', color: '#38bdf8' },
  sulfur_flame: { target: 420, label: '燃燒放熱 🔥', color: '#a855f7' },
  fe_s_glow: { target: 480, label: '加熱放熱 🔥', color: '#f97316' },
  salt_crystal: { target: 340, label: '放熱化合 ⚡', color: '#facc15' },
  ionic_synth: { target: 280, label: '放熱化合 ⚡', color: '#facc15' },
  copper_oxidize: { target: 320, label: '加熱氧化 🔥', color: '#f97316' },
  potassium_water: { target: 165, label: '劇烈放熱 💥', color: '#c084fc' },
  steam_heat: { target: 98, label: '劇烈放熱 ♨️', color: '#ef4444' },
  sodium_water: { target: 92, label: '劇烈放熱 💥', color: '#f97316' },
  gas_merge: { target: 450, label: '高溫高壓 🔥', color: '#818cf8' },
  neutralize: { target: 44, label: '放熱反應 ↑', color: '#f97316' },
  bubbles_h2: { target: 38, label: '微放熱 ↑', color: '#fb923c' },
  o2_catalysis: { target: 41, label: '放熱分解 ↑', color: '#fb923c' },
  iron_rust: { target: 28, label: '緩慢微放熱', color: '#4ade80' },
  copper_replace: { target: 29, label: '緩慢微放熱', color: '#4ade80' },
  silver_tree: { target: 27, label: '緩慢微放熱', color: '#4ade80' },
  bubbles_co2: { target: 29, label: '微放熱 ↑', color: '#4ade80' },
  volcano_foam: { target: 19, label: '吸熱反應 ↓', color: '#38bdf8' },
  limewater_cloudy: { target: 25.5, label: '近常溫', color: '#4ade80' },
  precipitate_snow: { target: 25.0, label: '常溫沉澱', color: '#4ade80' },
  soda_fizz: { target: 24.0, label: '常溫微涼', color: '#38bdf8' },
  noble_shield: { target: 25.0, label: '常溫無變化', color: '#94a3b8' },
  no_reaction: { target: 25.0, label: '常溫無變化', color: '#94a3b8' },
  radioactive_glow: { target: 520, label: '核衰變放熱 ☢', color: '#2dd4bf' }
};

function getFinalColorInfo(rx) {
  if (!rx) return { hex: '#e0f2fe', text: '清澈無色液體' };
  if (rx.colorInfo) return rx.colorInfo;
  const a = rx.anim;
  if (a === 'neutralize') return { hex: '#22c55e', text: '紅 → 翠綠色（中性 pH 7）' };
  if (a === 'copper_replace') return { hex: '#86efac', text: '深藍 → 淺綠色 FeSO₄ 溶液' };
  if (a === 'silver_tree') return { hex: '#0ea5e9', text: '無色 → 天空藍 Cu(NO₃)₂ 溶液' };
  if (a === 'sodium_water' || a === 'potassium_water') return { hex: '#f43f97', text: '無色 → 桃紅色（強鹼＋酚酞）' };
  if (a === 'limewater_cloudy') return { hex: '#f8fafc', text: '澄清 → 乳白色 CaCO₃ 混濁液' };
  if (a === 'precipitate_snow') return { hex: '#f1f5f9', text: '無色 → 乳白 AgCl 沉澱懸濁' };
  if (a === 'steam_heat') return { hex: '#f1f5f9', text: '無色 → 乳白色石灰乳 Ca(OH)₂' };
  if (a === 'o2_catalysis') return { hex: '#94a3b8', text: '無色水＋黑色 MnO₂ 懸浮' };
  if (a === 'water_synth') return { hex: '#bae6fd', text: '凝結成清澈無色純水 H₂O' };
  if (a === 'soda_fizz') return { hex: '#dbeafe', text: '清澈無色氣泡碳酸水' };
  if (a === 'bubbles_co2' || a === 'volcano_foam') return { hex: '#e0f2fe', text: '清澈無色鹽類水溶液＋白沫' };
  if (a === 'bubbles_h2') {
    if (rx.balance?.Fe) return { hex: '#86efac', text: '無色 → 淺綠色 FeCl₂ 溶液' };
    if (rx.balance?.Co) return { hex: '#f472b6', text: '無色 → 粉紅色 CoCl₂ 溶液' };
    if (rx.balance?.Ni) return { hex: '#4ade80', text: '無色 → 翠綠色 NiCl₂ 溶液' };
    if (rx.balance?.Cr) return { hex: '#2dd4bf', text: '無色 → 藍綠色 CrCl₃ 溶液' };
    return { hex: '#e0f2fe', text: '清澈無色金屬鹽水溶液' };
  }
  if (a === 'salt_crystal' || a === 'ionic_synth') return { hex: '#f8fafc', text: '黃綠氣體 → 白色立方結晶' };
  if (a === 'mg_flash') return { hex: '#f8fafc', text: '銀白鎂帶 → 白色 MgO 灰燼' };
  if (a === 'iron_rust') return { hex: '#9a3412', text: '銀灰金屬 → 紅褐色鐵鏽' };
  if (a === 'copper_oxidize') return { hex: '#1e293b', text: '紅棕色銅 → 黑色氧化銅' };
  if (a === 'sulfur_flame') return { hex: '#a855f7', text: '藍紫火焰 → 無色 SO₂ 氣體' };
  if (a === 'carbon_burn' || a === 'blue_flame') return { hex: '#94a3b8', text: '燃燒 → 無色 CO₂ 氣體' };
  if (a === 'fe_s_glow') return { hex: '#1e293b', text: '生成黑色固體硫化亞鐵 FeS' };
  if (a === 'alloy_mix') return { hex: '#f59e0b', text: '高溫熔融金橘色金屬合金' };
  if (a === 'radioactive_glow') return { hex: '#2dd4bf', text: '藍綠色契忍可夫輻射光暈' };
  if (a === 'noble_shield') return { hex: '#ec4899', text: '無色惰性氣體（不反應）' };
  return { hex: '#cbd5e1', text: '無色透明（無顏色變化）' };
}

function updateColorHUD() {
  const info = getFinalColorInfo(state.currentRx);
  const swatch = document.getElementById('color-swatch');
  const label = document.getElementById('color-label');
  if (swatch) swatch.style.backgroundColor = info.hex;
  if (label) label.textContent = info.text;
}

function updateTemperatureHUD() {
  if (!state.currentRx) return;
  const prof = state.currentRx.tempProfile || TEMP_PROFILES[state.currentRx.anim] || { target: 25.0, label: '常溫', color: '#4ade80' };
  const startTemp = 25.0;
  // Smooth ease-out curve over ~4.5s of simulation time
  const prog = Math.min(1, lab3D.elapsed / 4.5);
  const eased = 1 - Math.pow(1 - prog, 2.2);
  const jitter = prog > 0.05 && prof.target !== startTemp ? Math.sin(lab3D.elapsed * 4) * (prof.target > 100 ? 1.8 : 0.2) : 0;
  const curTemp = startTemp + (prof.target - startTemp) * eased + jitter;

  const valEl = document.getElementById('temp-value');
  const tagEl = document.getElementById('temp-tag');
  const barEl = document.getElementById('temp-bar-fill');

  valEl.textContent = curTemp >= 100 ? `${Math.round(curTemp)} °C` : `${curTemp.toFixed(1)} °C`;
  tagEl.textContent = prof.label;
  tagEl.style.color = prof.color;
  tagEl.style.borderColor = `${prof.color}66`;
  tagEl.style.background = `${prof.color}22`;

  // Logarithmic-ish bar fill so both 44°C and 1800°C look informative
  let ratio;
  if (curTemp < 25) {
    ratio = Math.max(8, 22 - (25 - curTemp) * 2.2);
  } else if (curTemp <= 100) {
    ratio = 22 + ((curTemp - 25) / 75) * 48;
  } else {
    ratio = 70 + Math.min(30, (Math.log10(curTemp / 100) / Math.log10(20)) * 30);
  }
  barEl.style.width = `${Math.round(ratio)}%`;
  barEl.style.backgroundColor = prof.color;
}

const lab3D = new ChemistryLab3D(document.getElementById('three-lab-container'));
let bohr3D = null;

// Auto + Manual Theme Switching ('auto' | 'light' | 'dark')
const lightModeQuery = window.matchMedia('(prefers-color-scheme: light)');
const THEME_CYCLE = ['auto', 'light', 'dark'];
const THEME_LABELS = { auto: '🌓 自動', light: '☀️ 淺色', dark: '🌙 深色' };
let themePref = localStorage.getItem('xiyu-lab-theme') || 'auto';
if (!THEME_CYCLE.includes(themePref)) themePref = 'auto';

function applyTheme() {
  const isLight = themePref === 'light' || (themePref === 'auto' && lightModeQuery.matches);
  document.documentElement.dataset.theme = isLight ? 'light' : 'dark';
  lab3D.setTheme(isLight);
  const btn = document.getElementById('btn-theme');
  if (btn) btn.textContent = THEME_LABELS[themePref];
}

applyTheme();
if (lightModeQuery.addEventListener) {
  lightModeQuery.addEventListener('change', () => {
    if (themePref === 'auto') applyTheme();
  });
}
document.getElementById('btn-theme')?.addEventListener('click', () => {
  const nextIdx = (THEME_CYCLE.indexOf(themePref) + 1) % THEME_CYCLE.length;
  themePref = THEME_CYCLE[nextIdx];
  localStorage.setItem('xiyu-lab-theme', themePref);
  applyTheme();
});

// Changelog Dialog
const changelogDialog = document.getElementById('changelog-dialog');
document.getElementById('btn-changelog')?.addEventListener('click', () => {
  changelogDialog?.showModal();
});
document.getElementById('btn-close-changelog')?.addEventListener('click', () => {
  changelogDialog?.close();
});
// Fallback backdrop click-to-close for browsers without closedby="any"
changelogDialog?.addEventListener('click', (e) => {
  if (e.target === changelogDialog) changelogDialog.close();
});

function ensureBohr3D() {
  if (!bohr3D) {
    bohr3D = new BohrAtom3D(document.getElementById('three-bohr-container'));
    bohr3D.setElement(state.selectedEl);
  }
}

// =========================================================================
// Speech Synthesis: Natural Taiwan Mandarin (Meijia, no Google) -> Female US English (Samantha)
// =========================================================================
let speakSeq = 0;

const NOVELTY_VOICES = [
  'albert', 'bad news', 'bahh', 'bells', 'boing', 'bubbles', 'cellos', 'wobble',
  'fred', 'good news', 'grandma', 'grandpa', 'jester', 'junior', 'organ',
  'superstar', 'ralph', 'reed', 'rocko', 'trinoids', 'whisper', 'zarvox', 'eddy'
];

function isNoveltyOrGoogle(name) {
  const n = name.toLowerCase();
  if (n.includes('google')) return true;
  return NOVELTY_VOICES.some(bad => n.includes(bad));
}

function pickZhVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const zhCandidates = voices.filter(v => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return (lang === 'zh-tw' || lang.startsWith('zh-hant') || lang.startsWith('zh')) && !isNoveltyOrGoogle(v.name);
  });
  // Prefer Apple Meijia (美佳), then natural female zh-TW voices (never Google)
  const preferredZh = ['meijia', '美佳', '美嘉', 'shelley', 'sandy', 'flo', 'tingting', 'sinji', 'yaoyao', 'hsiaochen', 'yating'];
  for (const key of preferredZh) {
    const found = zhCandidates.find(v => v.name.toLowerCase().includes(key));
    if (found) return found;
  }
  return zhCandidates.find(v => v.lang.toLowerCase().replace('_', '-') === 'zh-tw') || zhCandidates[0] || null;
}

function pickEnFemaleUSVoice() {
  if (!('speechSynthesis' in window)) return null;
  const voices = window.speechSynthesis.getVoices();
  const enUS = voices.filter(v => {
    const lang = v.lang.toLowerCase().replace('_', '-');
    return lang === 'en-us' && !isNoveltyOrGoogle(v.name);
  });
  // Prefer crisp natural female US English voices (Samantha first on macOS)
  const preferredEn = ['samantha', 'ava', 'allison', 'zoe', 'nicky', 'susan', 'victoria', 'shelley', 'sandy', 'flo', 'kathy', 'aria', 'jenny', 'zira'];
  for (const key of preferredEn) {
    const found = enUS.find(v => v.name.toLowerCase().includes(key));
    if (found) return found;
  }
  return enUS[0] || voices.find(v => v.lang.toLowerCase().startsWith('en') && !isNoveltyOrGoogle(v.name)) || null;
}

// Standard Taiwan MOE (教育部) exact Mandarin homophone map for all 118 elements
// Ensures Meijia (and any zh-TW TTS) reads rare/CJK-Ext-B characters (𨧀, 𨭎, 鿬, 鿫, 䥑...) 100% accurately!
const SPEAK_ZH = {
  H: '輕', He: '害', Li: '理', Be: '皮', B: '彭', C: '碳', N: '蛋', O: '氧', F: '福', Ne: '乃',
  Na: '納', Mg: '美', Al: '呂', Si: '細', P: '林', S: '流', Cl: '綠', Ar: '啞',
  K: '甲', Ca: '蓋', Sc: '抗', Ti: '太', V: '凡', Cr: '各', Mn: '猛', Fe: '鐵', Co: '古', Ni: '聶',
  Cu: '銅', Zn: '心', Ga: '家', Ge: '者', As: '深', Se: '西', Br: '秀', Kr: '克',
  Rb: '如', Sr: '思', Y: '乙', Zr: '告', Nb: '尼', Mo: '目', Tc: '塔', Ru: '瞭', Rh: '老', Pd: '把',
  Ag: '銀', Cd: '隔', In: '因', Sn: '席', Sb: '梯', Te: '帝', I: '點', Xe: '仙',
  Cs: '色', Ba: '貝', La: '蘭', Ce: '市', Pr: '普', Nd: '女', Pm: '頗', Sm: '山', Eu: '有', Gd: '嘎',
  Tb: '特', Dy: '敵', Ho: '火', Er: '耳', Tm: '丟', Yb: '意', Lu: '留',
  Hf: '哈', Ta: '坦', W: '烏', Re: '來', Os: '鵝', Ir: '衣', Pt: '博', Au: '金', Hg: '拱', Tl: '他',
  Pb: '鉛', Bi: '必', Po: '破', At: '厄', Rn: '東',
  Fr: '法', Ra: '雷', Ac: '啊', Th: '土', Pa: '僕', U: '由', Np: '奈', Pu: '布', Am: '梅', Cm: '局',
  Bk: '北', Cf: '卡', Es: '愛', Fm: '費', Md: '門', No: '諾', Lr: '勞',
  Rf: '爐', Db: '杜', Sg: '喜', Bh: '波', Hs: '黑', Mt: '麥', Ds: '達', Rg: '倫', Cn: '哥',
  Nh: '你', Fl: '夫', Mc: '莫', Lv: '立', Ts: '田', Og: '奧'
};

function speakElement(el) {
  if (!el || !('speechSynthesis' in window)) return;
  const synth = window.speechSynthesis;
  const mySeq = ++speakSeq;
  synth.cancel();

  const zhText = SPEAK_ZH[el.sym] || el.name;
  const zhUtter = new SpeechSynthesisUtterance(zhText);
  zhUtter.lang = 'zh-TW';
  zhUtter.rate = 0.94;
  zhUtter.pitch = 1.0;
  const zhVoice = pickZhVoice();
  if (zhVoice) zhUtter.voice = zhVoice;

  const enUtter = new SpeechSynthesisUtterance(el.en);
  enUtter.lang = 'en-US';
  enUtter.rate = 0.94;
  enUtter.pitch = 1.0;
  const enVoice = pickEnFemaleUSVoice();
  if (enVoice) enUtter.voice = enVoice;

  zhUtter.onend = () => {
    if (mySeq !== speakSeq) return;
    setTimeout(() => {
      if (mySeq === speakSeq) synth.speak(enUtter);
    }, 150);
  };

  synth.speak(zhUtter);
}

// Warm up voice list on browsers that load voices asynchronously
if ('speechSynthesis' in window) {
  window.speechSynthesis.getVoices();
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

// =========================================================================
// Periodic Table UI
// =========================================================================
function createElementCell(el) {
  const btn = document.createElement('button');
  const match =
    state.filterCat === 'all' ||
    (state.filterCat === 'liquid' ? el.state === 'liquid' :
     state.filterCat === 'radioactive' ? el.radioactive :
     el.cat === state.filterCat);
  const selected = state.selectedEl.sym === el.sym;
  btn.className = `el-cell cat-${el.cat} ${match ? '' : 'dimmed'} ${selected ? 'selected' : ''}`;
  const icon = el.radioactive ? '☢' : el.state === 'gas' ? '💨' : el.state === 'liquid' ? '💧' : '';
  btn.innerHTML = `
    <div style="width:100%; display:flex; justify-content:space-between; font-size:9px; color:var(--muted); font-family:monospace;">
      <span>${el.z}</span><span>${icon}</span>
    </div>
    <div style="font-size:13px; font-weight:800; font-family:monospace; line-height:1.1;">${el.sym}</div>
    <div style="font-size:10px; line-height:1.1;">${el.name}</div>
  `;
  btn.addEventListener('click', () => {
    state.selectedEl = el;
    renderPeriodicTable();
    updateInspector();
    speakElement(el);
  });
  return btn;
}

function renderPeriodicTable() {
  const main = document.getElementById('pt-main');
  const fblock = document.getElementById('pt-fblock');
  main.innerHTML = '';
  fblock.innerHTML = '';

  // Main 7 periods x 18 groups
  for (let r = 1; r <= 7; r++) {
    for (let c = 1; c <= 18; c++) {
      if (r === 6 && c === 3) {
        const ph = document.createElement('div');
        ph.className = 'el-placeholder cat-lanthanide';
        ph.innerHTML = '<span>57–71</span><span>鑭系</span>';
        main.appendChild(ph);
        continue;
      }
      if (r === 7 && c === 3) {
        const ph = document.createElement('div');
        ph.className = 'el-placeholder cat-actinide';
        ph.innerHTML = '<span>89–103</span><span>錒系</span>';
        main.appendChild(ph);
        continue;
      }
      const el = ELEMENTS.find(e => e.row === r && e.col === c);
      if (!el) {
        main.appendChild(document.createElement('div'));
      } else {
        main.appendChild(createElementCell(el));
      }
    }
  }

  // Lanthanides (row 8) and Actinides (row 9) aligned under cols 4..18
  for (let r = 8; r <= 9; r++) {
    for (let c = 1; c <= 18; c++) {
      if (c === 3) {
        const lbl = document.createElement('div');
        lbl.className = 'el-placeholder';
        lbl.innerHTML = r === 8 ? '<span>鑭系</span><span>57-71</span>' : '<span>錒系</span><span>89-103</span>';
        fblock.appendChild(lbl);
        continue;
      }
      const el = ELEMENTS.find(e => e.row === r && e.col === c);
      if (!el) {
        fblock.appendChild(document.createElement('div'));
      } else {
        fblock.appendChild(createElementCell(el));
      }
    }
  }
}

function updateInspector() {
  const el = state.selectedEl;
  document.getElementById('el-num').textContent = `#${el.z}`;
  const catEl = document.getElementById('el-cat');
  catEl.textContent = CAT_NAMES[el.cat];
  catEl.className = `pill cat-${el.cat}`;
  document.getElementById('el-state').textContent = el.state === 'gas' ? '💨 氣態' : el.state === 'liquid' ? '💧 液態' : '🧊 固態';
  document.getElementById('el-sym').textContent = el.sym;
  const readHint = SPEAK_ZH[el.sym];
  document.getElementById('el-name').textContent =
    readHint && readHint !== el.name ? `${el.name}（音同${readHint}）` : el.name;
  document.getElementById('el-en').textContent = el.en;
  document.getElementById('el-ion').textContent = el.ion;
  document.getElementById('el-shells').textContent = el.shells.join(' - ');
  document.getElementById('el-mass').textContent = el.mass.toFixed(1);
  document.getElementById('el-desc').textContent = el.desc;
  document.getElementById('el-life').textContent = el.life;
  if (bohr3D) bohr3D.setElement(el);
}

// =========================================================================
// Workbench UI
// =========================================================================
function initControls() {
  const selA = document.getElementById('select-a');
  const selB = document.getElementById('select-b');
  const groups = ['居家清潔劑', '常見試劑/化合物', '全部 118 元素單質'];

  const populate = (sel, allowNone) => {
    sel.innerHTML = '';
    if (allowNone) {
      const o = document.createElement('option');
      o.value = 'NONE';
      o.textContent = '（無 — 單獨觀察 / 分解反應）';
      sel.appendChild(o);
    }
    groups.forEach(g => {
      const og = document.createElement('optgroup');
      og.label = g;
      REAGENTS.filter(r => r.group === g).forEach(r => {
        const o = document.createElement('option');
        o.value = r.id;
        o.textContent = `${r.formula} — ${r.name}`;
        og.appendChild(o);
      });
      sel.appendChild(og);
    });
  };
  populate(selA, false);
  populate(selB, true);
  selA.value = state.slotA;
  selB.value = state.slotB;

  const pGrid = document.getElementById('preset-grid');
  pGrid.innerHTML = '';
  PRESETS.forEach(p => {
    const b = document.createElement('button');
    b.className = 'btn btn-sm';
    b.textContent = p.label;
    b.addEventListener('click', () => {
      state.slotA = p.a;
      state.slotB = p.b;
      selA.value = p.a;
      selB.value = p.b;
      updateTray();
      runReaction();
    });
    pGrid.appendChild(b);
  });

  const cGrid = document.getElementById('cleaning-preset-grid');
  const tGrid = document.getElementById('tip-preset-grid');
  if (cGrid) cGrid.innerHTML = '';
  if (tGrid) tGrid.innerHTML = '';

  CLEANING_PRESETS.forEach(p => {
    const isTip = p.label.startsWith('✅');
    const isMyth = p.label.startsWith('💡');
    const targetGrid = (isTip || isMyth) ? tGrid : cGrid;
    if (!targetGrid) return;

    const b = document.createElement('button');
    b.className = isTip
      ? 'btn btn-sm btn-tip-preset'
      : isMyth
        ? 'btn btn-sm btn-myth-preset'
        : 'btn btn-sm btn-danger-preset';
    const match = p.label.match(/^(\S+)\s+(.+)$/);
    if (match) {
      const iconSpan = document.createElement('span');
      iconSpan.className = 'danger-icon';
      iconSpan.textContent = match[1];
      const textSpan = document.createElement('span');
      textSpan.textContent = match[2];
      b.append(iconSpan, textSpan);
    } else {
      b.textContent = p.label;
    }
    b.addEventListener('click', () => {
      state.slotA = p.a;
      state.slotB = p.b;
      selA.value = p.a;
      selB.value = p.b;
      updateTray();
      runReaction();
    });
    targetGrid.appendChild(b);
  });
}

function updateTray() {
  const rA = REAGENT_MAP[state.slotA];
  const rB = state.slotB === 'NONE' ? null : REAGENT_MAP[state.slotB];
  document.getElementById('tray-a').textContent = rA ? `${rA.formula} ${rA.name}` : '—';
  document.getElementById('tray-b').textContent = rB ? `${rB.formula} ${rB.name}` : '（無）';
}

function syncDisplayMode() {
  const btnMacro = document.getElementById('mode-macro');
  const btnMicro = document.getElementById('mode-micro');

  btnMacro.classList.toggle('btn-primary', state.sceneMode === 'macro');
  btnMicro.classList.toggle('btn-primary', state.sceneMode === 'micro');

  if (state.sceneMode === 'micro') {
    document.getElementById('hud-mode').textContent = '⚛️ 3D 微觀球棍模式｜碰撞斷鍵與分子重組';
    lab3D.setMode('micro');
  } else {
    document.getElementById('hud-mode').textContent = '🧪 3D 寫實實驗室｜12 FPS 物理光影與折射';
    lab3D.setMode('macro');
  }
  if (hasInteracted && state.currentRx) {
    playReactionSound(state.currentRx, sfxEnabled, state.sceneMode);
  }
}

function runReaction() {
  const rx = solveReaction(state.slotA, state.slotB, state.cond);
  state.currentRx = rx;
  const badgeEl = document.getElementById('rx-badge');
  badgeEl.classList.toggle('badge-danger', Boolean(rx.danger));
  const badgeMatch = rx.danger && rx.type.match(/^(\S+)\s+(.+)$/);
  if (badgeMatch) {
    badgeEl.innerHTML = `<span class="danger-icon">${badgeMatch[1]}</span><span>${badgeMatch[2]}</span>`;
  } else {
    badgeEl.textContent = rx.type;
  }

  // Show prominent "危險" / "小心" overlay directly inside the 3D animation viewport
  const overlay = document.getElementById('danger-overlay');
  const overlayIcon = document.getElementById('danger-overlay-icon');
  const overlayText = document.getElementById('danger-overlay-text');
  if (overlay && overlayIcon && overlayText) {
    const typeStr = rx.type || '';
    const isHighDanger = typeStr.includes('☠') || typeStr.includes('極度危險') || typeStr.includes('劇毒') || typeStr.includes('易燃');
    const isCaution = Boolean(rx.danger) || typeStr.includes('⚠️');
    overlay.classList.remove('hidden', 'danger-level-high', 'danger-level-warn');
    if (isHighDanger) {
      overlayIcon.textContent = '☠';
      overlayText.textContent = '危險';
      overlay.classList.add('danger-level-high');
    } else if (isCaution) {
      overlayIcon.textContent = '⚠️';
      overlayText.textContent = '小心';
      overlay.classList.add('danger-level-warn');
    } else {
      overlay.classList.add('hidden');
    }
  }
  document.getElementById('rx-title').textContent = rx.title;
  document.getElementById('rx-eq').innerHTML = rx.eqHtml;
  document.getElementById('rx-zh').textContent = rx.zhEq;
  document.getElementById('rx-explain').textContent = rx.explain;
  document.getElementById('rx-obs').textContent = rx.obs;
  document.getElementById('rx-life').textContent = rx.life;

  const pills = document.getElementById('mass-pills');
  const status = document.getElementById('mass-status');
  pills.innerHTML = '';
  const entries = Object.entries(rx.balance || {});
  if (entries.length === 0) {
    status.textContent = '無化學鍵重組';
    status.style.color = 'var(--muted)';
    pills.innerHTML = '<span style="color:var(--muted)">反應前後分子不變</span>';
  } else {
    status.textContent = '✓ 左右原子數完全相等！';
    status.style.color = 'var(--success)';
    entries.forEach(([sym, [l, r]]) => {
      const span = document.createElement('span');
      span.className = 'pill';
      span.innerHTML = `<span class="atom-dot" style="background:${ATOM_HEX_CSS[sym] || '#38bdf8'}"></span>${sym}: 左${l}＝右${r}`;
      pills.appendChild(span);
    });
  }

  lab3D.setReaction(rx);
  syncDisplayMode();
  updateTemperatureHUD();
  updateColorHUD();
}

function switchTab(tab) {
  state.tab = tab;
  document.getElementById('view-lab').classList.toggle('hidden', tab !== 'lab');
  document.getElementById('view-pt').classList.toggle('hidden', tab !== 'pt');
  document.getElementById('tab-lab').classList.toggle('active', tab === 'lab');
  document.getElementById('tab-pt').classList.toggle('active', tab === 'pt');
  if (tab === 'pt') {
    stopReactionSound();
    requestAnimationFrame(() => {
      ensureBohr3D();
      window.dispatchEvent(new Event('resize'));
    });
  } else {
    requestAnimationFrame(() => window.dispatchEvent(new Event('resize')));
  }
}

// =========================================================================
// Event Wiring
// =========================================================================
document.getElementById('tab-lab').addEventListener('click', () => switchTab('lab'));
document.getElementById('tab-pt').addEventListener('click', () => switchTab('pt'));
document.getElementById('btn-go-lab').addEventListener('click', () => switchTab('lab'));

document.getElementById('select-a').addEventListener('change', e => {
  state.slotA = e.target.value;
  updateTray();
  runReaction();
});
document.getElementById('select-b').addEventListener('change', e => {
  state.slotB = e.target.value;
  updateTray();
  runReaction();
});
document.getElementById('select-cond').addEventListener('change', e => {
  state.cond = e.target.value;
  runReaction();
});
// Sound Effects State (Web Audio API, persisted in localStorage)
let sfxEnabled = localStorage.getItem('xiyu-lab-sfx') !== 'off';
let hasInteracted = false;
const sfxBtn = document.getElementById('btn-sfx');
function syncSfxBtn() {
  if (sfxBtn) sfxBtn.textContent = sfxEnabled ? '🔊 音效開' : '🔇 音效關';
}
syncSfxBtn();
sfxBtn?.addEventListener('click', () => {
  hasInteracted = true;
  sfxEnabled = !sfxEnabled;
  localStorage.setItem('xiyu-lab-sfx', sfxEnabled ? 'on' : 'off');
  syncSfxBtn();
  if (sfxEnabled && state.currentRx) {
    playReactionSound(state.currentRx, true, state.sceneMode);
  } else {
    stopReactionSound();
  }
});
document.addEventListener('pointerdown', () => { hasInteracted = true; }, { once: true });

document.getElementById('btn-run').addEventListener('click', () => {
  hasInteracted = true;
  runReaction();
});
document.getElementById('btn-replay').addEventListener('click', () => {
  hasInteracted = true;
  lab3D.replay();
  updateTemperatureHUD();
  if (state.currentRx) playReactionSound(state.currentRx, sfxEnabled, state.sceneMode);
});
document.getElementById('btn-swap').addEventListener('click', () => {
  if (state.slotB === 'NONE') return;
  [state.slotA, state.slotB] = [state.slotB, state.slotA];
  document.getElementById('select-a').value = state.slotA;
  document.getElementById('select-b').value = state.slotB;
  updateTray();
  runReaction();
});
document.getElementById('btn-random').addEventListener('click', () => {
  const p = PRESETS[Math.floor(Math.random() * PRESETS.length)];
  state.slotA = p.a;
  state.slotB = p.b;
  document.getElementById('select-a').value = p.a;
  document.getElementById('select-b').value = p.b;
  updateTray();
  runReaction();
});

document.getElementById('mode-macro').addEventListener('click', () => {
  state.sceneMode = 'macro';
  syncDisplayMode();
});
document.getElementById('mode-micro').addEventListener('click', () => {
  state.sceneMode = 'micro';
  syncDisplayMode();
});

document.getElementById('cat-filters').addEventListener('click', e => {
  const btn = e.target.closest('.filter-btn');
  if (!btn) return;
  state.filterCat = btn.dataset.cat;
  renderPeriodicTable();
});
document.getElementById('btn-speak-el').addEventListener('click', () => {
  speakElement(state.selectedEl);
});
document.getElementById('btn-add-a').addEventListener('click', () => {
  state.slotA = state.selectedEl.sym;
  document.getElementById('select-a').value = state.slotA;
  updateTray();
  runReaction();
});
document.getElementById('btn-add-b').addEventListener('click', () => {
  state.slotB = state.selectedEl.sym;
  document.getElementById('select-b').value = state.slotB;
  updateTray();
  runReaction();
});

// Animation Loop — Throttled to 12 FPS (within 10–15 fps) & calm playback speed
const TARGET_FPS = 12;
const FRAME_INTERVAL = 1000 / TARGET_FPS;
const SPEED_SCALE = 0.65;
let lastFrameTime = performance.now();

function animate(now) {
  requestAnimationFrame(animate);
  const elapsedMs = now - lastFrameTime;
  if (elapsedMs < FRAME_INTERVAL) return;

  lastFrameTime = now - (elapsedMs % FRAME_INTERVAL);
  const dt = Math.min(0.12, elapsedMs / 1000) * SPEED_SCALE;

  if (state.tab === 'lab') {
    lab3D.render(dt);
    updateTemperatureHUD();
    syncReactionSound(lab3D.elapsed, state.sceneMode, sfxEnabled);
  } else if (bohr3D) {
    bohr3D.render(dt);
  }
}

// Boot
renderPeriodicTable();
updateInspector();
initControls();
updateTray();
runReaction();
requestAnimationFrame(animate);
