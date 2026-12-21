import { ELEMENTS } from './elements118.js';

export { ELEMENTS };

export const CAT_NAMES = {
  alkali: '鹼金屬 (1A)',
  alkaline: '鹼土金屬 (2A)',
  transition: '過渡金屬',
  post: '其他金屬',
  metalloid: '類金屬',
  nonmetal: '非金屬',
  halogen: '鹵素 (7A)',
  noble: '惰性氣體 (8A)',
  lanthanide: '鑭系稀土金屬',
  actinide: '錒系放射性金屬'
};

export const ATOM_COLORS = {
  H: 0xf1f5f9, O: 0xef4444, C: 0x334155, N: 0x3b82f6, Cl: 0x22c55e,
  Na: 0xa855f7, K: 0xc084fc, Mg: 0x94a3b8, Ca: 0xf97316, Fe: 0xb45309,
  Cu: 0xd97706, Zn: 0x64748b, S: 0xeab308, Ag: 0xe2e8f0, Al: 0x94a3b8,
  Br: 0x991b1b, I: 0x7e22ce, He: 0xec4899, Ne: 0xf43f5e, Ar: 0xd946ef,
  Au: 0xfacc15, Hg: 0xcbd5e1, Pb: 0x475569, P: 0xf97316, F: 0x4ade80
};

export const ATOM_HEX_CSS = Object.fromEntries(
  Object.entries(ATOM_COLORS).map(([k, v]) => [k, '#' + v.toString(16).padStart(6, '0')])
);

export const EL_MAP = Object.fromEntries(ELEMENTS.map(e => [e.sym, e]));

export const REAGENTS = [
  { id: 'H2O', formula: 'H₂O', name: '水', group: '常見試劑/化合物' },
  { id: 'HCl', formula: 'HCl', name: '稀鹽酸 (浴廁酸性清潔劑)', group: '常見試劑/化合物' },
  { id: 'NaOH', formula: 'NaOH', name: '氫氧化鈉 (強鹼/通樂主成分)', group: '常見試劑/化合物' },
  { id: 'CaCO3', formula: 'CaCO₃', name: '碳酸鈣 (大理石/貝殼)', group: '常見試劑/化合物' },
  { id: 'NaHCO3', formula: 'NaHCO₃', name: '小蘇打 (碳酸氫鈉)', group: '常見試劑/化合物' },
  { id: 'Ca(OH)2', formula: 'Ca(OH)₂', name: '澄清石灰水 (氫氧化鈣)', group: '常見試劑/化合物' },
  { id: 'CaO', formula: 'CaO', name: '生石灰 (氧化鈣)', group: '常見試劑/化合物' },
  { id: 'CO2', formula: 'CO₂', name: '二氧化碳', group: '常見試劑/化合物' },
  { id: 'CuSO4', formula: 'CuSO₄', name: '硫酸銅溶液 (藍色)', group: '常見試劑/化合物' },
  { id: 'AgNO3', formula: 'AgNO₃', name: '硝酸銀溶液', group: '常見試劑/化合物' },
  { id: 'NaCl', formula: 'NaCl', name: '食鹽水 (氯化鈉)', group: '常見試劑/化合物' },
  { id: 'H2O2', formula: 'H₂O₂', name: '雙氧水 (過氧化氫)', group: '常見試劑/化合物' },
  { id: 'CH4', formula: 'CH₄', name: '甲烷 (天然氣)', group: '常見試劑/化合物' },
  // 居家清潔劑（常見錯誤混用警示 & 食用級好用撇步）
  { id: 'NaClO', formula: 'NaClO', name: '漂白水 (次氯酸鈉)', group: '居家清潔劑' },
  { id: 'NH3', formula: 'NH₃', name: '氨水 (玻璃清潔劑/尿垢)', group: '居家清潔劑' },
  { id: 'CH3COOH', formula: 'CH₃COOH', name: '白醋 (食用醋酸/除垢)', group: '居家清潔劑' },
  { id: 'C6H8O7', formula: 'C₆H₈O₇', name: '檸檬酸 (食品級除水垢)', group: '居家清潔劑' },
  { id: 'SPC', formula: '2Na₂CO₃·3H₂O₂', name: '過碳酸鈉 (活氧漂白粉)', group: '居家清潔劑' },
  { id: 'SOAP', formula: 'Soap', name: '洗碗精 (界面活性劑)', group: '居家清潔劑' },
  { id: 'STARCH', formula: '(C₆H₁₀O₅)ₙ', name: '太白粉水 (澱粉/食用)', group: '居家清潔劑' },
  { id: 'C2H5OH', formula: 'C₂H₅OH', name: '藥用酒精 (乙醇)', group: '居家清潔劑' },
  ...ELEMENTS.map(e => ({
    id: e.sym,
    formula: e.diatomic ? `${e.sym}₂` : e.sym,
    name: `${e.z}. ${e.diatomic ? `${e.name}${e.state === 'gas' ? '氣' : ''}` : e.name}`,
    group: '全部 118 元素單質',
    isElement: true,
    el: e
  }))
];

export const REAGENT_MAP = Object.fromEntries(REAGENTS.map(r => [r.id, r]));

export const REACTIONS = [
  {
    pair: ['Na', 'Cl'], type: '化合反應（離子鍵）', title: '鈉與氯氣合成食鹽',
    eqHtml: '2Na + Cl<span class="chem-sub">2</span> → 2NaCl',
    zhEq: '金屬鈉 ＋ 黃綠色氯氣 → 白色食鹽結晶（氯化鈉）',
    anim: 'salt_crystal',
    explain: '鈉（Na）最外層有 1 顆多餘的電子，氯（Cl）最外層缺 1 顆電子；兩者相遇一拍即合！鈉把電子送給氯，變成帶正電的 Na⁺ 與帶負電的 Cl⁻，正負相吸緊緊排成整齊的立方結晶。',
    obs: '集氣瓶中黃綠色氯氣逐漸散去，劇烈放出明亮黃色火花與白煙，最後在瓶底長出晶瑩的白色立方體食鹽結晶！',
    life: '劇毒氯氣＋遇水爆炸的鈉，化合後竟變成每天吃的「食鹽」！證明化合物性質與原本元素完全不同。',
    balance: { Na: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['Na'], ['Na'], ['Cl','Cl']], products: [['Na','Cl'], ['Na','Cl']] }
  },
  {
    pair: ['H', 'O'], type: '化合反應（燃燒）', title: '氫氣燃燒生成水',
    eqHtml: '2H<span class="chem-sub">2</span> + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2H<span class="chem-sub">2</span>O',
    zhEq: '氫氣 ＋ 氧氣 → 水（水蒸氣凝結成水滴）',
    anim: 'water_synth',
    explain: '每 2 個氫分子（共 4 顆 H 原子）和 1 個氧分子（2 顆 O 原子）在點燃後，舊鍵斷開重新組合成 2 個 V 字形的水分子（H₂O）。',
    obs: '發出淡藍色高溫火焰，燒杯玻璃內壁迅速凝結出一顆顆清澈透亮的小水珠並滑落聚成純水！',
    life: '最乾淨的綠能「氫能源車」就是利用這個反應發電，排氣管排出的只有純水！',
    balance: { H: [4, 4], O: [2, 2] },
    micro: { reactants: [['H','H'], ['H','H'], ['O','O']], products: [['O','H','H'], ['O','H','H']] }
  },
  {
    pair: ['Na', 'H2O'], type: '置換反應（劇烈放熱）', title: '鈉投入水中劇烈反應',
    eqHtml: '2Na + 2H<span class="chem-sub">2</span>O → 2NaOH + H<span class="chem-sub">2</span>↑',
    zhEq: '金屬鈉 ＋ 水 → 氫氧化鈉（鹼性） ＋ 氫氣',
    anim: 'sodium_water',
    explain: '鈉屬於活潑的 1A 鹼金屬，遇到水立刻搶走水裡的 OH⁻ 形成強鹼氫氧化鈉，並把氫氣（H₂）趕出來。放出的熱量讓鈉直接融化成銀色小圓球！',
    obs: '銀色鈉球浮在水面高速亂竄、冒出滾滾白煙與金色火花，加入酚酞的水也漸漸變成桃紅色（鹼性）！',
    life: '這就是為什麼實驗室的鈉一定要泡在「礦物油」裡，絕對不能碰水！',
    balance: { Na: [2, 2], H: [4, 4], O: [2, 2] },
    micro: { reactants: [['Na'], ['Na'], ['O','H','H'], ['O','H','H']], products: [['Na','O','H'], ['Na','O','H'], ['H','H']] }
  },
  {
    pair: ['K', 'H2O'], type: '置換反應（紫焰爆發）', title: '鉀投入水中燃起紫色火焰',
    eqHtml: '2K + 2H<span class="chem-sub">2</span>O → 2KOH + H<span class="chem-sub">2</span>↑',
    zhEq: '金屬鉀 ＋ 水 → 氫氧化鉀（強鹼） ＋ 氫氣',
    anim: 'potassium_water',
    explain: '鉀在週期表位於鈉的下方，電子更容易跑掉，所以活性比鈉還大！放出的熱量瞬間點燃剛生成的氫氣，呈現鉀特有的紫色焰色。',
    obs: '一碰水面立刻竄出明亮的「紫色火焰」、劇烈火星與白煙，水面劇烈翻騰，溶液迅速呈強鹼桃紅色！',
    life: '同族元素（1A 族）越往下活性越大：K > Na > Li，是週期表規律的必考題！',
    balance: { K: [2, 2], H: [4, 4], O: [2, 2] },
    micro: { reactants: [['K'], ['K'], ['O','H','H'], ['O','H','H']], products: [['K','O','H'], ['K','O','H'], ['H','H']] }
  },
  {
    pair: ['Mg', 'O'], type: '氧化反應（強光燃燒）', title: '鎂帶在氧氣中劇烈燃燒',
    eqHtml: '2Mg + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2MgO',
    zhEq: '鎂帶 ＋ 氧氣 → 氧化鎂（白色灰燼）',
    anim: 'mg_flash',
    explain: '鎂對氧氣的搶奪能力超強！點燃後每個鎂原子失去 2 顆電子給氧原子，快速化合成白色固體氧化鎂，釋放極大光能。',
    obs: '坩堝鉗夾住的鎂帶瞬間爆出「超級刺眼的白色強光」照亮整張實驗桌，伴隨白煙並落下白色氧化鎂灰燼！',
    life: '跨年仙女棒、求救信號彈、早期相機閃光燈都是利用鎂燃燒的白光！',
    balance: { Mg: [2, 2], O: [2, 2] },
    micro: { reactants: [['Mg'], ['Mg'], ['O','O']], products: [['Mg','O'], ['Mg','O']] }
  },
  {
    pair: ['S', 'O'], type: '氧化反應（藍紫火焰）', title: '硫粉在氧氣中燃燒',
    eqHtml: 'S + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ SO<span class="chem-sub">2</span>',
    zhEq: '黃色硫粉 ＋ 氧氣 → 二氧化硫（刺激性氣體）',
    anim: 'sulfur_flame',
    explain: '非金屬硫與氧氣結合形成二氧化硫分子（SO₂）。非金屬氧化物溶於水大多呈「酸性」。',
    obs: '燃燒匙中的黃色硫粉在氧氣瓶內燃起夢幻的「藍紫色火焰」，並飄出刺鼻的淡白煙霧。',
    life: '二氧化硫溶於雨水會形成「酸雨」；火山與溫泉區也常聞到類似氣味。',
    balance: { S: [1, 1], O: [2, 2] },
    micro: { reactants: [['S'], ['O','O']], products: [['S','O','O']] }
  },
  {
    pair: ['C', 'O'], type: '氧化反應（燃燒）', title: '木炭完全燃燒生成二氧化碳',
    eqHtml: 'C + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CO<span class="chem-sub">2</span>',
    zhEq: '碳（木炭） ＋ 氧氣 → 二氧化碳',
    anim: 'carbon_burn',
    explain: '氧氣充足時，1 顆碳原子與 1 個氧分子完全結合，產生無色無味的二氧化碳（CO₂）。若氧氣不足則會產生有毒的一氧化碳（CO）！',
    obs: '黑色木炭在純氧中燒得通紅發亮，橘金色火星四處飛濺，放出大量熱能！',
    life: '烤肉生火、火力發電，提醒大家室內燒炭一定要通風以防一氧化碳中毒！',
    balance: { C: [1, 1], O: [2, 2] },
    micro: { reactants: [['C'], ['O','O']], products: [['C','O','O']] }
  },
  {
    pair: ['Fe', 'O'], type: '氧化反應（生鏽）', title: '鐵與氧氣氧化生鏽',
    eqHtml: '4Fe + 3O<span class="chem-sub">2</span> → 2Fe<span class="chem-sub">2</span>O<span class="chem-sub">3</span>',
    zhEq: '鐵 ＋ 氧氣 → 氧化鐵（紅褐色鐵鏽）',
    anim: 'iron_rust',
    explain: '鐵在潮濕空氣中會慢慢氧化變成紅褐色、鬆散易剝落的氧化鐵（Fe₂O₃，即鐵鏽）。註：若是細鐵絲在純氧中劇烈燃燒，則會生成黑色的四氧化三鐵（3Fe + 2O₂ → Fe₃O₄）！',
    obs: '原本銀灰閃亮的鐵棒表面，逐漸從外層蔓延出粗糙的紅褐色鐵鏽顆粒！',
    life: '腳踏車淋雨生鏽就是這個反應；塗油漆、抹油、鍍鋅可以隔絕空氣和水來防鏽。',
    balance: { Fe: [4, 4], O: [6, 6] },
    micro: { reactants: [['Fe'],['Fe'],['Fe'],['Fe'],['O','O'],['O','O'],['O','O']], products: [['Fe','Fe','O','O','O'], ['Fe','Fe','O','O','O']] }
  },
  {
    pair: ['Al', 'O'], type: '化合反應（氧化保護膜）', title: '鋁與氧氣形成緻密氧化鋁保護膜',
    eqHtml: '4Al + 3O<span class="chem-sub">2</span> → 2Al<span class="chem-sub">2</span>O<span class="chem-sub">3</span>',
    zhEq: '鋁 ＋ 氧氣 → 氧化鋁（緻密透明保護層）',
    anim: 'iron_rust',
    tempProfile: { target: 32, label: '常溫緩慢氧化', color: '#4ade80' },
    colorInfo: { hex: '#e2e8f0', text: '銀白鋁 → 灰白色緻密 Al₂O₃ 保護膜' },
    explain: '鋁的活性其實比鐵還大，但鋁與氧氣化合生成的氧化鋁（Al₂O₃）質地非常緻密堅硬，會緊緊包住內部的鋁，阻止氧氣繼續往內腐蝕！',
    obs: '銀白色鋁片表面迅速生成一層極薄且緻密的灰白色氧化鋁膜，內部金屬完好不生鏽。',
    life: '這就是為什麼鋁門窗、鋁箔紙與飛機機身明明活性大卻不容易鏽爛的秘密！',
    balance: { Al: [4, 4], O: [6, 6] },
    micro: { reactants: [['Al'],['Al'],['Al'],['Al'],['O','O'],['O','O'],['O','O']], products: [['Al','Al','O','O','O'], ['Al','Al','O','O','O']] }
  },
  {
    pair: ['P', 'O'], type: '化合反應（劇烈燃燒）', title: '磷在氧氣中燃燒生成五氧化二磷',
    eqHtml: '4P + 5O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2P<span class="chem-sub">2</span>O<span class="chem-sub">5</span>',
    zhEq: '磷 ＋ 氧氣 → 五氧化二磷（大量濃密白煙，分子式 P₄O₁₀）',
    anim: 'mg_flash',
    tempProfile: { target: 650, label: '劇烈燃燒放熱 🔥', color: '#f97316' },
    colorInfo: { hex: '#f8fafc', text: '黃白火焰 → 濃密白色 P₂O₅ 煙霧' },
    explain: '磷在充足氧氣中燃燒會化合成五氧化二磷（簡式 P₂O₅，實際分子為 P₄O₁₀），溶於水呈酸性（生成磷酸）！',
    obs: '燃燒發出明亮黃白色火焰，並冒出超級濃密的白色煙霧（P₂O₅ 固體微粒）！',
    life: '煙霧彈與火柴盒摩擦點火都利用了磷容易點燃並產生白煙的特性。',
    balance: { P: [4, 4], O: [10, 10] },
    micro: { reactants: [['P'],['P'],['P'],['P'],['O','O'],['O','O'],['O','O'],['O','O'],['O','O']], products: [['P','P','O','O','O','O','O'], ['P','P','O','O','O','O','O']] }
  },
  {
    pair: ['Fe', 'Cl'], type: '化合反應（強氧化）', title: '鐵在氯氣中燃燒生成氯化鐵',
    eqHtml: '2Fe + 3Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2FeCl<span class="chem-sub">3</span>',
    zhEq: '鐵 ＋ 氯氣 → 氯化鐵（+3 價，紅棕色煙）',
    anim: 'salt_crystal',
    tempProfile: { target: 380, label: '燃燒放熱 🔥', color: '#f97316' },
    colorInfo: { hex: '#b45309', text: '黃綠氯氣 → 紅棕色 FeCl₃ 煙與固體' },
    explain: '氯氣（Cl₂）是極強的氧化劑！所以鐵遇氯氣會直接被氧化到 +3 價變成氯化鐵（FeCl₃），而不是 +2 價的氯化亞鐵（FeCl₂）喔！',
    obs: '燒紅的鐵絲伸入黃綠色氯氣瓶中劇烈燃燒，冒出大量紅棕色煙霧（氯化鐵固體微粒）。',
    life: '對比記憶：Fe + 2HCl → FeCl₂（+2 價），但 2Fe + 3Cl₂ → 2FeCl₃（+3 價）！',
    balance: { Fe: [2, 2], Cl: [6, 6] },
    micro: { reactants: [['Fe'], ['Fe'], ['Cl','Cl'], ['Cl','Cl'], ['Cl','Cl']], products: [['Fe','Cl','Cl','Cl'], ['Fe','Cl','Cl','Cl']] }
  },
  {
    pair: ['Cu', 'Cl'], type: '化合反應（燃燒）', title: '銅絲在氯氣中燃燒生成氯化銅',
    eqHtml: 'Cu + Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CuCl<span class="chem-sub">2</span>',
    zhEq: '銅 ＋ 氯氣 → 氯化銅（棕黃色煙，溶水呈藍綠色）',
    anim: 'salt_crystal',
    tempProfile: { target: 360, label: '燃燒放熱 🔥', color: '#f97316' },
    colorInfo: { hex: '#0d9488', text: '棕黃色 CuCl₂ 煙（溶水呈藍綠色）' },
    explain: '紅棕色銅絲加熱後遇到強氧化性的氯氣，會直接化合成 +2 價的氯化銅（CuCl₂）。',
    obs: '集氣瓶中產生濃密棕黃色煙霧，若加入少量水溶解會變成漂亮的藍綠色溶液！',
    life: '銅離子（Cu²⁺）的水溶液呈現特有的藍色或藍綠色，是國中常見的離子顯色。',
    balance: { Cu: [1, 1], Cl: [2, 2] },
    micro: { reactants: [['Cu'], ['Cl','Cl']], products: [['Cu','Cl','Cl']] }
  },
  {
    pair: ['Ag', 'S'], type: '化合反應（變黑）', title: '銀遇硫化合生成黑色硫化銀',
    eqHtml: '2Ag + S → Ag<span class="chem-sub">2</span>S',
    zhEq: '銀 ＋ 硫 → 硫化銀（黑色）',
    anim: 'copper_oxidize',
    tempProfile: { target: 26.5, label: '常溫緩慢反應', color: '#4ade80' },
    colorInfo: { hex: '#1e293b', text: '亮銀色 → 黑色硫化銀 Ag₂S' },
    explain: '銀雖然不容易與氧氣反應，但對「硫」非常敏感！銀原子（+1 價）與硫原子（-2 價）化合會變成黑色的硫化銀（Ag₂S）。',
    obs: '原本亮銀色的金屬表面逐漸失去光澤、轉變成暗黑色薄膜。',
    life: '去北投泡硫磺溫泉忘記拔銀飾，銀戒立刻變黑就是生成了硫化銀！古代「銀針驗毒」也是驗出砒霜中混雜的硫化物。',
    balance: { Ag: [2, 2], S: [1, 1] },
    micro: { reactants: [['Ag'], ['Ag'], ['S']], products: [['Ag','S','Ag']] }
  },
  {
    pair: ['H', 'Cl'], type: '化合反應（共價鍵）', title: '氫氣在氯氣中燃燒生成氯化氫',
    eqHtml: 'H<span class="chem-sub">2</span> + Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2HCl',
    zhEq: '氫氣 ＋ 氯氣 → 氯化氫氣體（溶於水即為鹽酸）',
    anim: 'blue_flame',
    tempProfile: { target: 520, label: '燃燒放熱 🔥', color: '#38bdf8' },
    colorInfo: { hex: '#e2e8f0', text: '蒼白火焰 → 無色 HCl 氣體＋白霧' },
    explain: '氫與氯都是非金屬，各共用 1 顆電子形成共價分子 HCl。純 HCl 常溫是無色有刺激味的氣體，極易溶於水變成強酸「鹽酸」！',
    obs: '氫氣在黃綠色氯氣中安靜燃燒發出「蒼白色火焰」，瓶口遇空氣水氣形成大量白霧。',
    life: '工業上就是利用氫氣與氯氣化合再溶於水來製造高純度鹽酸！',
    balance: { H: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['H','H'], ['Cl','Cl']], products: [['H','Cl'], ['H','Cl']] }
  },
  {
    pair: ['H', 'S'], type: '化合反應（加熱）', title: '氫氣與硫加熱合成硫化氫',
    eqHtml: 'H<span class="chem-sub">2</span> + S <span class="cond-tag">加熱</span>→ H<span class="chem-sub">2</span>S',
    zhEq: '氫氣 ＋ 硫 → 硫化氫（具臭雞蛋味氣體）',
    anim: 'gas_merge',
    tempProfile: { target: 280, label: '加熱化合 🔥', color: '#f59e0b' },
    colorInfo: { hex: '#cbd5e1', text: '無色硫化氫氣體 H₂S（臭雞蛋味）' },
    explain: '加熱條件下，氫氣與硫蒸氣共用電子化合成硫化氫（H₂S）共價分子。',
    obs: '反應瓶中生成無色但帶有強烈「臭雞蛋味」的有毒氣體（溫泉區常聞到的氣味）。',
    life: '火山口與硫磺溫泉區聞到的臭雞蛋味主要就是微量的硫化氫！',
    balance: { H: [2, 2], S: [1, 1] },
    micro: { reactants: [['H','H'], ['S']], products: [['S','H','H']] }
  },
  {
    pair: ['N', 'O'], type: '特殊條件｜放電化合', title: '氮氣與氧氣常溫不反應（閃電高壓才生成 NO）',
    eqHtml: 'N<span class="chem-sub">2</span> + O<span class="chem-sub">2</span> <span class="cond-tag">高壓放電</span>→ 2NO',
    zhEq: '氮氣 ＋ 氧氣 → 一氧化氮（僅在閃電或引擎高溫下發生）',
    anim: 'gas_merge',
    tempProfile: { target: 1500, label: '高壓電弧吸熱 ⚡', color: '#38bdf8' },
    colorInfo: { hex: '#cbd5e1', text: '無色 NO 氣體（遇空氣變紅棕 NO₂）' },
    explain: '空氣中有 78% 氮氣和 21% 氧氣，常溫下因為 N₂ 參鍵超級牢固，兩者完全不會反應！只有在閃電高壓放電或汽車引擎極高溫中，才會化合成一氧化氮（NO）。',
    obs: '常溫毫無變化；施加高壓電弧放電時，氣體吸收能量化合成無色一氧化氮（遇空氣會再氧化成紅棕色 NO₂）。',
    life: '大自然的「雷電固氮」就是靠閃電把空氣中的氮變成植物能吸收的硝酸鹽肥料！',
    balance: { N: [2, 2], O: [2, 2] },
    micro: { reactants: [['N','N'], ['O','O']], products: [['N','O'], ['N','O']] }
  },
  {
    pair: ['Cu', 'O'], type: '氧化反應', title: '銅受熱氧化變黑',
    eqHtml: '2Cu + O<span class="chem-sub">2</span> <span class="cond-tag">加熱</span>→ 2CuO',
    zhEq: '紅棕色銅 ＋ 氧氣 → 黑色氧化銅',
    anim: 'copper_oxidize',
    explain: '銅的活性較小，常溫不容易氧化，但在高溫加熱下，表面會與氧氣結合變成黑色的氧化銅（CuO）。',
    obs: '閃亮的紅棕色金屬銅條受熱後，表面漸漸轉為消光黑色的氧化銅外層。',
    life: '實驗室常用「銅粉加熱」驗證質量守恆與定比定律。',
    balance: { Cu: [2, 2], O: [2, 2] },
    micro: { reactants: [['Cu'], ['Cu'], ['O','O']], products: [['Cu','O'], ['Cu','O']] }
  },
  {
    pair: ['HCl', 'NaOH'], type: '酸鹼中和反應（放熱）', title: '鹽酸與氫氧化鈉酸鹼中和',
    eqHtml: 'HCl + NaOH → NaCl + H<span class="chem-sub">2</span>O',
    zhEq: '鹽酸（酸） ＋ 氫氧化鈉（鹼） → 氯化鈉（鹽） ＋ 水',
    anim: 'neutralize',
    explain: '國中必考核心！酸提供的氫離子（H⁺）與鹼提供的氫氧根離子（OH⁻）結合成中性的水（H₂O），剩下的 Na⁺ 與 Cl⁻ 形成食鹽。',
    obs: '滴入廣用指示劑的溶液由酸性紅色逐漸轉成中性「翠綠色」，插在燒杯裡的玻璃溫度計紅柱明顯上升（放熱）！',
    life: '吃胃藥（弱鹼）緩解胃酸過多、農夫撒熟石灰中和酸性土壤，都是酸鹼中和！',
    balance: { H: [2, 2], Cl: [1, 1], Na: [1, 1], O: [1, 1] },
    micro: { reactants: [['H','Cl'], ['Na','O','H']], products: [['Na','Cl'], ['O','H','H']] }
  },
  {
    pair: ['CaCO3', 'HCl'], type: '複分解反應（產氣）', title: '大理石加稀鹽酸製二氧化碳',
    eqHtml: 'CaCO<span class="chem-sub">3</span> + 2HCl → CaCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',
    zhEq: '碳酸鈣（大理石） ＋ 稀鹽酸 → 氯化鈣 ＋ 水 ＋ 二氧化碳',
    anim: 'bubbles_co2',
    explain: '碳酸鹽類只要遇到酸就會分解產生二氧化碳氣體！這是國中實驗室製造二氧化碳（CO₂）的標準方法。',
    obs: '燒杯底部的白色大理石塊不斷湧出密密麻麻的透明氣泡直衝水面，石塊慢慢溶解變小！',
    life: '酸雨會腐蝕大理石雕像、用醋可以泡掉水壺裡的白色水垢（碳酸鈣），都是同樣原理。',
    balance: { Ca: [1, 1], C: [1, 1], O: [3, 3], H: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['Ca','C','O','O','O'], ['H','Cl'], ['H','Cl']], products: [['Ca','Cl','Cl'], ['O','H','H'], ['C','O','O']] }
  },
  {
    pair: ['NaHCO3', 'HCl'], type: '酸與碳酸氫鹽（火山爆發）', title: '小蘇打加酸劇烈冒泡',
    eqHtml: 'NaHCO<span class="chem-sub">3</span> + HCl → NaCl + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',
    zhEq: '小蘇打 ＋ 鹽酸 → 氯化鈉 ＋ 水 ＋ 大量二氧化碳',
    anim: 'volcano_foam',
    explain: '小蘇打（碳酸氫鈉）遇酸反應比大理石更快，瞬間釋放大量二氧化碳氣體！',
    obs: '像火山爆發一樣，綿密的白色泡沫球不斷翻湧並膨脹衝向燒杯口！',
    life: '科展最愛做的「小蘇打＋白醋火山」、發泡錠丟進水裡冒泡、廚房去污清潔都靠它！',
    balance: { Na: [1, 1], H: [2, 2], C: [1, 1], O: [3, 3], Cl: [1, 1] },
    micro: { reactants: [['Na','H','C','O','O','O'], ['H','Cl']], products: [['Na','Cl'], ['O','H','H'], ['C','O','O']] }
  },
  {
    pair: ['Zn', 'HCl'], type: '置換反應（製氫氣）', title: '鋅粒加稀鹽酸製造氫氣',
    eqHtml: 'Zn + 2HCl → ZnCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑',
    zhEq: '金屬鋅 ＋ 稀鹽酸 → 氯化鋅 ＋ 氫氣',
    anim: 'bubbles_h2',
    explain: '在金屬活性表中，鋅（Zn）排在氫（H）的前面，所以鋅可以把鹽酸裡的氫「踢出來」變成氫氣（H₂）！',
    obs: '銀灰色鋅粒表面不斷冒出大量細緻晶瑩的氫氣泡上升，金屬粒逐漸縮小。',
    life: '實驗室最標準、最安全的製備氫氣方法。',
    balance: { Zn: [1, 1], H: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['Zn'], ['H','Cl'], ['H','Cl']], products: [['Zn','Cl','Cl'], ['H','H']] }
  },
  {
    pair: ['Mg', 'HCl'], type: '置換反應（快速產氫）', title: '鎂帶加稀鹽酸快速產生氫氣',
    eqHtml: 'Mg + 2HCl → MgCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑',
    zhEq: '鎂帶 ＋ 稀鹽酸 → 氯化鎂 ＋ 氫氣',
    anim: 'bubbles_h2',
    explain: '鎂的活性比鋅更大，遇到稀鹽酸會以更快的速度把氫離子置換成氫氣，並明顯放熱。',
    obs: '鎂帶表面瞬間包覆大量高速上升的氫氣泡，溶液微溫。',
    life: '國中「反應速率」章節常拿鎂帶＋不同濃度鹽酸來比較冒泡快慢。',
    balance: { Mg: [1, 1], H: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['Mg'], ['H','Cl'], ['H','Cl']], products: [['Mg','Cl','Cl'], ['H','H']] }
  },
  {
    pair: ['CO2', 'Ca(OH)2'], type: '沉澱反應（檢驗 CO₂）', title: '二氧化碳使澄清石灰水變混濁',
    eqHtml: 'CO<span class="chem-sub">2</span> + Ca(OH)<span class="chem-sub">2</span> → CaCO<span class="chem-sub">3</span>↓ + H<span class="chem-sub">2</span>O',
    zhEq: '二氧化碳 ＋ 澄清石灰水 → 碳酸鈣（白色沉澱） ＋ 水',
    anim: 'limewater_cloudy',
    explain: '二氧化碳溶入鹼性的澄清石灰水後，與鈣離子結合生成「難溶於水」的白色碳酸鈣微小顆粒，這就是檢驗 CO₂ 的黃金標準！',
    obs: '清澈透明的石灰水通入氣泡後，逐漸變得像牛奶一樣白濁，並有白色碳酸鈣細粉沉積在杯底！',
    life: '用吸管對澄清石灰水吹氣變白，證明人類呼出的氣體含有二氧化碳！',
    balance: { C: [1, 1], O: [4, 4], Ca: [1, 1], H: [2, 2] },
    micro: { reactants: [['C','O','O'], ['Ca','O','H','O','H']], products: [['Ca','C','O','O','O'], ['O','H','H']] }
  },
  {
    pair: ['AgNO3', 'NaCl'], type: '離子沉澱反應', title: '硝酸銀與食鹽水生成白色氯化銀沉澱',
    eqHtml: 'AgNO<span class="chem-sub">3</span> + NaCl → AgCl↓ + NaNO<span class="chem-sub">3</span>',
    zhEq: '硝酸銀 ＋ 氯化鈉 → 氯化銀（白色沉澱） ＋ 硝酸鈉',
    anim: 'precipitate_snow',
    explain: '溶液裡的銀離子（Ag⁺）和氯離子（Cl⁻）超愛黏在一起，一碰到就立刻結合成不溶於水的白色氯化銀固體掉下來！',
    obs: '透明液體一混合，杯中像下雪一樣飄落大量白色氯化銀雪花晶粒，慢慢堆滿杯底！',
    life: '水質檢測用來檢查水裡有沒有氯離子（自來水滴硝酸銀就會微微變白！）。',
    balance: { Ag: [1, 1], N: [1, 1], O: [3, 3], Na: [1, 1], Cl: [1, 1] },
    micro: { reactants: [['Ag','N','O','O','O'], ['Na','Cl']], products: [['Ag','Cl'], ['Na','N','O','O','O']] }
  },
  {
    pair: ['Fe', 'CuSO4'], type: '金屬置換反應', title: '鐵釘放入藍色硫酸銅變出紅銅',
    eqHtml: 'Fe + CuSO<span class="chem-sub">4</span> → FeSO<span class="chem-sub">4</span> + Cu',
    zhEq: '鐵 ＋ 硫酸銅（藍色） → 硫酸亞鐵（淺綠色） ＋ 紅棕色銅',
    anim: 'copper_replace',
    explain: '鐵的活性大於銅（Fe > Cu），所以鐵原子把電子交給溶液中的藍色銅離子（Cu²⁺），自己變成淺綠色亞鐵離子，把銅還原成固體附著在鐵釘上！',
    obs: '浸入深藍色硫酸銅溶液的鐵釘，表面漸漸長出毛茸茸的「紅棕色銅結晶」，溶液也由深藍轉為淺綠！',
    life: '古代煉銅的「濕法煉銅（曾青得鐵則化為銅）」就是這個神奇反應！',
    balance: { Fe: [1, 1], Cu: [1, 1], S: [1, 1], O: [4, 4] },
    micro: { reactants: [['Fe'], ['Cu','S','O','O','O','O']], products: [['Fe','S','O','O','O','O'], ['Cu']] }
  },
  {
    pair: ['Cu', 'AgNO3'], type: '金屬置換反應（銀樹）', title: '銅絲浸入硝酸銀長出閃亮銀樹',
    eqHtml: 'Cu + 2AgNO<span class="chem-sub">3</span> → Cu(NO<span class="chem-sub">3</span>)<span class="chem-sub">2</span> + 2Ag',
    zhEq: '紅棕色銅 ＋ 硝酸銀（無色） → 硝酸銅（藍色） ＋ 銀白色結晶',
    anim: 'silver_tree',
    explain: '銅的活性大於銀（Cu > Ag），銅把銀離子從溶液中置換出來，自己變成藍色的銅離子（Cu²⁺）進入水中。',
    obs: '紅棕色銅絲在無色溶液中長出閃耀金屬光澤的「銀白色樹枝結晶」，溶液同時慢慢染上天空藍！',
    life: '科學展覽超熱門的「銀樹實驗」，完美示範金屬活性順序 Cu > Ag。',
    balance: { Cu: [1, 1], Ag: [2, 2], N: [2, 2], O: [6, 6] },
    micro: { reactants: [['Cu'], ['Ag','N','O','O','O'], ['Ag','N','O','O','O']], products: [['Cu','N','O','O','O','N','O','O','O'], ['Ag'], ['Ag']] }
  },
  {
    pair: ['H2O2', 'NONE'], type: '分解反應（催化製氧）', title: '雙氧水分解產生氧氣',
    eqHtml: '2H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> <span class="cond-tag">MnO₂</span>→ 2H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',
    zhEq: '雙氧水 → 水 ＋ 氧氣（加入黑色二氧化錳催化加速）',
    anim: 'o2_catalysis',
    explain: '雙氧水（H₂O₂）本身不穩定，會慢慢分解成水與氧氣；加入催化劑「二氧化錳（MnO₂）」能大幅加快反應速率，且催化劑本身不會被消耗！',
    obs: '黑色二氧化錳粉末在杯底不斷催生大量氧氣泡與細緻白霧湧出！',
    life: '傷口塗雙氧水會冒白色泡泡，就是因為血液中的酵素充當催化劑把雙氧水分解成氧氣！',
    balance: { H: [4, 4], O: [4, 4] },
    micro: { reactants: [['H','O','O','H'], ['H','O','O','H']], products: [['O','H','H'], ['O','H','H'], ['O','O']] }
  },
  {
    pair: ['CaO', 'H2O'], type: '化合反應（劇烈放熱）', title: '生石灰加水變熟石灰（自熱原理）',
    eqHtml: 'CaO + H<span class="chem-sub">2</span>O → Ca(OH)<span class="chem-sub">2</span>',
    zhEq: '生石灰（氧化鈣） ＋ 水 → 熟石灰（氫氧化鈣） ＋ 大量熱能',
    anim: 'steam_heat',
    explain: '金屬氧化物（氧化鈣）溶於水會化合成鹼性的氫氧化鈣，同時釋放驚人的熱能，足以讓水直接沸騰！',
    obs: '生石灰塊一遇水立刻翻滾冒出滾滾白色水蒸氣，一旁溫度計水銀柱直衝沸點！',
    life: '便利商店的「自熱火鍋發熱包」就是靠生石灰遇水放熱把飯菜煮熟的！海苔乾燥劑千萬別泡水！',
    balance: { Ca: [1, 1], O: [2, 2], H: [2, 2] },
    micro: { reactants: [['Ca','O'], ['O','H','H']], products: [['Ca','O','H','O','H']] }
  },
  {
    pair: ['CH4', 'O'], type: '有機物燃燒反應', title: '甲烷（天然氣）燃燒',
    eqHtml: 'CH<span class="chem-sub">4</span> + 2O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CO<span class="chem-sub">2</span> + 2H<span class="chem-sub">2</span>O',
    zhEq: '甲烷 ＋ 氧氣 → 二氧化碳 ＋ 水蒸氣',
    anim: 'blue_flame',
    explain: '含有碳和氫的有機物（烴類）完全燃燒後，碳都會變成 CO₂，氫都會變成 H₂O！',
    obs: '產生穩定、高溫且乾淨的「亮藍色瓦斯火焰」，發出藍色光芒照亮實驗台。',
    life: '家裡煮飯的天然氣主要成分就是甲烷；如果出現紅火代表氧氣不足、燃燒不完全！',
    balance: { C: [1, 1], H: [4, 4], O: [4, 4] },
    micro: { reactants: [['C','H','H','H','H'], ['O','O'], ['O','O']], products: [['C','O','O'], ['O','H','H'], ['O','H','H']] }
  },
  {
    pair: ['N', 'H'], type: '化合反應（哈伯法）', title: '氮氣與氫氣合成氨氣',
    eqHtml: 'N<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span> ⇌ 2NH<span class="chem-sub">3</span>',
    zhEq: '氮氣 ＋ 氫氣 ⇌ 氨氣（高溫高壓催化）',
    anim: 'gas_merge',
    explain: '氮氣分子（N₂）非常頑固，但在高溫、高壓與催化劑幫助下，1 個氮分子與 3 個氫分子能合成 2 個金字塔形的氨分子（NH₃）。',
    obs: '高壓玻璃反應腔中氣體劇烈翻騰重組，產生帶微霧感的刺激性氨氣。',
    life: '「哈伯法製氨」製造出大量氮肥，養活了全世界一半以上的人口！',
    balance: { N: [2, 2], H: [6, 6] },
    micro: { reactants: [['N','N'], ['H','H'], ['H','H'], ['H','H']], products: [['N','H','H','H'], ['N','H','H','H']] }
  },
  {
    pair: ['CO2', 'H2O'], type: '化合反應（可逆）', title: '二氧化碳溶於水變碳酸（汽水）',
    eqHtml: 'CO<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>O ⇌ H<span class="chem-sub">2</span>CO<span class="chem-sub">3</span>',
    zhEq: '二氧化碳 ＋ 水 ⇌ 碳酸（弱酸）',
    anim: 'soda_fizz',
    explain: '二氧化碳高壓打入水中會部分化合成「碳酸」，打開瓶蓋減壓後碳酸又會分解變回氣泡跑出來！',
    obs: '無數細緻晶亮的氣泡在清澈無色碳酸水中不斷上升跳動！',
    life: '可樂、雪碧、氣泡水就是這樣做出來的！冰的汽水比溫的更有氣。',
    balance: { C: [1, 1], O: [3, 3], H: [2, 2] },
    micro: { reactants: [['C','O','O'], ['O','H','H']], products: [['H','H','C','O','O','O']] }
  },
  {
    pair: ['Fe', 'S'], type: '化合反應（加熱）', title: '鐵粉與硫粉加熱合成硫化亞鐵',
    eqHtml: 'Fe + S <span class="cond-tag">加熱</span>→ FeS',
    zhEq: '黑色鐵粉 ＋ 黃色硫粉 → 黑色硫化亞鐵（無磁性）',
    anim: 'fe_s_glow',
    explain: '沒加熱前，鐵粉和硫粉只是「混合物」，磁鐵還能吸出鐵；加熱化合成 FeS 後就完全失去磁性了！',
    obs: '高溫引發橘紅色熾熱紅光蔓延整堆粉末，冷卻後結成黑色固體硫化亞鐵。',
    life: '國中理化最常用這個實驗教大家區分「物理混合」與「化學化合」！',
    balance: { Fe: [1, 1], S: [1, 1] },
    micro: { reactants: [['Fe'], ['S']], products: [['Fe','S']] }
  },
  // =========================================================================
  // 居家清潔錯誤混用（安全警示！）
  // =========================================================================
  {
    pair: ['NaClO', 'HCl'], danger: true,
    type: '☠ 極度危險｜產生劇毒氯氣',
    title: '漂白水 ＋ 鹽酸（浴廁清潔劑）＝ 劇毒氯氣！',
    eqHtml: 'NaClO + 2HCl → NaCl + H<span class="chem-sub">2</span>O + Cl<span class="chem-sub">2</span>↑',
    zhEq: '漂白水（次氯酸鈉） ＋ 鹽酸 → 食鹽水 ＋ 劇毒黃綠色氯氣！',
    anim: 'toxic_gas', gasColor: 0xa3e635, liquidEndColor: 0xd9f99d,
    tempProfile: { target: 36, label: '劇毒產氣放熱 ☠', color: '#ef4444' },
    colorInfo: { hex: '#a3e635', text: '淡黃液體冒出劇毒黃綠色 Cl₂ 煙霧' },
    explain: '台灣每年都有多起打掃浴室中毒送醫的案例！次氯酸鈉遇強酸（鹽酸）會立刻進行氧化還原反應，瞬間釋放出第一次世界大戰使用過的毒氣——「氯氣（Cl₂）」！',
    obs: '混合處劇烈冒泡並湧出刺鼻的「黃綠色有毒氣體」，吸入幾口就會劇烈咳嗽、喉嚨與眼睛灼痛、呼吸困難！',
    life: '⚠️ 安全鐵律：清潔劑「一次只用一種」！萬一不小心混到，立刻屏息離開現場、打開抽風機與門窗通風，身體不適請撥 119！',
    balance: { Na: [1, 1], Cl: [3, 3], O: [1, 1], H: [2, 2] },
    micro: { reactants: [['Na','Cl','O'], ['H','Cl'], ['H','Cl']], products: [['Na','Cl'], ['O','H','H'], ['Cl','Cl']] }
  },
  {
    pair: ['NaClO', 'CH3COOH'], danger: true,
    type: '⚠️ 危險｜產生有毒氯氣',
    title: '漂白水 ＋ 白醋／檸檬酸 ＝ 刺鼻有毒氣體！',
    eqHtml: 'NaClO + CH<span class="chem-sub">3</span>COOH → CH<span class="chem-sub">3</span>COONa + HClO（再釋出 Cl<span class="chem-sub">2</span>↑）',
    zhEq: '漂白水 ＋ 醋酸（天然酸也一樣危險！） → 次氯酸分解產生有毒氯氣',
    anim: 'toxic_gas', gasColor: 0xbef264, liquidEndColor: 0xecfccb,
    tempProfile: { target: 30, label: '放熱產氣 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#bef264', text: '淡黃綠色刺鼻 Cl₂ 氣體煙霧' },
    explain: '很多人以為「白醋、檸檬酸很天然，跟漂白水混在一起沒關係」——這是超大迷思！只要是「酸」（不管天然或化學）遇到漂白水，都會使次氯酸不穩定並釋放有毒氯氣！',
    obs: '溶液微微冒出細氣泡與淡黃綠色刺鼻煙霧，聞起來像極濃的游泳池消毒水味且非常嗆鼻。',
    life: '⚠️ 安全提醒：除水垢用白醋或檸檬酸，殺菌漂白用漂白水，兩者「絕對不能同時倒進馬桶或水槽」！',
    balance: { Na: [1, 1], Cl: [1, 1], O: [3, 3], C: [2, 2], H: [4, 4] },
    micro: { reactants: [['Na','Cl','O'], ['C','H','O','O']], products: [['Na','C','O','O'], ['H','Cl','O']] }
  },
  {
    pair: ['NaClO', 'NH3'], danger: true,
    type: '☠ 極度危險｜產生劇毒氯胺',
    title: '漂白水 ＋ 氨水（玻璃清潔劑／尿垢）＝ 氯胺毒氣！',
    eqHtml: 'NaClO + NH<span class="chem-sub">3</span> → NH<span class="chem-sub">2</span>Cl↑ + NaOH',
    zhEq: '漂白水 ＋ 氨水 → 有毒刺激性氯胺氣體 ＋ 氫氧化鈉',
    anim: 'toxic_gas', gasColor: 0xe2e8f0, liquidEndColor: 0xf1f5f9,
    tempProfile: { target: 33, label: '毒氣產生 ⚠️', color: '#ef4444' },
    colorInfo: { hex: '#cbd5e1', text: '無色～淡白刺鼻氯胺 NH₂Cl 煙霧' },
    explain: '漂白水與含氨清潔劑（常見於玻璃清潔劑、金屬亮光劑）混合會生成劇毒的「氯胺（NH₂Cl）」，嚴重刺激眼睛、喉嚨與肺部，甚至引發胸痛與肺炎！',
    obs: '液面冒出無色到淡白色的刺鼻煙霧，聞起來極度嗆辣薰眼。',
    life: '⚠️ 生活冷知識：馬桶裡的「尿垢」也含有氨！所以倒漂白水刷馬桶時，一定要保持通風且先沖水！',
    balance: { Na: [1, 1], Cl: [1, 1], O: [1, 1], N: [1, 1], H: [3, 3] },
    micro: { reactants: [['Na','Cl','O'], ['N','H','H','H']], products: [['N','H','H','Cl'], ['Na','O','H']] }
  },
  {
    pair: ['NaClO', 'C2H5OH'], danger: true,
    type: '☠ 危險｜產生有毒氯仿',
    title: '漂白水 ＋ 藥用酒精 ＝ 氯仿（麻醉毒氣）！',
    eqHtml: 'NaClO + C<span class="chem-sub">2</span>H<span class="chem-sub">5</span>OH → CHCl<span class="chem-sub">3</span>↑（氯仿） + 其他副產物',
    zhEq: '漂白水 ＋ 乙醇（酒精） → 有毒氯仿（三氯甲烷）蒸氣',
    anim: 'toxic_gas', gasColor: 0xfef08a, liquidEndColor: 0xfef9c3,
    tempProfile: { target: 34, label: '放熱產生毒霧 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#fef08a', text: '混濁微黃白煙（氯仿蒸氣）' },
    explain: '防疫期間最常見的錯誤操作！以為「漂白水＋酒精」能雙倍殺菌，其實次氯酸鈉會把酒精氯化，生成具麻醉性且傷肝傷腎的「氯仿（三氯甲烷 CHCl₃）」與鹽酸！',
    obs: '液體略顯混濁發熱，並揮發出帶甜味卻嗆鼻的有毒白煙，吸入可能頭暈、噁心甚至昏迷。',
    life: '⚠️ 安全提醒：消毒桌椅請「只選一種」使用，千萬不要調配綜合消毒液！',
    balance: {},
    micro: { reactants: [['Na','Cl','O'], ['C','C','H','O']], products: [['C','H','Cl','Cl','Cl'], ['O','H','H']] }
  },
  {
    pair: ['NaClO', 'H2O2'], danger: true,
    type: '⚠️ 危險｜劇烈放熱失效',
    title: '漂白水 ＋ 雙氧水 ＝ 劇烈產氧＋雙雙失效！',
    eqHtml: 'NaClO + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> → NaCl + H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',
    zhEq: '漂白水 ＋ 雙氧水 → 食鹽水 ＋ 大量氧氣（消毒力歸零）',
    anim: 'bubbles_h2',
    tempProfile: { target: 52, label: '劇烈放熱噴濺 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#e0f2fe', text: '無色劇烈冒泡（兩種消毒水失效）' },
    explain: '兩種都是強氧化劑，混在一起會立刻互相反應放熱，迅速釋放大量氧氣（O₂），結果殺菌成分全被消耗光光，白忙一場！',
    obs: '液體瞬間劇烈沸騰般湧出大量透明氧氣泡並明顯發熱；若裝在密閉瓶內甚至會壓力過大「爆瓶噴濺」！',
    life: '⚠️ 安全提醒：漂白水與過碳酸鈉／氧系漂白粉也不要同時混合浸泡衣物！',
    balance: { Na: [1, 1], Cl: [1, 1], O: [3, 3], H: [2, 2] },
    micro: { reactants: [['Na','Cl','O'], ['H','O','O','H']], products: [['Na','Cl'], ['O','H','H'], ['O','O']] }
  },
  {
    pair: ['CH3COOH', 'NaHCO3'],
    type: '💡 清潔迷思｜酸鹼中和失效',
    title: '白醋 ＋ 小蘇打（無毒但去污力大減！）',
    eqHtml: 'CH<span class="chem-sub">3</span>COOH + NaHCO<span class="chem-sub">3</span> → CH<span class="chem-sub">3</span>COONa + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',
    zhEq: '白醋（酸） ＋ 小蘇打（弱鹼） → 醋酸鈉 ＋ 水 ＋ 二氧化碳泡沫',
    anim: 'volcano_foam',
    tempProfile: { target: 19.5, label: '吸熱微涼 ↓', color: '#38bdf8' },
    colorInfo: { hex: '#e0f2fe', text: '清澈無色＋大量白色 CO₂ 泡沫' },
    explain: '網路上常說「小蘇打加白醋超級去污」，但從化學角度看，兩者混在一起會立刻「酸鹼中和」，變成幾乎沒有去污能力的醋酸鈉鹽水，泡泡只是氣體跑掉而已！',
    obs: '瞬間湧出綿密白色泡沫、溫度微微下降（吸熱反應），看起來很療癒但沒有毒氣。',
    life: '💡 正確用法：油垢（偏酸性）單獨用小蘇打；水垢／尿垢（偏鹼性）單獨用白醋或檸檬酸，分開用效果才最強！',
    balance: { C: [3, 3], H: [5, 5], O: [5, 5], Na: [1, 1] },
    micro: { reactants: [['C','H','O','O'], ['Na','H','C','O','O','O']], products: [['Na','C','O','O'], ['O','H','H'], ['C','O','O']] }
  },
  {
    pair: ['CH3COOH', 'H2O2'], danger: true,
    type: '⚠️ 危險｜腐蝕性蒸氣',
    title: '白醋 ＋ 雙氧水 ＝ 生成腐蝕性過氧乙酸！',
    eqHtml: 'CH<span class="chem-sub">3</span>COOH + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> ⇌ CH<span class="chem-sub">3</span>COOOH + H<span class="chem-sub">2</span>O',
    zhEq: '白醋（醋酸） ＋ 雙氧水 → 過氧乙酸（具強刺激與腐蝕性） ＋ 水',
    anim: 'toxic_gas', gasColor: 0xf1f5f9, liquidEndColor: 0xe2e8f0,
    tempProfile: { target: 29, label: '緩慢生成刺激酸 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#e2e8f0', text: '無色但具腐蝕刺激性過氧乙酸蒸氣' },
    explain: '雖然網路常教人用白醋和雙氧水擦廚房，但兩者混合會慢慢生成具腐蝕性與強烈刺激味的「過氧乙酸」，會灼傷皮膚、眼睛與呼吸道！',
    obs: '液體看似無色透明，但靠近會聞到比白醋更刺鼻的酸味蒸氣。',
    life: '⚠️ 安全提醒：如果要交替使用白醋和雙氧水消毒砧板，請先用清水擦拭乾燥後再換下一種！',
    balance: { C: [2, 2], H: [6, 6], O: [4, 4] },
    micro: { reactants: [['C','H','O','O'], ['H','O','O','H']], products: [['C','H','O','O','O'], ['O','H','H']] }
  },
  {
    pair: ['NaOH', 'H2O'], danger: true,
    type: '⚠️ 危險｜劇烈放熱噴濺',
    title: '強鹼通樂（氫氧化鈉）遇熱水劇烈放熱！',
    eqHtml: 'NaOH(s) <span class="cond-tag">溶於水</span>→ Na<span class="chem-sup">+</span> + OH<span class="chem-sup">-</span> + 大量熱能',
    zhEq: '固體氫氧化鈉（通樂主成分） ＋ 水 → 強鹼溶液（高溫可能噴濺灼傷）',
    anim: 'steam_heat',
    tempProfile: { target: 88, label: '劇烈放熱噴濺 ⚠️', color: '#ef4444' },
    colorInfo: { hex: '#f8fafc', text: '無色強鹼液體＋滾燙白色水蒸氣' },
    explain: '片鹼／疏通劑（NaOH）溶於水會瞬間釋放驚人的溶解熱！如果誤用「熱水」或一次倒太多，水管內的水可能瞬間沸騰噴濺，造成嚴重化學灼傷與水管變形！',
    obs: '固體迅速溶解、溫度計飆升並冒出大量白煙蒸氣，若在狹窄水管裡極易噴濺。',
    life: '⚠️ 安全提醒：使用水管疏通劑務必戴手套、護目鏡，只能配合「冷水」，且絕對不能混用鹽酸等酸性清潔劑！',
    balance: { Na: [1, 1], O: [2, 2], H: [3, 3] },
    micro: { reactants: [['Na','O','H'], ['O','H','H']], products: [['Na'], ['O','H'], ['O','H','H']] }
  },
  {
    pair: ['NaClO', 'C6H8O7'], danger: true,
    type: '☠ 危險｜產生有毒氯氣',
    title: '漂白水 ＋ 檸檬酸（除水垢粉）＝ 有毒氯氣！',
    eqHtml: 'NaClO + C<span class="chem-sub">6</span>H<span class="chem-sub">8</span>O<span class="chem-sub">7</span>（酸） → 釋放劇毒 Cl<span class="chem-sub">2</span>↑',
    zhEq: '漂白水（次氯酸鈉） ＋ 檸檬酸 → 產生刺鼻有毒黃綠色氯氣！',
    anim: 'toxic_gas', gasColor: 0xbef264, liquidEndColor: 0xecfccb,
    tempProfile: { target: 32, label: '放熱毒氣 ⚠️', color: '#ef4444' },
    colorInfo: { hex: '#bef264', text: '淡黃綠色刺鼻 Cl₂ 煙霧' },
    explain: '台灣家庭超常把檸檬酸當成「天然無害」的清潔粉，誤以為可以跟漂白水一起刷馬桶或浴室地板！其實檸檬酸一樣是酸，遇漂白水照樣會分解出有毒氯氣！',
    obs: '粉狀檸檬酸遇漂白水立即冒出細密氣泡與嗆鼻的淡黃綠色毒霧。',
    life: '⚠️ 安全鐵律：除水垢（檸檬酸）與殺菌除黴（漂白水）必須分開不同時段使用，中間要徹底沖清水！',
    balance: {},
    micro: { reactants: [['Na','Cl','O'], ['C','H','O','O']], products: [['Cl','Cl'], ['O','H','H']] }
  },
  {
    pair: ['NaClO', 'SPC'], danger: true,
    type: '⚠️ 危險｜氧氯漂白打架',
    title: '氯系漂白水 ＋ 過碳酸鈉（活氧漂白粉）＝ 放熱失效！',
    eqHtml: 'NaClO + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span>(由過碳酸鈉釋出) → NaCl + H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',
    zhEq: '氯系漂白水 ＋ 氧系漂白粉（過碳酸鈉） → 劇烈產氧放熱＋雙雙失效！',
    anim: 'bubbles_h2',
    tempProfile: { target: 56, label: '劇烈放熱噴濺 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#e0f2fe', text: '劇烈冒氧氣泡（洗淨漂白力歸零）' },
    explain: '很多人洗衣服想「白上加白」，就把氯系漂白水和過碳酸鈉（氧系漂白粉）一起倒進洗衣機！兩者相遇會互相抵消放出大量氧氣，不但白洗還可能發熱噴濺！',
    obs: '水面瞬間湧出大量白色泡沫與氧氣泡，溫度明顯飆高。',
    life: '⚠️ 正確用法：氯系漂白水（僅適用純白衣物）與氧系過碳酸鈉（彩色衣物可用）絕對要擇一使用！',
    balance: { Na: [1, 1], Cl: [1, 1], O: [3, 3], H: [2, 2] },
    micro: { reactants: [['Na','Cl','O'], ['H','O','O','H']], products: [['Na','Cl'], ['O','H','H'], ['O','O']] }
  },
  {
    pair: ['SPC', 'H2O'],
    type: '⚠️ 安全提醒｜勿用密閉瓶',
    title: '過碳酸鈉（活氧漂白粉）＋ 溫熱水 ＝ 大量產氧！',
    eqHtml: '2(2Na<span class="chem-sub">2</span>CO<span class="chem-sub">3</span>·3H<span class="chem-sub">2</span>O<span class="chem-sub">2</span>) <span class="cond-tag">40~60°C</span>→ 4Na<span class="chem-sub">2</span>CO<span class="chem-sub">3</span> + 6H<span class="chem-sub">2</span>O + 3O<span class="chem-sub">2</span>↑',
    zhEq: '過碳酸鈉 ＋ 溫熱水 → 碳酸鈉（弱鹼去污） ＋ 水 ＋ 大量氧氣',
    anim: 'bubbles_h2',
    tempProfile: { target: 46, label: '放熱產氣（開蓋）', color: '#fb923c' },
    colorInfo: { hex: '#e0f2fe', text: '無色鹼性溶液＋大量細密氧氣泡' },
    explain: '過碳酸鈉溶解在 40～50°C 溫水中會快速釋放活性氧來除垢除黴！但如果裝在「密閉保溫瓶」或「鎖緊的塑膠瓶」裡，不斷產生的氧氣會把瓶子撐爆噴濺！',
    obs: '溫水中湧出綿密白色活氧氣泡，清潔效果很好但會持續釋放氣體。',
    life: '⚠️ 生活提醒：用過碳酸鈉洗保溫瓶、咖啡壺或茶漬時，「絕對不能蓋緊瓶蓋」！',
    balance: { Na: [8, 8], C: [4, 4], O: [24, 24], H: [12, 12] },
    micro: { reactants: [['Na','C','O','O','O'], ['H','O','O','H']], products: [['Na','C','O','O','O'], ['O','H','H'], ['O','O']] }
  },
  {
    pair: ['NaOH', 'Al'], danger: true,
    type: '☠ 危險｜易燃氫氣爆發',
    title: '強鹼通樂（氫氧化鈉）＋ 鋁箔／鋁管 ＝ 易燃氫氣！',
    eqHtml: '2Al + 2NaOH + 2H<span class="chem-sub">2</span>O → 2NaAlO<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span>↑',
    zhEq: '鋁（鋁箔/鋁製排水管） ＋ 強鹼疏通劑 ＋ 水 → 偏鋁酸鈉 ＋ 易燃氫氣！',
    anim: 'bubbles_h2',
    tempProfile: { target: 82, label: '劇烈放熱產氫 ☠', color: '#ef4444' },
    colorInfo: { hex: '#cbd5e1', text: '灰濁沸騰泡沫＋大量易燃氫氣 H₂' },
    explain: '部分市售強力疏通劑本身甚至含鋁粉來加速反應；若家中誤用強鹼浸泡鋁鍋、鋁製門窗或鋁製濾油網，鋁會被劇烈腐蝕變黑，同時釋出大量高度易燃且可能爆炸的「氫氣（H₂）」！',
    obs: '金屬表面劇烈翻滾冒泡、溶液發燙冒出白煙，鋁片快速變薄溶解。',
    life: '⚠️ 安全提醒：鋁製抽油煙機濾網、鋁鍋、鋁門框千萬不能泡強鹼（NaOH）或小蘇打長時間煮沸！',
    balance: { Al: [2, 2], Na: [2, 2], O: [4, 4], H: [6, 6] },
    micro: { reactants: [['Al'], ['Na','O','H'], ['O','H','H']], products: [['Na','Al','O','O'], ['H','H']] }
  },
  {
    pair: ['HCl', 'NH3'], danger: true,
    type: '⚠️ 危險｜大量白煙刺鼻',
    title: '鹽酸（浴廁清潔劑）＋ 氨水（玻璃清潔劑）＝ 白煙！',
    eqHtml: 'HCl + NH<span class="chem-sub">3</span> → NH<span class="chem-sub">4</span>Cl（大量白色煙霧）',
    zhEq: '鹽酸氣體 ＋ 氨氣 → 氯化銨（固體白色細煙霧，刺激呼吸道）',
    anim: 'steam_heat',
    tempProfile: { target: 39, label: '放熱產生白煙 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#f1f5f9', text: '瞬間生成濃密白色氯化銨 NH₄Cl 煙霧' },
    explain: '這是國中理化超經典的「酸鹼氣體擴散」實驗！揮發的鹽酸氣體遇到玻璃清潔劑的氨氣，會在空氣中直接化合成大量白色固體微粒——氯化銨（NH₄Cl），吸入會劇烈嗆咳！',
    obs: '兩者一靠近，空中瞬間竄出濃濃白煙（其實是極細的氯化銨鹽類微粒），完全不需點火！',
    life: '⚠️ 清潔提醒：刷浴室玻璃和馬桶時，鹽酸與含氨玻璃清潔劑不要同時噴灑！',
    balance: { H: [4, 4], Cl: [1, 1], N: [1, 1] },
    micro: { reactants: [['H','Cl'], ['N','H','H','H']], products: [['N','H','H','H','H','Cl']] }
  },
  {
    pair: ['C6H8O7', 'CaCO3'],
    type: '⚠️ 材質損傷｜酸蝕大理石',
    title: '檸檬酸／白醋誤擦大理石檯面 ＝ 表面霧化受損！',
    eqHtml: 'CaCO<span class="chem-sub">3</span> + 2H<span class="chem-sup">+</span>（酸） → Ca<span class="chem-sup">2+</span> + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',
    zhEq: '大理石／天然石材（碳酸鈣） ＋ 檸檬酸 → 表面被溶解腐蝕冒氣泡',
    anim: 'bubbles_co2',
    tempProfile: { target: 27, label: '微放熱腐蝕石材', color: '#fb923c' },
    colorInfo: { hex: '#f8fafc', text: '表面冒氣泡並留下霧白粗糙蝕痕' },
    explain: '很多人以為檸檬酸和白醋最安全萬用，但大理石、花崗岩部分鈣質成分與磨石子地板的主成分都是「碳酸鈣（CaCO₃）」，遇到酸性清潔劑會被溶解咬蝕！',
    obs: '液體滴在石材表面會冒出細小氣泡，擦乾後原本亮晶晶的檯面變成永遠擦不掉的白霧斑塊！',
    life: '⚠️ 清潔提醒：大理石地板、浴室天然石材檯面請改用「中性清潔劑」，千萬別噴檸檬酸或鹽酸！',
    balance: { Ca: [1, 1], C: [1, 1], O: [3, 3], H: [2, 2] },
    micro: { reactants: [['Ca','C','O','O','O'], ['H'], ['H']], products: [['Ca'], ['O','H','H'], ['C','O','O']] }
  },
  {
    pair: ['C6H8O7', 'NaHCO3'],
    type: '💡 清潔迷思｜酸鹼中和失效',
    title: '檸檬酸 ＋ 小蘇打（冒泡但去污力大減！）',
    eqHtml: 'H<span class="chem-sub">3</span>Cit + 3NaHCO<span class="chem-sub">3</span> → Na<span class="chem-sub">3</span>Cit + 3H<span class="chem-sub">2</span>O + 3CO<span class="chem-sub">2</span>↑',
    zhEq: '檸檬酸（酸） ＋ 小蘇打（弱鹼） → 檸檬酸鈉 ＋ 水 ＋ 大量二氧化碳',
    anim: 'volcano_foam',
    tempProfile: { target: 18.5, label: '吸熱變涼 ↓', color: '#38bdf8' },
    colorInfo: { hex: '#e0f2fe', text: '清澈無色＋大量白色 CO₂ 泡沫' },
    explain: '和「白醋＋小蘇打」一樣，這兩者雖然不會產生毒氣，但混在一起會立刻「酸鹼中和」，最後只剩中性的檸檬酸鈉水溶液與跑掉的二氧化碳氣泡，去污效果遠不如分開使用！',
    obs: '加入水後像發泡錠一樣狂冒綿密白沫，杯身摸起來會明顯冰涼（吸熱反應）。',
    life: '💡 正確用法：廚房油垢用小蘇打，水龍頭水垢用檸檬酸，分開擦效果才一級棒！（註：泡澡球就是利用這個發泡原理喔！）',
    balance: { Na: [3, 3], C: [3, 3], H: [6, 6], O: [9, 9] },
    micro: { reactants: [['C','H','O','O'], ['Na','H','C','O','O','O']], products: [['Na','C','O','O'], ['O','H','H'], ['C','O','O']] }
  },
  {
    pair: ['NaOH', 'C6H8O7'], danger: true,
    type: '⚠️ 危險｜強酸鹼劇烈放熱',
    title: '強鹼通樂（NaOH）＋ 檸檬酸 ＝ 劇烈放熱噴濺！',
    eqHtml: '3NaOH + H<span class="chem-sub">3</span>Cit → Na<span class="chem-sub">3</span>Cit + 3H<span class="chem-sub">2</span>O + 大量熱能',
    zhEq: '強鹼疏通劑 ＋ 檸檬酸 → 檸檬酸鈉 ＋ 水（高溫噴濺風險）',
    anim: 'neutralize',
    tempProfile: { target: 68, label: '劇烈放熱 ⚠️', color: '#ef4444' },
    colorInfo: { hex: '#22c55e', text: '強鹼迅速中和（溫度驟升噴濺）' },
    explain: '在已經倒了強鹼疏通劑的水管或水槽裡再倒酸性除垢劑（檸檬酸／白醋），會瞬間發生劇烈的酸鹼中和並放出高熱，可能造成熱液噴濺灼傷與塑膠水管變形！',
    obs: '溶液溫度計迅速飆升、水氣蒸騰，並可能出現滾沸噴濺。',
    life: '⚠️ 安全提醒：通水管時若失敗了，千萬不要再補倒另一種清潔劑！',
    balance: { Na: [3, 3], H: [6, 6], O: [3, 3] },
    micro: { reactants: [['Na','O','H'], ['H','O']], products: [['Na'], ['O','H','H']] }
  },
  {
    pair: ['NaClO', 'SOAP'], danger: true,
    type: '⚠️ 危險｜可能刺鼻失效',
    title: '漂白水 ＋ 洗碗精 ＝ 消毒力下降且可能產生刺鼻氣體！',
    eqHtml: 'NaClO + 洗碗精（界面活性劑/助劑） → 刺激性氣體↑ + 效能降低',
    zhEq: '漂白水不可隨意混入洗碗精、沐浴乳或洗衣精',
    anim: 'toxic_gas', gasColor: 0xe2e8f0, liquidEndColor: 0xf1f5f9,
    tempProfile: { target: 31, label: '刺鼻風險 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#e2e8f0', text: '混濁起泡並可能散發刺鼻氯氣味' },
    explain: '許多市售洗碗精、地板清潔劑或沐浴乳含有酸性成分、胺類或香精，混入強氧化性的漂白水後不但可能釋出微量刺鼻氯氣／氯胺，也會把去污成分破壞掉！',
    obs: '混合後泡沫變稀或異常混濁，並帶有比平常更嗆鼻的氣味。',
    life: '⚠️ 正確用法：先用洗碗精／肥皂水刷洗乾淨沖水後，最後再單獨使用稀釋漂白水消毒！',
    balance: {},
    micro: { reactants: [['Na','Cl','O'], ['O','H','H']], products: [['Cl','Cl'], ['O','H','H']] }
  },
  {
    pair: ['C2H5OH', 'O'], danger: true,
    type: '☠ 極度危險｜閃火爆炸',
    title: '藥用酒精遇火源（瓦斯爐旁噴酒精）＝ 瞬間起火！',
    eqHtml: 'C<span class="chem-sub">2</span>H<span class="chem-sub">5</span>OH + 3O<span class="chem-sub">2</span> <span class="cond-tag">火花/點燃</span>→ 2CO<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span>O',
    zhEq: '75% 藥用酒精 ＋ 氧氣 ＋ 微弱火花 → 劇烈藍橘火焰閃燃！',
    anim: 'blue_flame',
    tempProfile: { target: 980, label: '閃燃高溫 ☠', color: '#ef4444' },
    colorInfo: { hex: '#38bdf8', text: '幾乎透明的淡藍色高溫火焰（極危險！）' },
    explain: '乙醇（酒精）極易揮發成可燃蒸氣，只要在廚房瓦斯爐旁、烤麵包機旁或按電燈開關瞬間產生微小火花，就能把空氣中的酒精蒸氣點燃造成閃火燒傷！',
    obs: '瞬間竄出大片淡藍色高溫火焰（在明亮處甚至不易看見火苗！）。',
    life: '⚠️ 安全提醒：剛噴完酒精的桌面或雙手，務必等完全揮發乾燥再靠近火源或開瓦斯爐！',
    balance: { C: [2, 2], H: [6, 6], O: [7, 7] },
    micro: { reactants: [['C','C','H','O'], ['O','O'], ['O','O'], ['O','O']], products: [['C','O','O'], ['C','O','O'], ['O','H','H']] }
  },
  {
    pair: ['NaClO', 'H2O'], danger: true,
    type: '⚠️ 危險｜熱水加速釋氣',
    title: '漂白水 ＋ 熱水（>60°C）＝ 分解失效＋刺鼻氯氣味！',
    eqHtml: '2NaClO <span class="cond-tag">加熱/高溫</span>→ 2NaCl + O<span class="chem-sub">2</span>↑（並揮發刺鼻氣體）',
    zhEq: '漂白水請務必用「冷水」稀釋，熱水會破壞殺菌力並熏眼！',
    anim: 'steam_heat',
    tempProfile: { target: 72, label: '高溫分解 ⚠️', color: '#f97316' },
    colorInfo: { hex: '#ecfccb', text: '淡黃白蒸氣（消毒力迅速下降）' },
    explain: '次氯酸鈉在高溫下極不穩定，倒入熱水會加速分解成食鹽與氧氣，讓殺菌效果大幅歸零，同時把刺激性的氯味蒸氣帶進空氣裡！',
    obs: '熱水混入漂白水立刻散發濃厚嗆鼻消毒味與水蒸氣。',
    life: '✅ 正確做法：稀釋漂白水一律用「冷水」（建議比例 1:100），擦拭時記得開窗通風！',
    balance: { Na: [2, 2], Cl: [2, 2], O: [2, 2] },
    micro: { reactants: [['Na','Cl','O'], ['Na','Cl','O']], products: [['Na','Cl'], ['Na','Cl'], ['O','O']] }
  },
  // =========================================================================
  // 食用級調味料 & 好用居家清潔小撇步（安全有效！）
  // =========================================================================
  {
    pair: ['NaHCO3', 'H2O'],
    type: '✅ 好用撇步｜溫和去油污',
    title: '小蘇打（食用級）＋ 溫水 ＝ 天然弱鹼去油神隊友！',
    eqHtml: 'NaHCO<span class="chem-sub">3</span> + H<span class="chem-sub">2</span>O ⇌ Na<span class="chem-sup">+</span> + H<span class="chem-sub">2</span>CO<span class="chem-sub">3</span> + OH<span class="chem-sup">-</span>',
    zhEq: '食用級小蘇打 ＋ 溫水 → 弱鹼性清潔液（pH ≈ 8.4，不傷手）',
    anim: 'neutralize',
    tempProfile: { target: 35, label: '溫水安全清潔 ✅', color: '#4ade80' },
    colorInfo: { hex: '#e0f2fe', text: '清澈無色弱鹼性水溶液（去油污）' },
    explain: '小蘇打溶於水會呈溫和的弱鹼性（pH 約 8.4），能把廚房油污（脂肪酸類）乳化溶解，而且本身顆粒細緻可當作溫和去污粉、也能吸收冰箱異味！',
    obs: '粉末溶入溫水中呈清澈微鹼性溶液，無毒無刺鼻氣味。',
    life: '✅ 好用推薦：適合擦拭微波爐油污、流理台、水槽茶垢與抽油煙機表面（鋁鍋除外）！',
    balance: { Na: [1, 1], H: [3, 3], C: [1, 1], O: [4, 4] },
    micro: { reactants: [['Na','H','C','O','O','O'], ['O','H','H']], products: [['Na'], ['O','H'], ['C','O','O']] }
  },
  {
    pair: ['CH3COOH', 'NaCl'],
    type: '✅ 好用撇步｜銅器除鏽亮晶晶',
    title: '白醋 ＋ 食鹽（食用級）＝ 擦亮氧化銅與硬幣神配方！',
    eqHtml: 'CuO + 2H<span class="chem-sup">+</span> + 2Cl<span class="chem-sup">-</span>（食鹽輔助） → Cu<span class="chem-sup">2+</span> + H<span class="chem-sub">2</span>O',
    zhEq: '食用白醋 ＋ 食鹽 → 溫和酸＋氯離子協同溶解金屬氧化黑膜！',
    anim: 'copper_replace',
    tempProfile: { target: 25.5, label: '常溫安全去鏽 ✅', color: '#4ade80' },
    colorInfo: { hex: '#38bdf8', text: '暗沉銅器重現紅棕光澤（溶液微藍）' },
    explain: '白醋的醋酸能溶解金屬表面的氧化銅（CuO），加入食鹽提供的氯離子（Cl⁻）更能加速把暗沉鏽膜剝離下來，完全無毒又超有感！',
    obs: '暗沉發黑的銅製硬幣或銅鍋浸泡後，漸漸恢復閃亮的紅棕色金屬光澤。',
    life: '✅ 好用推薦：國中科展與居家都超愛用「白醋＋食鹽」洗亮舊銅鍋、一塊錢硬幣與茶壺底部焦垢！',
    balance: { Cu: [1, 1], O: [1, 1], H: [2, 2], Cl: [2, 2] },
    micro: { reactants: [['Cu','O'], ['H','Cl'], ['H','Cl']], products: [['Cu','Cl','Cl'], ['O','H','H']] }
  },
  {
    pair: ['C6H8O7', 'H2O'],
    type: '✅ 好用撇步｜熱水瓶除水垢',
    title: '檸檬酸（食用級）＋ 溫水 ＝ 安心溶解白色水垢！',
    eqHtml: 'C<span class="chem-sub">6</span>H<span class="chem-sub">8</span>O<span class="chem-sub">7</span> + H<span class="chem-sub">2</span>O → 弱酸性除垢液（pH ≈ 2.2）',
    zhEq: '食品級檸檬酸 ＋ 溫水 → 無臭天然除水垢劑（專剋碳酸鈣）',
    anim: 'bubbles_co2',
    tempProfile: { target: 42, label: '溫和除垢 ✅', color: '#4ade80' },
    colorInfo: { hex: '#f0f9ff', text: '清澈無色弱酸性液體（溶解水垢）' },
    explain: '比起白醋刺鼻的酸味，食品級檸檬酸幾乎完全無臭！溶於溫水後能把熱水瓶與水龍頭上的鹼性白色水垢（碳酸鈣）溫和溶解成可沖走的水溶液。',
    obs: '加入熱水瓶靜置加熱後，底部硬梆梆的白色水垢慢慢冒泡剝落溶解！',
    life: '✅ 好用推薦：快煮壺、飲水機、浴室玻璃水痕用「檸檬酸水」最有效又安心！（注意避開大理石）',
    balance: {},
    micro: { reactants: [['C','H','O','O'], ['O','H','H']], products: [['C','H','O','O'], ['O','H','H']] }
  },
  {
    pair: ['SOAP', 'NaHCO3'],
    type: '✅ 好用撇步｜重油垢加強清潔',
    title: '洗碗精 ＋ 小蘇打（食用級）＝ 焦黑油鍋加強去污膏！',
    eqHtml: '界面活性劑（親油+親水） + NaHCO<span class="chem-sub">3</span>（弱鹼微磨） → 強力無毒去污',
    zhEq: '洗碗精包覆油脂 ＋ 小蘇打弱鹼去油兼溫和研磨',
    anim: 'soda_fizz',
    tempProfile: { target: 25.5, label: '常溫加強去污 ✅', color: '#4ade80' },
    colorInfo: { hex: '#f8fafc', text: '濃稠乳白去污膏體（無毒好用）' },
    explain: '這是一個真正「1+1 > 2」的好組合！小蘇打是弱鹼能軟化焦油並提供細微摩擦力，洗碗精的界面活性劑則把油脂拉進水裡帶走，安全又不傷鍋具塗層！',
    obs: '兩者調和成細緻綿密的白色糊狀去污膏，沒有刺鼻氣味。',
    life: '✅ 好用推薦：瓦斯爐架油垢、烤盤焦痕、鍋底燒焦用「洗碗精＋小蘇打」敷 10 分鐘再刷超省力！',
    balance: {},
    micro: { reactants: [['Na','H','C','O','O','O'], ['O','H','H']], products: [['Na','H','C','O','O','O'], ['O','H','H']] }
  },
  {
    pair: ['STARCH', 'I'],
    type: '✅ 經典顯色｜檢驗澱粉',
    title: '太白粉水（澱粉）＋ 碘 ＝ 秒變深藍黑色！',
    eqHtml: '澱粉（螺旋結構） + I<span class="chem-sub">2</span>（碘） → 深藍黑色錯合物',
    zhEq: '食用級澱粉 ＋ 碘（優碘／碘液） → 明顯深藍黑色顯色反應',
    anim: 'precipitate_snow', liquidEndColor: 0x1e1b4b,
    tempProfile: { target: 25.0, label: '常溫顯色 ✅', color: '#4ade80' },
    colorInfo: { hex: '#1e1b4b', text: '瞬間變成超明顯的「深藍黑色」！' },
    explain: '國中生物與理化必考實驗！澱粉長鏈會捲成螺旋管狀，碘分子剛好鑽進這個「螺旋管」裡形成特殊的吸光結構，瞬間從褐色變成超深的藍黑色！',
    obs: '原本白濁的太白粉水滴入碘液後，立刻渲染出濃郁的深藍黑色！',
    life: '✅ 趣味應用：可以用這個方法在家檢驗米飯、馬鈴薯、麵包或牛奶裡有沒有添加澱粉！',
    balance: {},
    micro: { reactants: [['I','I'], ['C','H','O']], products: [['C','I','I','O']] }
  }
];

export const CLEANING_PRESETS = [
  { label: '☠ 漂白水 + 鹽酸 (毒氯氣)', a: 'NaClO', b: 'HCl' },
  { label: '⚠️ 漂白水 + 白醋', a: 'NaClO', b: 'CH3COOH' },
  { label: '☠ 漂白水 + 檸檬酸', a: 'NaClO', b: 'C6H8O7' },
  { label: '☠ 漂白水 + 氨水 (氯胺)', a: 'NaClO', b: 'NH3' },
  { label: '☠ 漂白水 + 酒精 (氯仿)', a: 'NaClO', b: 'C2H5OH' },
  { label: '⚠️ 漂白水 + 雙氧水', a: 'NaClO', b: 'H2O2' },
  { label: '⚠️ 漂白水 + 過碳酸鈉', a: 'NaClO', b: 'SPC' },
  { label: '⚠️ 漂白水 + 洗碗精', a: 'NaClO', b: 'SOAP' },
  { label: '⚠️ 漂白水 + 熱水', a: 'NaClO', b: 'H2O' },
  { label: '☠ 酒精 + 氧氣 (閃燃)', a: 'C2H5OH', b: 'O' },
  { label: '⚠️ 白醋 + 雙氧水', a: 'CH3COOH', b: 'H2O2' },
  { label: '⚠️ 鹽酸 + 氨水 (白煙)', a: 'HCl', b: 'NH3' },
  { label: '☠ 通樂(強鹼) + 鋁', a: 'NaOH', b: 'Al' },
  { label: '⚠️ 通樂(強鹼) + 水', a: 'NaOH', b: 'H2O' },
  { label: '⚠️ 通樂(強鹼) + 檸檬酸', a: 'NaOH', b: 'C6H8O7' },
  { label: '⚠️ 過碳酸鈉 + 熱水', a: 'SPC', b: 'H2O' },
  { label: '⚠️ 檸檬酸 + 大理石', a: 'C6H8O7', b: 'CaCO3' },
  { label: '💡 白醋 + 小蘇打 (迷思)', a: 'CH3COOH', b: 'NaHCO3' },
  { label: '💡 檸檬酸 + 小蘇打 (迷思)', a: 'C6H8O7', b: 'NaHCO3' },
  { label: '✅ 小蘇打 + 溫水 (去油)', a: 'NaHCO3', b: 'H2O' },
  { label: '✅ 白醋 + 食鹽 (銅器亮)', a: 'CH3COOH', b: 'NaCl' },
  { label: '✅ 檸檬酸 + 溫水 (除水垢)', a: 'C6H8O7', b: 'H2O' },
  { label: '✅ 洗碗精 + 小蘇打 (焦油)', a: 'SOAP', b: 'NaHCO3' },
  { label: '✅ 太白粉水 + 碘 (變藍黑)', a: 'STARCH', b: 'I' }
];

export const PRESETS = [
  { label: '🧂 鈉 + 氯氣 (食鹽結晶)', a: 'Na', b: 'Cl' },
  { label: '💧 氫 + 氧 (生成水滴)', a: 'H', b: 'O' },
  { label: '💥 鈉 + 水 (水面亂竄)', a: 'Na', b: 'H2O' },
  { label: '🔥 鉀 + 水 (紫色火焰)', a: 'K', b: 'H2O' },
  { label: '✨ 鎂 + 氧 (刺眼白光)', a: 'Mg', b: 'O' },
  { label: '💜 硫 + 氧 (藍紫火焰)', a: 'S', b: 'O' },
  { label: '🌡️ 鹽酸 + 氫氧化鈉', a: 'HCl', b: 'NaOH' },
  { label: '🌋 小蘇打 + 鹽酸', a: 'NaHCO3', b: 'HCl' },
  { label: '🥛 二氧化碳 + 石灰水', a: 'CO2', b: 'Ca(OH)2' },
  { label: '❄️ 硝酸銀 + 食鹽水', a: 'AgNO3', b: 'NaCl' },
  { label: '🔩 鐵 + 硫酸銅', a: 'Fe', b: 'CuSO4' },
  { label: '🎄 銅 + 硝酸銀 (銀樹)', a: 'Cu', b: 'AgNO3' },
  { label: '🫧 雙氧水製氧', a: 'H2O2', b: 'NONE' },
  { label: '♨️ 生石灰 + 水 (自熱)', a: 'CaO', b: 'H2O' }
];

const ACTIVITY_RANK = { K: 15, Na: 14, Ca: 13, Mg: 12, Al: 11, C: 10, Zn: 9, Fe: 8, Pb: 7, H: 6, Cu: 5, Hg: 4, Ag: 3, Pt: 2, Au: 1 };

function gcd(a, b) { return b === 0 ? a : gcd(b, a % b); }
function lcm(a, b) { return (a * b) / gcd(a, b); }
function subNum(n) { return n > 1 ? `<span class="chem-sub">${n}</span>` : ''; }

export function solveReaction(idA, idB, cond) {
  const pairKey = (x, y) => [x, y].sort().join('|');
  const target = pairKey(idA, idB);

  for (const rx of REACTIONS) {
    if (pairKey(rx.pair[0], rx.pair[1]) === target) return rx;
  }

  if (idB === 'NONE' || idA === 'NONE') {
    const onlyId = idA !== 'NONE' ? idA : idB;
    const r = REAGENT_MAP[onlyId];
    if (onlyId === 'CaCO3' && cond === 'heat') {
      return {
        type: '熱分解反應', title: '碳酸鈣高溫分解成生石灰',
        eqHtml: 'CaCO<span class="chem-sub">3</span> <span class="cond-tag">高溫</span>→ CaO + CO<span class="chem-sub">2</span>↑',
        zhEq: '碳酸鈣（石灰石） → 氧化鈣（生石灰） ＋ 二氧化碳',
        anim: 'bubbles_co2',
        tempProfile: { target: 900, label: '高溫煆燒吸熱 🔥', color: '#f97316' },
        colorInfo: { hex: '#f8fafc', text: '白色疏鬆生石灰 CaO＋無色 CO₂' },
        explain: '把石灰石放進高溫窯爐裡煆燒，會分解成生石灰並放出二氧化碳！',
        obs: '高溫加熱下石塊釋放二氧化碳氣體，變成白色疏鬆的生石灰。',
        life: '水泥工廠燒製生石灰的標準工業流程！',
        balance: { Ca: [1,1], C: [1,1], O: [3,3] },
        micro: { reactants: [['Ca','C','O','O','O']], products: [['Ca','O'], ['C','O','O']] }
      };
    }
    return {
      type: '單一物質觀察', title: `${r.name}（${r.formula}）靜置中`,
      eqHtml: `${r.formula}（請選擇反應物 B 開始混合）`,
      zhEq: `目前只有 ${r.name}，還沒有其他物質可以跟它反應！`,
      anim: 'no_reaction',
      explain: `你只放了「${r.name}」一種物質。除了雙氧水（H₂O₂）會自己分解外，大部分化學反應需要兩種物質互相碰撞！`,
      obs: '3D 玻璃燒杯裡目前平靜無變化，請再挑選另一個物質或點上方經典實驗。',
      life: '小提示：把「雙氧水」單獨放進來，它會自己催化冒泡喔！',
      balance: {},
      micro: { reactants: [[onlyId]], products: [[onlyId]] }
    };
  }

  const rA = REAGENT_MAP[idA];
  const rB = REAGENT_MAP[idB];

  if (idA === idB) {
    return {
      type: '同種物質（無化學變化）', title: `${rA.name} 遇到自己不會反應`,
      eqHtml: `${rA.formula} + ${rB.formula} → 無新物質生成`,
      zhEq: '同樣的物質混在一起還是原本的物質喔！',
      anim: 'no_reaction',
      explain: '兩個完全相同的物質混在一起不需要重新配對原子，不會產生新物質。',
      obs: '燒杯裡平靜無變化，試著搭配金屬＋非金屬或酸＋鹼吧！',
      life: '像兩杯水倒在一起還是水，屬於單純物理混合。',
      balance: {},
      micro: { reactants: [[idA], [idB]], products: [[idA], [idB]] }
    };
  }

  if ((rA.el && rA.el.z >= 104) || (rB.el && rB.el.z >= 104)) {
    const sh = (rA.el && rA.el.z >= 104) ? rA.el : rB.el;
    const other = (rA.el && rA.el.z >= 104) ? rB : rA;
    return {
      type: '核化學｜超重放射性衰變',
      title: `${sh.name}（#${sh.z}）瞬間放射性衰變！`,
      eqHtml: `${sh.sym} + ${other.formula} → ☢ 迅速核衰變（半衰期極短）`,
      zhEq: `${sh.name}是人工合成超重元素，還來不及和 ${other.name} 穩定化合就放出輻射衰變了！`,
      anim: 'radioactive_glow',
      explain: `原子序 104 以上的元素（如 #${sh.z} ${sh.name} ${sh.sym}）都是科學家用粒子加速器撞擊出來的人造超重元素，原子核太大極不穩定，通常在幾毫秒到幾秒內就會釋放 α/β 粒子衰變成較輕的元素！`,
      obs: '在 3D 實驗室防護罩中，超重原子核發出強烈藍綠色契忍可夫輻射光並不斷噴出衰變粒子！',
      life: '這類超重元素無法在一般國中實驗室取得，但它們幫助科學家探索「穩定島」核物理奧秘！',
      balance: {},
      micro: { reactants: [[sh.sym], [other.id]], products: [[sh.sym], [other.id]] }
    };
  }

  if ((rA.el && rA.el.cat === 'noble') || (rB.el && rB.el.cat === 'noble')) {
    const noble = (rA.el && rA.el.cat === 'noble') ? rA.el : rB.el;
    const other = (rA.el && rA.el.cat === 'noble') ? rB : rA;
    return {
      type: '不反應（八隅體規則）', title: `${noble.name}（惰性氣體）拒絕反應！`,
      eqHtml: `${noble.sym} + ${other.formula} → ✗ 不反應`,
      zhEq: `${noble.name}最外層電子已滿，完全不想跟 ${other.name} 牽手！`,
      anim: 'noble_shield',
      explain: `${noble.name}（${noble.sym}）是 8A 族惰性氣體，最外層電子軌道已經填滿（${noble.shells.join('-')}），狀態超級穩定，既不缺電子也不想送出電子！`,
      obs: '在 3D 實驗台裡，惰性氣體原子開起發光八隅體護盾，把靠近的其他原子通通彈開！',
      life: '燈泡裡填充氬氣（Ar）保護燈絲、氣球填充氦氣（He）都很安全！',
      balance: {},
      micro: { reactants: [[noble.sym], [other.id]], products: [[noble.sym], [other.id]] }
    };
  }

  // Alkali / Alkaline Earth Metals + Water (Li, Rb, Cs, Fr, Ca, Sr, Ba, Ra + H2O)
  if ((idA === 'H2O' && rB.el) || (idB === 'H2O' && rA.el)) {
    const m = idA === 'H2O' ? rB.el : rA.el;
    if (m.cat === 'alkali') {
      return {
        type: '鹼金屬遇水（劇烈放熱）',
        title: `${m.name}投入水中劇烈反應產生氫氣`,
        eqHtml: `2${m.sym} + 2H<span class="chem-sub">2</span>O → 2${m.sym}OH + H<span class="chem-sub">2</span>↑`,
        zhEq: `金屬${m.name} ＋ 水 → 氫氧化${m.name}（強鹼） ＋ 氫氣`,
        anim: m.z >= 19 ? 'potassium_water' : 'sodium_water',
        explain: `${m.name}（${m.sym}）是 1A 族鹼金屬，最外層只有 1 顆電子，遇水立刻劇烈反應生成強鹼 ${m.sym}OH 並放出大量氫氣與熱能！同族越往下（Li < Na < K < Rb < Cs）反應越猛烈！`,
        obs: `${m.name}在水面劇烈亂竄並冒出滾滾白煙與火花，溶液加入酚酞迅速變桃紅色（強鹼性）！`,
        life: '1A 族鹼金屬全部都必須保存在礦物油或真空安瓿中，絕對不能碰水！',
        balance: { [m.sym]: [2, 2], H: [4, 4], O: [2, 2] },
        micro: { reactants: [[m.sym], [m.sym], ['O','H','H'], ['O','H','H']], products: [[m.sym,'O','H'], [m.sym,'O','H'], ['H','H']] }
      };
    }
    if (m.cat === 'alkaline' && m.z >= 20) {
      return {
        type: '鹼土金屬遇水置換',
        title: `${m.name}與水反應產生氫氣與鹼性溶液`,
        eqHtml: `${m.sym} + 2H<span class="chem-sub">2</span>O → ${m.sym}(OH)<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑`,
        zhEq: `金屬${m.name} ＋ 水 → 氫氧化${m.name}（鹼性） ＋ 氫氣`,
        anim: 'bubbles_h2',
        explain: `${m.name}（${m.sym}）是活潑的 2A 族鹼土金屬，遇水能把氫氣置換出來並形成鹼性的氫氧化${m.name}溶液！`,
        obs: `${m.name}在水中不斷冒出大量細密氫氣氣泡，溶液微微變熱且呈鹼性。`,
        life: '2A 族鹼土金屬從鈣（Ca）往下（Sr、Ba、Ra）遇冷水就能明顯冒泡！',
        balance: { [m.sym]: [1, 1], H: [4, 4], O: [2, 2] },
        micro: { reactants: [[m.sym], ['O','H','H'], ['O','H','H']], products: [[m.sym,'O','H','O','H'], ['H','H']] }
      };
    }
  }

  if ((idA === 'HCl' && rB.el) || (idB === 'HCl' && rA.el)) {
    const m = idA === 'HCl' ? rB.el : rA.el;
    const isMetal = ['alkali','alkaline','transition','post','lanthanide','actinide'].includes(m.cat);
    if (isMetal) {
      const rank = ACTIVITY_RANK[m.sym] ?? 7;
      if (rank < ACTIVITY_RANK.H) {
        return {
          type: '不反應（活性小於氫）', title: `${m.name}（${m.sym}）活性太小，不怕稀鹽酸！`,
          eqHtml: `${m.sym} + HCl → ✗ 不反應（活性 ${m.sym} < H）`,
          zhEq: `${m.name} 排在金屬活性表「氫」的後面，趕不走氫氣！`,
          anim: 'no_reaction',
          explain: `國中必背金屬活性順序：K > Na > Ca > Mg > Al > Zn > Fe > Pb > 【H】 > Cu > Hg > Ag > Pt > Au。「${m.name}」排在氫後面，無法置換出氫氣！`,
          obs: `把${m.name}放進稀鹽酸燒杯中，表面完全沒有氣泡，金屬完好如初！`,
          life: '這也是為什麼黃金（Au）與白金（Pt）耐腐蝕！',
          balance: {},
          micro: { reactants: [[m.sym], ['H','Cl']], products: [[m.sym], ['H','Cl']] }
        };
      } else {
        const v = Math.abs(m.valence) || 2;
        const coefM = v % 2 === 1 ? 2 : 1;
        const coefHCl = coefM * v;
        const coefH2 = coefHCl / 2;
        const saltHtml = `${m.sym}Cl${subNum(v)}`;
        return {
          type: '金屬＋酸置換反應', title: `${m.name}與稀鹽酸反應產生氫氣`,
          eqHtml: `${coefM > 1 ? coefM : ''}${m.sym} + ${coefHCl}HCl → ${coefM > 1 ? coefM : ''}${saltHtml} + ${coefH2 > 1 ? coefH2 : ''}H<span class="chem-sub">2</span>↑`,
          zhEq: `${m.name} ＋ 稀鹽酸 → 氯化${m.name} ＋ 氫氣`,
          anim: 'bubbles_h2',
          explain: `${m.name}活性大於氫（${m.sym} > H），能把鹽酸中的氫置換出來形成氫氣（H₂）！`,
          obs: `${m.name}在稀鹽酸燒杯中不斷冒出透明氫氣氣泡往上升。`,
          life: '活性越大的金屬丟進鹽酸冒泡越劇烈！',
          balance: { [m.sym]: [coefM, coefM], H: [coefHCl, coefH2*2], Cl: [coefHCl, coefM*v] },
          micro: { reactants: [[m.sym], ['H','Cl'], ['H','Cl']], products: [[m.sym,'Cl','Cl'], ['H','H']] }
        };
      }
    }
  }

  if (rA.isElement && rB.isElement) {
    const e1 = rA.el, e2 = rB.el;
    const isMetal = e => ['alkali','alkaline','transition','post','lanthanide','actinide'].includes(e.cat);
    const isMetalloid = e => e.cat === 'metalloid';
    const isNonMetal = e => ['nonmetal','halogen'].includes(e.cat);
    const NOBLE_METALS = new Set(['Au', 'Pt', 'Ir', 'Os', 'Rh', 'Ru', 'Pd']);

    // Metal OR Metalloid + Nonmetal/Halogen -> Strict Chemical Validity Checks first!
    if (((isMetal(e1) || isMetalloid(e1)) && isNonMetal(e2)) || ((isMetal(e2) || isMetalloid(e2)) && isNonMetal(e1))) {
      const cation = (isMetal(e1) || isMetalloid(e1)) ? e1 : e2;
      const non = (isMetal(e1) || isMetalloid(e1)) ? e2 : e1;

      // 1) Noble metals (Au, Pt, Ir, Os, Rh, Ru, Pd) & Ag don't directly burn/combine with O2/H2/N2/C
      if (NOBLE_METALS.has(cation.sym) && ['O', 'H', 'N', 'S', 'C', 'P', 'Se'].includes(non.sym)) {
        return {
          type: '不反應（貴金屬極度安定）',
          title: `${cation.name}（${cation.sym}）活性極低，不與${non.name}直接化合！`,
          eqHtml: `${cation.sym} + ${non.sym}${subNum(non.diatomic ? 2 : 1)} → ✗ 不直接反應`,
          zhEq: `「真金不怕火煉」！${cation.name}屬於貴金屬，連高溫加熱也不易與${non.name}化合！`,
          anim: 'no_reaction',
          explain: `${cation.name}（${cation.sym}）排在金屬活性表最末端，原子核對電子抓得超緊，不會直接與${non.name}發生氧化或化合反應。`,
          obs: `即使加熱，${cation.name}依然保持原本閃亮的金屬光澤，毫髮無傷！`,
          life: '這就是黃金（Au）與白金（Pt）千年不生鏽、適合做高級珠寶與精密電子接點的原因！',
          balance: {},
          micro: { reactants: [[cation.sym], non.diatomic ? [non.sym, non.sym] : [non.sym]], products: [[cation.sym], non.diatomic ? [non.sym, non.sym] : [non.sym]] }
        };
      }
      if (cation.sym === 'Ag' && ['O', 'H', 'N', 'C'].includes(non.sym)) {
        return {
          type: '不反應（銀活性極小）',
          title: `銀（Ag）不易與${non.name}直接化合`,
          eqHtml: `Ag + ${non.sym}${subNum(non.diatomic ? 2 : 1)} → ✗ 不直接反應`,
          zhEq: `銀的活性極低，常溫與加熱都不易直接與${non.name}化合（但遇硫 S 會變黑成 Ag₂S！）`,
          anim: 'no_reaction',
          explain: `銀排在金屬活性表倒數第三（僅次於 Pt、Au），不會在空氣中與氧氣或氮氣直接化合。`,
          obs: '亮銀色金屬表面無明顯反應；若想看銀變黑，請把反應物 B 換成「硫 S」！',
          life: '銀飾放久變黑其實不是跟氧氣反應，而是跟空氣或溫泉裡的微量「硫」化合成硫化銀（Ag₂S）！',
          balance: {},
          micro: { reactants: [['Ag'], non.diatomic ? [non.sym, non.sym] : [non.sym]], products: [['Ag'], non.diatomic ? [non.sym, non.sym] : [non.sym]] }
        };
      }

      // 2) Direct Metal + H2 hydrides only form with active 1A (Li..Cs) and heavy 2A (Ca, Sr, Ba)
      if (non.sym === 'H' && !['Li', 'Na', 'K', 'Rb', 'Cs', 'Ca', 'Sr', 'Ba'].includes(cation.sym)) {
        return {
          type: '常溫不直接化合',
          title: `${cation.name}與氫氣（H₂）不直接化合`,
          eqHtml: `${cation.sym} + H<span class="chem-sub">2</span> → ✗ 一般條件下不直接化合`,
          zhEq: `只有極活潑的鹼金屬／鹼土金屬（如 Na、K、Ca）高溫下才會與 H₂ 形成離子氫化物！`,
          anim: 'no_reaction',
          explain: `${cation.name}無法在一般實驗條件下把氫氣分子（H₂）拆開變成氫負離子（H⁻），因此不會直接化合。`,
          obs: '金屬與氫氣接觸後沒有明顯變化（註：像鈀 Pd 等少數金屬只會物理「吸附」氫氣，不形成一般鹽類）。',
          life: '想看氫氣精彩的化合反應，可以試試「氫 H + 氧 O（生成水）」或「氫 H + 氯 Cl（生成氯化氫）」！',
          balance: {},
          micro: { reactants: [[cation.sym], ['H', 'H']], products: [[cation.sym], ['H', 'H']] }
        };
      }

      // 3) Direct Metal + N2 nitrides only form at high temp with very active metals (Li, Mg, Ca, Sr, Ba, Al)
      if (non.sym === 'N' && !['Li', 'Mg', 'Ca', 'Sr', 'Ba', 'Al'].includes(cation.sym)) {
        return {
          type: '常溫不直接化合',
          title: `氮氣（N₂）超安定，與${cation.name}不易直接反應`,
          eqHtml: `${cation.sym} + N<span class="chem-sub">2</span> → ✗ 不直接反應`,
          zhEq: `氮氣分子的參鍵（N≡N）非常牢固，一般條件下不與${cation.name}化合！`,
          anim: 'no_reaction',
          explain: `空氣中有 78% 都是氮氣，因為 N₂ 分子的鍵結極強、活性很低，除了鋰、鎂、鈣、鋁在高溫燃燒時能少量生成氮化物外，絕大多數金屬不會跟氮氣直接化合。`,
          obs: '在氮氣環境中金屬安靜無變化，反而常利用氮氣當「保護氣體」防止金屬氧化！',
          life: '洋芋片充氮氣保鮮、電子廠充氮防焊點氧化，都是利用氮氣超安定的特性！',
          balance: {},
          micro: { reactants: [[cation.sym], ['N', 'N']], products: [[cation.sym], ['N', 'N']] }
        };
      }

      // 4) Metal + Carbon -> Do NOT fabricate fake ionic carbides like Fe2C or Na4C!
      if (non.sym === 'C') {
        const isSteel = cation.sym === 'Fe';
        return {
          type: isSteel ? '高溫冶金｜煉鋼合金' : '常溫不直接化合',
          title: isSteel ? '鐵與少量碳高溫熔融製成「鋼」' : `${cation.name}與碳（C）常溫不直接化合`,
          eqHtml: isSteel ? 'Fe + 少量 C <span class="cond-tag">高溫熔融</span>→ 鋼（鐵碳合金）' : `${cation.sym} + C → ✗ 常溫不直接化合`,
          zhEq: isSteel ? '高溫下把少量碳溶入鐵中可大幅提升硬度，製成建築與工具用的鋼鐵！' : `碳的熔點極高且結構穩定，常溫下不會與${cation.name}直接化合。`,
          anim: isSteel ? 'alloy_mix' : 'no_reaction',
          explain: isSteel
            ? '純鐵其實質地偏軟，高溫煉鋼時加入約 0.03%～2% 的碳形成「鐵碳合金（鋼）」，就能變得無比堅固！'
            : `碳原子之間以極強的共價鍵連結（如石墨、鑽石），常溫下不會與${cation.name}直接反應。`,
          obs: isSteel ? '高溫熔爐中鐵水發出耀眼橘紅光，混入碳後冷卻成堅硬鋼材！' : '燒杯中兩者靜置無明顯化學變化。',
          life: isSteel ? '高樓鋼筋、剪刀、菜刀、鐵軌全都是鐵與碳調配出的「鋼」喔！' : '工業上製備碳化鈣（CaC₂，電石）需要超過 2000°C 的電弧爐才能進行。',
          balance: {},
          micro: { reactants: [[cation.sym], ['C']], products: [[cation.sym], ['C']] }
        };
      }

      const vM = Math.abs(cation.valence) || 2;
      const vN = Math.abs(non.valence) || 1;
      const common = lcm(vM, vN);
      const subM = common / vM;
      const subN = common / vN;
      const d = non.diatomic ? 2 : 1;
      const totalN = lcm(d, subN);
      const coefProd = totalN / subN;
      const coefNon = totalN / d;
      const coefMetal = coefProd * subM;

      const nonReactHtml = `${non.sym}${subNum(d)}`;
      const prodHtml = `${cation.sym}${subNum(subM)}${non.sym}${subNum(subN)}`;
      const cPrefix = c => c > 1 ? String(c) : '';
      const numZh = { 1: '', 2: '二', 3: '三', 4: '四', 5: '五' };
      const compoundZh = isMetalloid(cation)
        ? `${numZh[subN] || ''}${non.name}化${numZh[subM] || ''}${cation.name}`
        : `${non.name}化${cation.name}`;

      let animType = 'ionic_synth';
      if (cation.radioactive) animType = 'radioactive_glow';
      else if (non.sym === 'O') animType = (cation.cat === 'alkali' || cation.cat === 'alkaline') ? 'mg_flash' : 'iron_rust';
      else if (non.cat === 'halogen') animType = 'salt_crystal';

      const prodAtoms = [...Array(Math.min(subM, 3)).fill(cation.sym), ...Array(Math.min(subN, 4)).fill(non.sym)];

      return {
        type: isMetalloid(cation) ? '智慧推導｜共價化合反應' : '智慧推導｜離子化合反應',
        title: `${cation.name}與${non.name}合成「${compoundZh}」`,
        eqHtml: `${cPrefix(coefMetal)}${cation.sym} + ${cPrefix(coefNon)}${nonReactHtml} → ${cPrefix(coefProd)}${prodHtml}`,
        zhEq: `${cation.name}（+${vM} 價） ＋ ${non.name}（-${vN} 價） → ${compoundZh}`,
        anim: animType,
        colorInfo: { hex: '#f8fafc', text: `生成「${compoundZh}」固體／結晶` },
        explain: `【價數交叉法自動配平！】${cation.name}常見化合價為 +${vM}、${non.name}為 -${vN}，為了讓總電性剛好為 0，必須用 ${subM} 個 ${cation.sym} 配 ${subN} 個 ${non.sym} 組成「${compoundZh}」！`,
        obs: `${cation.name}與${non.name}發生電子轉移並釋放能量，於 3D 燒杯中生成「${compoundZh}」結晶或氧化物！`,
        life: `命名口訣：「寫在後面的非金屬先唸，中間加『化』字」，所以叫做「${compoundZh}」！`,
        balance: { [cation.sym]: [coefMetal, coefProd * subM], [non.sym]: [coefNon * d, coefProd * subN] },
        micro: {
          reactants: [...Array(Math.min(coefMetal, 4)).fill([cation.sym]), ...Array(Math.min(coefNon, 3)).fill(d === 2 ? [non.sym, non.sym] : [non.sym])],
          products: Array(Math.min(coefProd, 3)).fill(prodAtoms)
        }
      };
    }

    if ((isMetal(e1) || isMetalloid(e1)) && (isMetal(e2) || isMetalloid(e2))) {
      let alloyTip = '高溫熔融混合可製成更堅固抗鏽的「合金」！';
      const s = [e1.sym, e2.sym].sort().join('+');
      if (s === 'Cu+Zn') alloyTip = '銅＋鋅＝「黃銅」，常用來做樂器與裝飾品！';
      else if (s === 'Cu+Sn') alloyTip = '銅＋錫＝「青銅」，人類歷史上著名的青銅器時代材料！';
      else if (s === 'Cr+Fe' || s === 'Fe+Ni') alloyTip = '鐵加上鉻或鎳就是「不鏽鋼」，超級防鏽！';
      else if (s === 'Al+Mg') alloyTip = '鋁＋鎂＝「鎂鋁合金」，又輕又硬！';
      return {
        type: '物理混合｜合金製作',
        title: `${e1.name}與${e2.name}可高溫熔成合金！`,
        eqHtml: `${e1.sym} + ${e2.sym} <span class="cond-tag">高溫熔融</span>→ ${e1.name}${e2.name}合金`,
        zhEq: '兩者不易形成離子鍵，但高溫熔融可均勻混合成合金材料！',
        anim: 'alloy_mix',
        explain: `${e1.name} 與 ${e2.name} 不會進行一般離子化合，但高溫熔化攪拌冷卻後，原子彼此穿插可形成兼具兩者優點的「合金」。`,
        obs: '高溫坩堝中兩種熔融金屬發出橘紅炙光並均勻融合。',
        life: alloyTip,
        balance: { [e1.sym]: [1, 1], [e2.sym]: [1, 1] },
        micro: { reactants: [[e1.sym],[e1.sym],[e2.sym],[e2.sym]], products: [[e1.sym, e2.sym, e1.sym, e2.sym]] }
      };
    }

    // Strict Nonmetal + Nonmetal -> Only chemically valid direct binary covalent syntheses!
    if (isNonMetal(e1) && isNonMetal(e2)) {
      // H + Halogen (F, Br, I, At; Cl is already in REACTIONS) -> 2HX
      if ((e1.sym === 'H' && e2.cat === 'halogen') || (e2.sym === 'H' && e1.cat === 'halogen')) {
        const hal = e1.cat === 'halogen' ? e1 : e2;
        const dHal = hal.diatomic ? 2 : 1;
        const coefHal = dHal === 2 ? 1 : 2;
        return {
          type: '化合反應（共價鍵）',
          title: `氫氣與${hal.name}合成${hal.name}化氫`,
          eqHtml: `H<span class="chem-sub">2</span> + ${coefHal > 1 ? coefHal : ''}${hal.sym}${subNum(dHal)} → 2H${hal.sym}`,
          zhEq: `氫氣 ＋ ${hal.name} → ${hal.name}化氫（溶於水呈酸性）`,
          anim: 'gas_merge',
          explain: `氫與 7A 族鹵素「${hal.name}」各共用 1 顆電子形成共價分子 H${hal.sym}，溶於水形成氫${hal.name}酸！`,
          obs: `反應生成無色刺激性氣體 H${hal.sym}，遇空氣水氣產生白霧。`,
          life: `鹵素與氫的反應劇烈度依序遞減：F₂（暗處爆炸）> Cl₂（照光或點燃）> Br₂（加熱）> I₂（需持續加熱且可逆）！`,
          balance: { H: [2, 2], [hal.sym]: [2, 2] },
          micro: { reactants: [['H','H'], dHal === 2 ? [hal.sym, hal.sym] : [hal.sym], ...(dHal === 1 ? [[hal.sym]] : [])], products: [['H', hal.sym], ['H', hal.sym]] }
        };
      }

      // C + S -> CS2 (high temp), C + F/Cl -> CF4/CCl4, P + Halogen -> PX3
      const pairSorted = [e1.sym, e2.sym].sort().join('+');
      if (pairSorted === 'C+S') {
        return {
          type: '化合反應（高溫共價）', title: '碳與硫高溫合成二硫化碳',
          eqHtml: 'C + 2S <span class="cond-tag">高溫</span>→ CS<span class="chem-sub">2</span>',
          zhEq: '碳 ＋ 硫 → 二硫化碳（易揮發液體）',
          anim: 'sulfur_flame',
          explain: '高溫下 1 顆碳原子與 2 顆硫原子共用電子（結構類似 CO₂），形成直線形的二硫化碳（CS₂）分子！',
          obs: '高溫反應生成無色、具特殊氣味的易揮發液體二硫化碳。',
          life: '二硫化碳是很好的有機溶劑，常用來溶解硫磺、橡膠與製造人造絲。',
          balance: { C: [1, 1], S: [2, 2] },
          micro: { reactants: [['C'], ['S'], ['S']], products: [['C', 'S', 'S']] }
        };
      }

      if ((e1.sym === 'P' && e2.cat === 'halogen') || (e2.sym === 'P' && e1.cat === 'halogen')) {
        const hal = e1.cat === 'halogen' ? e1 : e2;
        const dHal = hal.diatomic ? 2 : 1;
        const coefP = dHal === 2 ? 2 : 1;
        const coefHal = dHal === 2 ? 3 : 3;
        return {
          type: '化合反應（共價分子）', title: `磷與${hal.name}合成三${hal.name}化磷`,
          eqHtml: `${coefP > 1 ? coefP : ''}P + ${coefHal}${hal.sym}${subNum(dHal)} → ${coefP > 1 ? coefP : ''}P${hal.sym}<span class="chem-sub">3</span>`,
          zhEq: `磷 ＋ ${hal.name} → 三${hal.name}化磷`,
          anim: 'gas_merge',
          explain: `磷與適量${hal.name}共用電子化合成三${hal.name}化磷（P${hal.sym}₃）；若${hal.name}過量還會進一步生成五${hal.name}化磷（P${hal.sym}₅）！`,
          obs: `反應劇烈放熱並產生大量白煙霧。`,
          life: '三氯化磷是重要的化工原料，用於製造農藥與阻燃劑。',
          balance: { P: [coefP, coefP], [hal.sym]: [coefHal * dHal, coefP * 3] },
          micro: { reactants: [['P'], ['P'], [hal.sym, hal.sym], [hal.sym, hal.sym], [hal.sym, hal.sym]], products: [['P', hal.sym, hal.sym, hal.sym], ['P', hal.sym, hal.sym, hal.sym]] }
        };
      }

      // Other nonmetal pairs (e.g., Cl2 + O2, C + H2, C + N2, N2 + Cl2) do NOT directly combine!
      return {
        type: '不直接化合',
        title: `${e1.name}與${e2.name}在一般條件下不直接化合`,
        eqHtml: `${e1.sym}${subNum(e1.diatomic ? 2 : 1)} + ${e2.sym}${subNum(e2.diatomic ? 2 : 1)} → ✗ 不直接化合`,
        zhEq: `${e1.name}與${e2.name}無法像金屬配非金屬一樣直接混合化合！`,
        anim: 'no_reaction',
        explain: `並不是任意兩種非金屬都能直接混合化合！${e1.name}與${e2.name}的分子鍵結都很強或缺乏直接反應路徑，在一般實驗室中不會直接生成穩定化合物。`,
        obs: '兩種非金屬混合後靜置無明顯反應。',
        life: '常見真實的非金屬化合反應包括：H₂+O₂→H₂O、C+O₂→CO₂、S+O₂→SO₂、4P+5O₂→2P₂O₅、H₂+Cl₂→2HCl、N₂+3H₂⇌2NH₃！',
        balance: {},
        micro: {
          reactants: [e1.diatomic ? [e1.sym, e1.sym] : [e1.sym], e2.diatomic ? [e2.sym, e2.sym] : [e2.sym]],
          products: [e1.diatomic ? [e1.sym, e1.sym] : [e1.sym], e2.diatomic ? [e2.sym, e2.sym] : [e2.sym]]
        }
      };
    }
  }

  return {
    type: '常溫不易反應',
    title: `${rA.name} 與 ${rB.name} 常溫下無明顯反應`,
    eqHtml: `${rA.formula} + ${rB.formula} → 無明顯化學變化`,
    zhEq: '這兩種物質在一般室溫常壓下不會直接反應！',
    anim: 'no_reaction',
    explain: `${rA.name} 與 ${rB.name} 在室溫常壓下結構穩定，缺乏足夠反應驅動力，碰撞後只會彈開。`,
    obs: '燒杯裡靜悄悄的，沒有火焰、氣泡或沉澱。',
    life: '試試「金屬＋非金屬」或「酸＋鹼／碳酸鹽」來觸發 3D 寫實動畫吧！',
    balance: {},
    micro: { reactants: [[rA.id], [rB.id]], products: [[rA.id], [rB.id]] }
  };
}
