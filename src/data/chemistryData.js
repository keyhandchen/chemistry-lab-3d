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
  { id: 'HCl', formula: 'HCl', name: '稀鹽酸 (氯化氫)', group: '常見試劑/化合物' },
  { id: 'NaOH', formula: 'NaOH', name: '氫氧化鈉 (強鹼)', group: '常見試劑/化合物' },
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
    explain: '鐵在潮濕空氣中會慢慢與氧氣結合變成紅褐色、鬆散易剝落的氧化鐵（生鏽）。',
    obs: '原本銀灰閃亮的鐵棒表面，逐漸從外層蔓延出粗糙的紅褐色鐵鏽顆粒！',
    life: '腳踏車淋雨生鏽就是這個反應；塗油漆、抹油、鍍鋅可以隔絕空氣和水來防鏽。',
    balance: { Fe: [4, 4], O: [6, 6] },
    micro: { reactants: [['Fe'],['Fe'],['Fe'],['Fe'],['O','O'],['O','O'],['O','O']], products: [['Fe','Fe','O','O','O'], ['Fe','Fe','O','O','O']] }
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
    obs: '無數細緻晶亮的氣泡在琥珀色汽水中不斷上升跳動！',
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
  }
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

    // Metal OR Metalloid + Nonmetal/Halogen -> Auto cross-valence compound synthesis!
    if (((isMetal(e1) || isMetalloid(e1)) && isNonMetal(e2)) || ((isMetal(e2) || isMetalloid(e2)) && isNonMetal(e1))) {
      const cation = (isMetal(e1) || isMetalloid(e1)) ? e1 : e2;
      const non = (isMetal(e1) || isMetalloid(e1)) ? e2 : e1;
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
        explain: `【價數交叉法自動配平！】${cation.name}化合價為 +${vM}、${non.name}化合價為 -${vN}，為了讓總電性剛好為 0，必須用 ${subM} 個 ${cation.sym} 配 ${subN} 個 ${non.sym} 組成「${compoundZh}」！`,
        obs: `${cation.name}與${non.name}發生電子重排並釋放能量，於 3D 燒杯中生成「${compoundZh}」結晶或氧化物！`,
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

    // Any Nonmetal + Nonmetal -> Auto Covalent Compound Synthesis!
    if (isNonMetal(e1) && isNonMetal(e2)) {
      // Order less electronegative first (H, C, P, N, S, Se, I, Br, Cl, O, F)
      const enOrder = { H: 1, C: 2, P: 3, Se: 4, S: 5, I: 6, Br: 7, N: 8, Cl: 9, O: 10, F: 11 };
      const first = (enOrder[e1.sym] || 5) <= (enOrder[e2.sym] || 5) ? e1 : e2;
      const second = first === e1 ? e2 : e1;
      const v1 = Math.abs(first.valence) || 2;
      const v2 = Math.abs(second.valence) || 1;
      const common = lcm(v1, v2);
      const sub1 = common / v1;
      const sub2 = common / v2;
      const d1 = first.diatomic ? 2 : 1;
      const d2 = second.diatomic ? 2 : 1;

      // Balance: a F_d1 + b S_d2 -> c F_sub1 S_sub2
      let coefProd = 1;
      while ((coefProd * sub1) % d1 !== 0 || (coefProd * sub2) % d2 !== 0) coefProd++;
      const coef1 = (coefProd * sub1) / d1;
      const coef2 = (coefProd * sub2) / d2;

      const cP = c => c > 1 ? String(c) : '';
      const numZh = { 1: '', 2: '二', 3: '三', 4: '四', 5: '五' };
      const compZh = `${numZh[sub2] || ''}${second.name}化${numZh[sub1] || ''}${first.name}`;

      return {
        type: '智慧推導｜共價分子合成',
        title: `${first.name}與${second.name}共用電子合成「${compZh}」`,
        eqHtml: `${cP(coef1)}${first.sym}${subNum(d1)} + ${cP(coef2)}${second.sym}${subNum(d2)} → ${cP(coefProd)}${first.sym}${subNum(sub1)}${second.sym}${subNum(sub2)}`,
        zhEq: `${first.name} ＋ ${second.name} → ${compZh}（共價分子）`,
        anim: second.sym === 'O' ? 'sulfur_flame' : 'gas_merge',
        explain: `${first.name}與${second.name}都是非金屬，彼此都不願完全交出電子，於是雙方各出電子「共用（共價鍵）」，依照化合價配平組成穩定的「${compZh}」分子！`,
        obs: `兩種非金屬在反應瓶中劇烈碰撞重組，釋放能量並生成「${compZh}」！`,
        life: '非金屬與非金屬之間靠「共用電子對」形成共價鍵，像是水（H₂O）、二氧化碳（CO₂）與氨氣（NH₃）都是共價分子！',
        balance: { [first.sym]: [coef1 * d1, coefProd * sub1], [second.sym]: [coef2 * d2, coefProd * sub2] },
        micro: {
          reactants: [
            ...Array(Math.min(coef1, 3)).fill(d1 === 2 ? [first.sym, first.sym] : [first.sym]),
            ...Array(Math.min(coef2, 3)).fill(d2 === 2 ? [second.sym, second.sym] : [second.sym])
          ],
          products: Array(Math.min(coefProd, 3)).fill([...Array(Math.min(sub1, 3)).fill(first.sym), ...Array(Math.min(sub2, 4)).fill(second.sym)])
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
