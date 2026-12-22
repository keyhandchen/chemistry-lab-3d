(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))n(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&n(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function n(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Jc={H:["最輕的元素！常溫是無色無味氣體（H₂），具有可燃性，點火會有「啵」的爆鳴聲並生成水。","太空火箭燃料、氫能源車、水（H₂O）與所有酸類的主角。"],He:["惰性氣體，最外層 2 顆電子已滿，非常穩定不可燃，密度比空氣小。","安全氣球填充氣體（取代易爆的氫氣）、吸一口會讓聲音變尖！"],Li:["最輕的金屬（密度比水小），1A 鹼金屬，容易失去 1 顆電子，遇水會冒泡產生氫氣。","手機、筆電、電動車裡不可或缺的「鋰電池」。"],Be:["2A 鹼土金屬，質輕堅硬、熔點高。","航太合金、高級音響振膜、祖母綠寶石的主要成分之一。"],B:["類金屬，性質介於金屬與非金屬之間。","實驗室耐熱玻璃（硼矽玻璃）、硼砂（做史萊姆的材料）。"],C:["有機世界的骨架！有同素異形體：鑽石（最硬）與石墨（可導電、做鉛筆芯）。燃燒產生 CO₂。","鉛筆芯、鑽石、木炭、塑膠與所有生物體。"],N:["佔空氣體積約 78%！常溫氮氣（N₂）非常安定，不易助燃也不可燃。","洋芋片包裝充氮防壓碎變質、液態氮極低溫冷凍、植物肥料。"],O:["佔空氣約 21%，具有「助燃性」（能讓餘燼線香復燃），是呼吸作用與燃燒氧化的核心！","生物呼吸、醫院氧氣瓶、臭氧層（O₃）擋紫外線。"],F:["7A 鹵素中最活潑的非金屬，超愛搶電子！常溫為淡黃色有毒氣體。","含氟牙膏（預防蛀牙）、不沾鍋塗層（鐵氟龍）。"],Ne:["8A 惰性氣體，最外層 8 顆電子（八隅體）完全滿足，通電會發出橘紅色亮光。","街道上的霓虹燈（Neon sign）。"],Na:["國中超愛考！質軟可用小刀切，必須保存在「礦物油」中。丟入水會劇烈亂跑並產生氫氣與鹼性溶液。","食鹽（NaCl）、小蘇打（NaHCO₃）、黃色路燈（鈉燈）。"],Mg:["國中必考！鎂帶點燃會發出「刺眼白色強光」生成白色氧化鎂（MgO），且能在二氧化碳中繼續燃燒！","仙女棒、信號彈、筆電輕量鎂鋁合金外殼、葉綠素核心。"],Al:["地殼中含量最多的金屬！表面會形成緻密的氧化鋁保護膜，所以不容易往內鏽蝕。","鋁箔紙、易開罐、飛機機身、鋁門窗。"],Si:["地殼含量第二多的元素，是最重要的「半導體」材料！","台灣護國神山晶圓晶片、太陽能板、玻璃與沙子（SiO₂）。"],P:["有紅磷與白磷（燃點極低會自燃，鬼火成因）。燃燒產生大量白煙（P₄O₁₀）。","火柴盒側面摩擦條（紅磷）、骨骼與 DNA 成分。"],S:["黃色固體粉末，俗稱硫磺。燃燒時產生美麗的「藍紫色火焰」與刺鼻二氧化硫（SO₂）。","北投陽明山溫泉硫磺、黑火藥、輪胎橡膠硫化。"],Cl:["7A 鹵素，常溫為黃綠色有毒氣體（Cl₂），具有強烈殺菌與漂白作用。","自來水消毒、游泳池味道、漂白水、食鹽（NaCl）與鹽酸（HCl）。"],Ar:["空氣中含量最多的惰性氣體（約 0.9%），超級穩定不反應。","填充在傳統燈泡內防止鎢絲氧化燒斷、金屬焊接保護氣體。"],K:["1A 鹼金屬，活性比鈉更大！遇水會立刻起火燃燒，產生漂亮的「紫色火焰」。","香蕉與蔬菜富含鉀離子、植物三要素肥料（氮磷鉀）。"],Ca:["2A 鹼土金屬，化合物在國中超常見：碳酸鈣（大理石）、氧化鈣（生石灰）、氫氧化鈣（石灰水）。","牙齒與骨骼、牛奶、粉筆、貝殼與水泥。"],Ti:["又輕又硬又抗腐蝕，對人體無排斥性。","太空船、人工關節與植牙、鈦金屬眼鏡框。"],Cr:["硬度高、具亮銀光澤且抗生鏽，化合物色彩繽紛。","不鏽鋼（鐵+鉻+鎳）、水龍頭電鍍亮面。"],Mn:["國中必考它的氧化物「二氧化錳 MnO₂」，是雙氧水製氧最經典的黑色催化劑！","乾電池內部、雙氧水分解催化劑。"],Fe:["最重要的工業金屬，具磁性。在潮濕空氣中容易氧化生鏽（Fe₂O₃），可從硫酸銅溶液中置換出銅。","建築鋼筋、鍋具、人體血液中的血紅素。"],Co:["國中必考「氯化亞鈷試紙」用來檢驗水！乾燥時藍色，遇到水變粉紅色！","檢驗水分試紙、藍色玻璃顏料、鋰電池正極。"],Ni:["具磁性且耐腐蝕的銀白色金屬。","硬幣、不鏽鋼合金、充電電池。"],Cu:["少數有顏色的金屬（紅棕色），導電導熱性僅次於銀！活性小於氫，不與稀鹽酸反應。","電線銅絲、硬幣、青銅器。"],Zn:["實驗室最常用來跟稀鹽酸反應製造氫氣（H₂）的金屬！鍍在鐵表面可防鏽（鍍鋅鐵皮）。","乾電池外殼、防曬乳（氧化鋅）、黃銅（銅+鋅）。"],Ga:["熔點只有 29.8°C，放在手心裡就會直接融化成銀色液體的神奇金屬！","LED 發光二極體、手機快充充電器（氮化鎵 GaN）。"],Br:["國中必考！常溫下「唯一的液態非金屬」，暗紅棕色、易揮發且有刺鼻毒味。","防火阻燃劑、感光底片原料。"],Rb:["1A 鹼金屬，活性比鉀更劇烈，遇水會瞬間猛烈爆炸！","高精度原子鐘、太空船離子推進器。"],Sr:["2A 鹼土金屬，燃燒會發出鮮豔的深紅色焰色！","煙火紅色發光劑、夜光塗料。"],Ag:["所有金屬中「導電與導熱性第一名」！Ag⁺ 遇 Cl⁻ 會產生白色 AgCl 沉澱。","銀飾、鏡子背面反光層、抗菌銀離子。"],Sn:["質軟熔點低的銀白色金屬，古代與銅混合成「青銅」。","電子電路焊錫、食品罐頭內層防鏽（馬口鐵）。"],I:["紫黑色固體，加熱會直接「昇華」成紫色氣體！國中必考：碘液遇澱粉變藍黑色！","優碘傷口消毒、加碘食鹽。"],Xe:["8A 惰性氣體，通電會發出極亮的藍白色強光。","汽車氙氣頭燈（HID）、電影院投影機強光燈。"],Cs:["極度活潑的 1A 鹼金屬，熔點只有 28.5°C，遇水會劇烈爆炸！","全球時間標準「銫原子鐘」（定義 1 秒的基準）。"],Ba:["2A 鹼土金屬，硫酸鋇（BaSO₄）難溶於水且能阻擋 X 光。","煙火綠色焰色、醫院腸胃 X 光顯影劑（鋇劑）。"],Nd:["稀土鑭系元素，能做出世界上磁力最強的永久磁鐵！","耳機喇叭、電動車馬達、強力釹鐵硼磁鐵。"],W:["所有金屬中「熔點最高」（高達 3422°C）！極難熔化。","傳統白熾燈泡的鎢絲、超硬切割鑽頭。"],Pt:["俗稱白金，化學性質超穩定，不生鏽也不怕強酸，是最頂級的催化劑。","汽車排氣管觸媒轉化器、高級珠寶。"],Au:["所有金屬中「延展性第一名」且活性最小（真金不怕火煉）！","金飾、手機主機板接點（防氧化）、金箔。"],Hg:["國中必考！俗稱水銀，常溫下「唯一的液態金屬」，具毒性不可直接接觸。","傳統水銀溫度計、血壓計、日光燈管微量汞蒸氣。"],Pb:["密度大、質地軟的重金屬，能有效阻擋 X 光輻射。注意：鉛筆芯是石墨，不含鉛！","汽車鉛酸電瓶、醫院 X 光防護衣。"],Bi:["毒性極低的重金屬，冷卻結晶會長出如彩虹般夢幻的階梯狀彩色晶體！","彩虹鉍結晶工藝品、胃藥成分、無鉛焊錫。"],Rn:["具放射性的 8A 惰性氣體，由地底鈾礦衰變產生，是無色無味氣體。","地下室通風需注意氡氣累積、地質探測。"],Fr:["週期表最活潑的鹼金屬，但具強烈放射性且半衰期僅 22 分鐘，自然界極為稀少！","僅供基礎物理與核化學研究。"],Ra:["居禮夫人發現的強烈放射性 2A 鹼土金屬，在暗處會發出微弱藍綠螢光！","早期夜光手錶（現已停用）、核醫學研究歷史里程碑。"],U:["最著名的放射性錒系元素，鈾-235 核分裂會釋放出驚人的巨大能量！","核能發電廠燃料、地質年代定年法。"],Pu:["人工大量製造的放射性錒系元素，可作為深太空探測船的核能電池！","航海家號、毅力號火星探測車的放射性同位素熱電機（RTG）。"]},Qc=[[1,"H","氫","Hydrogen",1.008,1,1,"nonmetal","gas",[1],1,!0],[2,"He","氦","Helium",4.003,1,18,"noble","gas",[2],0],[3,"Li","鋰","Lithium",6.94,2,1,"alkali","solid",[2,1],1],[4,"Be","鈹","Beryllium",9.012,2,2,"alkaline","solid",[2,2],2],[5,"B","硼","Boron",10.81,2,13,"metalloid","solid",[2,3],3],[6,"C","碳","Carbon",12.01,2,14,"nonmetal","solid",[2,4],4],[7,"N","氮","Nitrogen",14.01,2,15,"nonmetal","gas",[2,5],-3,!0],[8,"O","氧","Oxygen",16,2,16,"nonmetal","gas",[2,6],-2,!0],[9,"F","氟","Fluorine",19,2,17,"halogen","gas",[2,7],-1,!0],[10,"Ne","氖","Neon",20.18,2,18,"noble","gas",[2,8],0],[11,"Na","鈉","Sodium",22.99,3,1,"alkali","solid",[2,8,1],1],[12,"Mg","鎂","Magnesium",24.31,3,2,"alkaline","solid",[2,8,2],2],[13,"Al","鋁","Aluminum",26.98,3,13,"post","solid",[2,8,3],3],[14,"Si","矽","Silicon",28.09,3,14,"metalloid","solid",[2,8,4],4],[15,"P","磷","Phosphorus",30.97,3,15,"nonmetal","solid",[2,8,5],-3],[16,"S","硫","Sulfur",32.06,3,16,"nonmetal","solid",[2,8,6],-2],[17,"Cl","氯","Chlorine",35.45,3,17,"halogen","gas",[2,8,7],-1,!0],[18,"Ar","氬","Argon",39.95,3,18,"noble","gas",[2,8,8],0],[19,"K","鉀","Potassium",39.1,4,1,"alkali","solid",[2,8,8,1],1],[20,"Ca","鈣","Calcium",40.08,4,2,"alkaline","solid",[2,8,8,2],2],[21,"Sc","鈧","Scandium",44.96,4,3,"transition","solid",[2,8,9,2],3],[22,"Ti","鈦","Titanium",47.87,4,4,"transition","solid",[2,8,10,2],4],[23,"V","釩","Vanadium",50.94,4,5,"transition","solid",[2,8,11,2],3],[24,"Cr","鉻","Chromium",52,4,6,"transition","solid",[2,8,13,1],3],[25,"Mn","錳","Manganese",54.94,4,7,"transition","solid",[2,8,13,2],2],[26,"Fe","鐵","Iron",55.85,4,8,"transition","solid",[2,8,14,2],2],[27,"Co","鈷","Cobalt",58.93,4,9,"transition","solid",[2,8,15,2],2],[28,"Ni","鎳","Nickel",58.69,4,10,"transition","solid",[2,8,16,2],2],[29,"Cu","銅","Copper",63.55,4,11,"transition","solid",[2,8,18,1],2],[30,"Zn","鋅","Zinc",65.38,4,12,"transition","solid",[2,8,18,2],2],[31,"Ga","鎵","Gallium",69.72,4,13,"post","solid",[2,8,18,3],3],[32,"Ge","鍺","Germanium",72.63,4,14,"metalloid","solid",[2,8,18,4],4],[33,"As","砷","Arsenic",74.92,4,15,"metalloid","solid",[2,8,18,5],-3],[34,"Se","硒","Selenium",78.97,4,16,"nonmetal","solid",[2,8,18,6],-2],[35,"Br","溴","Bromine",79.9,4,17,"halogen","liquid",[2,8,18,7],-1,!0],[36,"Kr","氪","Krypton",83.8,4,18,"noble","gas",[2,8,18,8],0],[37,"Rb","銣","Rubidium",85.47,5,1,"alkali","solid",[2,8,18,8,1],1],[38,"Sr","鍶","Strontium",87.62,5,2,"alkaline","solid",[2,8,18,8,2],2],[39,"Y","釔","Yttrium",88.91,5,3,"transition","solid",[2,8,18,9,2],3],[40,"Zr","鋯","Zirconium",91.22,5,4,"transition","solid",[2,8,18,10,2],4],[41,"Nb","鈮","Niobium",92.91,5,5,"transition","solid",[2,8,18,12,1],5],[42,"Mo","鉬","Molybdenum",95.95,5,6,"transition","solid",[2,8,18,13,1],4],[43,"Tc","鎝","Technetium",98,5,7,"transition","solid",[2,8,18,13,2],4],[44,"Ru","釕","Ruthenium",101.1,5,8,"transition","solid",[2,8,18,15,1],3],[45,"Rh","銠","Rhodium",102.9,5,9,"transition","solid",[2,8,18,16,1],3],[46,"Pd","鈀","Palladium",106.4,5,10,"transition","solid",[2,8,18,18],2],[47,"Ag","銀","Silver",107.9,5,11,"transition","solid",[2,8,18,18,1],1],[48,"Cd","鎘","Cadmium",112.4,5,12,"transition","solid",[2,8,18,18,2],2],[49,"In","銦","Indium",114.8,5,13,"post","solid",[2,8,18,18,3],3],[50,"Sn","錫","Tin",118.7,5,14,"post","solid",[2,8,18,18,4],2],[51,"Sb","銻","Antimony",121.8,5,15,"metalloid","solid",[2,8,18,18,5],3],[52,"Te","碲","Tellurium",127.6,5,16,"metalloid","solid",[2,8,18,18,6],-2],[53,"I","碘","Iodine",126.9,5,17,"halogen","solid",[2,8,18,18,7],-1,!0],[54,"Xe","氙","Xenon",131.3,5,18,"noble","gas",[2,8,18,18,8],0],[55,"Cs","銫","Cesium",132.9,6,1,"alkali","solid",[2,8,18,18,8,1],1],[56,"Ba","鋇","Barium",137.3,6,2,"alkaline","solid",[2,8,18,18,8,2],2],[57,"La","鑭","Lanthanum",138.9,8,4,"lanthanide","solid",[2,8,18,18,9,2],3],[58,"Ce","鈰","Cerium",140.1,8,5,"lanthanide","solid",[2,8,18,19,9,2],3],[59,"Pr","鐠","Praseodymium",140.9,8,6,"lanthanide","solid",[2,8,18,21,8,2],3],[60,"Nd","釹","Neodymium",144.2,8,7,"lanthanide","solid",[2,8,18,22,8,2],3],[61,"Pm","鉕","Promethium",145,8,8,"lanthanide","solid",[2,8,18,23,8,2],3],[62,"Sm","釤","Samarium",150.4,8,9,"lanthanide","solid",[2,8,18,24,8,2],3],[63,"Eu","銪","Europium",152,8,10,"lanthanide","solid",[2,8,18,25,8,2],3],[64,"Gd","釓","Gadolinium",157.3,8,11,"lanthanide","solid",[2,8,18,25,9,2],3],[65,"Tb","鋱","Terbium",158.9,8,12,"lanthanide","solid",[2,8,18,27,8,2],3],[66,"Dy","鏑","Dysprosium",162.5,8,13,"lanthanide","solid",[2,8,18,28,8,2],3],[67,"Ho","鈥","Holmium",164.9,8,14,"lanthanide","solid",[2,8,18,29,8,2],3],[68,"Er","鉺","Erbium",167.3,8,15,"lanthanide","solid",[2,8,18,30,8,2],3],[69,"Tm","銩","Thulium",168.9,8,16,"lanthanide","solid",[2,8,18,31,8,2],3],[70,"Yb","鐿","Ytterbium",173,8,17,"lanthanide","solid",[2,8,18,32,8,2],3],[71,"Lu","鎦","Lutetium",175,8,18,"lanthanide","solid",[2,8,18,32,9,2],3],[72,"Hf","鉿","Hafnium",178.5,6,4,"transition","solid",[2,8,18,32,10,2],4],[73,"Ta","鉭","Tantalum",180.9,6,5,"transition","solid",[2,8,18,32,11,2],5],[74,"W","鎢","Tungsten",183.8,6,6,"transition","solid",[2,8,18,32,12,2],4],[75,"Re","錸","Rhenium",186.2,6,7,"transition","solid",[2,8,18,32,13,2],4],[76,"Os","鋨","Osmium",190.2,6,8,"transition","solid",[2,8,18,32,14,2],4],[77,"Ir","銥","Iridium",192.2,6,9,"transition","solid",[2,8,18,32,15,2],3],[78,"Pt","鉑","Platinum",195.1,6,10,"transition","solid",[2,8,18,32,17,1],2],[79,"Au","金","Gold",197,6,11,"transition","solid",[2,8,18,32,18,1],3],[80,"Hg","汞","Mercury",200.6,6,12,"transition","liquid",[2,8,18,32,18,2],2],[81,"Tl","鉈","Thallium",204.4,6,13,"post","solid",[2,8,18,32,18,3],1],[82,"Pb","鉛","Lead",207.2,6,14,"post","solid",[2,8,18,32,18,4],2],[83,"Bi","鉍","Bismuth",209,6,15,"post","solid",[2,8,18,32,18,5],3],[84,"Po","釙","Polonium",209,6,16,"post","solid",[2,8,18,32,18,6],2],[85,"At","砈","Astatine",210,6,17,"halogen","solid",[2,8,18,32,18,7],-1],[86,"Rn","氡","Radon",222,6,18,"noble","gas",[2,8,18,32,18,8],0],[87,"Fr","鍅","Francium",223,7,1,"alkali","solid",[2,8,18,32,18,8,1],1],[88,"Ra","鐳","Radium",226,7,2,"alkaline","solid",[2,8,18,32,18,8,2],2],[89,"Ac","錒","Actinium",227,9,4,"actinide","solid",[2,8,18,32,18,9,2],3],[90,"Th","釷","Thorium",232,9,5,"actinide","solid",[2,8,18,32,18,10,2],4],[91,"Pa","鏷","Protactinium",231,9,6,"actinide","solid",[2,8,18,32,20,9,2],5],[92,"U","鈾","Uranium",238,9,7,"actinide","solid",[2,8,18,32,21,9,2],4],[93,"Np","錼","Neptunium",237,9,8,"actinide","solid",[2,8,18,32,22,9,2],4],[94,"Pu","鈽","Plutonium",244,9,9,"actinide","solid",[2,8,18,32,24,8,2],4],[95,"Am","鋂","Americium",243,9,10,"actinide","solid",[2,8,18,32,25,8,2],3],[96,"Cm","鋦","Curium",247,9,11,"actinide","solid",[2,8,18,32,25,9,2],3],[97,"Bk","鉳","Berkelium",247,9,12,"actinide","solid",[2,8,18,32,27,8,2],3],[98,"Cf","鉲","Californium",251,9,13,"actinide","solid",[2,8,18,32,28,8,2],3],[99,"Es","鑀","Einsteinium",252,9,14,"actinide","solid",[2,8,18,32,29,8,2],3],[100,"Fm","鐨","Fermium",257,9,15,"actinide","solid",[2,8,18,32,30,8,2],3],[101,"Md","鍆","Mendelevium",258,9,16,"actinide","solid",[2,8,18,32,31,8,2],3],[102,"No","鍩","Nobelium",259,9,17,"actinide","solid",[2,8,18,32,32,8,2],2],[103,"Lr","鐒","Lawrencium",266,9,18,"actinide","solid",[2,8,18,32,32,8,3],3],[104,"Rf","鑪","Rutherfordium",267,7,4,"transition","solid",[2,8,18,32,32,10,2],4],[105,"Db","𨧀","Dubnium",268,7,5,"transition","solid",[2,8,18,32,32,11,2],5],[106,"Sg","𨭎","Seaborgium",269,7,6,"transition","solid",[2,8,18,32,32,12,2],6],[107,"Bh","𨨏","Bohrium",270,7,7,"transition","solid",[2,8,18,32,32,13,2],4],[108,"Hs","𨭆","Hassium",277,7,8,"transition","solid",[2,8,18,32,32,14,2],4],[109,"Mt","䥑","Meitnerium",278,7,9,"transition","solid",[2,8,18,32,32,15,2],3],[110,"Ds","鐽","Darmstadtium",281,7,10,"transition","solid",[2,8,18,32,32,17,1],2],[111,"Rg","錀","Roentgenium",282,7,11,"transition","solid",[2,8,18,32,32,18,1],3],[112,"Cn","鎶","Copernicium",285,7,12,"transition","liquid",[2,8,18,32,32,18,2],2],[113,"Nh","鉨","Nihonium",286,7,13,"post","solid",[2,8,18,32,32,18,3],1],[114,"Fl","鈇","Flerovium",289,7,14,"post","solid",[2,8,18,32,32,18,4],2],[115,"Mc","鏌","Moscovium",290,7,15,"post","solid",[2,8,18,32,32,18,5],1],[116,"Lv","鉝","Livermorium",293,7,16,"post","solid",[2,8,18,32,32,18,6],2],[117,"Ts","鿬","Tennessine",294,7,17,"halogen","solid",[2,8,18,32,32,18,7],-1],[118,"Og","鿫","Oganesson",294,7,18,"noble","gas",[2,8,18,32,32,18,8],0]];function th(i,t,e){if(t==="noble"||e===0)return"不形成離子";if(t==="metalloid"&&e===4)return"共價為主";const n=e>0?"⁺":"⁻",s=Math.abs(e);return`${i}${{1:"",2:"²",3:"³",4:"⁴",5:"⁵",6:"⁶"}[s]||""}${n}`}function eh(i,t,e,n,s){return i>=104?[`人工合成的超重放射性元素（原子序 ${i}），科學家利用粒子加速器撞擊原子核才製造出來，半衰期極短。`,"僅存在於核物理實驗室中，幫助人類探索原子核穩定的極限！"]:n==="lanthanide"?[`屬於「稀土金屬（鑭系元素）」，常形成 +${Math.abs(s)} 價陽離子，具特殊光學與磁性！`,"常用於手機螢幕發光材料、雷射光纖、強力磁鐵與綠能科技。"]:n==="actinide"?["屬於「錒系放射性金屬」，原子核較大且不穩定，會釋放輻射能並衰變。","主要用於核能科學研究、同位素電池、煙霧偵測器（如鋂 Am）或放射醫學。"]:n==="transition"?[`過渡金屬元素，通常質地堅硬、熔點高、具金屬光澤與良好導電性，常形成 +${Math.abs(s)} 價離子。`,"廣泛應用於高強度工業合金、電子元件與化學反應催化劑。"]:n==="metalloid"?["類金屬元素，性質介於金屬與非金屬之間，許多類金屬都是重要的半導體材料！","用於電子晶片、光學玻璃與特殊合金材料。"]:[`週期表第 ${i} 號元素「${e}（${t}）」，常見化合價為 ${s>0?"+"+s:s}。`,"可用於材料科學、化工合成或電子工業應用。"]}const ra=Qc.map(([i,t,e,n,s,a,o,r,l,c,f,d])=>{const[p,h]=Jc[t]||eh(i,t,e,r,f);return{z:i,sym:t,name:e,en:n,mass:s,row:a,col:o,cat:r,state:l,shells:c,valence:f,diatomic:!!d,radioactive:i>=84||i===43||i===61,ion:th(t,r,f),desc:p,life:h}}),nh={alkali:"鹼金屬 (1A)",alkaline:"鹼土金屬 (2A)",transition:"過渡金屬",post:"其他金屬",metalloid:"類金屬",nonmetal:"非金屬",halogen:"鹵素 (7A)",noble:"惰性氣體 (8A)",lanthanide:"鑭系稀土金屬",actinide:"錒系放射性金屬"},Qr={H:15857145,O:15680580,C:3359061,N:3900150,Cl:2278750,Na:11032055,K:12616956,Mg:9741240,Ca:16347926,Fe:11817737,Cu:14251782,Zn:6583435,S:15381256,Ag:14870768,Al:9741240,Br:10033947,I:8266446,He:15485081,Ne:16007006,Ar:14239471,Au:16436245,Hg:13358561,Pb:4674921,P:16347926,F:4906624},ih=Object.fromEntries(Object.entries(Qr).map(([i,t])=>[i,"#"+t.toString(16).padStart(6,"0")])),sh=Object.fromEntries(ra.map(i=>[i.sym,i])),Kl=[{id:"H2O",formula:"H₂O",name:"水",group:"常見試劑/化合物"},{id:"HCl",formula:"HCl",name:"稀鹽酸 (浴廁酸性清潔劑)",group:"常見試劑/化合物"},{id:"NaOH",formula:"NaOH",name:"氫氧化鈉 (強鹼/通樂主成分)",group:"常見試劑/化合物"},{id:"CaCO3",formula:"CaCO₃",name:"碳酸鈣 (大理石/貝殼)",group:"常見試劑/化合物"},{id:"NaHCO3",formula:"NaHCO₃",name:"小蘇打 (碳酸氫鈉)",group:"常見試劑/化合物"},{id:"Ca(OH)2",formula:"Ca(OH)₂",name:"澄清石灰水 (氫氧化鈣)",group:"常見試劑/化合物"},{id:"CaO",formula:"CaO",name:"生石灰 (氧化鈣)",group:"常見試劑/化合物"},{id:"CO2",formula:"CO₂",name:"二氧化碳",group:"常見試劑/化合物"},{id:"CuSO4",formula:"CuSO₄",name:"硫酸銅溶液 (藍色)",group:"常見試劑/化合物"},{id:"AgNO3",formula:"AgNO₃",name:"硝酸銀溶液",group:"常見試劑/化合物"},{id:"NaCl",formula:"NaCl",name:"食鹽水 (氯化鈉)",group:"常見試劑/化合物"},{id:"H2O2",formula:"H₂O₂",name:"雙氧水 (過氧化氫)",group:"常見試劑/化合物"},{id:"CH4",formula:"CH₄",name:"甲烷 (天然氣)",group:"常見試劑/化合物"},{id:"NaClO",formula:"NaClO",name:"漂白水 (次氯酸鈉)",group:"居家清潔劑"},{id:"NH3",formula:"NH₃",name:"氨水 (玻璃清潔劑/尿垢)",group:"居家清潔劑"},{id:"CH3COOH",formula:"CH₃COOH",name:"白醋 (食用醋酸/除垢)",group:"居家清潔劑"},{id:"C6H8O7",formula:"C₆H₈O₇",name:"檸檬酸 (食品級除水垢)",group:"居家清潔劑"},{id:"SPC",formula:"2Na₂CO₃·3H₂O₂",name:"過碳酸鈉 (活氧漂白粉)",group:"居家清潔劑"},{id:"SOAP",formula:"Soap",name:"洗碗精 (界面活性劑)",group:"居家清潔劑"},{id:"STARCH",formula:"(C₆H₁₀O₅)ₙ",name:"太白粉水 (澱粉/食用)",group:"居家清潔劑"},{id:"C2H5OH",formula:"C₂H₅OH",name:"藥用酒精 (乙醇)",group:"居家清潔劑"},...ra.map(i=>({id:i.sym,formula:i.diatomic?`${i.sym}₂`:i.sym,name:`${i.z}. ${i.diatomic?`${i.name}${i.state==="gas"?"氣":""}`:i.name}`,group:"全部 118 元素單質",isElement:!0,el:i}))],rs=Object.fromEntries(Kl.map(i=>[i.id,i])),ah=[{pair:["Na","Cl"],type:"化合反應（離子鍵）",title:"鈉與氯氣合成食鹽",eqHtml:'2Na + Cl<span class="chem-sub">2</span> → 2NaCl',zhEq:"金屬鈉 ＋ 黃綠色氯氣 → 白色食鹽結晶（氯化鈉）",anim:"salt_crystal",explain:"鈉（Na）最外層有 1 顆多餘的電子，氯（Cl）最外層缺 1 顆電子；兩者相遇一拍即合！鈉把電子送給氯，變成帶正電的 Na⁺ 與帶負電的 Cl⁻，正負相吸緊緊排成整齊的立方結晶。",obs:"集氣瓶中黃綠色氯氣逐漸散去，劇烈放出明亮黃色火花與白煙，最後在瓶底長出晶瑩的白色立方體食鹽結晶！",life:"劇毒氯氣＋遇水爆炸的鈉，化合後竟變成每天吃的「食鹽」！證明化合物性質與原本元素完全不同。",balance:{Na:[2,2],Cl:[2,2]},micro:{reactants:[["Na"],["Na"],["Cl","Cl"]],products:[["Na","Cl"],["Na","Cl"]]}},{pair:["H","O"],type:"化合反應（燃燒）",title:"氫氣燃燒生成水",eqHtml:'2H<span class="chem-sub">2</span> + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2H<span class="chem-sub">2</span>O',zhEq:"氫氣 ＋ 氧氣 → 水（水蒸氣凝結成水滴）",anim:"water_synth",explain:"每 2 個氫分子（共 4 顆 H 原子）和 1 個氧分子（2 顆 O 原子）在點燃後，舊鍵斷開重新組合成 2 個 V 字形的水分子（H₂O）。",obs:"發出淡藍色高溫火焰，燒杯玻璃內壁迅速凝結出一顆顆清澈透亮的小水珠並滑落聚成純水！",life:"最乾淨的綠能「氫能源車」就是利用這個反應發電，排氣管排出的只有純水！",balance:{H:[4,4],O:[2,2]},micro:{reactants:[["H","H"],["H","H"],["O","O"]],products:[["O","H","H"],["O","H","H"]]}},{pair:["Na","H2O"],type:"置換反應（劇烈放熱）",title:"鈉投入水中劇烈反應",eqHtml:'2Na + 2H<span class="chem-sub">2</span>O → 2NaOH + H<span class="chem-sub">2</span>↑',zhEq:"金屬鈉 ＋ 水 → 氫氧化鈉（鹼性） ＋ 氫氣",anim:"sodium_water",explain:"鈉屬於活潑的 1A 鹼金屬，遇到水立刻搶走水裡的 OH⁻ 形成強鹼氫氧化鈉，並把氫氣（H₂）趕出來。放出的熱量讓鈉直接融化成銀色小圓球！",obs:"銀色鈉球浮在水面高速亂竄、冒出滾滾白煙與金色火花，加入酚酞的水也漸漸變成桃紅色（鹼性）！",life:"這就是為什麼實驗室的鈉一定要泡在「礦物油」裡，絕對不能碰水！",balance:{Na:[2,2],H:[4,4],O:[2,2]},micro:{reactants:[["Na"],["Na"],["O","H","H"],["O","H","H"]],products:[["Na","O","H"],["Na","O","H"],["H","H"]]}},{pair:["K","H2O"],type:"置換反應（紫焰爆發）",title:"鉀投入水中燃起紫色火焰",eqHtml:'2K + 2H<span class="chem-sub">2</span>O → 2KOH + H<span class="chem-sub">2</span>↑',zhEq:"金屬鉀 ＋ 水 → 氫氧化鉀（強鹼） ＋ 氫氣",anim:"potassium_water",explain:"鉀在週期表位於鈉的下方，電子更容易跑掉，所以活性比鈉還大！放出的熱量瞬間點燃剛生成的氫氣，呈現鉀特有的紫色焰色。",obs:"一碰水面立刻竄出明亮的「紫色火焰」、劇烈火星與白煙，水面劇烈翻騰，溶液迅速呈強鹼桃紅色！",life:"同族元素（1A 族）越往下活性越大：K > Na > Li，是週期表規律的必考題！",balance:{K:[2,2],H:[4,4],O:[2,2]},micro:{reactants:[["K"],["K"],["O","H","H"],["O","H","H"]],products:[["K","O","H"],["K","O","H"],["H","H"]]}},{pair:["Mg","O"],type:"氧化反應（強光燃燒）",title:"鎂帶在氧氣中劇烈燃燒",eqHtml:'2Mg + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2MgO',zhEq:"鎂帶 ＋ 氧氣 → 氧化鎂（白色灰燼）",anim:"mg_flash",explain:"鎂對氧氣的搶奪能力超強！點燃後每個鎂原子失去 2 顆電子給氧原子，快速化合成白色固體氧化鎂，釋放極大光能。",obs:"坩堝鉗夾住的鎂帶瞬間爆出「超級刺眼的白色強光」照亮整張實驗桌，伴隨白煙並落下白色氧化鎂灰燼！",life:"跨年仙女棒、求救信號彈、早期相機閃光燈都是利用鎂燃燒的白光！",balance:{Mg:[2,2],O:[2,2]},micro:{reactants:[["Mg"],["Mg"],["O","O"]],products:[["Mg","O"],["Mg","O"]]}},{pair:["S","O"],type:"氧化反應（藍紫火焰）",title:"硫粉在氧氣中燃燒",eqHtml:'S + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ SO<span class="chem-sub">2</span>',zhEq:"黃色硫粉 ＋ 氧氣 → 二氧化硫（刺激性氣體）",anim:"sulfur_flame",explain:"非金屬硫與氧氣結合形成二氧化硫分子（SO₂）。非金屬氧化物溶於水大多呈「酸性」。",obs:"燃燒匙中的黃色硫粉在氧氣瓶內燃起夢幻的「藍紫色火焰」，並飄出刺鼻的淡白煙霧。",life:"二氧化硫溶於雨水會形成「酸雨」；火山與溫泉區也常聞到類似氣味。",balance:{S:[1,1],O:[2,2]},micro:{reactants:[["S"],["O","O"]],products:[["S","O","O"]]}},{pair:["C","O"],type:"氧化反應（燃燒）",title:"木炭完全燃燒生成二氧化碳",eqHtml:'C + O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CO<span class="chem-sub">2</span>',zhEq:"碳（木炭） ＋ 氧氣 → 二氧化碳",anim:"carbon_burn",explain:"氧氣充足時，1 顆碳原子與 1 個氧分子完全結合，產生無色無味的二氧化碳（CO₂）。若氧氣不足則會產生有毒的一氧化碳（CO）！",obs:"黑色木炭在純氧中燒得通紅發亮，橘金色火星四處飛濺，放出大量熱能！",life:"烤肉生火、火力發電，提醒大家室內燒炭一定要通風以防一氧化碳中毒！",balance:{C:[1,1],O:[2,2]},micro:{reactants:[["C"],["O","O"]],products:[["C","O","O"]]}},{pair:["Fe","O"],type:"氧化反應（生鏽）",title:"鐵與氧氣氧化生鏽",eqHtml:'4Fe + 3O<span class="chem-sub">2</span> → 2Fe<span class="chem-sub">2</span>O<span class="chem-sub">3</span>',zhEq:"鐵 ＋ 氧氣 → 氧化鐵（紅褐色鐵鏽）",anim:"iron_rust",explain:"鐵在潮濕空氣中會慢慢氧化變成紅褐色、鬆散易剝落的氧化鐵（Fe₂O₃，即鐵鏽）。註：若是細鐵絲在純氧中劇烈燃燒，則會生成黑色的四氧化三鐵（3Fe + 2O₂ → Fe₃O₄）！",obs:"原本銀灰閃亮的鐵棒表面，逐漸從外層蔓延出粗糙的紅褐色鐵鏽顆粒！",life:"腳踏車淋雨生鏽就是這個反應；塗油漆、抹油、鍍鋅可以隔絕空氣和水來防鏽。",balance:{Fe:[4,4],O:[6,6]},micro:{reactants:[["Fe"],["Fe"],["Fe"],["Fe"],["O","O"],["O","O"],["O","O"]],products:[["Fe","Fe","O","O","O"],["Fe","Fe","O","O","O"]]}},{pair:["Al","O"],type:"化合反應（氧化保護膜）",title:"鋁與氧氣形成緻密氧化鋁保護膜",eqHtml:'4Al + 3O<span class="chem-sub">2</span> → 2Al<span class="chem-sub">2</span>O<span class="chem-sub">3</span>',zhEq:"鋁 ＋ 氧氣 → 氧化鋁（緻密透明保護層）",anim:"iron_rust",tempProfile:{target:32,label:"常溫緩慢氧化",color:"#4ade80"},colorInfo:{hex:"#e2e8f0",text:"銀白鋁 → 灰白色緻密 Al₂O₃ 保護膜"},explain:"鋁的活性其實比鐵還大，但鋁與氧氣化合生成的氧化鋁（Al₂O₃）質地非常緻密堅硬，會緊緊包住內部的鋁，阻止氧氣繼續往內腐蝕！",obs:"銀白色鋁片表面迅速生成一層極薄且緻密的灰白色氧化鋁膜，內部金屬完好不生鏽。",life:"這就是為什麼鋁門窗、鋁箔紙與飛機機身明明活性大卻不容易鏽爛的秘密！",balance:{Al:[4,4],O:[6,6]},micro:{reactants:[["Al"],["Al"],["Al"],["Al"],["O","O"],["O","O"],["O","O"]],products:[["Al","Al","O","O","O"],["Al","Al","O","O","O"]]}},{pair:["P","O"],type:"化合反應（劇烈燃燒）",title:"磷在氧氣中燃燒生成五氧化二磷",eqHtml:'4P + 5O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2P<span class="chem-sub">2</span>O<span class="chem-sub">5</span>',zhEq:"磷 ＋ 氧氣 → 五氧化二磷（大量濃密白煙，分子式 P₄O₁₀）",anim:"mg_flash",tempProfile:{target:650,label:"劇烈燃燒放熱 🔥",color:"#f97316"},colorInfo:{hex:"#f8fafc",text:"黃白火焰 → 濃密白色 P₂O₅ 煙霧"},explain:"磷在充足氧氣中燃燒會化合成五氧化二磷（簡式 P₂O₅，實際分子為 P₄O₁₀），溶於水呈酸性（生成磷酸）！",obs:"燃燒發出明亮黃白色火焰，並冒出超級濃密的白色煙霧（P₂O₅ 固體微粒）！",life:"煙霧彈與火柴盒摩擦點火都利用了磷容易點燃並產生白煙的特性。",balance:{P:[4,4],O:[10,10]},micro:{reactants:[["P"],["P"],["P"],["P"],["O","O"],["O","O"],["O","O"],["O","O"],["O","O"]],products:[["P","P","O","O","O","O","O"],["P","P","O","O","O","O","O"]]}},{pair:["Fe","Cl"],type:"化合反應（強氧化）",title:"鐵在氯氣中燃燒生成氯化鐵",eqHtml:'2Fe + 3Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2FeCl<span class="chem-sub">3</span>',zhEq:"鐵 ＋ 氯氣 → 氯化鐵（+3 價，紅棕色煙）",anim:"salt_crystal",tempProfile:{target:380,label:"燃燒放熱 🔥",color:"#f97316"},colorInfo:{hex:"#b45309",text:"黃綠氯氣 → 紅棕色 FeCl₃ 煙與固體"},explain:"氯氣（Cl₂）是極強的氧化劑！所以鐵遇氯氣會直接被氧化到 +3 價變成氯化鐵（FeCl₃），而不是 +2 價的氯化亞鐵（FeCl₂）喔！",obs:"燒紅的鐵絲伸入黃綠色氯氣瓶中劇烈燃燒，冒出大量紅棕色煙霧（氯化鐵固體微粒）。",life:"對比記憶：Fe + 2HCl → FeCl₂（+2 價），但 2Fe + 3Cl₂ → 2FeCl₃（+3 價）！",balance:{Fe:[2,2],Cl:[6,6]},micro:{reactants:[["Fe"],["Fe"],["Cl","Cl"],["Cl","Cl"],["Cl","Cl"]],products:[["Fe","Cl","Cl","Cl"],["Fe","Cl","Cl","Cl"]]}},{pair:["Cu","Cl"],type:"化合反應（燃燒）",title:"銅絲在氯氣中燃燒生成氯化銅",eqHtml:'Cu + Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CuCl<span class="chem-sub">2</span>',zhEq:"銅 ＋ 氯氣 → 氯化銅（棕黃色煙，溶水呈藍綠色）",anim:"salt_crystal",tempProfile:{target:360,label:"燃燒放熱 🔥",color:"#f97316"},colorInfo:{hex:"#0d9488",text:"棕黃色 CuCl₂ 煙（溶水呈藍綠色）"},explain:"紅棕色銅絲加熱後遇到強氧化性的氯氣，會直接化合成 +2 價的氯化銅（CuCl₂）。",obs:"集氣瓶中產生濃密棕黃色煙霧，若加入少量水溶解會變成漂亮的藍綠色溶液！",life:"銅離子（Cu²⁺）的水溶液呈現特有的藍色或藍綠色，是國中常見的離子顯色。",balance:{Cu:[1,1],Cl:[2,2]},micro:{reactants:[["Cu"],["Cl","Cl"]],products:[["Cu","Cl","Cl"]]}},{pair:["Ag","S"],type:"化合反應（變黑）",title:"銀遇硫化合生成黑色硫化銀",eqHtml:'2Ag + S → Ag<span class="chem-sub">2</span>S',zhEq:"銀 ＋ 硫 → 硫化銀（黑色）",anim:"copper_oxidize",tempProfile:{target:26.5,label:"常溫緩慢反應",color:"#4ade80"},colorInfo:{hex:"#1e293b",text:"亮銀色 → 黑色硫化銀 Ag₂S"},explain:"銀雖然不容易與氧氣反應，但對「硫」非常敏感！銀原子（+1 價）與硫原子（-2 價）化合會變成黑色的硫化銀（Ag₂S）。",obs:"原本亮銀色的金屬表面逐漸失去光澤、轉變成暗黑色薄膜。",life:"去北投泡硫磺溫泉忘記拔銀飾，銀戒立刻變黑就是生成了硫化銀！古代「銀針驗毒」也是驗出砒霜中混雜的硫化物。",balance:{Ag:[2,2],S:[1,1]},micro:{reactants:[["Ag"],["Ag"],["S"]],products:[["Ag","S","Ag"]]}},{pair:["H","Cl"],type:"化合反應（共價鍵）",title:"氫氣在氯氣中燃燒生成氯化氫",eqHtml:'H<span class="chem-sub">2</span> + Cl<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ 2HCl',zhEq:"氫氣 ＋ 氯氣 → 氯化氫氣體（溶於水即為鹽酸）",anim:"blue_flame",tempProfile:{target:520,label:"燃燒放熱 🔥",color:"#38bdf8"},colorInfo:{hex:"#e2e8f0",text:"蒼白火焰 → 無色 HCl 氣體＋白霧"},explain:"氫與氯都是非金屬，各共用 1 顆電子形成共價分子 HCl。純 HCl 常溫是無色有刺激味的氣體，極易溶於水變成強酸「鹽酸」！",obs:"氫氣在黃綠色氯氣中安靜燃燒發出「蒼白色火焰」，瓶口遇空氣水氣形成大量白霧。",life:"工業上就是利用氫氣與氯氣化合再溶於水來製造高純度鹽酸！",balance:{H:[2,2],Cl:[2,2]},micro:{reactants:[["H","H"],["Cl","Cl"]],products:[["H","Cl"],["H","Cl"]]}},{pair:["H","S"],type:"化合反應（加熱）",title:"氫氣與硫加熱合成硫化氫",eqHtml:'H<span class="chem-sub">2</span> + S <span class="cond-tag">加熱</span>→ H<span class="chem-sub">2</span>S',zhEq:"氫氣 ＋ 硫 → 硫化氫（具臭雞蛋味氣體）",anim:"gas_merge",tempProfile:{target:280,label:"加熱化合 🔥",color:"#f59e0b"},colorInfo:{hex:"#cbd5e1",text:"無色硫化氫氣體 H₂S（臭雞蛋味）"},explain:"加熱條件下，氫氣與硫蒸氣共用電子化合成硫化氫（H₂S）共價分子。",obs:"反應瓶中生成無色但帶有強烈「臭雞蛋味」的有毒氣體（溫泉區常聞到的氣味）。",life:"火山口與硫磺溫泉區聞到的臭雞蛋味主要就是微量的硫化氫！",balance:{H:[2,2],S:[1,1]},micro:{reactants:[["H","H"],["S"]],products:[["S","H","H"]]}},{pair:["N","O"],type:"特殊條件｜放電化合",title:"氮氣與氧氣常溫不反應（閃電高壓才生成 NO）",eqHtml:'N<span class="chem-sub">2</span> + O<span class="chem-sub">2</span> <span class="cond-tag">高壓放電</span>→ 2NO',zhEq:"氮氣 ＋ 氧氣 → 一氧化氮（僅在閃電或引擎高溫下發生）",anim:"gas_merge",tempProfile:{target:1500,label:"高壓電弧吸熱 ⚡",color:"#38bdf8"},colorInfo:{hex:"#cbd5e1",text:"無色 NO 氣體（遇空氣變紅棕 NO₂）"},explain:"空氣中有 78% 氮氣和 21% 氧氣，常溫下因為 N₂ 參鍵超級牢固，兩者完全不會反應！只有在閃電高壓放電或汽車引擎極高溫中，才會化合成一氧化氮（NO）。",obs:"常溫毫無變化；施加高壓電弧放電時，氣體吸收能量化合成無色一氧化氮（遇空氣會再氧化成紅棕色 NO₂）。",life:"大自然的「雷電固氮」就是靠閃電把空氣中的氮變成植物能吸收的硝酸鹽肥料！",balance:{N:[2,2],O:[2,2]},micro:{reactants:[["N","N"],["O","O"]],products:[["N","O"],["N","O"]]}},{pair:["Cu","O"],type:"氧化反應",title:"銅受熱氧化變黑",eqHtml:'2Cu + O<span class="chem-sub">2</span> <span class="cond-tag">加熱</span>→ 2CuO',zhEq:"紅棕色銅 ＋ 氧氣 → 黑色氧化銅",anim:"copper_oxidize",explain:"銅的活性較小，常溫不容易氧化，但在高溫加熱下，表面會與氧氣結合變成黑色的氧化銅（CuO）。",obs:"閃亮的紅棕色金屬銅條受熱後，表面漸漸轉為消光黑色的氧化銅外層。",life:"實驗室常用「銅粉加熱」驗證質量守恆與定比定律。",balance:{Cu:[2,2],O:[2,2]},micro:{reactants:[["Cu"],["Cu"],["O","O"]],products:[["Cu","O"],["Cu","O"]]}},{pair:["HCl","NaOH"],type:"酸鹼中和反應（放熱）",title:"鹽酸與氫氧化鈉酸鹼中和",eqHtml:'HCl + NaOH → NaCl + H<span class="chem-sub">2</span>O',zhEq:"鹽酸（酸） ＋ 氫氧化鈉（鹼） → 氯化鈉（鹽） ＋ 水",anim:"neutralize",explain:"國中必考核心！酸提供的氫離子（H⁺）與鹼提供的氫氧根離子（OH⁻）結合成中性的水（H₂O），剩下的 Na⁺ 與 Cl⁻ 形成食鹽。",obs:"滴入廣用指示劑的溶液由酸性紅色逐漸轉成中性「翠綠色」，插在燒杯裡的玻璃溫度計紅柱明顯上升（放熱）！",life:"吃胃藥（弱鹼）緩解胃酸過多、農夫撒熟石灰中和酸性土壤，都是酸鹼中和！",balance:{H:[2,2],Cl:[1,1],Na:[1,1],O:[1,1]},micro:{reactants:[["H","Cl"],["Na","O","H"]],products:[["Na","Cl"],["O","H","H"]]}},{pair:["CaCO3","HCl"],type:"複分解反應（產氣）",title:"大理石加稀鹽酸製二氧化碳",eqHtml:'CaCO<span class="chem-sub">3</span> + 2HCl → CaCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',zhEq:"碳酸鈣（大理石） ＋ 稀鹽酸 → 氯化鈣 ＋ 水 ＋ 二氧化碳",anim:"bubbles_co2",explain:"碳酸鹽類只要遇到酸就會分解產生二氧化碳氣體！這是國中實驗室製造二氧化碳（CO₂）的標準方法。",obs:"燒杯底部的白色大理石塊不斷湧出密密麻麻的透明氣泡直衝水面，石塊慢慢溶解變小！",life:"酸雨會腐蝕大理石雕像、用醋可以泡掉水壺裡的白色水垢（碳酸鈣），都是同樣原理。",balance:{Ca:[1,1],C:[1,1],O:[3,3],H:[2,2],Cl:[2,2]},micro:{reactants:[["Ca","C","O","O","O"],["H","Cl"],["H","Cl"]],products:[["Ca","Cl","Cl"],["O","H","H"],["C","O","O"]]}},{pair:["NaHCO3","HCl"],type:"酸與碳酸氫鹽（火山爆發）",title:"小蘇打加酸劇烈冒泡",eqHtml:'NaHCO<span class="chem-sub">3</span> + HCl → NaCl + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',zhEq:"小蘇打 ＋ 鹽酸 → 氯化鈉 ＋ 水 ＋ 大量二氧化碳",anim:"volcano_foam",explain:"小蘇打（碳酸氫鈉）遇酸反應比大理石更快，瞬間釋放大量二氧化碳氣體！",obs:"像火山爆發一樣，綿密的白色泡沫球不斷翻湧並膨脹衝向燒杯口！",life:"科展最愛做的「小蘇打＋白醋火山」、發泡錠丟進水裡冒泡、廚房去污清潔都靠它！",balance:{Na:[1,1],H:[2,2],C:[1,1],O:[3,3],Cl:[1,1]},micro:{reactants:[["Na","H","C","O","O","O"],["H","Cl"]],products:[["Na","Cl"],["O","H","H"],["C","O","O"]]}},{pair:["Zn","HCl"],type:"置換反應（製氫氣）",title:"鋅粒加稀鹽酸製造氫氣",eqHtml:'Zn + 2HCl → ZnCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑',zhEq:"金屬鋅 ＋ 稀鹽酸 → 氯化鋅 ＋ 氫氣",anim:"bubbles_h2",explain:"在金屬活性表中，鋅（Zn）排在氫（H）的前面，所以鋅可以把鹽酸裡的氫「踢出來」變成氫氣（H₂）！",obs:"銀灰色鋅粒表面不斷冒出大量細緻晶瑩的氫氣泡上升，金屬粒逐漸縮小。",life:"實驗室最標準、最安全的製備氫氣方法。",balance:{Zn:[1,1],H:[2,2],Cl:[2,2]},micro:{reactants:[["Zn"],["H","Cl"],["H","Cl"]],products:[["Zn","Cl","Cl"],["H","H"]]}},{pair:["Mg","HCl"],type:"置換反應（快速產氫）",title:"鎂帶加稀鹽酸快速產生氫氣",eqHtml:'Mg + 2HCl → MgCl<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑',zhEq:"鎂帶 ＋ 稀鹽酸 → 氯化鎂 ＋ 氫氣",anim:"bubbles_h2",explain:"鎂的活性比鋅更大，遇到稀鹽酸會以更快的速度把氫離子置換成氫氣，並明顯放熱。",obs:"鎂帶表面瞬間包覆大量高速上升的氫氣泡，溶液微溫。",life:"國中「反應速率」章節常拿鎂帶＋不同濃度鹽酸來比較冒泡快慢。",balance:{Mg:[1,1],H:[2,2],Cl:[2,2]},micro:{reactants:[["Mg"],["H","Cl"],["H","Cl"]],products:[["Mg","Cl","Cl"],["H","H"]]}},{pair:["CO2","Ca(OH)2"],type:"沉澱反應（檢驗 CO₂）",title:"二氧化碳使澄清石灰水變混濁",eqHtml:'CO<span class="chem-sub">2</span> + Ca(OH)<span class="chem-sub">2</span> → CaCO<span class="chem-sub">3</span>↓ + H<span class="chem-sub">2</span>O',zhEq:"二氧化碳 ＋ 澄清石灰水 → 碳酸鈣（白色沉澱） ＋ 水",anim:"limewater_cloudy",explain:"二氧化碳溶入鹼性的澄清石灰水後，與鈣離子結合生成「難溶於水」的白色碳酸鈣微小顆粒，這就是檢驗 CO₂ 的黃金標準！",obs:"清澈透明的石灰水通入氣泡後，逐漸變得像牛奶一樣白濁，並有白色碳酸鈣細粉沉積在杯底！",life:"用吸管對澄清石灰水吹氣變白，證明人類呼出的氣體含有二氧化碳！",balance:{C:[1,1],O:[4,4],Ca:[1,1],H:[2,2]},micro:{reactants:[["C","O","O"],["Ca","O","H","O","H"]],products:[["Ca","C","O","O","O"],["O","H","H"]]}},{pair:["AgNO3","NaCl"],type:"離子沉澱反應",title:"硝酸銀與食鹽水生成白色氯化銀沉澱",eqHtml:'AgNO<span class="chem-sub">3</span> + NaCl → AgCl↓ + NaNO<span class="chem-sub">3</span>',zhEq:"硝酸銀 ＋ 氯化鈉 → 氯化銀（白色沉澱） ＋ 硝酸鈉",anim:"precipitate_snow",explain:"溶液裡的銀離子（Ag⁺）和氯離子（Cl⁻）超愛黏在一起，一碰到就立刻結合成不溶於水的白色氯化銀固體掉下來！",obs:"透明液體一混合，杯中像下雪一樣飄落大量白色氯化銀雪花晶粒，慢慢堆滿杯底！",life:"水質檢測用來檢查水裡有沒有氯離子（自來水滴硝酸銀就會微微變白！）。",balance:{Ag:[1,1],N:[1,1],O:[3,3],Na:[1,1],Cl:[1,1]},micro:{reactants:[["Ag","N","O","O","O"],["Na","Cl"]],products:[["Ag","Cl"],["Na","N","O","O","O"]]}},{pair:["Fe","CuSO4"],type:"金屬置換反應",title:"鐵釘放入藍色硫酸銅變出紅銅",eqHtml:'Fe + CuSO<span class="chem-sub">4</span> → FeSO<span class="chem-sub">4</span> + Cu',zhEq:"鐵 ＋ 硫酸銅（藍色） → 硫酸亞鐵（淺綠色） ＋ 紅棕色銅",anim:"copper_replace",explain:"鐵的活性大於銅（Fe > Cu），所以鐵原子把電子交給溶液中的藍色銅離子（Cu²⁺），自己變成淺綠色亞鐵離子，把銅還原成固體附著在鐵釘上！",obs:"浸入深藍色硫酸銅溶液的鐵釘，表面漸漸長出毛茸茸的「紅棕色銅結晶」，溶液也由深藍轉為淺綠！",life:"古代煉銅的「濕法煉銅（曾青得鐵則化為銅）」就是這個神奇反應！",balance:{Fe:[1,1],Cu:[1,1],S:[1,1],O:[4,4]},micro:{reactants:[["Fe"],["Cu","S","O","O","O","O"]],products:[["Fe","S","O","O","O","O"],["Cu"]]}},{pair:["Cu","AgNO3"],type:"金屬置換反應（銀樹）",title:"銅絲浸入硝酸銀長出閃亮銀樹",eqHtml:'Cu + 2AgNO<span class="chem-sub">3</span> → Cu(NO<span class="chem-sub">3</span>)<span class="chem-sub">2</span> + 2Ag',zhEq:"紅棕色銅 ＋ 硝酸銀（無色） → 硝酸銅（藍色） ＋ 銀白色結晶",anim:"silver_tree",explain:"銅的活性大於銀（Cu > Ag），銅把銀離子從溶液中置換出來，自己變成藍色的銅離子（Cu²⁺）進入水中。",obs:"紅棕色銅絲在無色溶液中長出閃耀金屬光澤的「銀白色樹枝結晶」，溶液同時慢慢染上天空藍！",life:"科學展覽超熱門的「銀樹實驗」，完美示範金屬活性順序 Cu > Ag。",balance:{Cu:[1,1],Ag:[2,2],N:[2,2],O:[6,6]},micro:{reactants:[["Cu"],["Ag","N","O","O","O"],["Ag","N","O","O","O"]],products:[["Cu","N","O","O","O","N","O","O","O"],["Ag"],["Ag"]]}},{pair:["H2O2","NONE"],type:"分解反應（催化製氧）",title:"雙氧水分解產生氧氣",eqHtml:'2H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> <span class="cond-tag">MnO₂</span>→ 2H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',zhEq:"雙氧水 → 水 ＋ 氧氣（加入黑色二氧化錳催化加速）",anim:"o2_catalysis",explain:"雙氧水（H₂O₂）本身不穩定，會慢慢分解成水與氧氣；加入催化劑「二氧化錳（MnO₂）」能大幅加快反應速率，且催化劑本身不會被消耗！",obs:"黑色二氧化錳粉末在杯底不斷催生大量氧氣泡與細緻白霧湧出！",life:"傷口塗雙氧水會冒白色泡泡，就是因為血液中的酵素充當催化劑把雙氧水分解成氧氣！",balance:{H:[4,4],O:[4,4]},micro:{reactants:[["H","O","O","H"],["H","O","O","H"]],products:[["O","H","H"],["O","H","H"],["O","O"]]}},{pair:["CaO","H2O"],type:"化合反應（劇烈放熱）",title:"生石灰加水變熟石灰（自熱原理）",eqHtml:'CaO + H<span class="chem-sub">2</span>O → Ca(OH)<span class="chem-sub">2</span>',zhEq:"生石灰（氧化鈣） ＋ 水 → 熟石灰（氫氧化鈣） ＋ 大量熱能",anim:"steam_heat",explain:"金屬氧化物（氧化鈣）溶於水會化合成鹼性的氫氧化鈣，同時釋放驚人的熱能，足以讓水直接沸騰！",obs:"生石灰塊一遇水立刻翻滾冒出滾滾白色水蒸氣，一旁溫度計水銀柱直衝沸點！",life:"便利商店的「自熱火鍋發熱包」就是靠生石灰遇水放熱把飯菜煮熟的！海苔乾燥劑千萬別泡水！",balance:{Ca:[1,1],O:[2,2],H:[2,2]},micro:{reactants:[["Ca","O"],["O","H","H"]],products:[["Ca","O","H","O","H"]]}},{pair:["CH4","O"],type:"有機物燃燒反應",title:"甲烷（天然氣）燃燒",eqHtml:'CH<span class="chem-sub">4</span> + 2O<span class="chem-sub">2</span> <span class="cond-tag">點燃</span>→ CO<span class="chem-sub">2</span> + 2H<span class="chem-sub">2</span>O',zhEq:"甲烷 ＋ 氧氣 → 二氧化碳 ＋ 水蒸氣",anim:"blue_flame",explain:"含有碳和氫的有機物（烴類）完全燃燒後，碳都會變成 CO₂，氫都會變成 H₂O！",obs:"產生穩定、高溫且乾淨的「亮藍色瓦斯火焰」，發出藍色光芒照亮實驗台。",life:"家裡煮飯的天然氣主要成分就是甲烷；如果出現紅火代表氧氣不足、燃燒不完全！",balance:{C:[1,1],H:[4,4],O:[4,4]},micro:{reactants:[["C","H","H","H","H"],["O","O"],["O","O"]],products:[["C","O","O"],["O","H","H"],["O","H","H"]]}},{pair:["N","H"],type:"化合反應（哈伯法）",title:"氮氣與氫氣合成氨氣",eqHtml:'N<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span> ⇌ 2NH<span class="chem-sub">3</span>',zhEq:"氮氣 ＋ 氫氣 ⇌ 氨氣（高溫高壓催化）",anim:"gas_merge",explain:"氮氣分子（N₂）非常頑固，但在高溫、高壓與催化劑幫助下，1 個氮分子與 3 個氫分子能合成 2 個金字塔形的氨分子（NH₃）。",obs:"高壓玻璃反應腔中氣體劇烈翻騰重組，產生帶微霧感的刺激性氨氣。",life:"「哈伯法製氨」製造出大量氮肥，養活了全世界一半以上的人口！",balance:{N:[2,2],H:[6,6]},micro:{reactants:[["N","N"],["H","H"],["H","H"],["H","H"]],products:[["N","H","H","H"],["N","H","H","H"]]}},{pair:["CO2","H2O"],type:"化合反應（可逆）",title:"二氧化碳溶於水變碳酸（汽水）",eqHtml:'CO<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>O ⇌ H<span class="chem-sub">2</span>CO<span class="chem-sub">3</span>',zhEq:"二氧化碳 ＋ 水 ⇌ 碳酸（弱酸）",anim:"soda_fizz",explain:"二氧化碳高壓打入水中會部分化合成「碳酸」，打開瓶蓋減壓後碳酸又會分解變回氣泡跑出來！",obs:"無數細緻晶亮的氣泡在清澈無色碳酸水中不斷上升跳動！",life:"可樂、雪碧、氣泡水就是這樣做出來的！冰的汽水比溫的更有氣。",balance:{C:[1,1],O:[3,3],H:[2,2]},micro:{reactants:[["C","O","O"],["O","H","H"]],products:[["H","H","C","O","O","O"]]}},{pair:["Fe","S"],type:"化合反應（加熱）",title:"鐵粉與硫粉加熱合成硫化亞鐵",eqHtml:'Fe + S <span class="cond-tag">加熱</span>→ FeS',zhEq:"黑色鐵粉 ＋ 黃色硫粉 → 黑色硫化亞鐵（無磁性）",anim:"fe_s_glow",explain:"沒加熱前，鐵粉和硫粉只是「混合物」，磁鐵還能吸出鐵；加熱化合成 FeS 後就完全失去磁性了！",obs:"高溫引發橘紅色熾熱紅光蔓延整堆粉末，冷卻後結成黑色固體硫化亞鐵。",life:"國中理化最常用這個實驗教大家區分「物理混合」與「化學化合」！",balance:{Fe:[1,1],S:[1,1]},micro:{reactants:[["Fe"],["S"]],products:[["Fe","S"]]}},{pair:["NaClO","HCl"],danger:!0,type:"☠ 極度危險｜產生劇毒氯氣",title:"漂白水 ＋ 鹽酸（浴廁清潔劑）＝ 劇毒氯氣！",eqHtml:'NaClO + 2HCl → NaCl + H<span class="chem-sub">2</span>O + Cl<span class="chem-sub">2</span>↑',zhEq:"漂白水（次氯酸鈉） ＋ 鹽酸 → 食鹽水 ＋ 劇毒黃綠色氯氣！",anim:"toxic_gas",gasColor:10741301,liquidEndColor:14285213,tempProfile:{target:36,label:"劇毒產氣放熱 ☠",color:"#ef4444"},colorInfo:{hex:"#a3e635",text:"淡黃液體冒出劇毒黃綠色 Cl₂ 煙霧"},explain:"台灣每年都有多起打掃浴室中毒送醫的案例！次氯酸鈉遇強酸（鹽酸）會立刻進行氧化還原反應，瞬間釋放出第一次世界大戰使用過的毒氣——「氯氣（Cl₂）」！",obs:"混合處劇烈冒泡並湧出刺鼻的「黃綠色有毒氣體」，吸入幾口就會劇烈咳嗽、喉嚨與眼睛灼痛、呼吸困難！",life:"⚠️ 安全鐵律：清潔劑「一次只用一種」！萬一不小心混到，立刻屏息離開現場、打開抽風機與門窗通風，身體不適請撥 119！",balance:{Na:[1,1],Cl:[3,3],O:[1,1],H:[2,2]},micro:{reactants:[["Na","Cl","O"],["H","Cl"],["H","Cl"]],products:[["Na","Cl"],["O","H","H"],["Cl","Cl"]]}},{pair:["NaClO","CH3COOH"],danger:!0,type:"⚠️ 危險｜產生有毒氯氣",title:"漂白水 ＋ 白醋／檸檬酸 ＝ 刺鼻有毒氣體！",eqHtml:'NaClO + CH<span class="chem-sub">3</span>COOH → CH<span class="chem-sub">3</span>COONa + HClO（再釋出 Cl<span class="chem-sub">2</span>↑）',zhEq:"漂白水 ＋ 醋酸（天然酸也一樣危險！） → 次氯酸分解產生有毒氯氣",anim:"toxic_gas",gasColor:12513892,liquidEndColor:15531211,tempProfile:{target:30,label:"放熱產氣 ⚠️",color:"#f97316"},colorInfo:{hex:"#bef264",text:"淡黃綠色刺鼻 Cl₂ 氣體煙霧"},explain:"很多人以為「白醋、檸檬酸很天然，跟漂白水混在一起沒關係」——這是超大迷思！只要是「酸」（不管天然或化學）遇到漂白水，都會使次氯酸不穩定並釋放有毒氯氣！",obs:"溶液微微冒出細氣泡與淡黃綠色刺鼻煙霧，聞起來像極濃的游泳池消毒水味且非常嗆鼻。",life:"⚠️ 安全提醒：除水垢用白醋或檸檬酸，殺菌漂白用漂白水，兩者「絕對不能同時倒進馬桶或水槽」！",balance:{Na:[1,1],Cl:[1,1],O:[3,3],C:[2,2],H:[4,4]},micro:{reactants:[["Na","Cl","O"],["C","H","O","O"]],products:[["Na","C","O","O"],["H","Cl","O"]]}},{pair:["NaClO","NH3"],danger:!0,type:"☠ 極度危險｜產生劇毒氯胺",title:"漂白水 ＋ 氨水（玻璃清潔劑／尿垢）＝ 氯胺毒氣！",eqHtml:'NaClO + NH<span class="chem-sub">3</span> → NH<span class="chem-sub">2</span>Cl↑ + NaOH',zhEq:"漂白水 ＋ 氨水 → 有毒刺激性氯胺氣體 ＋ 氫氧化鈉",anim:"toxic_gas",gasColor:14870768,liquidEndColor:15857145,tempProfile:{target:33,label:"毒氣產生 ⚠️",color:"#ef4444"},colorInfo:{hex:"#cbd5e1",text:"無色～淡白刺鼻氯胺 NH₂Cl 煙霧"},explain:"漂白水與含氨清潔劑（常見於玻璃清潔劑、金屬亮光劑）混合會生成劇毒的「氯胺（NH₂Cl）」，嚴重刺激眼睛、喉嚨與肺部，甚至引發胸痛與肺炎！",obs:"液面冒出無色到淡白色的刺鼻煙霧，聞起來極度嗆辣薰眼。",life:"⚠️ 生活冷知識：馬桶裡的「尿垢」也含有氨！所以倒漂白水刷馬桶時，一定要保持通風且先沖水！",balance:{Na:[1,1],Cl:[1,1],O:[1,1],N:[1,1],H:[3,3]},micro:{reactants:[["Na","Cl","O"],["N","H","H","H"]],products:[["N","H","H","Cl"],["Na","O","H"]]}},{pair:["NaClO","C2H5OH"],danger:!0,type:"☠ 危險｜產生有毒氯仿",title:"漂白水 ＋ 藥用酒精 ＝ 氯仿（麻醉毒氣）！",eqHtml:'NaClO + C<span class="chem-sub">2</span>H<span class="chem-sub">5</span>OH → CHCl<span class="chem-sub">3</span>↑（氯仿） + 其他副產物',zhEq:"漂白水 ＋ 乙醇（酒精） → 有毒氯仿（三氯甲烷）蒸氣",anim:"toxic_gas",gasColor:16707722,liquidEndColor:16710083,tempProfile:{target:34,label:"放熱產生毒霧 ⚠️",color:"#f97316"},colorInfo:{hex:"#fef08a",text:"混濁微黃白煙（氯仿蒸氣）"},explain:"防疫期間最常見的錯誤操作！以為「漂白水＋酒精」能雙倍殺菌，其實次氯酸鈉會把酒精氯化，生成具麻醉性且傷肝傷腎的「氯仿（三氯甲烷 CHCl₃）」與鹽酸！",obs:"液體略顯混濁發熱，並揮發出帶甜味卻嗆鼻的有毒白煙，吸入可能頭暈、噁心甚至昏迷。",life:"⚠️ 安全提醒：消毒桌椅請「只選一種」使用，千萬不要調配綜合消毒液！",balance:{},micro:{reactants:[["Na","Cl","O"],["C","C","H","O"]],products:[["C","H","Cl","Cl","Cl"],["O","H","H"]]}},{pair:["NaClO","H2O2"],danger:!0,type:"⚠️ 危險｜劇烈放熱失效",title:"漂白水 ＋ 雙氧水 ＝ 劇烈產氧＋雙雙失效！",eqHtml:'NaClO + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> → NaCl + H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',zhEq:"漂白水 ＋ 雙氧水 → 食鹽水 ＋ 大量氧氣（消毒力歸零）",anim:"bubbles_h2",tempProfile:{target:52,label:"劇烈放熱噴濺 ⚠️",color:"#f97316"},colorInfo:{hex:"#e0f2fe",text:"無色劇烈冒泡（兩種消毒水失效）"},explain:"兩種都是強氧化劑，混在一起會立刻互相反應放熱，迅速釋放大量氧氣（O₂），結果殺菌成分全被消耗光光，白忙一場！",obs:"液體瞬間劇烈沸騰般湧出大量透明氧氣泡並明顯發熱；若裝在密閉瓶內甚至會壓力過大「爆瓶噴濺」！",life:"⚠️ 安全提醒：漂白水與過碳酸鈉／氧系漂白粉也不要同時混合浸泡衣物！",balance:{Na:[1,1],Cl:[1,1],O:[3,3],H:[2,2]},micro:{reactants:[["Na","Cl","O"],["H","O","O","H"]],products:[["Na","Cl"],["O","H","H"],["O","O"]]}},{pair:["CH3COOH","NaHCO3"],type:"💡 清潔迷思｜酸鹼中和失效",title:"白醋 ＋ 小蘇打（無毒但去污力大減！）",eqHtml:'CH<span class="chem-sub">3</span>COOH + NaHCO<span class="chem-sub">3</span> → CH<span class="chem-sub">3</span>COONa + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',zhEq:"白醋（酸） ＋ 小蘇打（弱鹼） → 醋酸鈉 ＋ 水 ＋ 二氧化碳泡沫",anim:"volcano_foam",tempProfile:{target:19.5,label:"吸熱微涼 ↓",color:"#38bdf8"},colorInfo:{hex:"#e0f2fe",text:"清澈無色＋大量白色 CO₂ 泡沫"},explain:"網路上常說「小蘇打加白醋超級去污」，但從化學角度看，兩者混在一起會立刻「酸鹼中和」，變成幾乎沒有去污能力的醋酸鈉鹽水，泡泡只是氣體跑掉而已！",obs:"瞬間湧出綿密白色泡沫、溫度微微下降（吸熱反應），看起來很療癒但沒有毒氣。",life:"💡 正確用法：油垢（偏酸性）單獨用小蘇打；水垢／尿垢（偏鹼性）單獨用白醋或檸檬酸，分開用效果才最強！",balance:{C:[3,3],H:[5,5],O:[5,5],Na:[1,1]},micro:{reactants:[["C","H","O","O"],["Na","H","C","O","O","O"]],products:[["Na","C","O","O"],["O","H","H"],["C","O","O"]]}},{pair:["CH3COOH","H2O2"],danger:!0,type:"⚠️ 危險｜腐蝕性蒸氣",title:"白醋 ＋ 雙氧水 ＝ 生成腐蝕性過氧乙酸！",eqHtml:'CH<span class="chem-sub">3</span>COOH + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span> ⇌ CH<span class="chem-sub">3</span>COOOH + H<span class="chem-sub">2</span>O',zhEq:"白醋（醋酸） ＋ 雙氧水 → 過氧乙酸（具強刺激與腐蝕性） ＋ 水",anim:"toxic_gas",gasColor:15857145,liquidEndColor:14870768,tempProfile:{target:29,label:"緩慢生成刺激酸 ⚠️",color:"#f97316"},colorInfo:{hex:"#e2e8f0",text:"無色但具腐蝕刺激性過氧乙酸蒸氣"},explain:"雖然網路常教人用白醋和雙氧水擦廚房，但兩者混合會慢慢生成具腐蝕性與強烈刺激味的「過氧乙酸」，會灼傷皮膚、眼睛與呼吸道！",obs:"液體看似無色透明，但靠近會聞到比白醋更刺鼻的酸味蒸氣。",life:"⚠️ 安全提醒：如果要交替使用白醋和雙氧水消毒砧板，請先用清水擦拭乾燥後再換下一種！",balance:{C:[2,2],H:[6,6],O:[4,4]},micro:{reactants:[["C","H","O","O"],["H","O","O","H"]],products:[["C","H","O","O","O"],["O","H","H"]]}},{pair:["NaOH","H2O"],danger:!0,type:"⚠️ 危險｜劇烈放熱噴濺",title:"強鹼通樂（氫氧化鈉）遇熱水劇烈放熱！",eqHtml:'NaOH(s) <span class="cond-tag">溶於水</span>→ Na<span class="chem-sup">+</span> + OH<span class="chem-sup">-</span> + 大量熱能',zhEq:"固體氫氧化鈉（通樂主成分） ＋ 水 → 強鹼溶液（高溫可能噴濺灼傷）",anim:"steam_heat",tempProfile:{target:88,label:"劇烈放熱噴濺 ⚠️",color:"#ef4444"},colorInfo:{hex:"#f8fafc",text:"無色強鹼液體＋滾燙白色水蒸氣"},explain:"片鹼／疏通劑（NaOH）溶於水會瞬間釋放驚人的溶解熱！如果誤用「熱水」或一次倒太多，水管內的水可能瞬間沸騰噴濺，造成嚴重化學灼傷與水管變形！",obs:"固體迅速溶解、溫度計飆升並冒出大量白煙蒸氣，若在狹窄水管裡極易噴濺。",life:"⚠️ 安全提醒：使用水管疏通劑務必戴手套、護目鏡，只能配合「冷水」，且絕對不能混用鹽酸等酸性清潔劑！",balance:{Na:[1,1],O:[2,2],H:[3,3]},micro:{reactants:[["Na","O","H"],["O","H","H"]],products:[["Na"],["O","H"],["O","H","H"]]}},{pair:["NaClO","C6H8O7"],danger:!0,type:"☠ 危險｜產生有毒氯氣",title:"漂白水 ＋ 檸檬酸（除水垢粉）＝ 有毒氯氣！",eqHtml:'NaClO + C<span class="chem-sub">6</span>H<span class="chem-sub">8</span>O<span class="chem-sub">7</span>（酸） → 釋放劇毒 Cl<span class="chem-sub">2</span>↑',zhEq:"漂白水（次氯酸鈉） ＋ 檸檬酸 → 產生刺鼻有毒黃綠色氯氣！",anim:"toxic_gas",gasColor:12513892,liquidEndColor:15531211,tempProfile:{target:32,label:"放熱毒氣 ⚠️",color:"#ef4444"},colorInfo:{hex:"#bef264",text:"淡黃綠色刺鼻 Cl₂ 煙霧"},explain:"台灣家庭超常把檸檬酸當成「天然無害」的清潔粉，誤以為可以跟漂白水一起刷馬桶或浴室地板！其實檸檬酸一樣是酸，遇漂白水照樣會分解出有毒氯氣！",obs:"粉狀檸檬酸遇漂白水立即冒出細密氣泡與嗆鼻的淡黃綠色毒霧。",life:"⚠️ 安全鐵律：除水垢（檸檬酸）與殺菌除黴（漂白水）必須分開不同時段使用，中間要徹底沖清水！",balance:{},micro:{reactants:[["Na","Cl","O"],["C","H","O","O"]],products:[["Cl","Cl"],["O","H","H"]]}},{pair:["NaClO","SPC"],danger:!0,type:"⚠️ 危險｜氧氯漂白打架",title:"氯系漂白水 ＋ 過碳酸鈉（活氧漂白粉）＝ 放熱失效！",eqHtml:'NaClO + H<span class="chem-sub">2</span>O<span class="chem-sub">2</span>(由過碳酸鈉釋出) → NaCl + H<span class="chem-sub">2</span>O + O<span class="chem-sub">2</span>↑',zhEq:"氯系漂白水 ＋ 氧系漂白粉（過碳酸鈉） → 劇烈產氧放熱＋雙雙失效！",anim:"bubbles_h2",tempProfile:{target:56,label:"劇烈放熱噴濺 ⚠️",color:"#f97316"},colorInfo:{hex:"#e0f2fe",text:"劇烈冒氧氣泡（洗淨漂白力歸零）"},explain:"很多人洗衣服想「白上加白」，就把氯系漂白水和過碳酸鈉（氧系漂白粉）一起倒進洗衣機！兩者相遇會互相抵消放出大量氧氣，不但白洗還可能發熱噴濺！",obs:"水面瞬間湧出大量白色泡沫與氧氣泡，溫度明顯飆高。",life:"⚠️ 正確用法：氯系漂白水（僅適用純白衣物）與氧系過碳酸鈉（彩色衣物可用）絕對要擇一使用！",balance:{Na:[1,1],Cl:[1,1],O:[3,3],H:[2,2]},micro:{reactants:[["Na","Cl","O"],["H","O","O","H"]],products:[["Na","Cl"],["O","H","H"],["O","O"]]}},{pair:["SPC","H2O"],type:"⚠️ 安全提醒｜勿用密閉瓶",title:"過碳酸鈉（活氧漂白粉）＋ 溫熱水 ＝ 大量產氧！",eqHtml:'2(2Na<span class="chem-sub">2</span>CO<span class="chem-sub">3</span>·3H<span class="chem-sub">2</span>O<span class="chem-sub">2</span>) <span class="cond-tag">40~60°C</span>→ 4Na<span class="chem-sub">2</span>CO<span class="chem-sub">3</span> + 6H<span class="chem-sub">2</span>O + 3O<span class="chem-sub">2</span>↑',zhEq:"過碳酸鈉 ＋ 溫熱水 → 碳酸鈉（弱鹼去污） ＋ 水 ＋ 大量氧氣",anim:"bubbles_h2",tempProfile:{target:46,label:"放熱產氣（開蓋）",color:"#fb923c"},colorInfo:{hex:"#e0f2fe",text:"無色鹼性溶液＋大量細密氧氣泡"},explain:"過碳酸鈉溶解在 40～50°C 溫水中會快速釋放活性氧來除垢除黴！但如果裝在「密閉保溫瓶」或「鎖緊的塑膠瓶」裡，不斷產生的氧氣會把瓶子撐爆噴濺！",obs:"溫水中湧出綿密白色活氧氣泡，清潔效果很好但會持續釋放氣體。",life:"⚠️ 生活提醒：用過碳酸鈉洗保溫瓶、咖啡壺或茶漬時，「絕對不能蓋緊瓶蓋」！",balance:{Na:[8,8],C:[4,4],O:[24,24],H:[12,12]},micro:{reactants:[["Na","C","O","O","O"],["H","O","O","H"]],products:[["Na","C","O","O","O"],["O","H","H"],["O","O"]]}},{pair:["NaOH","Al"],danger:!0,type:"☠ 危險｜易燃氫氣爆發",title:"強鹼通樂（氫氧化鈉）＋ 鋁箔／鋁管 ＝ 易燃氫氣！",eqHtml:'2Al + 2NaOH + 2H<span class="chem-sub">2</span>O → 2NaAlO<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span>↑',zhEq:"鋁（鋁箔/鋁製排水管） ＋ 強鹼疏通劑 ＋ 水 → 偏鋁酸鈉 ＋ 易燃氫氣！",anim:"bubbles_h2",tempProfile:{target:82,label:"劇烈放熱產氫 ☠",color:"#ef4444"},colorInfo:{hex:"#cbd5e1",text:"灰濁沸騰泡沫＋大量易燃氫氣 H₂"},explain:"部分市售強力疏通劑本身甚至含鋁粉來加速反應；若家中誤用強鹼浸泡鋁鍋、鋁製門窗或鋁製濾油網，鋁會被劇烈腐蝕變黑，同時釋出大量高度易燃且可能爆炸的「氫氣（H₂）」！",obs:"金屬表面劇烈翻滾冒泡、溶液發燙冒出白煙，鋁片快速變薄溶解。",life:"⚠️ 安全提醒：鋁製抽油煙機濾網、鋁鍋、鋁門框千萬不能泡強鹼（NaOH）或小蘇打長時間煮沸！",balance:{Al:[2,2],Na:[2,2],O:[4,4],H:[6,6]},micro:{reactants:[["Al"],["Na","O","H"],["O","H","H"]],products:[["Na","Al","O","O"],["H","H"]]}},{pair:["HCl","NH3"],danger:!0,type:"⚠️ 危險｜大量白煙刺鼻",title:"鹽酸（浴廁清潔劑）＋ 氨水（玻璃清潔劑）＝ 白煙！",eqHtml:'HCl + NH<span class="chem-sub">3</span> → NH<span class="chem-sub">4</span>Cl（大量白色煙霧）',zhEq:"鹽酸氣體 ＋ 氨氣 → 氯化銨（固體白色細煙霧，刺激呼吸道）",anim:"steam_heat",tempProfile:{target:39,label:"放熱產生白煙 ⚠️",color:"#f97316"},colorInfo:{hex:"#f1f5f9",text:"瞬間生成濃密白色氯化銨 NH₄Cl 煙霧"},explain:"這是國中理化超經典的「酸鹼氣體擴散」實驗！揮發的鹽酸氣體遇到玻璃清潔劑的氨氣，會在空氣中直接化合成大量白色固體微粒——氯化銨（NH₄Cl），吸入會劇烈嗆咳！",obs:"兩者一靠近，空中瞬間竄出濃濃白煙（其實是極細的氯化銨鹽類微粒），完全不需點火！",life:"⚠️ 清潔提醒：刷浴室玻璃和馬桶時，鹽酸與含氨玻璃清潔劑不要同時噴灑！",balance:{H:[4,4],Cl:[1,1],N:[1,1]},micro:{reactants:[["H","Cl"],["N","H","H","H"]],products:[["N","H","H","H","H","Cl"]]}},{pair:["C6H8O7","CaCO3"],type:"⚠️ 材質損傷｜酸蝕大理石",title:"檸檬酸／白醋誤擦大理石檯面 ＝ 表面霧化受損！",eqHtml:'CaCO<span class="chem-sub">3</span> + 2H<span class="chem-sup">+</span>（酸） → Ca<span class="chem-sup">2+</span> + H<span class="chem-sub">2</span>O + CO<span class="chem-sub">2</span>↑',zhEq:"大理石／天然石材（碳酸鈣） ＋ 檸檬酸 → 表面被溶解腐蝕冒氣泡",anim:"bubbles_co2",tempProfile:{target:27,label:"微放熱腐蝕石材",color:"#fb923c"},colorInfo:{hex:"#f8fafc",text:"表面冒氣泡並留下霧白粗糙蝕痕"},explain:"很多人以為檸檬酸和白醋最安全萬用，但大理石、花崗岩部分鈣質成分與磨石子地板的主成分都是「碳酸鈣（CaCO₃）」，遇到酸性清潔劑會被溶解咬蝕！",obs:"液體滴在石材表面會冒出細小氣泡，擦乾後原本亮晶晶的檯面變成永遠擦不掉的白霧斑塊！",life:"⚠️ 清潔提醒：大理石地板、浴室天然石材檯面請改用「中性清潔劑」，千萬別噴檸檬酸或鹽酸！",balance:{Ca:[1,1],C:[1,1],O:[3,3],H:[2,2]},micro:{reactants:[["Ca","C","O","O","O"],["H"],["H"]],products:[["Ca"],["O","H","H"],["C","O","O"]]}},{pair:["C6H8O7","NaHCO3"],type:"💡 清潔迷思｜酸鹼中和失效",title:"檸檬酸 ＋ 小蘇打（冒泡但去污力大減！）",eqHtml:'H<span class="chem-sub">3</span>Cit + 3NaHCO<span class="chem-sub">3</span> → Na<span class="chem-sub">3</span>Cit + 3H<span class="chem-sub">2</span>O + 3CO<span class="chem-sub">2</span>↑',zhEq:"檸檬酸（酸） ＋ 小蘇打（弱鹼） → 檸檬酸鈉 ＋ 水 ＋ 大量二氧化碳",anim:"volcano_foam",tempProfile:{target:18.5,label:"吸熱變涼 ↓",color:"#38bdf8"},colorInfo:{hex:"#e0f2fe",text:"清澈無色＋大量白色 CO₂ 泡沫"},explain:"和「白醋＋小蘇打」一樣，這兩者雖然不會產生毒氣，但混在一起會立刻「酸鹼中和」，最後只剩中性的檸檬酸鈉水溶液與跑掉的二氧化碳氣泡，去污效果遠不如分開使用！",obs:"加入水後像發泡錠一樣狂冒綿密白沫，杯身摸起來會明顯冰涼（吸熱反應）。",life:"💡 正確用法：廚房油垢用小蘇打，水龍頭水垢用檸檬酸，分開擦效果才一級棒！（註：泡澡球就是利用這個發泡原理喔！）",balance:{Na:[3,3],C:[3,3],H:[6,6],O:[9,9]},micro:{reactants:[["C","H","O","O"],["Na","H","C","O","O","O"]],products:[["Na","C","O","O"],["O","H","H"],["C","O","O"]]}},{pair:["NaOH","C6H8O7"],danger:!0,type:"⚠️ 危險｜強酸鹼劇烈放熱",title:"強鹼通樂（NaOH）＋ 檸檬酸 ＝ 劇烈放熱噴濺！",eqHtml:'3NaOH + H<span class="chem-sub">3</span>Cit → Na<span class="chem-sub">3</span>Cit + 3H<span class="chem-sub">2</span>O + 大量熱能',zhEq:"強鹼疏通劑 ＋ 檸檬酸 → 檸檬酸鈉 ＋ 水（高溫噴濺風險）",anim:"neutralize",tempProfile:{target:68,label:"劇烈放熱 ⚠️",color:"#ef4444"},colorInfo:{hex:"#22c55e",text:"強鹼迅速中和（溫度驟升噴濺）"},explain:"在已經倒了強鹼疏通劑的水管或水槽裡再倒酸性除垢劑（檸檬酸／白醋），會瞬間發生劇烈的酸鹼中和並放出高熱，可能造成熱液噴濺灼傷與塑膠水管變形！",obs:"溶液溫度計迅速飆升、水氣蒸騰，並可能出現滾沸噴濺。",life:"⚠️ 安全提醒：通水管時若失敗了，千萬不要再補倒另一種清潔劑！",balance:{Na:[3,3],H:[6,6],O:[3,3]},micro:{reactants:[["Na","O","H"],["H","O"]],products:[["Na"],["O","H","H"]]}},{pair:["NaClO","SOAP"],danger:!0,type:"⚠️ 危險｜可能刺鼻失效",title:"漂白水 ＋ 洗碗精 ＝ 消毒力下降且可能產生刺鼻氣體！",eqHtml:"NaClO + 洗碗精（界面活性劑/助劑） → 刺激性氣體↑ + 效能降低",zhEq:"漂白水不可隨意混入洗碗精、沐浴乳或洗衣精",anim:"toxic_gas",gasColor:14870768,liquidEndColor:15857145,tempProfile:{target:31,label:"刺鼻風險 ⚠️",color:"#f97316"},colorInfo:{hex:"#e2e8f0",text:"混濁起泡並可能散發刺鼻氯氣味"},explain:"許多市售洗碗精、地板清潔劑或沐浴乳含有酸性成分、胺類或香精，混入強氧化性的漂白水後不但可能釋出微量刺鼻氯氣／氯胺，也會把去污成分破壞掉！",obs:"混合後泡沫變稀或異常混濁，並帶有比平常更嗆鼻的氣味。",life:"⚠️ 正確用法：先用洗碗精／肥皂水刷洗乾淨沖水後，最後再單獨使用稀釋漂白水消毒！",balance:{},micro:{reactants:[["Na","Cl","O"],["O","H","H"]],products:[["Cl","Cl"],["O","H","H"]]}},{pair:["C2H5OH","O"],danger:!0,type:"☠ 極度危險｜閃火爆炸",title:"藥用酒精遇火源（瓦斯爐旁噴酒精）＝ 瞬間起火！",eqHtml:'C<span class="chem-sub">2</span>H<span class="chem-sub">5</span>OH + 3O<span class="chem-sub">2</span> <span class="cond-tag">火花/點燃</span>→ 2CO<span class="chem-sub">2</span> + 3H<span class="chem-sub">2</span>O',zhEq:"75% 藥用酒精 ＋ 氧氣 ＋ 微弱火花 → 劇烈藍橘火焰閃燃！",anim:"blue_flame",tempProfile:{target:980,label:"閃燃高溫 ☠",color:"#ef4444"},colorInfo:{hex:"#38bdf8",text:"幾乎透明的淡藍色高溫火焰（極危險！）"},explain:"乙醇（酒精）極易揮發成可燃蒸氣，只要在廚房瓦斯爐旁、烤麵包機旁或按電燈開關瞬間產生微小火花，就能把空氣中的酒精蒸氣點燃造成閃火燒傷！",obs:"瞬間竄出大片淡藍色高溫火焰（在明亮處甚至不易看見火苗！）。",life:"⚠️ 安全提醒：剛噴完酒精的桌面或雙手，務必等完全揮發乾燥再靠近火源或開瓦斯爐！",balance:{C:[2,2],H:[6,6],O:[7,7]},micro:{reactants:[["C","C","H","O"],["O","O"],["O","O"],["O","O"]],products:[["C","O","O"],["C","O","O"],["O","H","H"]]}},{pair:["NaClO","H2O"],danger:!0,type:"⚠️ 危險｜熱水加速釋氣",title:"漂白水 ＋ 熱水（>60°C）＝ 分解失效＋刺鼻氯氣味！",eqHtml:'2NaClO <span class="cond-tag">加熱/高溫</span>→ 2NaCl + O<span class="chem-sub">2</span>↑（並揮發刺鼻氣體）',zhEq:"漂白水請務必用「冷水」稀釋，熱水會破壞殺菌力並熏眼！",anim:"steam_heat",tempProfile:{target:72,label:"高溫分解 ⚠️",color:"#f97316"},colorInfo:{hex:"#ecfccb",text:"淡黃白蒸氣（消毒力迅速下降）"},explain:"次氯酸鈉在高溫下極不穩定，倒入熱水會加速分解成食鹽與氧氣，讓殺菌效果大幅歸零，同時把刺激性的氯味蒸氣帶進空氣裡！",obs:"熱水混入漂白水立刻散發濃厚嗆鼻消毒味與水蒸氣。",life:"✅ 正確做法：稀釋漂白水一律用「冷水」（建議比例 1:100），擦拭時記得開窗通風！",balance:{Na:[2,2],Cl:[2,2],O:[2,2]},micro:{reactants:[["Na","Cl","O"],["Na","Cl","O"]],products:[["Na","Cl"],["Na","Cl"],["O","O"]]}},{pair:["NaHCO3","H2O"],type:"✅ 好用撇步｜溫和去油污",title:"小蘇打（食用級）＋ 溫水 ＝ 天然弱鹼去油神隊友！",eqHtml:'NaHCO<span class="chem-sub">3</span> + H<span class="chem-sub">2</span>O ⇌ Na<span class="chem-sup">+</span> + H<span class="chem-sub">2</span>CO<span class="chem-sub">3</span> + OH<span class="chem-sup">-</span>',zhEq:"食用級小蘇打 ＋ 溫水 → 弱鹼性清潔液（pH ≈ 8.4，不傷手）",anim:"neutralize",tempProfile:{target:35,label:"溫水安全清潔 ✅",color:"#4ade80"},colorInfo:{hex:"#e0f2fe",text:"清澈無色弱鹼性水溶液（去油污）"},explain:"小蘇打溶於水會呈溫和的弱鹼性（pH 約 8.4），能把廚房油污（脂肪酸類）乳化溶解，而且本身顆粒細緻可當作溫和去污粉、也能吸收冰箱異味！",obs:"粉末溶入溫水中呈清澈微鹼性溶液，無毒無刺鼻氣味。",life:"✅ 好用推薦：適合擦拭微波爐油污、流理台、水槽茶垢與抽油煙機表面（鋁鍋除外）！",balance:{Na:[1,1],H:[3,3],C:[1,1],O:[4,4]},micro:{reactants:[["Na","H","C","O","O","O"],["O","H","H"]],products:[["Na"],["O","H"],["C","O","O"]]}},{pair:["CH3COOH","NaCl"],type:"✅ 好用撇步｜銅器除鏽亮晶晶",title:"白醋 ＋ 食鹽（食用級）＝ 擦亮氧化銅與硬幣神配方！",eqHtml:'CuO + 2H<span class="chem-sup">+</span> + 2Cl<span class="chem-sup">-</span>（食鹽輔助） → Cu<span class="chem-sup">2+</span> + H<span class="chem-sub">2</span>O',zhEq:"食用白醋 ＋ 食鹽 → 溫和酸＋氯離子協同溶解金屬氧化黑膜！",anim:"copper_replace",tempProfile:{target:25.5,label:"常溫安全去鏽 ✅",color:"#4ade80"},colorInfo:{hex:"#38bdf8",text:"暗沉銅器重現紅棕光澤（溶液微藍）"},explain:"白醋的醋酸能溶解金屬表面的氧化銅（CuO），加入食鹽提供的氯離子（Cl⁻）更能加速把暗沉鏽膜剝離下來，完全無毒又超有感！",obs:"暗沉發黑的銅製硬幣或銅鍋浸泡後，漸漸恢復閃亮的紅棕色金屬光澤。",life:"✅ 好用推薦：國中科展與居家都超愛用「白醋＋食鹽」洗亮舊銅鍋、一塊錢硬幣與茶壺底部焦垢！",balance:{Cu:[1,1],O:[1,1],H:[2,2],Cl:[2,2]},micro:{reactants:[["Cu","O"],["H","Cl"],["H","Cl"]],products:[["Cu","Cl","Cl"],["O","H","H"]]}},{pair:["C6H8O7","H2O"],type:"✅ 好用撇步｜熱水瓶除水垢",title:"檸檬酸（食用級）＋ 溫水 ＝ 安心溶解白色水垢！",eqHtml:'C<span class="chem-sub">6</span>H<span class="chem-sub">8</span>O<span class="chem-sub">7</span> + H<span class="chem-sub">2</span>O → 弱酸性除垢液（pH ≈ 2.2）',zhEq:"食品級檸檬酸 ＋ 溫水 → 無臭天然除水垢劑（專剋碳酸鈣）",anim:"bubbles_co2",tempProfile:{target:42,label:"溫和除垢 ✅",color:"#4ade80"},colorInfo:{hex:"#f0f9ff",text:"清澈無色弱酸性液體（溶解水垢）"},explain:"比起白醋刺鼻的酸味，食品級檸檬酸幾乎完全無臭！溶於溫水後能把熱水瓶與水龍頭上的鹼性白色水垢（碳酸鈣）溫和溶解成可沖走的水溶液。",obs:"加入熱水瓶靜置加熱後，底部硬梆梆的白色水垢慢慢冒泡剝落溶解！",life:"✅ 好用推薦：快煮壺、飲水機、浴室玻璃水痕用「檸檬酸水」最有效又安心！（注意避開大理石）",balance:{},micro:{reactants:[["C","H","O","O"],["O","H","H"]],products:[["C","H","O","O"],["O","H","H"]]}},{pair:["SOAP","NaHCO3"],type:"✅ 好用撇步｜重油垢加強清潔",title:"洗碗精 ＋ 小蘇打（食用級）＝ 焦黑油鍋加強去污膏！",eqHtml:'界面活性劑（親油+親水） + NaHCO<span class="chem-sub">3</span>（弱鹼微磨） → 強力無毒去污',zhEq:"洗碗精包覆油脂 ＋ 小蘇打弱鹼去油兼溫和研磨",anim:"soda_fizz",tempProfile:{target:25.5,label:"常溫加強去污 ✅",color:"#4ade80"},colorInfo:{hex:"#f8fafc",text:"濃稠乳白去污膏體（無毒好用）"},explain:"這是一個真正「1+1 > 2」的好組合！小蘇打是弱鹼能軟化焦油並提供細微摩擦力，洗碗精的界面活性劑則把油脂拉進水裡帶走，安全又不傷鍋具塗層！",obs:"兩者調和成細緻綿密的白色糊狀去污膏，沒有刺鼻氣味。",life:"✅ 好用推薦：瓦斯爐架油垢、烤盤焦痕、鍋底燒焦用「洗碗精＋小蘇打」敷 10 分鐘再刷超省力！",balance:{},micro:{reactants:[["Na","H","C","O","O","O"],["O","H","H"]],products:[["Na","H","C","O","O","O"],["O","H","H"]]}},{pair:["STARCH","I"],type:"✅ 經典顯色｜檢驗澱粉",title:"太白粉水（澱粉）＋ 碘 ＝ 秒變深藍黑色！",eqHtml:'澱粉（螺旋結構） + I<span class="chem-sub">2</span>（碘） → 深藍黑色錯合物',zhEq:"食用級澱粉 ＋ 碘（優碘／碘液） → 明顯深藍黑色顯色反應",anim:"precipitate_snow",liquidEndColor:1973067,tempProfile:{target:25,label:"常溫顯色 ✅",color:"#4ade80"},colorInfo:{hex:"#1e1b4b",text:"瞬間變成超明顯的「深藍黑色」！"},explain:"國中生物與理化必考實驗！澱粉長鏈會捲成螺旋管狀，碘分子剛好鑽進這個「螺旋管」裡形成特殊的吸光結構，瞬間從褐色變成超深的藍黑色！",obs:"原本白濁的太白粉水滴入碘液後，立刻渲染出濃郁的深藍黑色！",life:"✅ 趣味應用：可以用這個方法在家檢驗米飯、馬鈴薯、麵包或牛奶裡有沒有添加澱粉！",balance:{},micro:{reactants:[["I","I"],["C","H","O"]],products:[["C","I","I","O"]]}}],rh=[{label:"☠ 漂白水 + 鹽酸 (毒氯氣)",a:"NaClO",b:"HCl"},{label:"⚠️ 漂白水 + 白醋",a:"NaClO",b:"CH3COOH"},{label:"☠ 漂白水 + 檸檬酸",a:"NaClO",b:"C6H8O7"},{label:"☠ 漂白水 + 氨水 (氯胺)",a:"NaClO",b:"NH3"},{label:"☠ 漂白水 + 酒精 (氯仿)",a:"NaClO",b:"C2H5OH"},{label:"⚠️ 漂白水 + 雙氧水",a:"NaClO",b:"H2O2"},{label:"⚠️ 漂白水 + 過碳酸鈉",a:"NaClO",b:"SPC"},{label:"⚠️ 漂白水 + 洗碗精",a:"NaClO",b:"SOAP"},{label:"⚠️ 漂白水 + 熱水",a:"NaClO",b:"H2O"},{label:"☠ 酒精 + 氧氣 (閃燃)",a:"C2H5OH",b:"O"},{label:"⚠️ 白醋 + 雙氧水",a:"CH3COOH",b:"H2O2"},{label:"⚠️ 鹽酸 + 氨水 (白煙)",a:"HCl",b:"NH3"},{label:"☠ 通樂(強鹼) + 鋁",a:"NaOH",b:"Al"},{label:"⚠️ 通樂(強鹼) + 水",a:"NaOH",b:"H2O"},{label:"⚠️ 通樂(強鹼) + 檸檬酸",a:"NaOH",b:"C6H8O7"},{label:"⚠️ 過碳酸鈉 + 熱水",a:"SPC",b:"H2O"},{label:"⚠️ 檸檬酸 + 大理石",a:"C6H8O7",b:"CaCO3"},{label:"💡 白醋 + 小蘇打 (迷思)",a:"CH3COOH",b:"NaHCO3"},{label:"💡 檸檬酸 + 小蘇打 (迷思)",a:"C6H8O7",b:"NaHCO3"},{label:"✅ 小蘇打 + 溫水 (去油)",a:"NaHCO3",b:"H2O"},{label:"✅ 白醋 + 食鹽 (銅器亮)",a:"CH3COOH",b:"NaCl"},{label:"✅ 檸檬酸 + 溫水 (除水垢)",a:"C6H8O7",b:"H2O"},{label:"✅ 洗碗精 + 小蘇打 (焦油)",a:"SOAP",b:"NaHCO3"},{label:"✅ 太白粉水 + 碘 (變藍黑)",a:"STARCH",b:"I"}],rr=[{label:"🧂 鈉 + 氯氣 (食鹽結晶)",a:"Na",b:"Cl"},{label:"💧 氫 + 氧 (生成水滴)",a:"H",b:"O"},{label:"💥 鈉 + 水 (水面亂竄)",a:"Na",b:"H2O"},{label:"🔥 鉀 + 水 (紫色火焰)",a:"K",b:"H2O"},{label:"✨ 鎂 + 氧 (刺眼白光)",a:"Mg",b:"O"},{label:"💜 硫 + 氧 (藍紫火焰)",a:"S",b:"O"},{label:"🌡️ 鹽酸 + 氫氧化鈉",a:"HCl",b:"NaOH"},{label:"🌋 小蘇打 + 鹽酸",a:"NaHCO3",b:"HCl"},{label:"🥛 二氧化碳 + 石灰水",a:"CO2",b:"Ca(OH)2"},{label:"❄️ 硝酸銀 + 食鹽水",a:"AgNO3",b:"NaCl"},{label:"🔩 鐵 + 硫酸銅",a:"Fe",b:"CuSO4"},{label:"🎄 銅 + 硝酸銀 (銀樹)",a:"Cu",b:"AgNO3"},{label:"🫧 雙氧水製氧",a:"H2O2",b:"NONE"},{label:"♨️ 生石灰 + 水 (自熱)",a:"CaO",b:"H2O"}],Uo={K:15,Na:14,Ca:13,Mg:12,Al:11,C:10,Zn:9,Fe:8,Pb:7,H:6,Cu:5,Hg:4,Ag:3,Pt:2,Au:1};function Jl(i,t){return t===0?i:Jl(t,i%t)}function Ho(i,t){return i*t/Jl(i,t)}function nn(i){return i>1?`<span class="chem-sub">${i}</span>`:""}function oh(i,t,e){const n=(r,l)=>[r,l].sort().join("|"),s=n(i,t);for(const r of ah)if(n(r.pair[0],r.pair[1])===s)return r;if(t==="NONE"||i==="NONE"){const r=i!=="NONE"?i:t,l=rs[r];return r==="CaCO3"&&e==="heat"?{type:"熱分解反應",title:"碳酸鈣高溫分解成生石灰",eqHtml:'CaCO<span class="chem-sub">3</span> <span class="cond-tag">高溫</span>→ CaO + CO<span class="chem-sub">2</span>↑',zhEq:"碳酸鈣（石灰石） → 氧化鈣（生石灰） ＋ 二氧化碳",anim:"bubbles_co2",tempProfile:{target:900,label:"高溫煆燒吸熱 🔥",color:"#f97316"},colorInfo:{hex:"#f8fafc",text:"白色疏鬆生石灰 CaO＋無色 CO₂"},explain:"把石灰石放進高溫窯爐裡煆燒，會分解成生石灰並放出二氧化碳！",obs:"高溫加熱下石塊釋放二氧化碳氣體，變成白色疏鬆的生石灰。",life:"水泥工廠燒製生石灰的標準工業流程！",balance:{Ca:[1,1],C:[1,1],O:[3,3]},micro:{reactants:[["Ca","C","O","O","O"]],products:[["Ca","O"],["C","O","O"]]}}:{type:"單一物質觀察",title:`${l.name}（${l.formula}）靜置中`,eqHtml:`${l.formula}（請選擇反應物 B 開始混合）`,zhEq:`目前只有 ${l.name}，還沒有其他物質可以跟它反應！`,anim:"no_reaction",explain:`你只放了「${l.name}」一種物質。除了雙氧水（H₂O₂）會自己分解外，大部分化學反應需要兩種物質互相碰撞！`,obs:"3D 玻璃燒杯裡目前平靜無變化，請再挑選另一個物質或點上方經典實驗。",life:"小提示：把「雙氧水」單獨放進來，它會自己催化冒泡喔！",balance:{},micro:{reactants:[[r]],products:[[r]]}}}const a=rs[i],o=rs[t];if(i===t)return{type:"同種物質（無化學變化）",title:`${a.name} 遇到自己不會反應`,eqHtml:`${a.formula} + ${o.formula} → 無新物質生成`,zhEq:"同樣的物質混在一起還是原本的物質喔！",anim:"no_reaction",explain:"兩個完全相同的物質混在一起不需要重新配對原子，不會產生新物質。",obs:"燒杯裡平靜無變化，試著搭配金屬＋非金屬或酸＋鹼吧！",life:"像兩杯水倒在一起還是水，屬於單純物理混合。",balance:{},micro:{reactants:[[i],[t]],products:[[i],[t]]}};if(a.el&&a.el.z>=104||o.el&&o.el.z>=104){const r=a.el&&a.el.z>=104?a.el:o.el,l=a.el&&a.el.z>=104?o:a;return{type:"核化學｜超重放射性衰變",title:`${r.name}（#${r.z}）瞬間放射性衰變！`,eqHtml:`${r.sym} + ${l.formula} → ☢ 迅速核衰變（半衰期極短）`,zhEq:`${r.name}是人工合成超重元素，還來不及和 ${l.name} 穩定化合就放出輻射衰變了！`,anim:"radioactive_glow",explain:`原子序 104 以上的元素（如 #${r.z} ${r.name} ${r.sym}）都是科學家用粒子加速器撞擊出來的人造超重元素，原子核太大極不穩定，通常在幾毫秒到幾秒內就會釋放 α/β 粒子衰變成較輕的元素！`,obs:"在 3D 實驗室防護罩中，超重原子核發出強烈藍綠色契忍可夫輻射光並不斷噴出衰變粒子！",life:"這類超重元素無法在一般國中實驗室取得，但它們幫助科學家探索「穩定島」核物理奧秘！",balance:{},micro:{reactants:[[r.sym],[l.id]],products:[[r.sym],[l.id]]}}}if(a.el&&a.el.cat==="noble"||o.el&&o.el.cat==="noble"){const r=a.el&&a.el.cat==="noble"?a.el:o.el,l=a.el&&a.el.cat==="noble"?o:a;return{type:"不反應（八隅體規則）",title:`${r.name}（惰性氣體）拒絕反應！`,eqHtml:`${r.sym} + ${l.formula} → ✗ 不反應`,zhEq:`${r.name}最外層電子已滿，完全不想跟 ${l.name} 牽手！`,anim:"noble_shield",explain:`${r.name}（${r.sym}）是 8A 族惰性氣體，最外層電子軌道已經填滿（${r.shells.join("-")}），狀態超級穩定，既不缺電子也不想送出電子！`,obs:"在 3D 實驗台裡，惰性氣體原子開起發光八隅體護盾，把靠近的其他原子通通彈開！",life:"燈泡裡填充氬氣（Ar）保護燈絲、氣球填充氦氣（He）都很安全！",balance:{},micro:{reactants:[[r.sym],[l.id]],products:[[r.sym],[l.id]]}}}if(i==="H2O"&&o.el||t==="H2O"&&a.el){const r=i==="H2O"?o.el:a.el;if(r.cat==="alkali")return{type:"鹼金屬遇水（劇烈放熱）",title:`${r.name}投入水中劇烈反應產生氫氣`,eqHtml:`2${r.sym} + 2H<span class="chem-sub">2</span>O → 2${r.sym}OH + H<span class="chem-sub">2</span>↑`,zhEq:`金屬${r.name} ＋ 水 → 氫氧化${r.name}（強鹼） ＋ 氫氣`,anim:r.z>=19?"potassium_water":"sodium_water",explain:`${r.name}（${r.sym}）是 1A 族鹼金屬，最外層只有 1 顆電子，遇水立刻劇烈反應生成強鹼 ${r.sym}OH 並放出大量氫氣與熱能！同族越往下（Li < Na < K < Rb < Cs）反應越猛烈！`,obs:`${r.name}在水面劇烈亂竄並冒出滾滾白煙與火花，溶液加入酚酞迅速變桃紅色（強鹼性）！`,life:"1A 族鹼金屬全部都必須保存在礦物油或真空安瓿中，絕對不能碰水！",balance:{[r.sym]:[2,2],H:[4,4],O:[2,2]},micro:{reactants:[[r.sym],[r.sym],["O","H","H"],["O","H","H"]],products:[[r.sym,"O","H"],[r.sym,"O","H"],["H","H"]]}};if(r.cat==="alkaline"&&r.z>=20)return{type:"鹼土金屬遇水置換",title:`${r.name}與水反應產生氫氣與鹼性溶液`,eqHtml:`${r.sym} + 2H<span class="chem-sub">2</span>O → ${r.sym}(OH)<span class="chem-sub">2</span> + H<span class="chem-sub">2</span>↑`,zhEq:`金屬${r.name} ＋ 水 → 氫氧化${r.name}（鹼性） ＋ 氫氣`,anim:"bubbles_h2",explain:`${r.name}（${r.sym}）是活潑的 2A 族鹼土金屬，遇水能把氫氣置換出來並形成鹼性的氫氧化${r.name}溶液！`,obs:`${r.name}在水中不斷冒出大量細密氫氣氣泡，溶液微微變熱且呈鹼性。`,life:"2A 族鹼土金屬從鈣（Ca）往下（Sr、Ba、Ra）遇冷水就能明顯冒泡！",balance:{[r.sym]:[1,1],H:[4,4],O:[2,2]},micro:{reactants:[[r.sym],["O","H","H"],["O","H","H"]],products:[[r.sym,"O","H","O","H"],["H","H"]]}}}if(i==="HCl"&&o.el||t==="HCl"&&a.el){const r=i==="HCl"?o.el:a.el;if(["alkali","alkaline","transition","post","lanthanide","actinide"].includes(r.cat)){if((Uo[r.sym]??7)<Uo.H)return{type:"不反應（活性小於氫）",title:`${r.name}（${r.sym}）活性太小，不怕稀鹽酸！`,eqHtml:`${r.sym} + HCl → ✗ 不反應（活性 ${r.sym} < H）`,zhEq:`${r.name} 排在金屬活性表「氫」的後面，趕不走氫氣！`,anim:"no_reaction",explain:`國中必背金屬活性順序：K > Na > Ca > Mg > Al > Zn > Fe > Pb > 【H】 > Cu > Hg > Ag > Pt > Au。「${r.name}」排在氫後面，無法置換出氫氣！`,obs:`把${r.name}放進稀鹽酸燒杯中，表面完全沒有氣泡，金屬完好如初！`,life:"這也是為什麼黃金（Au）與白金（Pt）耐腐蝕！",balance:{},micro:{reactants:[[r.sym],["H","Cl"]],products:[[r.sym],["H","Cl"]]}};{const f=Math.abs(r.valence)||2,d=f%2===1?2:1,p=d*f,h=p/2,m=`${r.sym}Cl${nn(f)}`;return{type:"金屬＋酸置換反應",title:`${r.name}與稀鹽酸反應產生氫氣`,eqHtml:`${d>1?d:""}${r.sym} + ${p}HCl → ${d>1?d:""}${m} + ${h>1?h:""}H<span class="chem-sub">2</span>↑`,zhEq:`${r.name} ＋ 稀鹽酸 → 氯化${r.name} ＋ 氫氣`,anim:"bubbles_h2",explain:`${r.name}活性大於氫（${r.sym} > H），能把鹽酸中的氫置換出來形成氫氣（H₂）！`,obs:`${r.name}在稀鹽酸燒杯中不斷冒出透明氫氣氣泡往上升。`,life:"活性越大的金屬丟進鹽酸冒泡越劇烈！",balance:{[r.sym]:[d,d],H:[p,h*2],Cl:[p,d*f]},micro:{reactants:[[r.sym],["H","Cl"],["H","Cl"]],products:[[r.sym,"Cl","Cl"],["H","H"]]}}}}}if(a.isElement&&o.isElement){const r=a.el,l=o.el,c=h=>["alkali","alkaline","transition","post","lanthanide","actinide"].includes(h.cat),f=h=>h.cat==="metalloid",d=h=>["nonmetal","halogen"].includes(h.cat),p=new Set(["Au","Pt","Ir","Os","Rh","Ru","Pd"]);if((c(r)||f(r))&&d(l)||(c(l)||f(l))&&d(r)){const h=c(r)||f(r)?r:l,m=c(r)||f(r)?l:r;if(p.has(h.sym)&&["O","H","N","S","C","P","Se"].includes(m.sym))return{type:"不反應（貴金屬極度安定）",title:`${h.name}（${h.sym}）活性極低，不與${m.name}直接化合！`,eqHtml:`${h.sym} + ${m.sym}${nn(m.diatomic?2:1)} → ✗ 不直接反應`,zhEq:`「真金不怕火煉」！${h.name}屬於貴金屬，連高溫加熱也不易與${m.name}化合！`,anim:"no_reaction",explain:`${h.name}（${h.sym}）排在金屬活性表最末端，原子核對電子抓得超緊，不會直接與${m.name}發生氧化或化合反應。`,obs:`即使加熱，${h.name}依然保持原本閃亮的金屬光澤，毫髮無傷！`,life:"這就是黃金（Au）與白金（Pt）千年不生鏽、適合做高級珠寶與精密電子接點的原因！",balance:{},micro:{reactants:[[h.sym],m.diatomic?[m.sym,m.sym]:[m.sym]],products:[[h.sym],m.diatomic?[m.sym,m.sym]:[m.sym]]}};if(h.sym==="Ag"&&["O","H","N","C"].includes(m.sym))return{type:"不反應（銀活性極小）",title:`銀（Ag）不易與${m.name}直接化合`,eqHtml:`Ag + ${m.sym}${nn(m.diatomic?2:1)} → ✗ 不直接反應`,zhEq:`銀的活性極低，常溫與加熱都不易直接與${m.name}化合（但遇硫 S 會變黑成 Ag₂S！）`,anim:"no_reaction",explain:"銀排在金屬活性表倒數第三（僅次於 Pt、Au），不會在空氣中與氧氣或氮氣直接化合。",obs:"亮銀色金屬表面無明顯反應；若想看銀變黑，請把反應物 B 換成「硫 S」！",life:"銀飾放久變黑其實不是跟氧氣反應，而是跟空氣或溫泉裡的微量「硫」化合成硫化銀（Ag₂S）！",balance:{},micro:{reactants:[["Ag"],m.diatomic?[m.sym,m.sym]:[m.sym]],products:[["Ag"],m.diatomic?[m.sym,m.sym]:[m.sym]]}};if(m.sym==="H"&&!["Li","Na","K","Rb","Cs","Ca","Sr","Ba"].includes(h.sym))return{type:"常溫不直接化合",title:`${h.name}與氫氣（H₂）不直接化合`,eqHtml:`${h.sym} + H<span class="chem-sub">2</span> → ✗ 一般條件下不直接化合`,zhEq:"只有極活潑的鹼金屬／鹼土金屬（如 Na、K、Ca）高溫下才會與 H₂ 形成離子氫化物！",anim:"no_reaction",explain:`${h.name}無法在一般實驗條件下把氫氣分子（H₂）拆開變成氫負離子（H⁻），因此不會直接化合。`,obs:"金屬與氫氣接觸後沒有明顯變化（註：像鈀 Pd 等少數金屬只會物理「吸附」氫氣，不形成一般鹽類）。",life:"想看氫氣精彩的化合反應，可以試試「氫 H + 氧 O（生成水）」或「氫 H + 氯 Cl（生成氯化氫）」！",balance:{},micro:{reactants:[[h.sym],["H","H"]],products:[[h.sym],["H","H"]]}};if(m.sym==="N"&&!["Li","Mg","Ca","Sr","Ba","Al"].includes(h.sym))return{type:"常溫不直接化合",title:`氮氣（N₂）超安定，與${h.name}不易直接反應`,eqHtml:`${h.sym} + N<span class="chem-sub">2</span> → ✗ 不直接反應`,zhEq:`氮氣分子的參鍵（N≡N）非常牢固，一般條件下不與${h.name}化合！`,anim:"no_reaction",explain:"空氣中有 78% 都是氮氣，因為 N₂ 分子的鍵結極強、活性很低，除了鋰、鎂、鈣、鋁在高溫燃燒時能少量生成氮化物外，絕大多數金屬不會跟氮氣直接化合。",obs:"在氮氣環境中金屬安靜無變化，反而常利用氮氣當「保護氣體」防止金屬氧化！",life:"洋芋片充氮氣保鮮、電子廠充氮防焊點氧化，都是利用氮氣超安定的特性！",balance:{},micro:{reactants:[[h.sym],["N","N"]],products:[[h.sym],["N","N"]]}};if(m.sym==="C"){const G=h.sym==="Fe";return{type:G?"高溫冶金｜煉鋼合金":"常溫不直接化合",title:G?"鐵與少量碳高溫熔融製成「鋼」":`${h.name}與碳（C）常溫不直接化合`,eqHtml:G?'Fe + 少量 C <span class="cond-tag">高溫熔融</span>→ 鋼（鐵碳合金）':`${h.sym} + C → ✗ 常溫不直接化合`,zhEq:G?"高溫下把少量碳溶入鐵中可大幅提升硬度，製成建築與工具用的鋼鐵！":`碳的熔點極高且結構穩定，常溫下不會與${h.name}直接化合。`,anim:G?"alloy_mix":"no_reaction",explain:G?"純鐵其實質地偏軟，高溫煉鋼時加入約 0.03%～2% 的碳形成「鐵碳合金（鋼）」，就能變得無比堅固！":`碳原子之間以極強的共價鍵連結（如石墨、鑽石），常溫下不會與${h.name}直接反應。`,obs:G?"高溫熔爐中鐵水發出耀眼橘紅光，混入碳後冷卻成堅硬鋼材！":"燒杯中兩者靜置無明顯化學變化。",life:G?"高樓鋼筋、剪刀、菜刀、鐵軌全都是鐵與碳調配出的「鋼」喔！":"工業上製備碳化鈣（CaC₂，電石）需要超過 2000°C 的電弧爐才能進行。",balance:{},micro:{reactants:[[h.sym],["C"]],products:[[h.sym],["C"]]}}}const _=Math.abs(h.valence)||2,g=Math.abs(m.valence)||1,u=Ho(_,g),x=u/_,M=u/g,v=m.diatomic?2:1,P=Ho(v,M),C=P/M,T=P/v,A=C*x,S=`${m.sym}${nn(v)}`,b=`${h.sym}${nn(x)}${m.sym}${nn(M)}`,O=G=>G>1?String(G):"",z={1:"",2:"二",3:"三",4:"四",5:"五"},H=f(h)?`${z[M]||""}${m.name}化${z[x]||""}${h.name}`:`${m.name}化${h.name}`;let W="ionic_synth";h.radioactive?W="radioactive_glow":m.sym==="O"?W=h.cat==="alkali"||h.cat==="alkaline"?"mg_flash":"iron_rust":m.cat==="halogen"&&(W="salt_crystal");const $=[...Array(Math.min(x,3)).fill(h.sym),...Array(Math.min(M,4)).fill(m.sym)];return{type:f(h)?"智慧推導｜共價化合反應":"智慧推導｜離子化合反應",title:`${h.name}與${m.name}合成「${H}」`,eqHtml:`${O(A)}${h.sym} + ${O(T)}${S} → ${O(C)}${b}`,zhEq:`${h.name}（+${_} 價） ＋ ${m.name}（-${g} 價） → ${H}`,anim:W,colorInfo:{hex:"#f8fafc",text:`生成「${H}」固體／結晶`},explain:`【價數交叉法自動配平！】${h.name}常見化合價為 +${_}、${m.name}為 -${g}，為了讓總電性剛好為 0，必須用 ${x} 個 ${h.sym} 配 ${M} 個 ${m.sym} 組成「${H}」！`,obs:`${h.name}與${m.name}發生電子轉移並釋放能量，於 3D 燒杯中生成「${H}」結晶或氧化物！`,life:`命名口訣：「寫在後面的非金屬先唸，中間加『化』字」，所以叫做「${H}」！`,balance:{[h.sym]:[A,C*x],[m.sym]:[T*v,C*M]},micro:{reactants:[...Array(Math.min(A,4)).fill([h.sym]),...Array(Math.min(T,3)).fill(v===2?[m.sym,m.sym]:[m.sym])],products:Array(Math.min(C,3)).fill($)}}}if((c(r)||f(r))&&(c(l)||f(l))){let h="高溫熔融混合可製成更堅固抗鏽的「合金」！";const m=[r.sym,l.sym].sort().join("+");return m==="Cu+Zn"?h="銅＋鋅＝「黃銅」，常用來做樂器與裝飾品！":m==="Cu+Sn"?h="銅＋錫＝「青銅」，人類歷史上著名的青銅器時代材料！":m==="Cr+Fe"||m==="Fe+Ni"?h="鐵加上鉻或鎳就是「不鏽鋼」，超級防鏽！":m==="Al+Mg"&&(h="鋁＋鎂＝「鎂鋁合金」，又輕又硬！"),{type:"物理混合｜合金製作",title:`${r.name}與${l.name}可高溫熔成合金！`,eqHtml:`${r.sym} + ${l.sym} <span class="cond-tag">高溫熔融</span>→ ${r.name}${l.name}合金`,zhEq:"兩者不易形成離子鍵，但高溫熔融可均勻混合成合金材料！",anim:"alloy_mix",explain:`${r.name} 與 ${l.name} 不會進行一般離子化合，但高溫熔化攪拌冷卻後，原子彼此穿插可形成兼具兩者優點的「合金」。`,obs:"高溫坩堝中兩種熔融金屬發出橘紅炙光並均勻融合。",life:h,balance:{[r.sym]:[1,1],[l.sym]:[1,1]},micro:{reactants:[[r.sym],[r.sym],[l.sym],[l.sym]],products:[[r.sym,l.sym,r.sym,l.sym]]}}}if(d(r)&&d(l)){if(r.sym==="H"&&l.cat==="halogen"||l.sym==="H"&&r.cat==="halogen"){const m=r.cat==="halogen"?r:l,_=m.diatomic?2:1,g=_===2?1:2;return{type:"化合反應（共價鍵）",title:`氫氣與${m.name}合成${m.name}化氫`,eqHtml:`H<span class="chem-sub">2</span> + ${g>1?g:""}${m.sym}${nn(_)} → 2H${m.sym}`,zhEq:`氫氣 ＋ ${m.name} → ${m.name}化氫（溶於水呈酸性）`,anim:"gas_merge",explain:`氫與 7A 族鹵素「${m.name}」各共用 1 顆電子形成共價分子 H${m.sym}，溶於水形成氫${m.name}酸！`,obs:`反應生成無色刺激性氣體 H${m.sym}，遇空氣水氣產生白霧。`,life:"鹵素與氫的反應劇烈度依序遞減：F₂（暗處爆炸）> Cl₂（照光或點燃）> Br₂（加熱）> I₂（需持續加熱且可逆）！",balance:{H:[2,2],[m.sym]:[2,2]},micro:{reactants:[["H","H"],_===2?[m.sym,m.sym]:[m.sym],..._===1?[[m.sym]]:[]],products:[["H",m.sym],["H",m.sym]]}}}if([r.sym,l.sym].sort().join("+")==="C+S")return{type:"化合反應（高溫共價）",title:"碳與硫高溫合成二硫化碳",eqHtml:'C + 2S <span class="cond-tag">高溫</span>→ CS<span class="chem-sub">2</span>',zhEq:"碳 ＋ 硫 → 二硫化碳（易揮發液體）",anim:"sulfur_flame",explain:"高溫下 1 顆碳原子與 2 顆硫原子共用電子（結構類似 CO₂），形成直線形的二硫化碳（CS₂）分子！",obs:"高溫反應生成無色、具特殊氣味的易揮發液體二硫化碳。",life:"二硫化碳是很好的有機溶劑，常用來溶解硫磺、橡膠與製造人造絲。",balance:{C:[1,1],S:[2,2]},micro:{reactants:[["C"],["S"],["S"]],products:[["C","S","S"]]}};if(r.sym==="P"&&l.cat==="halogen"||l.sym==="P"&&r.cat==="halogen"){const m=r.cat==="halogen"?r:l,_=m.diatomic?2:1,g=_===2?2:1,u=3;return{type:"化合反應（共價分子）",title:`磷與${m.name}合成三${m.name}化磷`,eqHtml:`${g>1?g:""}P + ${u}${m.sym}${nn(_)} → ${g>1?g:""}P${m.sym}<span class="chem-sub">3</span>`,zhEq:`磷 ＋ ${m.name} → 三${m.name}化磷`,anim:"gas_merge",explain:`磷與適量${m.name}共用電子化合成三${m.name}化磷（P${m.sym}₃）；若${m.name}過量還會進一步生成五${m.name}化磷（P${m.sym}₅）！`,obs:"反應劇烈放熱並產生大量白煙霧。",life:"三氯化磷是重要的化工原料，用於製造農藥與阻燃劑。",balance:{P:[g,g],[m.sym]:[u*_,g*3]},micro:{reactants:[["P"],["P"],[m.sym,m.sym],[m.sym,m.sym],[m.sym,m.sym]],products:[["P",m.sym,m.sym,m.sym],["P",m.sym,m.sym,m.sym]]}}}return{type:"不直接化合",title:`${r.name}與${l.name}在一般條件下不直接化合`,eqHtml:`${r.sym}${nn(r.diatomic?2:1)} + ${l.sym}${nn(l.diatomic?2:1)} → ✗ 不直接化合`,zhEq:`${r.name}與${l.name}無法像金屬配非金屬一樣直接混合化合！`,anim:"no_reaction",explain:`並不是任意兩種非金屬都能直接混合化合！${r.name}與${l.name}的分子鍵結都很強或缺乏直接反應路徑，在一般實驗室中不會直接生成穩定化合物。`,obs:"兩種非金屬混合後靜置無明顯反應。",life:"常見真實的非金屬化合反應包括：H₂+O₂→H₂O、C+O₂→CO₂、S+O₂→SO₂、4P+5O₂→2P₂O₅、H₂+Cl₂→2HCl、N₂+3H₂⇌2NH₃！",balance:{},micro:{reactants:[r.diatomic?[r.sym,r.sym]:[r.sym],l.diatomic?[l.sym,l.sym]:[l.sym]],products:[r.diatomic?[r.sym,r.sym]:[r.sym],l.diatomic?[l.sym,l.sym]:[l.sym]]}}}}return{type:"常溫不易反應",title:`${a.name} 與 ${o.name} 常溫下無明顯反應`,eqHtml:`${a.formula} + ${o.formula} → 無明顯化學變化`,zhEq:"這兩種物質在一般室溫常壓下不會直接反應！",anim:"no_reaction",explain:`${a.name} 與 ${o.name} 在室溫常壓下結構穩定，缺乏足夠反應驅動力，碰撞後只會彈開。`,obs:"燒杯裡靜悄悄的，沒有火焰、氣泡或沉澱。",life:"試試「金屬＋非金屬」或「酸＋鹼／碳酸鹽」來觸發 3D 寫實動畫吧！",balance:{},micro:{reactants:[[a.id],[o.id]],products:[[a.id],[o.id]]}}}/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const to="170",Ii={ROTATE:0,DOLLY:1,PAN:2},Oi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},lh=0,Fo=1,ch=2,Ql=1,tc=2,_n=3,bn=0,Ae=1,Ue=2,Bn=0,ii=1,Jn=2,Bo=3,zo=4,hh=5,Qn=100,uh=101,dh=102,fh=103,ph=104,mh=200,gh=201,_h=202,xh=203,or=204,lr=205,vh=206,Mh=207,yh=208,bh=209,Sh=210,Eh=211,Ch=212,Th=213,wh=214,cr=0,hr=1,ur=2,Bi=3,dr=4,fr=5,pr=6,mr=7,ec=0,Ah=1,Rh=2,zn=0,Ph=1,Oh=2,Lh=3,eo=4,Nh=5,Ih=6,Dh=7,nc=300,zi=301,Gi=302,gr=303,_r=304,ma=306,us=1e3,ei=1001,xr=1002,Qe=1003,Uh=1004,bs=1005,on=1006,ya=1007,ni=1008,Sn=1009,ic=1010,sc=1011,ds=1012,no=1013,ai=1014,xn=1015,fs=1016,io=1017,so=1018,ki=1020,ac=35902,rc=1021,oc=1022,Je=1023,lc=1024,cc=1025,Di=1026,Vi=1027,hc=1028,ao=1029,uc=1030,ro=1031,oo=1033,js=33776,Ks=33777,Js=33778,Qs=33779,vr=35840,Mr=35841,yr=35842,br=35843,Sr=36196,Er=37492,Cr=37496,Tr=37808,wr=37809,Ar=37810,Rr=37811,Pr=37812,Or=37813,Lr=37814,Nr=37815,Ir=37816,Dr=37817,Ur=37818,Hr=37819,Fr=37820,Br=37821,ta=36492,zr=36494,Gr=36495,dc=36283,kr=36284,Vr=36285,Wr=36286,Hh=3200,Fh=3201,fc=0,Bh=1,Hn="",Ge="srgb",qi="srgb-linear",ga="linear",Zt="srgb",ui=7680,Go=519,zh=512,Gh=513,kh=514,pc=515,Vh=516,Wh=517,qh=518,Xh=519,qr=35044,ko="300 es",vn=2e3,oa=2001;class li{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const a=s.indexOf(e);a!==-1&&s.splice(a,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const n=this._listeners[t.type];if(n!==void 0){t.target=this;const s=n.slice(0);for(let a=0,o=s.length;a<o;a++)s[a].call(this,t);t.target=null}}}const Se=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ea=Math.PI/180,Xr=180/Math.PI;function Gn(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Se[i&255]+Se[i>>8&255]+Se[i>>16&255]+Se[i>>24&255]+"-"+Se[t&255]+Se[t>>8&255]+"-"+Se[t>>16&15|64]+Se[t>>24&255]+"-"+Se[e&63|128]+Se[e>>8&255]+"-"+Se[e>>16&255]+Se[e>>24&255]+Se[n&255]+Se[n>>8&255]+Se[n>>16&255]+Se[n>>24&255]).toLowerCase()}function fe(i,t,e){return Math.max(t,Math.min(e,i))}function $h(i,t){return(i%t+t)%t}function ba(i,t,e){return(1-e)*i+e*t}function an(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jt(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}const Yh={DEG2RAD:ea};class J{constructor(t=0,e=0){J.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const n=Math.cos(e),s=Math.sin(e),a=this.x-t.x,o=this.y-t.y;return this.x=a*n-o*s+t.x,this.y=a*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Nt{constructor(t,e,n,s,a,o,r,l,c){Nt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c)}set(t,e,n,s,a,o,r,l,c){const f=this.elements;return f[0]=t,f[1]=s,f[2]=r,f[3]=e,f[4]=a,f[5]=l,f[6]=n,f[7]=o,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[3],l=n[6],c=n[1],f=n[4],d=n[7],p=n[2],h=n[5],m=n[8],_=s[0],g=s[3],u=s[6],x=s[1],M=s[4],v=s[7],P=s[2],C=s[5],T=s[8];return a[0]=o*_+r*x+l*P,a[3]=o*g+r*M+l*C,a[6]=o*u+r*v+l*T,a[1]=c*_+f*x+d*P,a[4]=c*g+f*M+d*C,a[7]=c*u+f*v+d*T,a[2]=p*_+h*x+m*P,a[5]=p*g+h*M+m*C,a[8]=p*u+h*v+m*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],f=t[8];return e*o*f-e*r*c-n*a*f+n*r*l+s*a*c-s*o*l}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],f=t[8],d=f*o-r*c,p=r*l-f*a,h=c*a-o*l,m=e*d+n*p+s*h;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return t[0]=d*_,t[1]=(s*c-f*n)*_,t[2]=(r*n-s*o)*_,t[3]=p*_,t[4]=(f*e-s*l)*_,t[5]=(s*a-r*e)*_,t[6]=h*_,t[7]=(n*l-c*e)*_,t[8]=(o*e-n*a)*_,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,a,o,r){const l=Math.cos(a),c=Math.sin(a);return this.set(n*l,n*c,-n*(l*o+c*r)+o+t,-s*c,s*l,-s*(-c*o+l*r)+r+e,0,0,1),this}scale(t,e){return this.premultiply(Sa.makeScale(t,e)),this}rotate(t){return this.premultiply(Sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Sa=new Nt;function mc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function la(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zh(){const i=la("canvas");return i.style.display="block",i}const Vo={};function is(i){i in Vo||(Vo[i]=!0,console.warn(i))}function jh(i,t,e){return new Promise(function(n,s){function a(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:n()}}setTimeout(a,e)})}function Kh(i){const t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Jh(i){const t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const Wt={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Zt&&(i.r=Mn(i.r),i.g=Mn(i.g),i.b=Mn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Zt&&(i.r=Ui(i.r),i.g=Ui(i.g),i.b=Ui(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Hn?ga:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Mn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ui(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}const Wo=[.64,.33,.3,.6,.15,.06],qo=[.2126,.7152,.0722],Xo=[.3127,.329],$o=new Nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Yo=new Nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Wt.define({[qi]:{primaries:Wo,whitePoint:Xo,transfer:ga,toXYZ:$o,fromXYZ:Yo,luminanceCoefficients:qo,workingColorSpaceConfig:{unpackColorSpace:Ge},outputColorSpaceConfig:{drawingBufferColorSpace:Ge}},[Ge]:{primaries:Wo,whitePoint:Xo,transfer:Zt,toXYZ:$o,fromXYZ:Yo,luminanceCoefficients:qo,outputColorSpaceConfig:{drawingBufferColorSpace:Ge}}});let di;class Qh{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=la("canvas")),di.width=t.width,di.height=t.height;const n=di.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=la("canvas");e.width=t.width,e.height=t.height;const n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);const s=n.getImageData(0,0,t.width,t.height),a=s.data;for(let o=0;o<a.length;o++)a[o]=Mn(a[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Mn(e[n]/255)*255):e[n]=Mn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let tu=0;class gc{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=Gn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let a;if(Array.isArray(s)){a=[];for(let o=0,r=s.length;o<r;o++)s[o].isDataTexture?a.push(Ea(s[o].image)):a.push(Ea(s[o]))}else a=Ea(s);n.url=a}return e||(t.images[this.uuid]=n),n}}function Ea(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Qh.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let eu=0;class Re extends li{constructor(t=Re.DEFAULT_IMAGE,e=Re.DEFAULT_MAPPING,n=ei,s=ei,a=on,o=ni,r=Je,l=Sn,c=Re.DEFAULT_ANISOTROPY,f=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=Gn(),this.name="",this.source=new gc(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=a,this.minFilter=o,this.anisotropy=c,this.format=r,this.internalFormat=null,this.type=l,this.offset=new J(0,0),this.repeat=new J(1,1),this.center=new J(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==nc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case us:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case xr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case us:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case xr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=nc;Re.DEFAULT_ANISOTROPY=1;class Jt{constructor(t=0,e=0,n=0,s=1){Jt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*a,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*a,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*a,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,a;const l=t.elements,c=l[0],f=l[4],d=l[8],p=l[1],h=l[5],m=l[9],_=l[2],g=l[6],u=l[10];if(Math.abs(f-p)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(f+p)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+h+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const M=(c+1)/2,v=(h+1)/2,P=(u+1)/2,C=(f+p)/4,T=(d+_)/4,A=(m+g)/4;return M>v&&M>P?M<.01?(n=0,s=.707106781,a=.707106781):(n=Math.sqrt(M),s=C/n,a=T/n):v>P?v<.01?(n=.707106781,s=0,a=.707106781):(s=Math.sqrt(v),n=C/s,a=A/s):P<.01?(n=.707106781,s=.707106781,a=0):(a=Math.sqrt(P),n=T/a,s=A/a),this.set(n,s,a,e),this}let x=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(p-f)*(p-f));return Math.abs(x)<.001&&(x=1),this.x=(g-m)/x,this.y=(d-_)/x,this.z=(p-f)/x,this.w=Math.acos((c+h+u-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class nu extends li{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Jt(0,0,t,e),this.scissorTest=!1,this.viewport=new Jt(0,0,t,e);const s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);const a=new Re(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);a.flipY=!1,a.generateMipmaps=n.generateMipmaps,a.internalFormat=n.internalFormat,this.textures=[];const o=n.count;for(let r=0;r<o;r++)this.textures[r]=a.clone(),this.textures[r].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,a=this.textures.length;s<a;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new gc(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ri extends nu{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}}class _c extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class iu extends Re{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Qe,this.minFilter=Qe,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class oi{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,a,o,r){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3];const p=a[o+0],h=a[o+1],m=a[o+2],_=a[o+3];if(r===0){t[e+0]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d;return}if(r===1){t[e+0]=p,t[e+1]=h,t[e+2]=m,t[e+3]=_;return}if(d!==_||l!==p||c!==h||f!==m){let g=1-r;const u=l*p+c*h+f*m+d*_,x=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){const P=Math.sqrt(M),C=Math.atan2(P,u*x);g=Math.sin(g*C)/P,r=Math.sin(r*C)/P}const v=r*x;if(l=l*g+p*v,c=c*g+h*v,f=f*g+m*v,d=d*g+_*v,g===1-r){const P=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=P,c*=P,f*=P,d*=P}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,a,o){const r=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=a[o],p=a[o+1],h=a[o+2],m=a[o+3];return t[e]=r*m+f*d+l*h-c*p,t[e+1]=l*m+f*p+c*d-r*h,t[e+2]=c*m+f*h+r*p-l*d,t[e+3]=f*m-r*d-l*p-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const n=t._x,s=t._y,a=t._z,o=t._order,r=Math.cos,l=Math.sin,c=r(n/2),f=r(s/2),d=r(a/2),p=l(n/2),h=l(s/2),m=l(a/2);switch(o){case"XYZ":this._x=p*f*d+c*h*m,this._y=c*h*d-p*f*m,this._z=c*f*m+p*h*d,this._w=c*f*d-p*h*m;break;case"YXZ":this._x=p*f*d+c*h*m,this._y=c*h*d-p*f*m,this._z=c*f*m-p*h*d,this._w=c*f*d+p*h*m;break;case"ZXY":this._x=p*f*d-c*h*m,this._y=c*h*d+p*f*m,this._z=c*f*m+p*h*d,this._w=c*f*d-p*h*m;break;case"ZYX":this._x=p*f*d-c*h*m,this._y=c*h*d+p*f*m,this._z=c*f*m-p*h*d,this._w=c*f*d+p*h*m;break;case"YZX":this._x=p*f*d+c*h*m,this._y=c*h*d+p*f*m,this._z=c*f*m-p*h*d,this._w=c*f*d-p*h*m;break;case"XZY":this._x=p*f*d-c*h*m,this._y=c*h*d-p*f*m,this._z=c*f*m+p*h*d,this._w=c*f*d+p*h*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,n=e[0],s=e[4],a=e[8],o=e[1],r=e[5],l=e[9],c=e[2],f=e[6],d=e[10],p=n+r+d;if(p>0){const h=.5/Math.sqrt(p+1);this._w=.25/h,this._x=(f-l)*h,this._y=(a-c)*h,this._z=(o-s)*h}else if(n>r&&n>d){const h=2*Math.sqrt(1+n-r-d);this._w=(f-l)/h,this._x=.25*h,this._y=(s+o)/h,this._z=(a+c)/h}else if(r>d){const h=2*Math.sqrt(1+r-n-d);this._w=(a-c)/h,this._x=(s+o)/h,this._y=.25*h,this._z=(l+f)/h}else{const h=2*Math.sqrt(1+d-n-r);this._w=(o-s)/h,this._x=(a+c)/h,this._y=(l+f)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(fe(this.dot(t),-1,1)))}rotateTowards(t,e){const n=this.angleTo(t);if(n===0)return this;const s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const n=t._x,s=t._y,a=t._z,o=t._w,r=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+o*r+s*c-a*l,this._y=s*f+o*l+a*r-n*c,this._z=a*f+o*c+n*l-s*r,this._w=o*f-n*r-s*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const n=this._x,s=this._y,a=this._z,o=this._w;let r=o*t._w+n*t._x+s*t._y+a*t._z;if(r<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,r=-r):this.copy(t),r>=1)return this._w=o,this._x=n,this._y=s,this._z=a,this;const l=1-r*r;if(l<=Number.EPSILON){const h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*s+e*this._y,this._z=h*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),f=Math.atan2(c,r),d=Math.sin((1-e)*f)/c,p=Math.sin(e*f)/c;return this._w=o*d+this._w*p,this._x=n*d+this._x*p,this._y=s*d+this._y*p,this._z=a*d+this._z*p,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),a=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,n=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Zo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Zo.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[3]*n+a[6]*s,this.y=a[1]*e+a[4]*n+a[7]*s,this.z=a[2]*e+a[5]*n+a[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,n=this.y,s=this.z,a=t.elements,o=1/(a[3]*e+a[7]*n+a[11]*s+a[15]);return this.x=(a[0]*e+a[4]*n+a[8]*s+a[12])*o,this.y=(a[1]*e+a[5]*n+a[9]*s+a[13])*o,this.z=(a[2]*e+a[6]*n+a[10]*s+a[14])*o,this}applyQuaternion(t){const e=this.x,n=this.y,s=this.z,a=t.x,o=t.y,r=t.z,l=t.w,c=2*(o*s-r*n),f=2*(r*e-a*s),d=2*(a*n-o*e);return this.x=e+l*c+o*d-r*f,this.y=n+l*f+r*c-a*d,this.z=s+l*d+a*f-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,n=this.y,s=this.z,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s,this.y=a[1]*e+a[5]*n+a[9]*s,this.z=a[2]*e+a[6]*n+a[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const n=t.x,s=t.y,a=t.z,o=e.x,r=e.y,l=e.z;return this.x=s*l-a*r,this.y=a*o-n*l,this.z=n*r-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ca.copy(this).projectOnVector(t),this.sub(Ca)}reflect(t){return this.sub(Ca.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const n=this.dot(t)/e;return Math.acos(fe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){const s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ca=new R,Zo=new oi;class ps{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const n=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const n=t.geometry;if(n!==void 0){const a=n.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let o=0,r=a.count;o<r;o++)t.isMesh===!0?t.getVertexPosition(o,Xe):Xe.fromBufferAttribute(a,o),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ss.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ss.copy(n.boundingBox)),Ss.applyMatrix4(t.matrixWorld),this.union(Ss)}const s=t.children;for(let a=0,o=s.length;a<o;a++)this.expandByObject(s[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Zi),Es.subVectors(this.max,Zi),fi.subVectors(t.a,Zi),pi.subVectors(t.b,Zi),mi.subVectors(t.c,Zi),Rn.subVectors(pi,fi),Pn.subVectors(mi,pi),qn.subVectors(fi,mi);let e=[0,-Rn.z,Rn.y,0,-Pn.z,Pn.y,0,-qn.z,qn.y,Rn.z,0,-Rn.x,Pn.z,0,-Pn.x,qn.z,0,-qn.x,-Rn.y,Rn.x,0,-Pn.y,Pn.x,0,-qn.y,qn.x,0];return!Ta(e,fi,pi,mi,Es)||(e=[1,0,0,0,1,0,0,0,1],!Ta(e,fi,pi,mi,Es))?!1:(Cs.crossVectors(Rn,Pn),e=[Cs.x,Cs.y,Cs.z],Ta(e,fi,pi,mi,Es))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(dn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),dn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),dn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),dn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),dn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),dn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),dn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),dn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(dn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const dn=[new R,new R,new R,new R,new R,new R,new R,new R],Xe=new R,Ss=new ps,fi=new R,pi=new R,mi=new R,Rn=new R,Pn=new R,qn=new R,Zi=new R,Es=new R,Cs=new R,Xn=new R;function Ta(i,t,e,n,s){for(let a=0,o=i.length-3;a<=o;a+=3){Xn.fromArray(i,a);const r=s.x*Math.abs(Xn.x)+s.y*Math.abs(Xn.y)+s.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),f=n.dot(Xn);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>r)return!1}return!0}const su=new ps,ji=new R,wa=new R;class _a{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const n=this.center;e!==void 0?n.copy(e):su.setFromPoints(t).getCenter(n);let s=0;for(let a=0,o=t.length;a<o;a++)s=Math.max(s,n.distanceToSquared(t[a]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);const e=ji.lengthSq();if(e>this.radius*this.radius){const n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ji,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(wa)),this.expandByPoint(ji.copy(t.center).sub(wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const fn=new R,Aa=new R,Ts=new R,On=new R,Ra=new R,ws=new R,Pa=new R;class lo{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,fn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=fn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(fn.copy(this.origin).addScaledVector(this.direction,e),fn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Aa.copy(t).add(e).multiplyScalar(.5),Ts.copy(e).sub(t).normalize(),On.copy(this.origin).sub(Aa);const a=t.distanceTo(e)*.5,o=-this.direction.dot(Ts),r=On.dot(this.direction),l=-On.dot(Ts),c=On.lengthSq(),f=Math.abs(1-o*o);let d,p,h,m;if(f>0)if(d=o*l-r,p=o*r-l,m=a*f,d>=0)if(p>=-m)if(p<=m){const _=1/f;d*=_,p*=_,h=d*(d+o*p+2*r)+p*(o*d+p+2*l)+c}else p=a,d=Math.max(0,-(o*p+r)),h=-d*d+p*(p+2*l)+c;else p=-a,d=Math.max(0,-(o*p+r)),h=-d*d+p*(p+2*l)+c;else p<=-m?(d=Math.max(0,-(-o*a+r)),p=d>0?-a:Math.min(Math.max(-a,-l),a),h=-d*d+p*(p+2*l)+c):p<=m?(d=0,p=Math.min(Math.max(-a,-l),a),h=p*(p+2*l)+c):(d=Math.max(0,-(o*a+r)),p=d>0?a:Math.min(Math.max(-a,-l),a),h=-d*d+p*(p+2*l)+c);else p=o>0?-a:a,d=Math.max(0,-(o*p+r)),h=-d*d+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Aa).addScaledVector(Ts,p),h}intersectSphere(t,e){fn.subVectors(t.center,this.origin);const n=fn.dot(this.direction),s=fn.dot(fn)-n*n,a=t.radius*t.radius;if(s>a)return null;const o=Math.sqrt(a-s),r=n-o,l=n+o;return l<0?null:r<0?this.at(l,e):this.at(r,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){const n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,a,o,r,l;const c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,p=this.origin;return c>=0?(n=(t.min.x-p.x)*c,s=(t.max.x-p.x)*c):(n=(t.max.x-p.x)*c,s=(t.min.x-p.x)*c),f>=0?(a=(t.min.y-p.y)*f,o=(t.max.y-p.y)*f):(a=(t.max.y-p.y)*f,o=(t.min.y-p.y)*f),n>o||a>s||((a>n||isNaN(n))&&(n=a),(o<s||isNaN(s))&&(s=o),d>=0?(r=(t.min.z-p.z)*d,l=(t.max.z-p.z)*d):(r=(t.max.z-p.z)*d,l=(t.min.z-p.z)*d),n>l||r>s)||((r>n||n!==n)&&(n=r),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,fn)!==null}intersectTriangle(t,e,n,s,a){Ra.subVectors(e,t),ws.subVectors(n,t),Pa.crossVectors(Ra,ws);let o=this.direction.dot(Pa),r;if(o>0){if(s)return null;r=1}else if(o<0)r=-1,o=-o;else return null;On.subVectors(this.origin,t);const l=r*this.direction.dot(ws.crossVectors(On,ws));if(l<0)return null;const c=r*this.direction.dot(Ra.cross(On));if(c<0||l+c>o)return null;const f=-r*On.dot(Pa);return f<0?null:this.at(f/o,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ie{constructor(t,e,n,s,a,o,r,l,c,f,d,p,h,m,_,g){ie.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,a,o,r,l,c,f,d,p,h,m,_,g)}set(t,e,n,s,a,o,r,l,c,f,d,p,h,m,_,g){const u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=a,u[5]=o,u[9]=r,u[13]=l,u[2]=c,u[6]=f,u[10]=d,u[14]=p,u[3]=h,u[7]=m,u[11]=_,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ie().fromArray(this.elements)}copy(t){const e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){const e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,n=t.elements,s=1/gi.setFromMatrixColumn(t,0).length(),a=1/gi.setFromMatrixColumn(t,1).length(),o=1/gi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*a,e[5]=n[5]*a,e[6]=n[6]*a,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,n=t.x,s=t.y,a=t.z,o=Math.cos(n),r=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(a),d=Math.sin(a);if(t.order==="XYZ"){const p=o*f,h=o*d,m=r*f,_=r*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=h+m*c,e[5]=p-_*c,e[9]=-r*l,e[2]=_-p*c,e[6]=m+h*c,e[10]=o*l}else if(t.order==="YXZ"){const p=l*f,h=l*d,m=c*f,_=c*d;e[0]=p+_*r,e[4]=m*r-h,e[8]=o*c,e[1]=o*d,e[5]=o*f,e[9]=-r,e[2]=h*r-m,e[6]=_+p*r,e[10]=o*l}else if(t.order==="ZXY"){const p=l*f,h=l*d,m=c*f,_=c*d;e[0]=p-_*r,e[4]=-o*d,e[8]=m+h*r,e[1]=h+m*r,e[5]=o*f,e[9]=_-p*r,e[2]=-o*c,e[6]=r,e[10]=o*l}else if(t.order==="ZYX"){const p=o*f,h=o*d,m=r*f,_=r*d;e[0]=l*f,e[4]=m*c-h,e[8]=p*c+_,e[1]=l*d,e[5]=_*c+p,e[9]=h*c-m,e[2]=-c,e[6]=r*l,e[10]=o*l}else if(t.order==="YZX"){const p=o*l,h=o*c,m=r*l,_=r*c;e[0]=l*f,e[4]=_-p*d,e[8]=m*d+h,e[1]=d,e[5]=o*f,e[9]=-r*f,e[2]=-c*f,e[6]=h*d+m,e[10]=p-_*d}else if(t.order==="XZY"){const p=o*l,h=o*c,m=r*l,_=r*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=p*d+_,e[5]=o*f,e[9]=h*d-m,e[2]=m*d-h,e[6]=r*f,e[10]=_*d+p}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(au,t,ru)}lookAt(t,e,n){const s=this.elements;return Ie.subVectors(t,e),Ie.lengthSq()===0&&(Ie.z=1),Ie.normalize(),Ln.crossVectors(n,Ie),Ln.lengthSq()===0&&(Math.abs(n.z)===1?Ie.x+=1e-4:Ie.z+=1e-4,Ie.normalize(),Ln.crossVectors(n,Ie)),Ln.normalize(),As.crossVectors(Ie,Ln),s[0]=Ln.x,s[4]=As.x,s[8]=Ie.x,s[1]=Ln.y,s[5]=As.y,s[9]=Ie.y,s[2]=Ln.z,s[6]=As.z,s[10]=Ie.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const n=t.elements,s=e.elements,a=this.elements,o=n[0],r=n[4],l=n[8],c=n[12],f=n[1],d=n[5],p=n[9],h=n[13],m=n[2],_=n[6],g=n[10],u=n[14],x=n[3],M=n[7],v=n[11],P=n[15],C=s[0],T=s[4],A=s[8],S=s[12],b=s[1],O=s[5],z=s[9],H=s[13],W=s[2],$=s[6],G=s[10],K=s[14],V=s[3],at=s[7],dt=s[11],St=s[15];return a[0]=o*C+r*b+l*W+c*V,a[4]=o*T+r*O+l*$+c*at,a[8]=o*A+r*z+l*G+c*dt,a[12]=o*S+r*H+l*K+c*St,a[1]=f*C+d*b+p*W+h*V,a[5]=f*T+d*O+p*$+h*at,a[9]=f*A+d*z+p*G+h*dt,a[13]=f*S+d*H+p*K+h*St,a[2]=m*C+_*b+g*W+u*V,a[6]=m*T+_*O+g*$+u*at,a[10]=m*A+_*z+g*G+u*dt,a[14]=m*S+_*H+g*K+u*St,a[3]=x*C+M*b+v*W+P*V,a[7]=x*T+M*O+v*$+P*at,a[11]=x*A+M*z+v*G+P*dt,a[15]=x*S+M*H+v*K+P*St,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],n=t[4],s=t[8],a=t[12],o=t[1],r=t[5],l=t[9],c=t[13],f=t[2],d=t[6],p=t[10],h=t[14],m=t[3],_=t[7],g=t[11],u=t[15];return m*(+a*l*d-s*c*d-a*r*p+n*c*p+s*r*h-n*l*h)+_*(+e*l*h-e*c*p+a*o*p-s*o*h+s*c*f-a*l*f)+g*(+e*c*d-e*r*h-a*o*d+n*o*h+a*r*f-n*c*f)+u*(-s*r*f-e*l*d+e*r*p+s*o*d-n*o*p+n*l*f)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){const t=this.elements,e=t[0],n=t[1],s=t[2],a=t[3],o=t[4],r=t[5],l=t[6],c=t[7],f=t[8],d=t[9],p=t[10],h=t[11],m=t[12],_=t[13],g=t[14],u=t[15],x=d*g*c-_*p*c+_*l*h-r*g*h-d*l*u+r*p*u,M=m*p*c-f*g*c-m*l*h+o*g*h+f*l*u-o*p*u,v=f*_*c-m*d*c+m*r*h-o*_*h-f*r*u+o*d*u,P=m*d*l-f*_*l-m*r*p+o*_*p+f*r*g-o*d*g,C=e*x+n*M+s*v+a*P;if(C===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/C;return t[0]=x*T,t[1]=(_*p*a-d*g*a-_*s*h+n*g*h+d*s*u-n*p*u)*T,t[2]=(r*g*a-_*l*a+_*s*c-n*g*c-r*s*u+n*l*u)*T,t[3]=(d*l*a-r*p*a-d*s*c+n*p*c+r*s*h-n*l*h)*T,t[4]=M*T,t[5]=(f*g*a-m*p*a+m*s*h-e*g*h-f*s*u+e*p*u)*T,t[6]=(m*l*a-o*g*a-m*s*c+e*g*c+o*s*u-e*l*u)*T,t[7]=(o*p*a-f*l*a+f*s*c-e*p*c-o*s*h+e*l*h)*T,t[8]=v*T,t[9]=(m*d*a-f*_*a-m*n*h+e*_*h+f*n*u-e*d*u)*T,t[10]=(o*_*a-m*r*a+m*n*c-e*_*c-o*n*u+e*r*u)*T,t[11]=(f*r*a-o*d*a-f*n*c+e*d*c+o*n*h-e*r*h)*T,t[12]=P*T,t[13]=(f*_*s-m*d*s+m*n*p-e*_*p-f*n*g+e*d*g)*T,t[14]=(m*r*s-o*_*s-m*n*l+e*_*l+o*n*g-e*r*g)*T,t[15]=(o*d*s-f*r*s+f*n*l-e*d*l-o*n*p+e*r*p)*T,this}scale(t){const e=this.elements,n=t.x,s=t.y,a=t.z;return e[0]*=n,e[4]*=s,e[8]*=a,e[1]*=n,e[5]*=s,e[9]*=a,e[2]*=n,e[6]*=s,e[10]*=a,e[3]*=n,e[7]*=s,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const n=Math.cos(e),s=Math.sin(e),a=1-n,o=t.x,r=t.y,l=t.z,c=a*o,f=a*r;return this.set(c*o+n,c*r-s*l,c*l+s*r,0,c*r+s*l,f*r+n,f*l-s*o,0,c*l-s*r,f*l+s*o,a*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,a,o){return this.set(1,n,a,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){const s=this.elements,a=e._x,o=e._y,r=e._z,l=e._w,c=a+a,f=o+o,d=r+r,p=a*c,h=a*f,m=a*d,_=o*f,g=o*d,u=r*d,x=l*c,M=l*f,v=l*d,P=n.x,C=n.y,T=n.z;return s[0]=(1-(_+u))*P,s[1]=(h+v)*P,s[2]=(m-M)*P,s[3]=0,s[4]=(h-v)*C,s[5]=(1-(p+u))*C,s[6]=(g+x)*C,s[7]=0,s[8]=(m+M)*T,s[9]=(g-x)*T,s[10]=(1-(p+_))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){const s=this.elements;let a=gi.set(s[0],s[1],s[2]).length();const o=gi.set(s[4],s[5],s[6]).length(),r=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(a=-a),t.x=s[12],t.y=s[13],t.z=s[14],$e.copy(this);const c=1/a,f=1/o,d=1/r;return $e.elements[0]*=c,$e.elements[1]*=c,$e.elements[2]*=c,$e.elements[4]*=f,$e.elements[5]*=f,$e.elements[6]*=f,$e.elements[8]*=d,$e.elements[9]*=d,$e.elements[10]*=d,e.setFromRotationMatrix($e),n.x=a,n.y=o,n.z=r,this}makePerspective(t,e,n,s,a,o,r=vn){const l=this.elements,c=2*a/(e-t),f=2*a/(n-s),d=(e+t)/(e-t),p=(n+s)/(n-s);let h,m;if(r===vn)h=-(o+a)/(o-a),m=-2*o*a/(o-a);else if(r===oa)h=-o/(o-a),m=-o*a/(o-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+r);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=f,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=h,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,a,o,r=vn){const l=this.elements,c=1/(e-t),f=1/(n-s),d=1/(o-a),p=(e+t)*c,h=(n+s)*f;let m,_;if(r===vn)m=(o+a)*d,_=-2*d;else if(r===oa)m=a*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+r);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-p,l[1]=0,l[5]=2*f,l[9]=0,l[13]=-h,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){const n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}}const gi=new R,$e=new ie,au=new R(0,0,0),ru=new R(1,1,1),Ln=new R,As=new R,Ie=new R,jo=new ie,Ko=new oi;class cn{constructor(t=0,e=0,n=0,s=cn.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){const s=t.elements,a=s[0],o=s[4],r=s[8],l=s[1],c=s[5],f=s[9],d=s[2],p=s[6],h=s[10];switch(e){case"XYZ":this._y=Math.asin(fe(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(-f,h),this._z=Math.atan2(-o,a)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-fe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(r,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,a),this._z=0);break;case"ZXY":this._x=Math.asin(fe(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-d,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-fe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(p,h),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(fe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,a)):(this._x=0,this._y=Math.atan2(r,h));break;case"XZY":this._z=Math.asin(-fe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(r,a)):(this._x=Math.atan2(-f,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return jo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ko.setFromEuler(this),this.setFromQuaternion(Ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}cn.DEFAULT_ORDER="XYZ";class xc{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let ou=0;const Jo=new R,_i=new oi,pn=new ie,Rs=new R,Ki=new R,lu=new R,cu=new oi,Qo=new R(1,0,0),tl=new R(0,1,0),el=new R(0,0,1),nl={type:"added"},hu={type:"removed"},xi={type:"childadded",child:null},Oa={type:"childremoved",child:null};class ve extends li{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ou++}),this.uuid=Gn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ve.DEFAULT_UP.clone();const t=new R,e=new cn,n=new oi,s=new R(1,1,1);function a(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(a),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Nt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=ve.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.multiply(_i),this}rotateOnWorldAxis(t,e){return _i.setFromAxisAngle(t,e),this.quaternion.premultiply(_i),this}rotateX(t){return this.rotateOnAxis(Qo,t)}rotateY(t){return this.rotateOnAxis(tl,t)}rotateZ(t){return this.rotateOnAxis(el,t)}translateOnAxis(t,e){return Jo.copy(t).applyQuaternion(this.quaternion),this.position.add(Jo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Qo,t)}translateY(t){return this.translateOnAxis(tl,t)}translateZ(t){return this.translateOnAxis(el,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(pn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Rs.copy(t):Rs.set(t,e,n);const s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pn.lookAt(Ki,Rs,this.up):pn.lookAt(Rs,Ki,this.up),this.quaternion.setFromRotationMatrix(pn),s&&(pn.extractRotation(s.matrixWorld),_i.setFromRotationMatrix(pn),this.quaternion.premultiply(_i.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(nl),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hu),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),pn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),pn.multiply(t.parent.matrixWorld)),t.applyMatrix4(pn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(nl),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){const o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,lu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,cu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){const n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(r=>({boxInitialized:r.boxInitialized,boxMin:r.box.min.toArray(),boxMax:r.box.max.toArray(),sphereInitialized:r.sphereInitialized,sphereRadius:r.sphere.radius,sphereCenter:r.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function a(r,l){return r[l.uuid]===void 0&&(r[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=a(t.geometries,this.geometry);const r=this.geometry.parameters;if(r!==void 0&&r.shapes!==void 0){const l=r.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){const d=l[c];a(t.shapes,d)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const r=[];for(let l=0,c=this.material.length;l<c;l++)r.push(a(t.materials,this.material[l]));s.material=r}else s.material=a(t.materials,this.material);if(this.children.length>0){s.children=[];for(let r=0;r<this.children.length;r++)s.children.push(this.children[r].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let r=0;r<this.animations.length;r++){const l=this.animations[r];s.animations.push(a(t.animations,l))}}if(e){const r=o(t.geometries),l=o(t.materials),c=o(t.textures),f=o(t.images),d=o(t.shapes),p=o(t.skeletons),h=o(t.animations),m=o(t.nodes);r.length>0&&(n.geometries=r),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),p.length>0&&(n.skeletons=p),h.length>0&&(n.animations=h),m.length>0&&(n.nodes=m)}return n.object=s,n;function o(r){const l=[];for(const c in r){const f=r[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){const s=t.children[n];this.add(s.clone())}return this}}ve.DEFAULT_UP=new R(0,1,0);ve.DEFAULT_MATRIX_AUTO_UPDATE=!0;ve.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ye=new R,mn=new R,La=new R,gn=new R,vi=new R,Mi=new R,il=new R,Na=new R,Ia=new R,Da=new R,Ua=new Jt,Ha=new Jt,Fa=new Jt;class ke{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Ye.subVectors(t,e),s.cross(Ye);const a=s.lengthSq();return a>0?s.multiplyScalar(1/Math.sqrt(a)):s.set(0,0,0)}static getBarycoord(t,e,n,s,a){Ye.subVectors(s,e),mn.subVectors(n,e),La.subVectors(t,e);const o=Ye.dot(Ye),r=Ye.dot(mn),l=Ye.dot(La),c=mn.dot(mn),f=mn.dot(La),d=o*c-r*r;if(d===0)return a.set(0,0,0),null;const p=1/d,h=(c*l-r*f)*p,m=(o*f-r*l)*p;return a.set(1-h-m,m,h)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,s,a,o,r,l){return this.getBarycoord(t,e,n,s,gn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,gn.x),l.addScaledVector(o,gn.y),l.addScaledVector(r,gn.z),l)}static getInterpolatedAttribute(t,e,n,s,a,o){return Ua.setScalar(0),Ha.setScalar(0),Fa.setScalar(0),Ua.fromBufferAttribute(t,e),Ha.fromBufferAttribute(t,n),Fa.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(Ua,a.x),o.addScaledVector(Ha,a.y),o.addScaledVector(Fa,a.z),o}static isFrontFacing(t,e,n,s){return Ye.subVectors(n,e),mn.subVectors(t,e),Ye.cross(mn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ye.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Ye.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return ke.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return ke.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,a){return ke.getInterpolation(t,this.a,this.b,this.c,e,n,s,a)}containsPoint(t){return ke.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return ke.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const n=this.a,s=this.b,a=this.c;let o,r;vi.subVectors(s,n),Mi.subVectors(a,n),Na.subVectors(t,n);const l=vi.dot(Na),c=Mi.dot(Na);if(l<=0&&c<=0)return e.copy(n);Ia.subVectors(t,s);const f=vi.dot(Ia),d=Mi.dot(Ia);if(f>=0&&d<=f)return e.copy(s);const p=l*d-f*c;if(p<=0&&l>=0&&f<=0)return o=l/(l-f),e.copy(n).addScaledVector(vi,o);Da.subVectors(t,a);const h=vi.dot(Da),m=Mi.dot(Da);if(m>=0&&h<=m)return e.copy(a);const _=h*c-l*m;if(_<=0&&c>=0&&m<=0)return r=c/(c-m),e.copy(n).addScaledVector(Mi,r);const g=f*m-h*d;if(g<=0&&d-f>=0&&h-m>=0)return il.subVectors(a,s),r=(d-f)/(d-f+(h-m)),e.copy(s).addScaledVector(il,r);const u=1/(g+_+p);return o=_*u,r=p*u,e.copy(n).addScaledVector(vi,o).addScaledVector(Mi,r)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const vc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Nn={h:0,s:0,l:0},Ps={h:0,s:0,l:0};function Ba(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}class ut{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ge){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Wt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Wt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Wt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Wt.workingColorSpace){if(t=$h(t,1),e=fe(e,0,1),n=fe(n,0,1),e===0)this.r=this.g=this.b=n;else{const a=n<=.5?n*(1+e):n+e-n*e,o=2*n-a;this.r=Ba(o,a,t+1/3),this.g=Ba(o,a,t),this.b=Ba(o,a,t-1/3)}return Wt.toWorkingColorSpace(this,s),this}setStyle(t,e=Ge){function n(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const o=s[1],r=s[2];switch(o){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(r))return n(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=s[1],o=a.length;if(o===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ge){const n=vc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Mn(t.r),this.g=Mn(t.g),this.b=Mn(t.b),this}copyLinearToSRGB(t){return this.r=Ui(t.r),this.g=Ui(t.g),this.b=Ui(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ge){return Wt.fromWorkingColorSpace(Ee.copy(this),t),Math.round(fe(Ee.r*255,0,255))*65536+Math.round(fe(Ee.g*255,0,255))*256+Math.round(fe(Ee.b*255,0,255))}getHexString(t=Ge){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Wt.workingColorSpace){Wt.fromWorkingColorSpace(Ee.copy(this),e);const n=Ee.r,s=Ee.g,a=Ee.b,o=Math.max(n,s,a),r=Math.min(n,s,a);let l,c;const f=(r+o)/2;if(r===o)l=0,c=0;else{const d=o-r;switch(c=f<=.5?d/(o+r):d/(2-o-r),o){case n:l=(s-a)/d+(s<a?6:0);break;case s:l=(a-n)/d+2;break;case a:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=Wt.workingColorSpace){return Wt.fromWorkingColorSpace(Ee.copy(this),e),t.r=Ee.r,t.g=Ee.g,t.b=Ee.b,t}getStyle(t=Ge){Wt.fromWorkingColorSpace(Ee.copy(this),t);const e=Ee.r,n=Ee.g,s=Ee.b;return t!==Ge?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Nn),this.setHSL(Nn.h+t,Nn.s+e,Nn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Nn),t.getHSL(Ps);const n=ba(Nn.h,Ps.h,e),s=ba(Nn.s,Ps.s,e),a=ba(Nn.l,Ps.l,e);return this.setHSL(n,s,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,n=this.g,s=this.b,a=t.elements;return this.r=a[0]*e+a[3]*n+a[6]*s,this.g=a[1]*e+a[4]*n+a[7]*s,this.b=a[2]*e+a[5]*n+a[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ee=new ut;ut.NAMES=vc;let uu=0;class ci extends li{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:uu++}),this.uuid=Gn(),this.name="",this.blending=ii,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=or,this.blendDst=lr,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ut(0,0,0),this.blendAlpha=0,this.depthFunc=Bi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Go,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ii&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==or&&(n.blendSrc=this.blendSrc),this.blendDst!==lr&&(n.blendDst=this.blendDst),this.blendEquation!==Qn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Bi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Go&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(a){const o=[];for(const r in a){const l=a[r];delete l.metadata,o.push(l)}return o}if(e){const a=s(t.textures),o=s(t.images);a.length>0&&(n.textures=a),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let n=null;if(e!==null){const s=e.length;n=new Array(s);for(let a=0;a!==s;++a)n[a]=e[a].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class je extends ci{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new ut(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.combine=ec,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const ue=new R,Os=new J;class Ve{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=qr,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,a=this.itemSize;s<a;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Os.fromBufferAttribute(this,e),Os.applyMatrix3(t),this.setXY(e,Os.x,Os.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix3(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyMatrix4(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.applyNormalMatrix(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ue.fromBufferAttribute(this,e),ue.transformDirection(t),this.setXYZ(e,ue.x,ue.y,ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=an(e,this.array)),e}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=an(e,this.array)),e}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=an(e,this.array)),e}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=an(e,this.array)),e}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t*=this.itemSize,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),a=jt(a,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==qr&&(t.usage=this.usage),t}}class Mc extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}}class yc extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}}class Qt extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}}let du=0;const Be=new ie,za=new ve,yi=new R,De=new ps,Ji=new ps,ge=new R;class ye extends li{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:du++}),this.uuid=Gn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(mc(t)?yc:Mc)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const n=this.attributes.normal;if(n!==void 0){const a=new Nt().getNormalMatrix(t);n.applyNormalMatrix(a),n.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,n){return Be.makeTranslation(t,e,n),this.applyMatrix4(Be),this}scale(t,e,n){return Be.makeScale(t,e,n),this.applyMatrix4(Be),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yi).negate(),this.translate(yi.x,yi.y,yi.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const n=[];for(let s=0,a=t.length;s<a;s++){const o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Qt(n,3))}else{for(let n=0,s=e.count;n<s;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ps);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){const a=e[n];De.setFromBufferAttribute(a),this.morphTargetsRelative?(ge.addVectors(this.boundingBox.min,De.min),this.boundingBox.expandByPoint(ge),ge.addVectors(this.boundingBox.max,De.max),this.boundingBox.expandByPoint(ge)):(this.boundingBox.expandByPoint(De.min),this.boundingBox.expandByPoint(De.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new _a);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const n=this.boundingSphere.center;if(De.setFromBufferAttribute(t),e)for(let a=0,o=e.length;a<o;a++){const r=e[a];Ji.setFromBufferAttribute(r),this.morphTargetsRelative?(ge.addVectors(De.min,Ji.min),De.expandByPoint(ge),ge.addVectors(De.max,Ji.max),De.expandByPoint(ge)):(De.expandByPoint(Ji.min),De.expandByPoint(Ji.max))}De.getCenter(n);let s=0;for(let a=0,o=t.count;a<o;a++)ge.fromBufferAttribute(t,a),s=Math.max(s,n.distanceToSquared(ge));if(e)for(let a=0,o=e.length;a<o;a++){const r=e[a],l=this.morphTargetsRelative;for(let c=0,f=r.count;c<f;c++)ge.fromBufferAttribute(r,c),l&&(yi.fromBufferAttribute(t,c),ge.add(yi)),s=Math.max(s,n.distanceToSquared(ge))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const n=e.position,s=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));const o=this.getAttribute("tangent"),r=[],l=[];for(let A=0;A<n.count;A++)r[A]=new R,l[A]=new R;const c=new R,f=new R,d=new R,p=new J,h=new J,m=new J,_=new R,g=new R;function u(A,S,b){c.fromBufferAttribute(n,A),f.fromBufferAttribute(n,S),d.fromBufferAttribute(n,b),p.fromBufferAttribute(a,A),h.fromBufferAttribute(a,S),m.fromBufferAttribute(a,b),f.sub(c),d.sub(c),h.sub(p),m.sub(p);const O=1/(h.x*m.y-m.x*h.y);isFinite(O)&&(_.copy(f).multiplyScalar(m.y).addScaledVector(d,-h.y).multiplyScalar(O),g.copy(d).multiplyScalar(h.x).addScaledVector(f,-m.x).multiplyScalar(O),r[A].add(_),r[S].add(_),r[b].add(_),l[A].add(g),l[S].add(g),l[b].add(g))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,S=x.length;A<S;++A){const b=x[A],O=b.start,z=b.count;for(let H=O,W=O+z;H<W;H+=3)u(t.getX(H+0),t.getX(H+1),t.getX(H+2))}const M=new R,v=new R,P=new R,C=new R;function T(A){P.fromBufferAttribute(s,A),C.copy(P);const S=r[A];M.copy(S),M.sub(P.multiplyScalar(P.dot(S))).normalize(),v.crossVectors(C,S);const O=v.dot(l[A])<0?-1:1;o.setXYZW(A,M.x,M.y,M.z,O)}for(let A=0,S=x.length;A<S;++A){const b=x[A],O=b.start,z=b.count;for(let H=O,W=O+z;H<W;H+=3)T(t.getX(H+0)),T(t.getX(H+1)),T(t.getX(H+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let p=0,h=n.count;p<h;p++)n.setXYZ(p,0,0,0);const s=new R,a=new R,o=new R,r=new R,l=new R,c=new R,f=new R,d=new R;if(t)for(let p=0,h=t.count;p<h;p+=3){const m=t.getX(p+0),_=t.getX(p+1),g=t.getX(p+2);s.fromBufferAttribute(e,m),a.fromBufferAttribute(e,_),o.fromBufferAttribute(e,g),f.subVectors(o,a),d.subVectors(s,a),f.cross(d),r.fromBufferAttribute(n,m),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),r.add(f),l.add(f),c.add(f),n.setXYZ(m,r.x,r.y,r.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let p=0,h=e.count;p<h;p+=3)s.fromBufferAttribute(e,p+0),a.fromBufferAttribute(e,p+1),o.fromBufferAttribute(e,p+2),f.subVectors(o,a),d.subVectors(s,a),f.cross(d),n.setXYZ(p+0,f.x,f.y,f.z),n.setXYZ(p+1,f.x,f.y,f.z),n.setXYZ(p+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ge.fromBufferAttribute(t,e),ge.normalize(),t.setXYZ(e,ge.x,ge.y,ge.z)}toNonIndexed(){function t(r,l){const c=r.array,f=r.itemSize,d=r.normalized,p=new c.constructor(l.length*f);let h=0,m=0;for(let _=0,g=l.length;_<g;_++){r.isInterleavedBufferAttribute?h=l[_]*r.data.stride+r.offset:h=l[_]*f;for(let u=0;u<f;u++)p[m++]=c[h++]}return new Ve(p,f,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ye,n=this.index.array,s=this.attributes;for(const r in s){const l=s[r],c=t(l,n);e.setAttribute(r,c)}const a=this.morphAttributes;for(const r in a){const l=[],c=a[r];for(let f=0,d=c.length;f<d;f++){const p=c[f],h=t(p,n);l.push(h)}e.morphAttributes[r]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let r=0,l=o.length;r<l;r++){const c=o[r];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const n=this.attributes;for(const l in n){const c=n[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],f=[];for(let d=0,p=c.length;d<p;d++){const h=c[d];f.push(h.toJSON(t.data))}f.length>0&&(s[l]=f,a=!0)}a&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const r=this.boundingSphere;return r!==null&&(t.data.boundingSphere={center:r.center.toArray(),radius:r.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const n=t.index;n!==null&&this.setIndex(n.clone(e));const s=t.attributes;for(const c in s){const f=s[c];this.setAttribute(c,f.clone(e))}const a=t.morphAttributes;for(const c in a){const f=[],d=a[c];for(let p=0,h=d.length;p<h;p++)f.push(d[p].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,f=o.length;c<f;c++){const d=o[c];this.addGroup(d.start,d.count,d.materialIndex)}const r=t.boundingBox;r!==null&&(this.boundingBox=r.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const sl=new ie,$n=new lo,Ls=new _a,al=new R,Ns=new R,Is=new R,Ds=new R,Ga=new R,Us=new R,rl=new R,Hs=new R;class nt extends ve{constructor(t=new ye,e=new je){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}getVertexPosition(t,e){const n=this.geometry,s=n.attributes.position,a=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);const r=this.morphTargetInfluences;if(a&&r){Us.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const f=r[l],d=a[l];f!==0&&(Ga.fromBufferAttribute(d,t),o?Us.addScaledVector(Ga,f):Us.addScaledVector(Ga.sub(e),f))}e.add(Us)}return e}raycast(t,e){const n=this.geometry,s=this.material,a=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ls.copy(n.boundingSphere),Ls.applyMatrix4(a),$n.copy(t.ray).recast(t.near),!(Ls.containsPoint($n.origin)===!1&&($n.intersectSphere(Ls,al)===null||$n.origin.distanceToSquared(al)>(t.far-t.near)**2))&&(sl.copy(a).invert(),$n.copy(t.ray).applyMatrix4(sl),!(n.boundingBox!==null&&$n.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,$n)))}_computeIntersections(t,e,n){let s;const a=this.geometry,o=this.material,r=a.index,l=a.attributes.position,c=a.attributes.uv,f=a.attributes.uv1,d=a.attributes.normal,p=a.groups,h=a.drawRange;if(r!==null)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){const g=p[m],u=o[g.materialIndex],x=Math.max(g.start,h.start),M=Math.min(r.count,Math.min(g.start+g.count,h.start+h.count));for(let v=x,P=M;v<P;v+=3){const C=r.getX(v),T=r.getX(v+1),A=r.getX(v+2);s=Fs(this,u,t,n,c,f,d,C,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(r.count,h.start+h.count);for(let g=m,u=_;g<u;g+=3){const x=r.getX(g),M=r.getX(g+1),v=r.getX(g+2);s=Fs(this,o,t,n,c,f,d,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let m=0,_=p.length;m<_;m++){const g=p[m],u=o[g.materialIndex],x=Math.max(g.start,h.start),M=Math.min(l.count,Math.min(g.start+g.count,h.start+h.count));for(let v=x,P=M;v<P;v+=3){const C=v,T=v+1,A=v+2;s=Fs(this,u,t,n,c,f,d,C,T,A),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{const m=Math.max(0,h.start),_=Math.min(l.count,h.start+h.count);for(let g=m,u=_;g<u;g+=3){const x=g,M=g+1,v=g+2;s=Fs(this,o,t,n,c,f,d,x,M,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}}function fu(i,t,e,n,s,a,o,r){let l;if(t.side===Ae?l=n.intersectTriangle(o,a,s,!0,r):l=n.intersectTriangle(s,a,o,t.side===bn,r),l===null)return null;Hs.copy(r),Hs.applyMatrix4(i.matrixWorld);const c=e.ray.origin.distanceTo(Hs);return c<e.near||c>e.far?null:{distance:c,point:Hs.clone(),object:i}}function Fs(i,t,e,n,s,a,o,r,l,c){i.getVertexPosition(r,Ns),i.getVertexPosition(l,Is),i.getVertexPosition(c,Ds);const f=fu(i,t,e,n,Ns,Is,Ds,rl);if(f){const d=new R;ke.getBarycoord(rl,Ns,Is,Ds,d),s&&(f.uv=ke.getInterpolatedAttribute(s,r,l,c,d,new J)),a&&(f.uv1=ke.getInterpolatedAttribute(a,r,l,c,d,new J)),o&&(f.normal=ke.getInterpolatedAttribute(o,r,l,c,d,new R),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));const p={a:r,b:l,c,normal:new R,materialIndex:0};ke.getNormal(Ns,Is,Ds,p.normal),f.face=p,f.barycoord=d}return f}class ln extends ye{constructor(t=1,e=1,n=1,s=1,a=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:a,depthSegments:o};const r=this;s=Math.floor(s),a=Math.floor(a),o=Math.floor(o);const l=[],c=[],f=[],d=[];let p=0,h=0;m("z","y","x",-1,-1,n,e,t,o,a,0),m("z","y","x",1,-1,n,e,-t,o,a,1),m("x","z","y",1,1,t,n,e,s,o,2),m("x","z","y",1,-1,t,n,-e,s,o,3),m("x","y","z",1,-1,t,e,n,s,a,4),m("x","y","z",-1,-1,t,e,-n,s,a,5),this.setIndex(l),this.setAttribute("position",new Qt(c,3)),this.setAttribute("normal",new Qt(f,3)),this.setAttribute("uv",new Qt(d,2));function m(_,g,u,x,M,v,P,C,T,A,S){const b=v/T,O=P/A,z=v/2,H=P/2,W=C/2,$=T+1,G=A+1;let K=0,V=0;const at=new R;for(let dt=0;dt<G;dt++){const St=dt*O-H;for(let Ut=0;Ut<$;Ut++){const te=Ut*b-z;at[_]=te*x,at[g]=St*M,at[u]=W,c.push(at.x,at.y,at.z),at[_]=0,at[g]=0,at[u]=C>0?1:-1,f.push(at.x,at.y,at.z),d.push(Ut/T),d.push(1-dt/A),K+=1}}for(let dt=0;dt<A;dt++)for(let St=0;St<T;St++){const Ut=p+St+$*dt,te=p+St+$*(dt+1),X=p+(St+1)+$*(dt+1),et=p+(St+1)+$*dt;l.push(Ut,te,et),l.push(te,X,et),V+=6}r.addGroup(h,V,S),h+=V,p+=K}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ln(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Wi(i){const t={};for(const e in i){t[e]={};for(const n in i[e]){const s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function we(i){const t={};for(let e=0;e<i.length;e++){const n=Wi(i[e]);for(const s in n)t[s]=n[s]}return t}function pu(i){const t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function bc(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Wt.workingColorSpace}const mu={clone:Wi,merge:we};var gu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,_u=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class kn extends ci{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=gu,this.fragmentShader=_u,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Wi(t.uniforms),this.uniformsGroups=pu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const n={};for(const s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}}class Sc extends ve{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=vn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const In=new R,ol=new J,ll=new J;class Le extends Sc{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Xr*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ea*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Xr*2*Math.atan(Math.tan(ea*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,ol,ll),e.subVectors(ll,ol)}setViewOffset(t,e,n,s,a,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(ea*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,a=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;a+=o.offsetX*s/l,e-=o.offsetY*n/c,s*=o.width/l,n*=o.height/c}const r=this.filmOffset;r!==0&&(a+=t*r/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const bi=-90,Si=1;class xu extends ve{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Le(bi,Si,t,e);s.layers=this.layers,this.add(s);const a=new Le(bi,Si,t,e);a.layers=this.layers,this.add(a);const o=new Le(bi,Si,t,e);o.layers=this.layers,this.add(o);const r=new Le(bi,Si,t,e);r.layers=this.layers,this.add(r);const l=new Le(bi,Si,t,e);l.layers=this.layers,this.add(l);const c=new Le(bi,Si,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[n,s,a,o,r,l]=e;for(const c of e)this.remove(c);if(t===vn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),r.up.set(0,1,0),r.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oa)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),r.up.set(0,-1,0),r.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,o,r,l,c,f]=this.children,d=t.getRenderTarget(),p=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;const _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,a),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,r),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=_,t.setRenderTarget(n,5,s),t.render(e,f),t.setRenderTarget(d,p,h),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}}class Ec extends Re{constructor(t,e,n,s,a,o,r,l,c,f){t=t!==void 0?t:[],e=e!==void 0?e:zi,super(t,e,n,s,a,o,r,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class vu extends ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Ec(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new ln(5,5,5),a=new kn({name:"CubemapFromEquirect",uniforms:Wi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ae,blending:Bn});a.uniforms.tEquirect.value=e;const o=new nt(s,a),r=e.minFilter;return e.minFilter===ni&&(e.minFilter=on),new xu(1,10,this).update(t,o),e.minFilter=r,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){const a=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(a)}}const ka=new R,Mu=new R,yu=new Nt;class Dn{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){const s=ka.subVectors(n,e).cross(Mu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const n=t.delta(ka),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/s;return a<0||a>1?null:e.copy(t.start).addScaledVector(n,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const n=e||yu.getNormalMatrix(t),s=this.coplanarPoint(ka).applyMatrix4(t),a=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Yn=new _a,Bs=new R;class co{constructor(t=new Dn,e=new Dn,n=new Dn,s=new Dn,a=new Dn,o=new Dn){this.planes=[t,e,n,s,a,o]}set(t,e,n,s,a,o){const r=this.planes;return r[0].copy(t),r[1].copy(e),r[2].copy(n),r[3].copy(s),r[4].copy(a),r[5].copy(o),this}copy(t){const e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=vn){const n=this.planes,s=t.elements,a=s[0],o=s[1],r=s[2],l=s[3],c=s[4],f=s[5],d=s[6],p=s[7],h=s[8],m=s[9],_=s[10],g=s[11],u=s[12],x=s[13],M=s[14],v=s[15];if(n[0].setComponents(l-a,p-c,g-h,v-u).normalize(),n[1].setComponents(l+a,p+c,g+h,v+u).normalize(),n[2].setComponents(l+o,p+f,g+m,v+x).normalize(),n[3].setComponents(l-o,p-f,g-m,v-x).normalize(),n[4].setComponents(l-r,p-d,g-_,v-M).normalize(),e===vn)n[5].setComponents(l+r,p+d,g+_,v+M).normalize();else if(e===oa)n[5].setComponents(r,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){const e=this.planes,n=t.center,s=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let n=0;n<6;n++){const s=e[n];if(Bs.x=s.normal.x>0?t.max.x:t.min.x,Bs.y=s.normal.y>0?t.max.y:t.min.y,Bs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Bs)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Cc(){let i=null,t=!1,e=null,n=null;function s(a,o){e(a,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){i=a}}}function bu(i){const t=new WeakMap;function e(r,l){const c=r.array,f=r.usage,d=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,f),r.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(c instanceof Uint16Array)r.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:r.version,size:d}}function n(r,l,c){const f=l.array,d=l.updateRanges;if(i.bindBuffer(c,r),d.length===0)i.bufferSubData(c,0,f);else{d.sort((h,m)=>h.start-m.start);let p=0;for(let h=1;h<d.length;h++){const m=d[p],_=d[h];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++p,d[p]=_)}d.length=p+1;for(let h=0,m=d.length;h<m;h++){const _=d[h];i.bufferSubData(c,_.start*f.BYTES_PER_ELEMENT,f,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(r){return r.isInterleavedBufferAttribute&&(r=r.data),t.get(r)}function a(r){r.isInterleavedBufferAttribute&&(r=r.data);const l=t.get(r);l&&(i.deleteBuffer(l.buffer),t.delete(r))}function o(r,l){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){const f=t.get(r);(!f||f.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}const c=t.get(r);if(c===void 0)t.set(r,e(r,l));else if(c.version<r.version){if(c.size!==r.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,r,l),c.version=r.version}}return{get:s,remove:a,update:o}}class ms extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};const a=t/2,o=e/2,r=Math.floor(n),l=Math.floor(s),c=r+1,f=l+1,d=t/r,p=e/l,h=[],m=[],_=[],g=[];for(let u=0;u<f;u++){const x=u*p-o;for(let M=0;M<c;M++){const v=M*d-a;m.push(v,-x,0),_.push(0,0,1),g.push(M/r),g.push(1-u/l)}}for(let u=0;u<l;u++)for(let x=0;x<r;x++){const M=x+c*u,v=x+c*(u+1),P=x+1+c*(u+1),C=x+1+c*u;h.push(M,v,C),h.push(v,P,C)}this.setIndex(h),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ms(t.width,t.height,t.widthSegments,t.heightSegments)}}var Su=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Eu=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Tu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Au=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ou=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Lu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Nu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Iu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Du=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Uu=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Hu=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Fu=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Gu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ku=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,qu=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Xu=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,$u=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Yu=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Zu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ku=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ju=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qu="gl_FragColor = linearToOutputTexel( gl_FragColor );",td=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ed=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,nd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,id=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,sd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,rd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,od=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,hd=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,ud=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,fd=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,pd=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,md=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,gd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_d=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,xd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Md=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,yd=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,bd=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Td=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ad=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Od=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Ld=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Id=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fd=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Gd=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,kd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,qd=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Xd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Zd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kd=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Jd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Qd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,nf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,sf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,rf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,of=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,lf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,cf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,uf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,df=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,ff=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,gf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,_f=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,xf=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Mf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Sf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ef=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Af=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Pf=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Of=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Lf=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Nf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,If=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Uf=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hf=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Ff=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Bf=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zf=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gf=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,kf=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Vf=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Wf=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,qf=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Xf=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$f=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Yf=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Zf=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jf=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kf=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Jf=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Qf=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tp=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ep=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,np=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Dt={alphahash_fragment:Su,alphahash_pars_fragment:Eu,alphamap_fragment:Cu,alphamap_pars_fragment:Tu,alphatest_fragment:wu,alphatest_pars_fragment:Au,aomap_fragment:Ru,aomap_pars_fragment:Pu,batching_pars_vertex:Ou,batching_vertex:Lu,begin_vertex:Nu,beginnormal_vertex:Iu,bsdfs:Du,iridescence_fragment:Uu,bumpmap_pars_fragment:Hu,clipping_planes_fragment:Fu,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:Gu,color_fragment:ku,color_pars_fragment:Vu,color_pars_vertex:Wu,color_vertex:qu,common:Xu,cube_uv_reflection_fragment:$u,defaultnormal_vertex:Yu,displacementmap_pars_vertex:Zu,displacementmap_vertex:ju,emissivemap_fragment:Ku,emissivemap_pars_fragment:Ju,colorspace_fragment:Qu,colorspace_pars_fragment:td,envmap_fragment:ed,envmap_common_pars_fragment:nd,envmap_pars_fragment:id,envmap_pars_vertex:sd,envmap_physical_pars_fragment:md,envmap_vertex:ad,fog_vertex:rd,fog_pars_vertex:od,fog_fragment:ld,fog_pars_fragment:cd,gradientmap_pars_fragment:hd,lightmap_pars_fragment:ud,lights_lambert_fragment:dd,lights_lambert_pars_fragment:fd,lights_pars_begin:pd,lights_toon_fragment:gd,lights_toon_pars_fragment:_d,lights_phong_fragment:xd,lights_phong_pars_fragment:vd,lights_physical_fragment:Md,lights_physical_pars_fragment:yd,lights_fragment_begin:bd,lights_fragment_maps:Sd,lights_fragment_end:Ed,logdepthbuf_fragment:Cd,logdepthbuf_pars_fragment:Td,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Ad,map_fragment:Rd,map_pars_fragment:Pd,map_particle_fragment:Od,map_particle_pars_fragment:Ld,metalnessmap_fragment:Nd,metalnessmap_pars_fragment:Id,morphinstance_vertex:Dd,morphcolor_vertex:Ud,morphnormal_vertex:Hd,morphtarget_pars_vertex:Fd,morphtarget_vertex:Bd,normal_fragment_begin:zd,normal_fragment_maps:Gd,normal_pars_fragment:kd,normal_pars_vertex:Vd,normal_vertex:Wd,normalmap_pars_fragment:qd,clearcoat_normal_fragment_begin:Xd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:Yd,iridescence_pars_fragment:Zd,opaque_fragment:jd,packing:Kd,premultiplied_alpha_fragment:Jd,project_vertex:Qd,dithering_fragment:tf,dithering_pars_fragment:ef,roughnessmap_fragment:nf,roughnessmap_pars_fragment:sf,shadowmap_pars_fragment:af,shadowmap_pars_vertex:rf,shadowmap_vertex:of,shadowmask_pars_fragment:lf,skinbase_vertex:cf,skinning_pars_vertex:hf,skinning_vertex:uf,skinnormal_vertex:df,specularmap_fragment:ff,specularmap_pars_fragment:pf,tonemapping_fragment:mf,tonemapping_pars_fragment:gf,transmission_fragment:_f,transmission_pars_fragment:xf,uv_pars_fragment:vf,uv_pars_vertex:Mf,uv_vertex:yf,worldpos_vertex:bf,background_vert:Sf,background_frag:Ef,backgroundCube_vert:Cf,backgroundCube_frag:Tf,cube_vert:wf,cube_frag:Af,depth_vert:Rf,depth_frag:Pf,distanceRGBA_vert:Of,distanceRGBA_frag:Lf,equirect_vert:Nf,equirect_frag:If,linedashed_vert:Df,linedashed_frag:Uf,meshbasic_vert:Hf,meshbasic_frag:Ff,meshlambert_vert:Bf,meshlambert_frag:zf,meshmatcap_vert:Gf,meshmatcap_frag:kf,meshnormal_vert:Vf,meshnormal_frag:Wf,meshphong_vert:qf,meshphong_frag:Xf,meshphysical_vert:$f,meshphysical_frag:Yf,meshtoon_vert:Zf,meshtoon_frag:jf,points_vert:Kf,points_frag:Jf,shadow_vert:Qf,shadow_frag:tp,sprite_vert:ep,sprite_frag:np},it={common:{diffuse:{value:new ut(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Nt}},envmap:{envMap:{value:null},envMapRotation:{value:new Nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Nt},normalScale:{value:new J(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ut(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ut(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0},uvTransform:{value:new Nt}},sprite:{diffuse:{value:new ut(16777215)},opacity:{value:1},center:{value:new J(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Nt},alphaMap:{value:null},alphaMapTransform:{value:new Nt},alphaTest:{value:0}}},sn={basic:{uniforms:we([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:we([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ut(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:we([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new ut(0)},specular:{value:new ut(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:we([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new ut(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:we([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new ut(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:we([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:we([it.points,it.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:we([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:we([it.common,it.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:we([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:we([it.sprite,it.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Nt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:we([it.common,it.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:we([it.lights,it.fog,{color:{value:new ut(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};sn.physical={uniforms:we([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Nt},clearcoatNormalScale:{value:new J(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Nt},sheen:{value:0},sheenColor:{value:new ut(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Nt},transmissionSamplerSize:{value:new J},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Nt},attenuationDistance:{value:0},attenuationColor:{value:new ut(0)},specularColor:{value:new ut(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Nt},anisotropyVector:{value:new J},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Nt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};const zs={r:0,b:0,g:0},Zn=new cn,ip=new ie;function sp(i,t,e,n,s,a,o){const r=new ut(0);let l=a===!0?0:1,c,f,d=null,p=0,h=null;function m(x){let M=x.isScene===!0?x.background:null;return M&&M.isTexture&&(M=(x.backgroundBlurriness>0?e:t).get(M)),M}function _(x){let M=!1;const v=m(x);v===null?u(r,l):v&&v.isColor&&(u(v,1),M=!0);const P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,o):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(x,M){const v=m(M);v&&(v.isCubeTexture||v.mapping===ma)?(f===void 0&&(f=new nt(new ln(1,1,1),new kn({name:"BackgroundCubeMaterial",uniforms:Wi(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Ae,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),f.geometry.deleteAttribute("uv"),f.onBeforeRender=function(P,C,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(f.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(f)),Zn.copy(M.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),f.material.uniforms.envMap.value=v,f.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,f.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,f.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,f.material.uniforms.backgroundRotation.value.setFromMatrix4(ip.makeRotationFromEuler(Zn)),f.material.toneMapped=Wt.getTransfer(v.colorSpace)!==Zt,(d!==v||p!==v.version||h!==i.toneMapping)&&(f.material.needsUpdate=!0,d=v,p=v.version,h=i.toneMapping),f.layers.enableAll(),x.unshift(f,f.geometry,f.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new nt(new ms(2,2),new kn({name:"BackgroundMaterial",uniforms:Wi(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=Wt.getTransfer(v.colorSpace)!==Zt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||p!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,d=v,p=v.version,h=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function u(x,M){x.getRGB(zs,bc(i)),n.buffers.color.setClear(zs.r,zs.g,zs.b,M,o)}return{getClearColor:function(){return r},setClearColor:function(x,M=1){r.set(x),l=M,u(r,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,u(r,l)},render:_,addToRenderList:g}}function ap(i,t){const e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=p(null);let a=s,o=!1;function r(b,O,z,H,W){let $=!1;const G=d(H,z,O);a!==G&&(a=G,c(a.object)),$=h(b,H,z,W),$&&m(b,H,z,W),W!==null&&t.update(W,i.ELEMENT_ARRAY_BUFFER),($||o)&&(o=!1,v(b,O,z,H),W!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return i.createVertexArray()}function c(b){return i.bindVertexArray(b)}function f(b){return i.deleteVertexArray(b)}function d(b,O,z){const H=z.wireframe===!0;let W=n[b.id];W===void 0&&(W={},n[b.id]=W);let $=W[O.id];$===void 0&&($={},W[O.id]=$);let G=$[H];return G===void 0&&(G=p(l()),$[H]=G),G}function p(b){const O=[],z=[],H=[];for(let W=0;W<e;W++)O[W]=0,z[W]=0,H[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:z,attributeDivisors:H,object:b,attributes:{},index:null}}function h(b,O,z,H){const W=a.attributes,$=O.attributes;let G=0;const K=z.getAttributes();for(const V in K)if(K[V].location>=0){const dt=W[V];let St=$[V];if(St===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(St=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(St=b.instanceColor)),dt===void 0||dt.attribute!==St||St&&dt.data!==St.data)return!0;G++}return a.attributesNum!==G||a.index!==H}function m(b,O,z,H){const W={},$=O.attributes;let G=0;const K=z.getAttributes();for(const V in K)if(K[V].location>=0){let dt=$[V];dt===void 0&&(V==="instanceMatrix"&&b.instanceMatrix&&(dt=b.instanceMatrix),V==="instanceColor"&&b.instanceColor&&(dt=b.instanceColor));const St={};St.attribute=dt,dt&&dt.data&&(St.data=dt.data),W[V]=St,G++}a.attributes=W,a.attributesNum=G,a.index=H}function _(){const b=a.newAttributes;for(let O=0,z=b.length;O<z;O++)b[O]=0}function g(b){u(b,0)}function u(b,O){const z=a.newAttributes,H=a.enabledAttributes,W=a.attributeDivisors;z[b]=1,H[b]===0&&(i.enableVertexAttribArray(b),H[b]=1),W[b]!==O&&(i.vertexAttribDivisor(b,O),W[b]=O)}function x(){const b=a.newAttributes,O=a.enabledAttributes;for(let z=0,H=O.length;z<H;z++)O[z]!==b[z]&&(i.disableVertexAttribArray(z),O[z]=0)}function M(b,O,z,H,W,$,G){G===!0?i.vertexAttribIPointer(b,O,z,W,$):i.vertexAttribPointer(b,O,z,H,W,$)}function v(b,O,z,H){_();const W=H.attributes,$=z.getAttributes(),G=O.defaultAttributeValues;for(const K in $){const V=$[K];if(V.location>=0){let at=W[K];if(at===void 0&&(K==="instanceMatrix"&&b.instanceMatrix&&(at=b.instanceMatrix),K==="instanceColor"&&b.instanceColor&&(at=b.instanceColor)),at!==void 0){const dt=at.normalized,St=at.itemSize,Ut=t.get(at);if(Ut===void 0)continue;const te=Ut.buffer,X=Ut.type,et=Ut.bytesPerElement,Mt=X===i.INT||X===i.UNSIGNED_INT||at.gpuType===no;if(at.isInterleavedBufferAttribute){const rt=at.data,wt=rt.stride,Pt=at.offset;if(rt.isInstancedInterleavedBuffer){for(let Ht=0;Ht<V.locationSize;Ht++)u(V.location+Ht,rt.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Ht=0;Ht<V.locationSize;Ht++)g(V.location+Ht);i.bindBuffer(i.ARRAY_BUFFER,te);for(let Ht=0;Ht<V.locationSize;Ht++)M(V.location+Ht,St/V.locationSize,X,dt,wt*et,(Pt+St/V.locationSize*Ht)*et,Mt)}else{if(at.isInstancedBufferAttribute){for(let rt=0;rt<V.locationSize;rt++)u(V.location+rt,at.meshPerAttribute);b.isInstancedMesh!==!0&&H._maxInstanceCount===void 0&&(H._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let rt=0;rt<V.locationSize;rt++)g(V.location+rt);i.bindBuffer(i.ARRAY_BUFFER,te);for(let rt=0;rt<V.locationSize;rt++)M(V.location+rt,St/V.locationSize,X,dt,St*et,St/V.locationSize*rt*et,Mt)}}else if(G!==void 0){const dt=G[K];if(dt!==void 0)switch(dt.length){case 2:i.vertexAttrib2fv(V.location,dt);break;case 3:i.vertexAttrib3fv(V.location,dt);break;case 4:i.vertexAttrib4fv(V.location,dt);break;default:i.vertexAttrib1fv(V.location,dt)}}}}x()}function P(){A();for(const b in n){const O=n[b];for(const z in O){const H=O[z];for(const W in H)f(H[W].object),delete H[W];delete O[z]}delete n[b]}}function C(b){if(n[b.id]===void 0)return;const O=n[b.id];for(const z in O){const H=O[z];for(const W in H)f(H[W].object),delete H[W];delete O[z]}delete n[b.id]}function T(b){for(const O in n){const z=n[O];if(z[b.id]===void 0)continue;const H=z[b.id];for(const W in H)f(H[W].object),delete H[W];delete z[b.id]}}function A(){S(),o=!0,a!==s&&(a=s,c(a.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:r,reset:A,resetDefaultState:S,dispose:P,releaseStatesOfGeometry:C,releaseStatesOfProgram:T,initAttributes:_,enableAttribute:g,disableUnusedAttributes:x}}function rp(i,t,e){let n;function s(c){n=c}function a(c,f){i.drawArrays(n,c,f),e.update(f,n,1)}function o(c,f,d){d!==0&&(i.drawArraysInstanced(n,c,f,d),e.update(f,n,d))}function r(c,f,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,f,0,d);let h=0;for(let m=0;m<d;m++)h+=f[m];e.update(h,n,1)}function l(c,f,d,p){if(d===0)return;const h=t.get("WEBGL_multi_draw");if(h===null)for(let m=0;m<c.length;m++)o(c[m],f[m],p[m]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,f,0,p,0,d);let m=0;for(let _=0;_<d;_++)m+=f[_]*p[_];e.update(m,n,1)}}this.setMode=s,this.render=a,this.renderInstances=o,this.renderMultiDraw=r,this.renderMultiDrawInstances=l}function op(i,t,e,n){let s;function a(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(T){return!(T!==Je&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function r(T){const A=T===fs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==Sn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==xn&&!A)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const f=l(c);f!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);const d=e.logarithmicDepthBuffer===!0,p=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),m=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=m>0,C=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:r,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:p,maxTextures:h,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:x,maxVaryings:M,maxFragmentUniforms:v,vertexTextures:P,maxSamples:C}}function lp(i){const t=this;let e=null,n=0,s=!1,a=!1;const o=new Dn,r=new Nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,p){const h=d.length!==0||p||n!==0||s;return s=p,n=d.length,h},this.beginShadows=function(){a=!0,f(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(d,p){e=f(d,p,0)},this.setState=function(d,p,h){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,u=i.get(d);if(!s||m===null||m.length===0||a&&!g)a?f(null):c();else{const x=a?0:n,M=x*4;let v=u.clippingState||null;l.value=v,v=f(m,p,M,h);for(let P=0;P!==M;++P)v[P]=e[P];u.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,p,h,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const u=h+_*4,x=p.matrixWorldInverse;r.getNormalMatrix(x),(g===null||g.length<u)&&(g=new Float32Array(u));for(let M=0,v=h;M!==_;++M,v+=4)o.copy(d[M]).applyMatrix4(x,r),o.normal.toArray(g,v),g[v+3]=o.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function cp(i){let t=new WeakMap;function e(o,r){return r===gr?o.mapping=zi:r===_r&&(o.mapping=Gi),o}function n(o){if(o&&o.isTexture){const r=o.mapping;if(r===gr||r===_r)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new vu(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const r=o.target;r.removeEventListener("dispose",s);const l=t.get(r);l!==void 0&&(t.delete(r),l.dispose())}function a(){t=new WeakMap}return{get:n,dispose:a}}class Tc extends Sc{constructor(t=-1,e=1,n=1,s=-1,a=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=a,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,a,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=a,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let a=n-t,o=n+t,r=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,o=a+c*this.view.width,r-=f*this.view.offsetY,l=r-f*this.view.height}this.projectionMatrix.makeOrthographic(a,o,r,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const Li=4,cl=[.125,.215,.35,.446,.526,.582],ti=20,Va=new Tc,hl=new ut;let Wa=null,qa=0,Xa=0,$a=!1;const Kn=(1+Math.sqrt(5))/2,Ei=1/Kn,ul=[new R(-Kn,Ei,0),new R(Kn,Ei,0),new R(-Ei,0,Kn),new R(Ei,0,Kn),new R(0,Kn,-Ei),new R(0,Kn,Ei),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)];class ca{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Wa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const a=this._allocateTargets();return a.depthBuffer=!0,this._sceneToCubeUV(t,n,s,a),e>0&&this._blur(a,0,0,e),this._applyPMREM(a),this._cleanup(a),a}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=fl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Wa,qa,Xa),this._renderer.xr.enabled=$a,t.scissorTest=!1,Gs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===zi||t.mapping===Gi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Wa=this._renderer.getRenderTarget(),qa=this._renderer.getActiveCubeFace(),Xa=this._renderer.getActiveMipmapLevel(),$a=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:fs,format:Je,colorSpace:qi,depthBuffer:!1},s=dl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=dl(t,e,n);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=hp(a)),this._blurMaterial=up(a,t,e)}return s}_compileMaterial(t){const e=new nt(this._lodPlanes[0],t);this._renderer.compile(e,Va)}_sceneToCubeUV(t,e,n,s){const r=new Le(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(hl),f.toneMapping=zn,f.autoClear=!1;const h=new je({name:"PMREM.Background",side:Ae,depthWrite:!1,depthTest:!1}),m=new nt(new ln,h);let _=!1;const g=t.background;g?g.isColor&&(h.color.copy(g),t.background=null,_=!0):(h.color.copy(hl),_=!0);for(let u=0;u<6;u++){const x=u%3;x===0?(r.up.set(0,l[u],0),r.lookAt(c[u],0,0)):x===1?(r.up.set(0,0,l[u]),r.lookAt(0,c[u],0)):(r.up.set(0,l[u],0),r.lookAt(0,0,c[u]));const M=this._cubeSize;Gs(s,x*M,u>2?M:0,M,M),f.setRenderTarget(s),_&&f.render(m,r),f.render(t,r)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,t.background=g}_textureToCubeUV(t,e){const n=this._renderer,s=t.mapping===zi||t.mapping===Gi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=fl());const a=s?this._cubemapMaterial:this._equirectMaterial,o=new nt(this._lodPlanes[0],a),r=a.uniforms;r.envMap.value=t;const l=this._cubeSize;Gs(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,Va)}_applyPMREM(t){const e=this._renderer,n=e.autoClear;e.autoClear=!1;const s=this._lodPlanes.length;for(let a=1;a<s;a++){const o=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),r=ul[(s-a-1)%ul.length];this._blur(t,a-1,a,o,r)}e.autoClear=n}_blur(t,e,n,s,a){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",a),this._halfBlur(o,t,n,n,s,"longitudinal",a)}_halfBlur(t,e,n,s,a,o,r){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const f=3,d=new nt(this._lodPlanes[s],c),p=c.uniforms,h=this._sizeLods[n]-1,m=isFinite(a)?Math.PI/(2*h):2*Math.PI/(2*ti-1),_=a/m,g=isFinite(a)?1+Math.floor(f*_):ti;g>ti&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ti}`);const u=[];let x=0;for(let T=0;T<ti;++T){const A=T/_,S=Math.exp(-A*A/2);u.push(S),T===0?x+=S:T<g&&(x+=2*S)}for(let T=0;T<u.length;T++)u[T]=u[T]/x;p.envMap.value=t.texture,p.samples.value=g,p.weights.value=u,p.latitudinal.value=o==="latitudinal",r&&(p.poleAxis.value=r);const{_lodMax:M}=this;p.dTheta.value=m,p.mipInt.value=M-n;const v=this._sizeLods[s],P=3*v*(s>M-Li?s-M+Li:0),C=4*(this._cubeSize-v);Gs(e,P,C,3*v,2*v),l.setRenderTarget(e),l.render(d,Va)}}function hp(i){const t=[],e=[],n=[];let s=i;const a=i-Li+1+cl.length;for(let o=0;o<a;o++){const r=Math.pow(2,s);e.push(r);let l=1/r;o>i-Li?l=cl[o-i+Li-1]:o===0&&(l=0),n.push(l);const c=1/(r-2),f=-c,d=1+c,p=[f,f,d,f,d,d,f,f,d,d,f,d],h=6,m=6,_=3,g=2,u=1,x=new Float32Array(_*m*h),M=new Float32Array(g*m*h),v=new Float32Array(u*m*h);for(let C=0;C<h;C++){const T=C%3*2/3-1,A=C>2?0:-1,S=[T,A,0,T+2/3,A,0,T+2/3,A+1,0,T,A,0,T+2/3,A+1,0,T,A+1,0];x.set(S,_*m*C),M.set(p,g*m*C);const b=[C,C,C,C,C,C];v.set(b,u*m*C)}const P=new ye;P.setAttribute("position",new Ve(x,_)),P.setAttribute("uv",new Ve(M,g)),P.setAttribute("faceIndex",new Ve(v,u)),t.push(P),s>Li&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function dl(i,t,e){const n=new ri(i,t,e);return n.texture.mapping=ma,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Gs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function up(i,t,e){const n=new Float32Array(ti),s=new R(0,1,0);return new kn({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function fl(){return new kn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function pl(){return new kn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bn,depthTest:!1,depthWrite:!1})}function ho(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function dp(i){let t=new WeakMap,e=null;function n(r){if(r&&r.isTexture){const l=r.mapping,c=l===gr||l===_r,f=l===zi||l===Gi;if(c||f){let d=t.get(r);const p=d!==void 0?d.texture.pmremVersion:0;if(r.isRenderTargetTexture&&r.pmremVersion!==p)return e===null&&(e=new ca(i)),d=c?e.fromEquirectangular(r,d):e.fromCubemap(r,d),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),d.texture;if(d!==void 0)return d.texture;{const h=r.image;return c&&h&&h.height>0||f&&h&&s(h)?(e===null&&(e=new ca(i)),d=c?e.fromEquirectangular(r):e.fromCubemap(r),d.texture.pmremVersion=r.pmremVersion,t.set(r,d),r.addEventListener("dispose",a),d.texture):null}}}return r}function s(r){let l=0;const c=6;for(let f=0;f<c;f++)r[f]!==void 0&&l++;return l===c}function a(r){const l=r.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function fp(i){const t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){const s=e(n);return s===null&&is("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function pp(i,t,e,n){const s={},a=new WeakMap;function o(d){const p=d.target;p.index!==null&&t.remove(p.index);for(const m in p.attributes)t.remove(p.attributes[m]);for(const m in p.morphAttributes){const _=p.morphAttributes[m];for(let g=0,u=_.length;g<u;g++)t.remove(_[g])}p.removeEventListener("dispose",o),delete s[p.id];const h=a.get(p);h&&(t.remove(h),a.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function r(d,p){return s[p.id]===!0||(p.addEventListener("dispose",o),s[p.id]=!0,e.memory.geometries++),p}function l(d){const p=d.attributes;for(const m in p)t.update(p[m],i.ARRAY_BUFFER);const h=d.morphAttributes;for(const m in h){const _=h[m];for(let g=0,u=_.length;g<u;g++)t.update(_[g],i.ARRAY_BUFFER)}}function c(d){const p=[],h=d.index,m=d.attributes.position;let _=0;if(h!==null){const x=h.array;_=h.version;for(let M=0,v=x.length;M<v;M+=3){const P=x[M+0],C=x[M+1],T=x[M+2];p.push(P,C,C,T,T,P)}}else if(m!==void 0){const x=m.array;_=m.version;for(let M=0,v=x.length/3-1;M<v;M+=3){const P=M+0,C=M+1,T=M+2;p.push(P,C,C,T,T,P)}}else return;const g=new(mc(p)?yc:Mc)(p,1);g.version=_;const u=a.get(d);u&&t.remove(u),a.set(d,g)}function f(d){const p=a.get(d);if(p){const h=d.index;h!==null&&p.version<h.version&&c(d)}else c(d);return a.get(d)}return{get:r,update:l,getWireframeAttribute:f}}function mp(i,t,e){let n;function s(p){n=p}let a,o;function r(p){a=p.type,o=p.bytesPerElement}function l(p,h){i.drawElements(n,h,a,p*o),e.update(h,n,1)}function c(p,h,m){m!==0&&(i.drawElementsInstanced(n,h,a,p*o,m),e.update(h,n,m))}function f(p,h,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,a,p,0,m);let g=0;for(let u=0;u<m;u++)g+=h[u];e.update(g,n,1)}function d(p,h,m,_){if(m===0)return;const g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<p.length;u++)c(p[u]/o,h[u],_[u]);else{g.multiDrawElementsInstancedWEBGL(n,h,0,a,p,0,_,0,m);let u=0;for(let x=0;x<m;x++)u+=h[x]*_[x];e.update(u,n,1)}}this.setMode=s,this.setIndex=r,this.render=l,this.renderInstances=c,this.renderMultiDraw=f,this.renderMultiDrawInstances=d}function gp(i){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(a,o,r){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=r*(a/3);break;case i.LINES:e.lines+=r*(a/2);break;case i.LINE_STRIP:e.lines+=r*(a-1);break;case i.LINE_LOOP:e.lines+=r*a;break;case i.POINTS:e.points+=r*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _p(i,t,e){const n=new WeakMap,s=new Jt;function a(o,r,l){const c=o.morphTargetInfluences,f=r.morphAttributes.position||r.morphAttributes.normal||r.morphAttributes.color,d=f!==void 0?f.length:0;let p=n.get(r);if(p===void 0||p.count!==d){let b=function(){A.dispose(),n.delete(r),r.removeEventListener("dispose",b)};var h=b;p!==void 0&&p.texture.dispose();const m=r.morphAttributes.position!==void 0,_=r.morphAttributes.normal!==void 0,g=r.morphAttributes.color!==void 0,u=r.morphAttributes.position||[],x=r.morphAttributes.normal||[],M=r.morphAttributes.color||[];let v=0;m===!0&&(v=1),_===!0&&(v=2),g===!0&&(v=3);let P=r.attributes.position.count*v,C=1;P>t.maxTextureSize&&(C=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const T=new Float32Array(P*C*4*d),A=new _c(T,P,C,d);A.type=xn,A.needsUpdate=!0;const S=v*4;for(let O=0;O<d;O++){const z=u[O],H=x[O],W=M[O],$=P*C*4*O;for(let G=0;G<z.count;G++){const K=G*S;m===!0&&(s.fromBufferAttribute(z,G),T[$+K+0]=s.x,T[$+K+1]=s.y,T[$+K+2]=s.z,T[$+K+3]=0),_===!0&&(s.fromBufferAttribute(H,G),T[$+K+4]=s.x,T[$+K+5]=s.y,T[$+K+6]=s.z,T[$+K+7]=0),g===!0&&(s.fromBufferAttribute(W,G),T[$+K+8]=s.x,T[$+K+9]=s.y,T[$+K+10]=s.z,T[$+K+11]=W.itemSize===4?s.w:1)}}p={count:d,texture:A,size:new J(P,C)},n.set(r,p),r.addEventListener("dispose",b)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let g=0;g<c.length;g++)m+=c[g];const _=r.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",_),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:a}}function xp(i,t,e,n){let s=new WeakMap;function a(l){const c=n.render.frame,f=l.geometry,d=t.get(l,f);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",r)===!1&&l.addEventListener("dispose",r),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const p=l.skeleton;s.get(p)!==c&&(p.update(),s.set(p,c))}return d}function o(){s=new WeakMap}function r(l){const c=l.target;c.removeEventListener("dispose",r),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:o}}class wc extends Re{constructor(t,e,n,s,a,o,r,l,c,f=Di){if(f!==Di&&f!==Vi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&f===Di&&(n=ai),n===void 0&&f===Vi&&(n=ki),super(null,s,a,o,r,l,f,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=r!==void 0?r:Qe,this.minFilter=l!==void 0?l:Qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const Ac=new Re,ml=new wc(1,1),Rc=new _c,Pc=new iu,Oc=new Ec,gl=[],_l=[],xl=new Float32Array(16),vl=new Float32Array(9),Ml=new Float32Array(4);function Xi(i,t,e){const n=i[0];if(n<=0||n>0)return i;const s=t*e;let a=gl[s];if(a===void 0&&(a=new Float32Array(s),gl[s]=a),t!==0){n.toArray(a,0);for(let o=1,r=0;o!==t;++o)r+=e,i[o].toArray(a,r)}return a}function pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function me(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function xa(i,t){let e=_l[t];e===void 0&&(e=new Int32Array(t),_l[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function vp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2fv(this.addr,t),me(e,t)}}function yp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;i.uniform3fv(this.addr,t),me(e,t)}}function bp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4fv(this.addr,t),me(e,t)}}function Sp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;Ml.set(n),i.uniformMatrix2fv(this.addr,!1,Ml),me(e,n)}}function Ep(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;vl.set(n),i.uniformMatrix3fv(this.addr,!1,vl),me(e,n)}}function Cp(i,t){const e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),me(e,t)}else{if(pe(e,n))return;xl.set(n),i.uniformMatrix4fv(this.addr,!1,xl),me(e,n)}}function Tp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2iv(this.addr,t),me(e,t)}}function Ap(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3iv(this.addr,t),me(e,t)}}function Rp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4iv(this.addr,t),me(e,t)}}function Pp(i,t){const e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Op(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;i.uniform2uiv(this.addr,t),me(e,t)}}function Lp(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;i.uniform3uiv(this.addr,t),me(e,t)}}function Np(i,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;i.uniform4uiv(this.addr,t),me(e,t)}}function Ip(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let a;this.type===i.SAMPLER_2D_SHADOW?(ml.compareFunction=pc,a=ml):a=Ac,e.setTexture2D(t||a,s)}function Dp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Pc,s)}function Up(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Oc,s)}function Hp(i,t,e){const n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Rc,s)}function Fp(i){switch(i){case 5126:return vp;case 35664:return Mp;case 35665:return yp;case 35666:return bp;case 35674:return Sp;case 35675:return Ep;case 35676:return Cp;case 5124:case 35670:return Tp;case 35667:case 35671:return wp;case 35668:case 35672:return Ap;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return Op;case 36295:return Lp;case 36296:return Np;case 35678:case 36198:case 36298:case 36306:case 35682:return Ip;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Up;case 36289:case 36303:case 36311:case 36292:return Hp}}function Bp(i,t){i.uniform1fv(this.addr,t)}function zp(i,t){const e=Xi(t,this.size,2);i.uniform2fv(this.addr,e)}function Gp(i,t){const e=Xi(t,this.size,3);i.uniform3fv(this.addr,e)}function kp(i,t){const e=Xi(t,this.size,4);i.uniform4fv(this.addr,e)}function Vp(i,t){const e=Xi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Wp(i,t){const e=Xi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qp(i,t){const e=Xi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Xp(i,t){i.uniform1iv(this.addr,t)}function $p(i,t){i.uniform2iv(this.addr,t)}function Yp(i,t){i.uniform3iv(this.addr,t)}function Zp(i,t){i.uniform4iv(this.addr,t)}function jp(i,t){i.uniform1uiv(this.addr,t)}function Kp(i,t){i.uniform2uiv(this.addr,t)}function Jp(i,t){i.uniform3uiv(this.addr,t)}function Qp(i,t){i.uniform4uiv(this.addr,t)}function tm(i,t,e){const n=this.cache,s=t.length,a=xa(e,s);pe(n,a)||(i.uniform1iv(this.addr,a),me(n,a));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Ac,a[o])}function em(i,t,e){const n=this.cache,s=t.length,a=xa(e,s);pe(n,a)||(i.uniform1iv(this.addr,a),me(n,a));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||Pc,a[o])}function nm(i,t,e){const n=this.cache,s=t.length,a=xa(e,s);pe(n,a)||(i.uniform1iv(this.addr,a),me(n,a));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||Oc,a[o])}function im(i,t,e){const n=this.cache,s=t.length,a=xa(e,s);pe(n,a)||(i.uniform1iv(this.addr,a),me(n,a));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||Rc,a[o])}function sm(i){switch(i){case 5126:return Bp;case 35664:return zp;case 35665:return Gp;case 35666:return kp;case 35674:return Vp;case 35675:return Wp;case 35676:return qp;case 5124:case 35670:return Xp;case 35667:case 35671:return $p;case 35668:case 35672:return Yp;case 35669:case 35673:return Zp;case 5125:return jp;case 36294:return Kp;case 36295:return Jp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return tm;case 35679:case 36299:case 36307:return em;case 35680:case 36300:case 36308:case 36293:return nm;case 36289:case 36303:case 36311:case 36292:return im}}class am{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Fp(e.type)}}class rm{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=sm(e.type)}}class om{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){const s=this.seq;for(let a=0,o=s.length;a!==o;++a){const r=s[a];r.setValue(t,e[r.id],n)}}}const Ya=/(\w+)(\])?(\[|\.)?/g;function yl(i,t){i.seq.push(t),i.map[t.id]=t}function lm(i,t,e){const n=i.name,s=n.length;for(Ya.lastIndex=0;;){const a=Ya.exec(n),o=Ya.lastIndex;let r=a[1];const l=a[2]==="]",c=a[3];if(l&&(r=r|0),c===void 0||c==="["&&o+2===s){yl(e,c===void 0?new am(r,i,t):new rm(r,i,t));break}else{let d=e.map[r];d===void 0&&(d=new om(r),yl(e,d)),e=d}}}class na{constructor(t,e){this.seq=[],this.map={};const n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){const a=t.getActiveUniform(e,s),o=t.getUniformLocation(e,a.name);lm(a,o,this)}}setValue(t,e,n,s){const a=this.map[e];a!==void 0&&a.setValue(t,n,s)}setOptional(t,e,n){const s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let a=0,o=e.length;a!==o;++a){const r=e[a],l=n[r.id];l.needsUpdate!==!1&&r.setValue(t,l.value,s)}}static seqWithValue(t,e){const n=[];for(let s=0,a=t.length;s!==a;++s){const o=t[s];o.id in e&&n.push(o)}return n}}function bl(i,t,e){const n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}const cm=37297;let hm=0;function um(i,t){const e=i.split(`
`),n=[],s=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let o=s;o<a;o++){const r=o+1;n.push(`${r===t?">":" "} ${r}: ${e[o]}`)}return n.join(`
`)}const Sl=new Nt;function dm(i){Wt._getMatrix(Sl,Wt.workingColorSpace,i);const t=`mat3( ${Sl.elements.map(e=>e.toFixed(4))} )`;switch(Wt.getTransfer(i)){case ga:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function El(i,t,e){const n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return e.toUpperCase()+`

`+s+`

`+um(i.getShaderSource(t),o)}else return s}function fm(i,t){const e=dm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function pm(i,t){let e;switch(t){case Ph:e="Linear";break;case Oh:e="Reinhard";break;case Lh:e="Cineon";break;case eo:e="ACESFilmic";break;case Ih:e="AgX";break;case Dh:e="Neutral";break;case Nh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const ks=new R;function mm(){Wt.getLuminanceCoefficients(ks);const i=ks.x.toFixed(4),t=ks.y.toFixed(4),e=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ss).join(`
`)}function _m(i){const t=[];for(const e in i){const n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function xm(i,t){const e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){const a=i.getActiveAttrib(t,s),o=a.name;let r=1;a.type===i.FLOAT_MAT2&&(r=2),a.type===i.FLOAT_MAT3&&(r=3),a.type===i.FLOAT_MAT4&&(r=4),e[o]={type:a.type,location:i.getAttribLocation(t,o),locationSize:r}}return e}function ss(i){return i!==""}function Cl(i,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Tl(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const vm=/^[ \t]*#include +<([\w\d./]+)>/gm;function $r(i){return i.replace(vm,ym)}const Mm=new Map;function ym(i,t){let e=Dt[t];if(e===void 0){const n=Mm.get(t);if(n!==void 0)e=Dt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return $r(e)}const bm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wl(i){return i.replace(bm,Sm)}function Sm(i,t,e,n){let s="";for(let a=parseInt(t);a<parseInt(e);a++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return s}function Al(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Em(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ql?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===tc?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===_n&&(t="SHADOWMAP_TYPE_VSM"),t}function Cm(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case zi:case Gi:t="ENVMAP_TYPE_CUBE";break;case ma:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Tm(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Gi:t="ENVMAP_MODE_REFRACTION";break}return t}function wm(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case ec:t="ENVMAP_BLENDING_MULTIPLY";break;case Ah:t="ENVMAP_BLENDING_MIX";break;case Rh:t="ENVMAP_BLENDING_ADD";break}return t}function Am(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function Rm(i,t,e,n){const s=i.getContext(),a=e.defines;let o=e.vertexShader,r=e.fragmentShader;const l=Em(e),c=Cm(e),f=Tm(e),d=wm(e),p=Am(e),h=gm(e),m=_m(a),_=s.createProgram();let g,u,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ss).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(ss).join(`
`),u.length>0&&(u+=`
`)):(g=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ss).join(`
`),u=[Al(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==zn?"#define TONE_MAPPING":"",e.toneMapping!==zn?Dt.tonemapping_pars_fragment:"",e.toneMapping!==zn?pm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,fm("linearToOutputTexel",e.outputColorSpace),mm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ss).join(`
`)),o=$r(o),o=Cl(o,e),o=Tl(o,e),r=$r(r),r=Cl(r,e),r=Tl(r,e),o=wl(o),r=wl(r),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,g=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===ko?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ko?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const M=x+g+o,v=x+u+r,P=bl(s,s.VERTEX_SHADER,M),C=bl(s,s.FRAGMENT_SHADER,v);s.attachShader(_,P),s.attachShader(_,C),e.index0AttributeName!==void 0?s.bindAttribLocation(_,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(_,0,"position"),s.linkProgram(_);function T(O){if(i.debug.checkShaderErrors){const z=s.getProgramInfoLog(_).trim(),H=s.getShaderInfoLog(P).trim(),W=s.getShaderInfoLog(C).trim();let $=!0,G=!0;if(s.getProgramParameter(_,s.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,_,P,C);else{const K=El(s,P,"vertex"),V=El(s,C,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(_,s.VALIDATE_STATUS)+`

Material Name: `+O.name+`
Material Type: `+O.type+`

Program Info Log: `+z+`
`+K+`
`+V)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(H===""||W==="")&&(G=!1);G&&(O.diagnostics={runnable:$,programLog:z,vertexShader:{log:H,prefix:g},fragmentShader:{log:W,prefix:u}})}s.deleteShader(P),s.deleteShader(C),A=new na(s,_),S=xm(s,_)}let A;this.getUniforms=function(){return A===void 0&&T(this),A};let S;this.getAttributes=function(){return S===void 0&&T(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(_,cm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(_),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=hm++,this.cacheKey=t,this.usedTimes=1,this.program=_,this.vertexShader=P,this.fragmentShader=C,this}let Pm=0;class Om{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),a=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(a)===!1&&(o.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){const e=this.shaderCache;let n=e.get(t);return n===void 0&&(n=new Lm(t),e.set(t,n)),n}}class Lm{constructor(t){this.id=Pm++,this.code=t,this.usedTimes=0}}function Nm(i,t,e,n,s,a,o){const r=new xc,l=new Om,c=new Set,f=[],d=s.logarithmicDepthBuffer,p=s.vertexTextures;let h=s.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,b,O,z,H){const W=z.fog,$=H.geometry,G=S.isMeshStandardMaterial?z.environment:null,K=(S.isMeshStandardMaterial?e:t).get(S.envMap||G),V=K&&K.mapping===ma?K.image.height:null,at=m[S.type];S.precision!==null&&(h=s.getMaxPrecision(S.precision),h!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",h,"instead."));const dt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,St=dt!==void 0?dt.length:0;let Ut=0;$.morphAttributes.position!==void 0&&(Ut=1),$.morphAttributes.normal!==void 0&&(Ut=2),$.morphAttributes.color!==void 0&&(Ut=3);let te,X,et,Mt;if(at){const Yt=sn[at];te=Yt.vertexShader,X=Yt.fragmentShader}else te=S.vertexShader,X=S.fragmentShader,l.update(S),et=l.getVertexShaderID(S),Mt=l.getFragmentShaderID(S);const rt=i.getRenderTarget(),wt=i.state.buffers.depth.getReversed(),Pt=H.isInstancedMesh===!0,Ht=H.isBatchedMesh===!0,oe=!!S.map,kt=!!S.matcap,he=!!K,D=!!S.aoMap,He=!!S.lightMap,Bt=!!S.bumpMap,zt=!!S.normalMap,Ct=!!S.displacementMap,se=!!S.emissiveMap,Et=!!S.metalnessMap,w=!!S.roughnessMap,y=S.anisotropy>0,U=S.clearcoat>0,Y=S.dispersion>0,j=S.iridescence>0,q=S.sheen>0,yt=S.transmission>0,ot=y&&!!S.anisotropyMap,ft=U&&!!S.clearcoatMap,Vt=U&&!!S.clearcoatNormalMap,Q=U&&!!S.clearcoatRoughnessMap,pt=j&&!!S.iridescenceMap,Tt=j&&!!S.iridescenceThicknessMap,At=q&&!!S.sheenColorMap,mt=q&&!!S.sheenRoughnessMap,Gt=!!S.specularMap,It=!!S.specularColorMap,ee=!!S.specularIntensityMap,L=yt&&!!S.transmissionMap,st=yt&&!!S.thicknessMap,k=!!S.gradientMap,Z=!!S.alphaMap,ht=S.alphaTest>0,lt=!!S.alphaHash,Ot=!!S.extensions;let ce=zn;S.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ce=i.toneMapping);const be={shaderID:at,shaderType:S.type,shaderName:S.name,vertexShader:te,fragmentShader:X,defines:S.defines,customVertexShaderID:et,customFragmentShaderID:Mt,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:h,batching:Ht,batchingColor:Ht&&H._colorsTexture!==null,instancing:Pt,instancingColor:Pt&&H.instanceColor!==null,instancingMorph:Pt&&H.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:rt===null?i.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:qi,alphaToCoverage:!!S.alphaToCoverage,map:oe,matcap:kt,envMap:he,envMapMode:he&&K.mapping,envMapCubeUVHeight:V,aoMap:D,lightMap:He,bumpMap:Bt,normalMap:zt,displacementMap:p&&Ct,emissiveMap:se,normalMapObjectSpace:zt&&S.normalMapType===Bh,normalMapTangentSpace:zt&&S.normalMapType===fc,metalnessMap:Et,roughnessMap:w,anisotropy:y,anisotropyMap:ot,clearcoat:U,clearcoatMap:ft,clearcoatNormalMap:Vt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:j,iridescenceMap:pt,iridescenceThicknessMap:Tt,sheen:q,sheenColorMap:At,sheenRoughnessMap:mt,specularMap:Gt,specularColorMap:It,specularIntensityMap:ee,transmission:yt,transmissionMap:L,thicknessMap:st,gradientMap:k,opaque:S.transparent===!1&&S.blending===ii&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ht,alphaHash:lt,combine:S.combine,mapUv:oe&&_(S.map.channel),aoMapUv:D&&_(S.aoMap.channel),lightMapUv:He&&_(S.lightMap.channel),bumpMapUv:Bt&&_(S.bumpMap.channel),normalMapUv:zt&&_(S.normalMap.channel),displacementMapUv:Ct&&_(S.displacementMap.channel),emissiveMapUv:se&&_(S.emissiveMap.channel),metalnessMapUv:Et&&_(S.metalnessMap.channel),roughnessMapUv:w&&_(S.roughnessMap.channel),anisotropyMapUv:ot&&_(S.anisotropyMap.channel),clearcoatMapUv:ft&&_(S.clearcoatMap.channel),clearcoatNormalMapUv:Vt&&_(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(S.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&_(S.iridescenceMap.channel),iridescenceThicknessMapUv:Tt&&_(S.iridescenceThicknessMap.channel),sheenColorMapUv:At&&_(S.sheenColorMap.channel),sheenRoughnessMapUv:mt&&_(S.sheenRoughnessMap.channel),specularMapUv:Gt&&_(S.specularMap.channel),specularColorMapUv:It&&_(S.specularColorMap.channel),specularIntensityMapUv:ee&&_(S.specularIntensityMap.channel),transmissionMapUv:L&&_(S.transmissionMap.channel),thicknessMapUv:st&&_(S.thicknessMap.channel),alphaMapUv:Z&&_(S.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(zt||y),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!$.attributes.uv&&(oe||Z),fog:!!W,useFog:S.fog===!0,fogExp2:!!W&&W.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:wt,skinning:H.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:St,morphTextureStride:Ut,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&O.length>0,shadowMapType:i.shadowMap.type,toneMapping:ce,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&Wt.getTransfer(S.map.colorSpace)===Zt,decodeVideoTextureEmissive:se&&S.emissiveMap.isVideoTexture===!0&&Wt.getTransfer(S.emissiveMap.colorSpace)===Zt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Ue,flipSided:S.side===Ae,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Ot&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&S.extensions.multiDraw===!0||Ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return be.vertexUv1s=c.has(1),be.vertexUv2s=c.has(2),be.vertexUv3s=c.has(3),c.clear(),be}function u(S){const b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(const O in S.defines)b.push(O),b.push(S.defines[O]);return S.isRawShaderMaterial===!1&&(x(b,S),M(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function x(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function M(S,b){r.disableAll(),b.supportsVertexTextures&&r.enable(0),b.instancing&&r.enable(1),b.instancingColor&&r.enable(2),b.instancingMorph&&r.enable(3),b.matcap&&r.enable(4),b.envMap&&r.enable(5),b.normalMapObjectSpace&&r.enable(6),b.normalMapTangentSpace&&r.enable(7),b.clearcoat&&r.enable(8),b.iridescence&&r.enable(9),b.alphaTest&&r.enable(10),b.vertexColors&&r.enable(11),b.vertexAlphas&&r.enable(12),b.vertexUv1s&&r.enable(13),b.vertexUv2s&&r.enable(14),b.vertexUv3s&&r.enable(15),b.vertexTangents&&r.enable(16),b.anisotropy&&r.enable(17),b.alphaHash&&r.enable(18),b.batching&&r.enable(19),b.dispersion&&r.enable(20),b.batchingColor&&r.enable(21),S.push(r.mask),r.disableAll(),b.fog&&r.enable(0),b.useFog&&r.enable(1),b.flatShading&&r.enable(2),b.logarithmicDepthBuffer&&r.enable(3),b.reverseDepthBuffer&&r.enable(4),b.skinning&&r.enable(5),b.morphTargets&&r.enable(6),b.morphNormals&&r.enable(7),b.morphColors&&r.enable(8),b.premultipliedAlpha&&r.enable(9),b.shadowMapEnabled&&r.enable(10),b.doubleSided&&r.enable(11),b.flipSided&&r.enable(12),b.useDepthPacking&&r.enable(13),b.dithering&&r.enable(14),b.transmission&&r.enable(15),b.sheen&&r.enable(16),b.opaque&&r.enable(17),b.pointsUvs&&r.enable(18),b.decodeVideoTexture&&r.enable(19),b.decodeVideoTextureEmissive&&r.enable(20),b.alphaToCoverage&&r.enable(21),S.push(r.mask)}function v(S){const b=m[S.type];let O;if(b){const z=sn[b];O=mu.clone(z.uniforms)}else O=S.uniforms;return O}function P(S,b){let O;for(let z=0,H=f.length;z<H;z++){const W=f[z];if(W.cacheKey===b){O=W,++O.usedTimes;break}}return O===void 0&&(O=new Rm(i,b,S,a),f.push(O)),O}function C(S){if(--S.usedTimes===0){const b=f.indexOf(S);f[b]=f[f.length-1],f.pop(),S.destroy()}}function T(S){l.remove(S)}function A(){l.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:v,acquireProgram:P,releaseProgram:C,releaseShaderCache:T,programs:f,dispose:A}}function Im(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let r=i.get(o);return r===void 0&&(r={},i.set(o,r)),r}function n(o){i.delete(o)}function s(o,r,l){i.get(o)[r]=l}function a(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:a}}function Dm(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Rl(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Pl(){const i=[];let t=0;const e=[],n=[],s=[];function a(){t=0,e.length=0,n.length=0,s.length=0}function o(d,p,h,m,_,g){let u=i[t];return u===void 0?(u={id:d.id,object:d,geometry:p,material:h,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},i[t]=u):(u.id=d.id,u.object=d,u.geometry=p,u.material=h,u.groupOrder=m,u.renderOrder=d.renderOrder,u.z=_,u.group=g),t++,u}function r(d,p,h,m,_,g){const u=o(d,p,h,m,_,g);h.transmission>0?n.push(u):h.transparent===!0?s.push(u):e.push(u)}function l(d,p,h,m,_,g){const u=o(d,p,h,m,_,g);h.transmission>0?n.unshift(u):h.transparent===!0?s.unshift(u):e.unshift(u)}function c(d,p){e.length>1&&e.sort(d||Dm),n.length>1&&n.sort(p||Rl),s.length>1&&s.sort(p||Rl)}function f(){for(let d=t,p=i.length;d<p;d++){const h=i[d];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:s,init:a,push:r,unshift:l,finish:f,sort:c}}function Um(){let i=new WeakMap;function t(n,s){const a=i.get(n);let o;return a===void 0?(o=new Pl,i.set(n,[o])):s>=a.length?(o=new Pl,a.push(o)):o=a[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Hm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new ut};break;case"SpotLight":e={position:new R,direction:new R,color:new ut,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new ut,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new ut,groundColor:new ut};break;case"RectAreaLight":e={color:new ut,position:new R,halfWidth:new R,halfHeight:new R};break}return i[t.id]=e,e}}}function Fm(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new J,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}let Bm=0;function zm(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gm(i){const t=new Hm,e=Fm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new R);const s=new R,a=new ie,o=new ie;function r(c){let f=0,d=0,p=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let h=0,m=0,_=0,g=0,u=0,x=0,M=0,v=0,P=0,C=0,T=0;c.sort(zm);for(let S=0,b=c.length;S<b;S++){const O=c[S],z=O.color,H=O.intensity,W=O.distance,$=O.shadow&&O.shadow.map?O.shadow.map.texture:null;if(O.isAmbientLight)f+=z.r*H,d+=z.g*H,p+=z.b*H;else if(O.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(O.sh.coefficients[G],H);T++}else if(O.isDirectionalLight){const G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),O.castShadow){const K=O.shadow,V=e.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.directionalShadow[h]=V,n.directionalShadowMap[h]=$,n.directionalShadowMatrix[h]=O.shadow.matrix,x++}n.directional[h]=G,h++}else if(O.isSpotLight){const G=t.get(O);G.position.setFromMatrixPosition(O.matrixWorld),G.color.copy(z).multiplyScalar(H),G.distance=W,G.coneCos=Math.cos(O.angle),G.penumbraCos=Math.cos(O.angle*(1-O.penumbra)),G.decay=O.decay,n.spot[_]=G;const K=O.shadow;if(O.map&&(n.spotLightMap[P]=O.map,P++,K.updateMatrices(O),O.castShadow&&C++),n.spotLightMatrix[_]=K.matrix,O.castShadow){const V=e.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,n.spotShadow[_]=V,n.spotShadowMap[_]=$,v++}_++}else if(O.isRectAreaLight){const G=t.get(O);G.color.copy(z).multiplyScalar(H),G.halfWidth.set(O.width*.5,0,0),G.halfHeight.set(0,O.height*.5,0),n.rectArea[g]=G,g++}else if(O.isPointLight){const G=t.get(O);if(G.color.copy(O.color).multiplyScalar(O.intensity),G.distance=O.distance,G.decay=O.decay,O.castShadow){const K=O.shadow,V=e.get(O);V.shadowIntensity=K.intensity,V.shadowBias=K.bias,V.shadowNormalBias=K.normalBias,V.shadowRadius=K.radius,V.shadowMapSize=K.mapSize,V.shadowCameraNear=K.camera.near,V.shadowCameraFar=K.camera.far,n.pointShadow[m]=V,n.pointShadowMap[m]=$,n.pointShadowMatrix[m]=O.shadow.matrix,M++}n.point[m]=G,m++}else if(O.isHemisphereLight){const G=t.get(O);G.skyColor.copy(O.color).multiplyScalar(H),G.groundColor.copy(O.groundColor).multiplyScalar(H),n.hemi[u]=G,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=it.LTC_FLOAT_1,n.rectAreaLTC2=it.LTC_FLOAT_2):(n.rectAreaLTC1=it.LTC_HALF_1,n.rectAreaLTC2=it.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=p;const A=n.hash;(A.directionalLength!==h||A.pointLength!==m||A.spotLength!==_||A.rectAreaLength!==g||A.hemiLength!==u||A.numDirectionalShadows!==x||A.numPointShadows!==M||A.numSpotShadows!==v||A.numSpotMaps!==P||A.numLightProbes!==T)&&(n.directional.length=h,n.spot.length=_,n.rectArea.length=g,n.point.length=m,n.hemi.length=u,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=v+P-C,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=C,n.numLightProbes=T,A.directionalLength=h,A.pointLength=m,A.spotLength=_,A.rectAreaLength=g,A.hemiLength=u,A.numDirectionalShadows=x,A.numPointShadows=M,A.numSpotShadows=v,A.numSpotMaps=P,A.numLightProbes=T,n.version=Bm++)}function l(c,f){let d=0,p=0,h=0,m=0,_=0;const g=f.matrixWorldInverse;for(let u=0,x=c.length;u<x;u++){const M=c[u];if(M.isDirectionalLight){const v=n.directional[d];v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),d++}else if(M.isSpotLight){const v=n.spot[h];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),h++}else if(M.isRectAreaLight){const v=n.rectArea[m];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),o.identity(),a.copy(M.matrixWorld),a.premultiply(g),o.extractRotation(a),v.halfWidth.set(M.width*.5,0,0),v.halfHeight.set(0,M.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),m++}else if(M.isPointLight){const v=n.point[p];v.position.setFromMatrixPosition(M.matrixWorld),v.position.applyMatrix4(g),p++}else if(M.isHemisphereLight){const v=n.hemi[_];v.direction.setFromMatrixPosition(M.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:r,setupView:l,state:n}}function Ol(i){const t=new Gm(i),e=[],n=[];function s(f){c.camera=f,e.length=0,n.length=0}function a(f){e.push(f)}function o(f){n.push(f)}function r(){t.setup(e)}function l(f){t.setupView(e,f)}const c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:r,setupLightsView:l,pushLight:a,pushShadow:o}}function km(i){let t=new WeakMap;function e(s,a=0){const o=t.get(s);let r;return o===void 0?(r=new Ol(i),t.set(s,[r])):a>=o.length?(r=new Ol(i),o.push(r)):r=o[a],r}function n(){t=new WeakMap}return{get:e,dispose:n}}class Vm extends ci{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Wm extends ci{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const qm=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xm=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function $m(i,t,e){let n=new co;const s=new J,a=new J,o=new Jt,r=new Vm({depthPacking:Fh}),l=new Wm,c={},f=e.maxTextureSize,d={[bn]:Ae,[Ae]:bn,[Ue]:Ue},p=new kn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new J},radius:{value:4}},vertexShader:qm,fragmentShader:Xm}),h=p.clone();h.defines.HORIZONTAL_PASS=1;const m=new ye;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new nt(m,p),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ql;let u=this.type;this.render=function(C,T,A){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||C.length===0)return;const S=i.getRenderTarget(),b=i.getActiveCubeFace(),O=i.getActiveMipmapLevel(),z=i.state;z.setBlending(Bn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);const H=u!==_n&&this.type===_n,W=u===_n&&this.type!==_n;for(let $=0,G=C.length;$<G;$++){const K=C[$],V=K.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",K,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);const at=V.getFrameExtents();if(s.multiply(at),a.copy(V.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(a.x=Math.floor(f/at.x),s.x=a.x*at.x,V.mapSize.x=a.x),s.y>f&&(a.y=Math.floor(f/at.y),s.y=a.y*at.y,V.mapSize.y=a.y)),V.map===null||H===!0||W===!0){const St=this.type!==_n?{minFilter:Qe,magFilter:Qe}:{};V.map!==null&&V.map.dispose(),V.map=new ri(s.x,s.y,St),V.map.texture.name=K.name+".shadowMap",V.camera.updateProjectionMatrix()}i.setRenderTarget(V.map),i.clear();const dt=V.getViewportCount();for(let St=0;St<dt;St++){const Ut=V.getViewport(St);o.set(a.x*Ut.x,a.y*Ut.y,a.x*Ut.z,a.y*Ut.w),z.viewport(o),V.updateMatrices(K,St),n=V.getFrustum(),v(T,A,V.camera,K,this.type)}V.isPointLightShadow!==!0&&this.type===_n&&x(V,A),V.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(S,b,O)};function x(C,T){const A=t.update(_);p.defines.VSM_SAMPLES!==C.blurSamples&&(p.defines.VSM_SAMPLES=C.blurSamples,h.defines.VSM_SAMPLES=C.blurSamples,p.needsUpdate=!0,h.needsUpdate=!0),C.mapPass===null&&(C.mapPass=new ri(s.x,s.y)),p.uniforms.shadow_pass.value=C.map.texture,p.uniforms.resolution.value=C.mapSize,p.uniforms.radius.value=C.radius,i.setRenderTarget(C.mapPass),i.clear(),i.renderBufferDirect(T,null,A,p,_,null),h.uniforms.shadow_pass.value=C.mapPass.texture,h.uniforms.resolution.value=C.mapSize,h.uniforms.radius.value=C.radius,i.setRenderTarget(C.map),i.clear(),i.renderBufferDirect(T,null,A,h,_,null)}function M(C,T,A,S){let b=null;const O=A.isPointLight===!0?C.customDistanceMaterial:C.customDepthMaterial;if(O!==void 0)b=O;else if(b=A.isPointLight===!0?l:r,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const z=b.uuid,H=T.uuid;let W=c[z];W===void 0&&(W={},c[z]=W);let $=W[H];$===void 0&&($=b.clone(),W[H]=$,T.addEventListener("dispose",P)),b=$}if(b.visible=T.visible,b.wireframe=T.wireframe,S===_n?b.side=T.shadowSide!==null?T.shadowSide:T.side:b.side=T.shadowSide!==null?T.shadowSide:d[T.side],b.alphaMap=T.alphaMap,b.alphaTest=T.alphaTest,b.map=T.map,b.clipShadows=T.clipShadows,b.clippingPlanes=T.clippingPlanes,b.clipIntersection=T.clipIntersection,b.displacementMap=T.displacementMap,b.displacementScale=T.displacementScale,b.displacementBias=T.displacementBias,b.wireframeLinewidth=T.wireframeLinewidth,b.linewidth=T.linewidth,A.isPointLight===!0&&b.isMeshDistanceMaterial===!0){const z=i.properties.get(b);z.light=A}return b}function v(C,T,A,S,b){if(C.visible===!1)return;if(C.layers.test(T.layers)&&(C.isMesh||C.isLine||C.isPoints)&&(C.castShadow||C.receiveShadow&&b===_n)&&(!C.frustumCulled||n.intersectsObject(C))){C.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,C.matrixWorld);const H=t.update(C),W=C.material;if(Array.isArray(W)){const $=H.groups;for(let G=0,K=$.length;G<K;G++){const V=$[G],at=W[V.materialIndex];if(at&&at.visible){const dt=M(C,at,S,b);C.onBeforeShadow(i,C,T,A,H,dt,V),i.renderBufferDirect(A,null,H,dt,C,V),C.onAfterShadow(i,C,T,A,H,dt,V)}}}else if(W.visible){const $=M(C,W,S,b);C.onBeforeShadow(i,C,T,A,H,$,null),i.renderBufferDirect(A,null,H,$,C,null),C.onAfterShadow(i,C,T,A,H,$,null)}}const z=C.children;for(let H=0,W=z.length;H<W;H++)v(z[H],T,A,S,b)}function P(C){C.target.removeEventListener("dispose",P);for(const A in c){const S=c[A],b=C.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}const Ym={[cr]:hr,[ur]:pr,[dr]:mr,[Bi]:fr,[hr]:cr,[pr]:ur,[mr]:dr,[fr]:Bi};function Zm(i,t){function e(){let L=!1;const st=new Jt;let k=null;const Z=new Jt(0,0,0,0);return{setMask:function(ht){k!==ht&&!L&&(i.colorMask(ht,ht,ht,ht),k=ht)},setLocked:function(ht){L=ht},setClear:function(ht,lt,Ot,ce,be){be===!0&&(ht*=ce,lt*=ce,Ot*=ce),st.set(ht,lt,Ot,ce),Z.equals(st)===!1&&(i.clearColor(ht,lt,Ot,ce),Z.copy(st))},reset:function(){L=!1,k=null,Z.set(-1,0,0,0)}}}function n(){let L=!1,st=!1,k=null,Z=null,ht=null;return{setReversed:function(lt){if(st!==lt){const Ot=t.get("EXT_clip_control");st?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);const ce=ht;ht=null,this.setClear(ce)}st=lt},getReversed:function(){return st},setTest:function(lt){lt?rt(i.DEPTH_TEST):wt(i.DEPTH_TEST)},setMask:function(lt){k!==lt&&!L&&(i.depthMask(lt),k=lt)},setFunc:function(lt){if(st&&(lt=Ym[lt]),Z!==lt){switch(lt){case cr:i.depthFunc(i.NEVER);break;case hr:i.depthFunc(i.ALWAYS);break;case ur:i.depthFunc(i.LESS);break;case Bi:i.depthFunc(i.LEQUAL);break;case dr:i.depthFunc(i.EQUAL);break;case fr:i.depthFunc(i.GEQUAL);break;case pr:i.depthFunc(i.GREATER);break;case mr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=lt}},setLocked:function(lt){L=lt},setClear:function(lt){ht!==lt&&(st&&(lt=1-lt),i.clearDepth(lt),ht=lt)},reset:function(){L=!1,k=null,Z=null,ht=null,st=!1}}}function s(){let L=!1,st=null,k=null,Z=null,ht=null,lt=null,Ot=null,ce=null,be=null;return{setTest:function(Yt){L||(Yt?rt(i.STENCIL_TEST):wt(i.STENCIL_TEST))},setMask:function(Yt){st!==Yt&&!L&&(i.stencilMask(Yt),st=Yt)},setFunc:function(Yt,We,hn){(k!==Yt||Z!==We||ht!==hn)&&(i.stencilFunc(Yt,We,hn),k=Yt,Z=We,ht=hn)},setOp:function(Yt,We,hn){(lt!==Yt||Ot!==We||ce!==hn)&&(i.stencilOp(Yt,We,hn),lt=Yt,Ot=We,ce=hn)},setLocked:function(Yt){L=Yt},setClear:function(Yt){be!==Yt&&(i.clearStencil(Yt),be=Yt)},reset:function(){L=!1,st=null,k=null,Z=null,ht=null,lt=null,Ot=null,ce=null,be=null}}}const a=new e,o=new n,r=new s,l=new WeakMap,c=new WeakMap;let f={},d={},p=new WeakMap,h=[],m=null,_=!1,g=null,u=null,x=null,M=null,v=null,P=null,C=null,T=new ut(0,0,0),A=0,S=!1,b=null,O=null,z=null,H=null,W=null;const $=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,K=0;const V=i.getParameter(i.VERSION);V.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(V)[1]),G=K>=1):V.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(V)[1]),G=K>=2);let at=null,dt={};const St=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),te=new Jt().fromArray(St),X=new Jt().fromArray(Ut);function et(L,st,k,Z){const ht=new Uint8Array(4),lt=i.createTexture();i.bindTexture(L,lt),i.texParameteri(L,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(L,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ot=0;Ot<k;Ot++)L===i.TEXTURE_3D||L===i.TEXTURE_2D_ARRAY?i.texImage3D(st,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ht):i.texImage2D(st+Ot,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ht);return lt}const Mt={};Mt[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),Mt[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Mt[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Mt[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),r.setClear(0),rt(i.DEPTH_TEST),o.setFunc(Bi),Bt(!1),zt(Fo),rt(i.CULL_FACE),D(Bn);function rt(L){f[L]!==!0&&(i.enable(L),f[L]=!0)}function wt(L){f[L]!==!1&&(i.disable(L),f[L]=!1)}function Pt(L,st){return d[L]!==st?(i.bindFramebuffer(L,st),d[L]=st,L===i.DRAW_FRAMEBUFFER&&(d[i.FRAMEBUFFER]=st),L===i.FRAMEBUFFER&&(d[i.DRAW_FRAMEBUFFER]=st),!0):!1}function Ht(L,st){let k=h,Z=!1;if(L){k=p.get(st),k===void 0&&(k=[],p.set(st,k));const ht=L.textures;if(k.length!==ht.length||k[0]!==i.COLOR_ATTACHMENT0){for(let lt=0,Ot=ht.length;lt<Ot;lt++)k[lt]=i.COLOR_ATTACHMENT0+lt;k.length=ht.length,Z=!0}}else k[0]!==i.BACK&&(k[0]=i.BACK,Z=!0);Z&&i.drawBuffers(k)}function oe(L){return m!==L?(i.useProgram(L),m=L,!0):!1}const kt={[Qn]:i.FUNC_ADD,[uh]:i.FUNC_SUBTRACT,[dh]:i.FUNC_REVERSE_SUBTRACT};kt[fh]=i.MIN,kt[ph]=i.MAX;const he={[mh]:i.ZERO,[gh]:i.ONE,[_h]:i.SRC_COLOR,[or]:i.SRC_ALPHA,[Sh]:i.SRC_ALPHA_SATURATE,[yh]:i.DST_COLOR,[vh]:i.DST_ALPHA,[xh]:i.ONE_MINUS_SRC_COLOR,[lr]:i.ONE_MINUS_SRC_ALPHA,[bh]:i.ONE_MINUS_DST_COLOR,[Mh]:i.ONE_MINUS_DST_ALPHA,[Eh]:i.CONSTANT_COLOR,[Ch]:i.ONE_MINUS_CONSTANT_COLOR,[Th]:i.CONSTANT_ALPHA,[wh]:i.ONE_MINUS_CONSTANT_ALPHA};function D(L,st,k,Z,ht,lt,Ot,ce,be,Yt){if(L===Bn){_===!0&&(wt(i.BLEND),_=!1);return}if(_===!1&&(rt(i.BLEND),_=!0),L!==hh){if(L!==g||Yt!==S){if((u!==Qn||v!==Qn)&&(i.blendEquation(i.FUNC_ADD),u=Qn,v=Qn),Yt)switch(L){case ii:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.ONE,i.ONE);break;case Bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case ii:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Jn:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Bo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case zo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}x=null,M=null,P=null,C=null,T.set(0,0,0),A=0,g=L,S=Yt}return}ht=ht||st,lt=lt||k,Ot=Ot||Z,(st!==u||ht!==v)&&(i.blendEquationSeparate(kt[st],kt[ht]),u=st,v=ht),(k!==x||Z!==M||lt!==P||Ot!==C)&&(i.blendFuncSeparate(he[k],he[Z],he[lt],he[Ot]),x=k,M=Z,P=lt,C=Ot),(ce.equals(T)===!1||be!==A)&&(i.blendColor(ce.r,ce.g,ce.b,be),T.copy(ce),A=be),g=L,S=!1}function He(L,st){L.side===Ue?wt(i.CULL_FACE):rt(i.CULL_FACE);let k=L.side===Ae;st&&(k=!k),Bt(k),L.blending===ii&&L.transparent===!1?D(Bn):D(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),o.setFunc(L.depthFunc),o.setTest(L.depthTest),o.setMask(L.depthWrite),a.setMask(L.colorWrite);const Z=L.stencilWrite;r.setTest(Z),Z&&(r.setMask(L.stencilWriteMask),r.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),r.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),se(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?rt(i.SAMPLE_ALPHA_TO_COVERAGE):wt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Bt(L){b!==L&&(L?i.frontFace(i.CW):i.frontFace(i.CCW),b=L)}function zt(L){L!==lh?(rt(i.CULL_FACE),L!==O&&(L===Fo?i.cullFace(i.BACK):L===ch?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):wt(i.CULL_FACE),O=L}function Ct(L){L!==z&&(G&&i.lineWidth(L),z=L)}function se(L,st,k){L?(rt(i.POLYGON_OFFSET_FILL),(H!==st||W!==k)&&(i.polygonOffset(st,k),H=st,W=k)):wt(i.POLYGON_OFFSET_FILL)}function Et(L){L?rt(i.SCISSOR_TEST):wt(i.SCISSOR_TEST)}function w(L){L===void 0&&(L=i.TEXTURE0+$-1),at!==L&&(i.activeTexture(L),at=L)}function y(L,st,k){k===void 0&&(at===null?k=i.TEXTURE0+$-1:k=at);let Z=dt[k];Z===void 0&&(Z={type:void 0,texture:void 0},dt[k]=Z),(Z.type!==L||Z.texture!==st)&&(at!==k&&(i.activeTexture(k),at=k),i.bindTexture(L,st||Mt[L]),Z.type=L,Z.texture=st)}function U(){const L=dt[at];L!==void 0&&L.type!==void 0&&(i.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function yt(){try{i.texSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ot(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function ft(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Vt(){try{i.texStorage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{i.texStorage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function pt(){try{i.texImage2D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Tt(){try{i.texImage3D.apply(i,arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function At(L){te.equals(L)===!1&&(i.scissor(L.x,L.y,L.z,L.w),te.copy(L))}function mt(L){X.equals(L)===!1&&(i.viewport(L.x,L.y,L.z,L.w),X.copy(L))}function Gt(L,st){let k=c.get(st);k===void 0&&(k=new WeakMap,c.set(st,k));let Z=k.get(L);Z===void 0&&(Z=i.getUniformBlockIndex(st,L.name),k.set(L,Z))}function It(L,st){const Z=c.get(st).get(L);l.get(st)!==Z&&(i.uniformBlockBinding(st,Z,L.__bindingPointIndex),l.set(st,Z))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),f={},at=null,dt={},d={},p=new WeakMap,h=[],m=null,_=!1,g=null,u=null,x=null,M=null,v=null,P=null,C=null,T=new ut(0,0,0),A=0,S=!1,b=null,O=null,z=null,H=null,W=null,te.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),a.reset(),o.reset(),r.reset()}return{buffers:{color:a,depth:o,stencil:r},enable:rt,disable:wt,bindFramebuffer:Pt,drawBuffers:Ht,useProgram:oe,setBlending:D,setMaterial:He,setFlipSided:Bt,setCullFace:zt,setLineWidth:Ct,setPolygonOffset:se,setScissorTest:Et,activeTexture:w,bindTexture:y,unbindTexture:U,compressedTexImage2D:Y,compressedTexImage3D:j,texImage2D:pt,texImage3D:Tt,updateUBOMapping:Gt,uniformBlockBinding:It,texStorage2D:Vt,texStorage3D:Q,texSubImage2D:q,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:At,viewport:mt,reset:ee}}function Ll(i,t,e,n){const s=jm(n);switch(e){case rc:return i*t;case lc:return i*t;case cc:return i*t*2;case hc:return i*t/s.components*s.byteLength;case ao:return i*t/s.components*s.byteLength;case uc:return i*t*2/s.components*s.byteLength;case ro:return i*t*2/s.components*s.byteLength;case oc:return i*t*3/s.components*s.byteLength;case Je:return i*t*4/s.components*s.byteLength;case oo:return i*t*4/s.components*s.byteLength;case js:case Ks:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Js:case Qs:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mr:case br:return Math.max(i,16)*Math.max(t,8)/4;case vr:case yr:return Math.max(i,8)*Math.max(t,8)/2;case Sr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Tr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case wr:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Ar:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Rr:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Pr:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Or:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Lr:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Nr:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Ir:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Dr:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ur:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Hr:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Fr:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Br:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case ta:case zr:case Gr:return Math.ceil(i/4)*Math.ceil(t/4)*16;case dc:case kr:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Vr:case Wr:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function jm(i){switch(i){case Sn:case ic:return{byteLength:1,components:1};case ds:case sc:case fs:return{byteLength:2,components:1};case io:case so:return{byteLength:2,components:4};case ai:case no:case xn:return{byteLength:4,components:1};case ac:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Km(i,t,e,n,s,a,o){const r=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new J,f=new WeakMap;let d;const p=new WeakMap;let h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(w,y){return h?new OffscreenCanvas(w,y):la("canvas")}function _(w,y,U){let Y=1;const j=Et(w);if((j.width>U||j.height>U)&&(Y=U/Math.max(j.width,j.height)),Y<1)if(typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&w instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&w instanceof ImageBitmap||typeof VideoFrame<"u"&&w instanceof VideoFrame){const q=Math.floor(Y*j.width),yt=Math.floor(Y*j.height);d===void 0&&(d=m(q,yt));const ot=y?m(q,yt):d;return ot.width=q,ot.height=yt,ot.getContext("2d").drawImage(w,0,0,q,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+q+"x"+yt+")."),ot}else return"data"in w&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),w;return w}function g(w){return w.generateMipmaps}function u(w){i.generateMipmap(w)}function x(w){return w.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:w.isWebGL3DRenderTarget?i.TEXTURE_3D:w.isWebGLArrayRenderTarget||w.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(w,y,U,Y,j=!1){if(w!==null){if(i[w]!==void 0)return i[w];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+w+"'")}let q=y;if(y===i.RED&&(U===i.FLOAT&&(q=i.R32F),U===i.HALF_FLOAT&&(q=i.R16F),U===i.UNSIGNED_BYTE&&(q=i.R8)),y===i.RED_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.R8UI),U===i.UNSIGNED_SHORT&&(q=i.R16UI),U===i.UNSIGNED_INT&&(q=i.R32UI),U===i.BYTE&&(q=i.R8I),U===i.SHORT&&(q=i.R16I),U===i.INT&&(q=i.R32I)),y===i.RG&&(U===i.FLOAT&&(q=i.RG32F),U===i.HALF_FLOAT&&(q=i.RG16F),U===i.UNSIGNED_BYTE&&(q=i.RG8)),y===i.RG_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RG8UI),U===i.UNSIGNED_SHORT&&(q=i.RG16UI),U===i.UNSIGNED_INT&&(q=i.RG32UI),U===i.BYTE&&(q=i.RG8I),U===i.SHORT&&(q=i.RG16I),U===i.INT&&(q=i.RG32I)),y===i.RGB_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGB8UI),U===i.UNSIGNED_SHORT&&(q=i.RGB16UI),U===i.UNSIGNED_INT&&(q=i.RGB32UI),U===i.BYTE&&(q=i.RGB8I),U===i.SHORT&&(q=i.RGB16I),U===i.INT&&(q=i.RGB32I)),y===i.RGBA_INTEGER&&(U===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),U===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),U===i.UNSIGNED_INT&&(q=i.RGBA32UI),U===i.BYTE&&(q=i.RGBA8I),U===i.SHORT&&(q=i.RGBA16I),U===i.INT&&(q=i.RGBA32I)),y===i.RGB&&U===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),y===i.RGBA){const yt=j?ga:Wt.getTransfer(Y);U===i.FLOAT&&(q=i.RGBA32F),U===i.HALF_FLOAT&&(q=i.RGBA16F),U===i.UNSIGNED_BYTE&&(q=yt===Zt?i.SRGB8_ALPHA8:i.RGBA8),U===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),U===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function v(w,y){let U;return w?y===null||y===ai||y===ki?U=i.DEPTH24_STENCIL8:y===xn?U=i.DEPTH32F_STENCIL8:y===ds&&(U=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ai||y===ki?U=i.DEPTH_COMPONENT24:y===xn?U=i.DEPTH_COMPONENT32F:y===ds&&(U=i.DEPTH_COMPONENT16),U}function P(w,y){return g(w)===!0||w.isFramebufferTexture&&w.minFilter!==Qe&&w.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:w.mipmaps!==void 0&&w.mipmaps.length>0?w.mipmaps.length:w.isCompressedTexture&&Array.isArray(w.image)?y.mipmaps.length:1}function C(w){const y=w.target;y.removeEventListener("dispose",C),A(y),y.isVideoTexture&&f.delete(y)}function T(w){const y=w.target;y.removeEventListener("dispose",T),b(y)}function A(w){const y=n.get(w);if(y.__webglInit===void 0)return;const U=w.source,Y=p.get(U);if(Y){const j=Y[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&S(w),Object.keys(Y).length===0&&p.delete(U)}n.remove(w)}function S(w){const y=n.get(w);i.deleteTexture(y.__webglTexture);const U=w.source,Y=p.get(U);delete Y[y.__cacheKey],o.memory.textures--}function b(w){const y=n.get(w);if(w.depthTexture&&(w.depthTexture.dispose(),n.remove(w.depthTexture)),w.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let j=0;j<y.__webglFramebuffer[Y].length;j++)i.deleteFramebuffer(y.__webglFramebuffer[Y][j]);else i.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)i.deleteFramebuffer(y.__webglFramebuffer[Y]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const U=w.textures;for(let Y=0,j=U.length;Y<j;Y++){const q=n.get(U[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(U[Y])}n.remove(w)}let O=0;function z(){O=0}function H(){const w=O;return w>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+w+" texture units while this GPU supports only "+s.maxTextures),O+=1,w}function W(w){const y=[];return y.push(w.wrapS),y.push(w.wrapT),y.push(w.wrapR||0),y.push(w.magFilter),y.push(w.minFilter),y.push(w.anisotropy),y.push(w.internalFormat),y.push(w.format),y.push(w.type),y.push(w.generateMipmaps),y.push(w.premultiplyAlpha),y.push(w.flipY),y.push(w.unpackAlignment),y.push(w.colorSpace),y.join()}function $(w,y){const U=n.get(w);if(w.isVideoTexture&&Ct(w),w.isRenderTargetTexture===!1&&w.version>0&&U.__version!==w.version){const Y=w.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(U,w,y);return}}e.bindTexture(i.TEXTURE_2D,U.__webglTexture,i.TEXTURE0+y)}function G(w,y){const U=n.get(w);if(w.version>0&&U.__version!==w.version){X(U,w,y);return}e.bindTexture(i.TEXTURE_2D_ARRAY,U.__webglTexture,i.TEXTURE0+y)}function K(w,y){const U=n.get(w);if(w.version>0&&U.__version!==w.version){X(U,w,y);return}e.bindTexture(i.TEXTURE_3D,U.__webglTexture,i.TEXTURE0+y)}function V(w,y){const U=n.get(w);if(w.version>0&&U.__version!==w.version){et(U,w,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture,i.TEXTURE0+y)}const at={[us]:i.REPEAT,[ei]:i.CLAMP_TO_EDGE,[xr]:i.MIRRORED_REPEAT},dt={[Qe]:i.NEAREST,[Uh]:i.NEAREST_MIPMAP_NEAREST,[bs]:i.NEAREST_MIPMAP_LINEAR,[on]:i.LINEAR,[ya]:i.LINEAR_MIPMAP_NEAREST,[ni]:i.LINEAR_MIPMAP_LINEAR},St={[zh]:i.NEVER,[Xh]:i.ALWAYS,[Gh]:i.LESS,[pc]:i.LEQUAL,[kh]:i.EQUAL,[qh]:i.GEQUAL,[Vh]:i.GREATER,[Wh]:i.NOTEQUAL};function Ut(w,y){if(y.type===xn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===ya||y.magFilter===bs||y.magFilter===ni||y.minFilter===on||y.minFilter===ya||y.minFilter===bs||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(w,i.TEXTURE_WRAP_S,at[y.wrapS]),i.texParameteri(w,i.TEXTURE_WRAP_T,at[y.wrapT]),(w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY)&&i.texParameteri(w,i.TEXTURE_WRAP_R,at[y.wrapR]),i.texParameteri(w,i.TEXTURE_MAG_FILTER,dt[y.magFilter]),i.texParameteri(w,i.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(i.texParameteri(w,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(w,i.TEXTURE_COMPARE_FUNC,St[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Qe||y.minFilter!==bs&&y.minFilter!==ni||y.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){const U=t.get("EXT_texture_filter_anisotropic");i.texParameterf(w,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function te(w,y){let U=!1;w.__webglInit===void 0&&(w.__webglInit=!0,y.addEventListener("dispose",C));const Y=y.source;let j=p.get(Y);j===void 0&&(j={},p.set(Y,j));const q=W(y);if(q!==w.__cacheKey){j[q]===void 0&&(j[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,U=!0),j[q].usedTimes++;const yt=j[w.__cacheKey];yt!==void 0&&(j[w.__cacheKey].usedTimes--,yt.usedTimes===0&&S(y)),w.__cacheKey=q,w.__webglTexture=j[q].texture}return U}function X(w,y,U){let Y=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=i.TEXTURE_3D);const j=te(w,y),q=y.source;e.bindTexture(Y,w.__webglTexture,i.TEXTURE0+U);const yt=n.get(q);if(q.version!==yt.__version||j===!0){e.activeTexture(i.TEXTURE0+U);const ot=Wt.getPrimaries(Wt.workingColorSpace),ft=y.colorSpace===Hn?null:Wt.getPrimaries(y.colorSpace),Vt=y.colorSpace===Hn||ot===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Vt);let Q=_(y.image,!1,s.maxTextureSize);Q=se(y,Q);const pt=a.convert(y.format,y.colorSpace),Tt=a.convert(y.type);let At=M(y.internalFormat,pt,Tt,y.colorSpace,y.isVideoTexture);Ut(Y,y);let mt;const Gt=y.mipmaps,It=y.isVideoTexture!==!0,ee=yt.__version===void 0||j===!0,L=q.dataReady,st=P(y,Q);if(y.isDepthTexture)At=v(y.format===Vi,y.type),ee&&(It?e.texStorage2D(i.TEXTURE_2D,1,At,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,At,Q.width,Q.height,0,pt,Tt,null));else if(y.isDataTexture)if(Gt.length>0){It&&ee&&e.texStorage2D(i.TEXTURE_2D,st,At,Gt[0].width,Gt[0].height);for(let k=0,Z=Gt.length;k<Z;k++)mt=Gt[k],It?L&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,mt.width,mt.height,pt,Tt,mt.data):e.texImage2D(i.TEXTURE_2D,k,At,mt.width,mt.height,0,pt,Tt,mt.data);y.generateMipmaps=!1}else It?(ee&&e.texStorage2D(i.TEXTURE_2D,st,At,Q.width,Q.height),L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,Tt,Q.data)):e.texImage2D(i.TEXTURE_2D,0,At,Q.width,Q.height,0,pt,Tt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){It&&ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,At,Gt[0].width,Gt[0].height,Q.depth);for(let k=0,Z=Gt.length;k<Z;k++)if(mt=Gt[k],y.format!==Je)if(pt!==null)if(It){if(L)if(y.layerUpdates.size>0){const ht=Ll(mt.width,mt.height,y.format,y.type);for(const lt of y.layerUpdates){const Ot=mt.data.subarray(lt*ht/mt.data.BYTES_PER_ELEMENT,(lt+1)*ht/mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,lt,mt.width,mt.height,1,pt,Ot)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,mt.width,mt.height,Q.depth,pt,mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,k,At,mt.width,mt.height,Q.depth,0,mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else It?L&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,k,0,0,0,mt.width,mt.height,Q.depth,pt,Tt,mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,k,At,mt.width,mt.height,Q.depth,0,pt,Tt,mt.data)}else{It&&ee&&e.texStorage2D(i.TEXTURE_2D,st,At,Gt[0].width,Gt[0].height);for(let k=0,Z=Gt.length;k<Z;k++)mt=Gt[k],y.format!==Je?pt!==null?It?L&&e.compressedTexSubImage2D(i.TEXTURE_2D,k,0,0,mt.width,mt.height,pt,mt.data):e.compressedTexImage2D(i.TEXTURE_2D,k,At,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):It?L&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,mt.width,mt.height,pt,Tt,mt.data):e.texImage2D(i.TEXTURE_2D,k,At,mt.width,mt.height,0,pt,Tt,mt.data)}else if(y.isDataArrayTexture)if(It){if(ee&&e.texStorage3D(i.TEXTURE_2D_ARRAY,st,At,Q.width,Q.height,Q.depth),L)if(y.layerUpdates.size>0){const k=Ll(Q.width,Q.height,y.format,y.type);for(const Z of y.layerUpdates){const ht=Q.data.subarray(Z*k/Q.data.BYTES_PER_ELEMENT,(Z+1)*k/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,Q.width,Q.height,1,pt,Tt,ht)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,Tt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,At,Q.width,Q.height,Q.depth,0,pt,Tt,Q.data);else if(y.isData3DTexture)It?(ee&&e.texStorage3D(i.TEXTURE_3D,st,At,Q.width,Q.height,Q.depth),L&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,Tt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,At,Q.width,Q.height,Q.depth,0,pt,Tt,Q.data);else if(y.isFramebufferTexture){if(ee)if(It)e.texStorage2D(i.TEXTURE_2D,st,At,Q.width,Q.height);else{let k=Q.width,Z=Q.height;for(let ht=0;ht<st;ht++)e.texImage2D(i.TEXTURE_2D,ht,At,k,Z,0,pt,Tt,null),k>>=1,Z>>=1}}else if(Gt.length>0){if(It&&ee){const k=Et(Gt[0]);e.texStorage2D(i.TEXTURE_2D,st,At,k.width,k.height)}for(let k=0,Z=Gt.length;k<Z;k++)mt=Gt[k],It?L&&e.texSubImage2D(i.TEXTURE_2D,k,0,0,pt,Tt,mt):e.texImage2D(i.TEXTURE_2D,k,At,pt,Tt,mt);y.generateMipmaps=!1}else if(It){if(ee){const k=Et(Q);e.texStorage2D(i.TEXTURE_2D,st,At,k.width,k.height)}L&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,pt,Tt,Q)}else e.texImage2D(i.TEXTURE_2D,0,At,pt,Tt,Q);g(y)&&u(Y),yt.__version=q.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function et(w,y,U){if(y.image.length!==6)return;const Y=te(w,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,w.__webglTexture,i.TEXTURE0+U);const q=n.get(j);if(j.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+U);const yt=Wt.getPrimaries(Wt.workingColorSpace),ot=y.colorSpace===Hn?null:Wt.getPrimaries(y.colorSpace),ft=y.colorSpace===Hn||yt===ot?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);const Vt=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let Z=0;Z<6;Z++)!Vt&&!Q?pt[Z]=_(y.image[Z],!0,s.maxCubemapSize):pt[Z]=Q?y.image[Z].image:y.image[Z],pt[Z]=se(y,pt[Z]);const Tt=pt[0],At=a.convert(y.format,y.colorSpace),mt=a.convert(y.type),Gt=M(y.internalFormat,At,mt,y.colorSpace),It=y.isVideoTexture!==!0,ee=q.__version===void 0||Y===!0,L=j.dataReady;let st=P(y,Tt);Ut(i.TEXTURE_CUBE_MAP,y);let k;if(Vt){It&&ee&&e.texStorage2D(i.TEXTURE_CUBE_MAP,st,Gt,Tt.width,Tt.height);for(let Z=0;Z<6;Z++){k=pt[Z].mipmaps;for(let ht=0;ht<k.length;ht++){const lt=k[ht];y.format!==Je?At!==null?It?L&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,lt.width,lt.height,At,lt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,Gt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,0,0,lt.width,lt.height,At,mt,lt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht,Gt,lt.width,lt.height,0,At,mt,lt.data)}}}else{if(k=y.mipmaps,It&&ee){k.length>0&&st++;const Z=Et(pt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,st,Gt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(Q){It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,pt[Z].width,pt[Z].height,At,mt,pt[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,pt[Z].width,pt[Z].height,0,At,mt,pt[Z].data);for(let ht=0;ht<k.length;ht++){const Ot=k[ht].image[Z].image;It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,Ot.width,Ot.height,At,mt,Ot.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,Gt,Ot.width,Ot.height,0,At,mt,Ot.data)}}else{It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,At,mt,pt[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Gt,At,mt,pt[Z]);for(let ht=0;ht<k.length;ht++){const lt=k[ht];It?L&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,0,0,At,mt,lt.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ht+1,Gt,At,mt,lt.image[Z])}}}g(y)&&u(i.TEXTURE_CUBE_MAP),q.__version=j.version,y.onUpdate&&y.onUpdate(y)}w.__version=y.version}function Mt(w,y,U,Y,j,q){const yt=a.convert(U.format,U.colorSpace),ot=a.convert(U.type),ft=M(U.internalFormat,yt,ot,U.colorSpace),Vt=n.get(y),Q=n.get(U);if(Q.__renderTarget=y,!Vt.__hasExternalTextures){const pt=Math.max(1,y.width>>q),Tt=Math.max(1,y.height>>q);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,q,ft,pt,Tt,y.depth,0,yt,ot,null):e.texImage2D(j,q,ft,pt,Tt,0,yt,ot,null)}e.bindFramebuffer(i.FRAMEBUFFER,w),zt(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,j,Q.__webglTexture,0,Bt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,j,Q.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rt(w,y,U){if(i.bindRenderbuffer(i.RENDERBUFFER,w),y.depthBuffer){const Y=y.depthTexture,j=Y&&Y.isDepthTexture?Y.type:null,q=v(y.stencilBuffer,j),yt=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ot=Bt(y);zt(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ot,q,y.width,y.height):U?i.renderbufferStorageMultisample(i.RENDERBUFFER,ot,q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,q,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,yt,i.RENDERBUFFER,w)}else{const Y=y.textures;for(let j=0;j<Y.length;j++){const q=Y[j],yt=a.convert(q.format,q.colorSpace),ot=a.convert(q.type),ft=M(q.internalFormat,yt,ot,q.colorSpace),Vt=Bt(y);U&&zt(y)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Vt,ft,y.width,y.height):zt(y)?r.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Vt,ft,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,ft,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function wt(w,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,w),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),$(y.depthTexture,0);const j=Y.__webglTexture,q=Bt(y);if(y.depthTexture.format===Di)zt(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(y.depthTexture.format===Vi)zt(y)?r.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Pt(w){const y=n.get(w),U=w.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==w.depthTexture){const Y=w.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){const j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",j)};Y.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=Y}if(w.depthTexture&&!y.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");wt(y.__webglFramebuffer,w)}else if(U){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=i.createRenderbuffer(),rt(y.__webglDepthbuffer[Y],w,!1);else{const j=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=y.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),rt(y.__webglDepthbuffer,w,!1);else{const Y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ht(w,y,U){const Y=n.get(w);y!==void 0&&Mt(Y.__webglFramebuffer,w,w.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),U!==void 0&&Pt(w)}function oe(w){const y=w.texture,U=n.get(w),Y=n.get(y);w.addEventListener("dispose",T);const j=w.textures,q=w.isWebGLCubeRenderTarget===!0,yt=j.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=y.version,o.memory.textures++),q){U.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer[ot]=[];for(let ft=0;ft<y.mipmaps.length;ft++)U.__webglFramebuffer[ot][ft]=i.createFramebuffer()}else U.__webglFramebuffer[ot]=i.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){U.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)U.__webglFramebuffer[ot]=i.createFramebuffer()}else U.__webglFramebuffer=i.createFramebuffer();if(yt)for(let ot=0,ft=j.length;ot<ft;ot++){const Vt=n.get(j[ot]);Vt.__webglTexture===void 0&&(Vt.__webglTexture=i.createTexture(),o.memory.textures++)}if(w.samples>0&&zt(w)===!1){U.__webglMultisampledFramebuffer=i.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ot=0;ot<j.length;ot++){const ft=j[ot];U.__webglColorRenderbuffer[ot]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,U.__webglColorRenderbuffer[ot]);const Vt=a.convert(ft.format,ft.colorSpace),Q=a.convert(ft.type),pt=M(ft.internalFormat,Vt,Q,ft.colorSpace,w.isXRRenderTarget===!0),Tt=Bt(w);i.renderbufferStorageMultisample(i.RENDERBUFFER,Tt,pt,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,U.__webglColorRenderbuffer[ot])}i.bindRenderbuffer(i.RENDERBUFFER,null),w.depthBuffer&&(U.__webglDepthRenderbuffer=i.createRenderbuffer(),rt(U.__webglDepthRenderbuffer,w,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Mt(U.__webglFramebuffer[ot][ft],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else Mt(U.__webglFramebuffer[ot],w,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(y)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=j.length;ot<ft;ot++){const Vt=j[ot],Q=n.get(Vt);e.bindTexture(i.TEXTURE_2D,Q.__webglTexture),Ut(i.TEXTURE_2D,Vt),Mt(U.__webglFramebuffer,w,Vt,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,0),g(Vt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let ot=i.TEXTURE_2D;if((w.isWebGL3DRenderTarget||w.isWebGLArrayRenderTarget)&&(ot=w.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),Ut(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Mt(U.__webglFramebuffer[ft],w,y,i.COLOR_ATTACHMENT0,ot,ft);else Mt(U.__webglFramebuffer,w,y,i.COLOR_ATTACHMENT0,ot,0);g(y)&&u(ot),e.unbindTexture()}w.depthBuffer&&Pt(w)}function kt(w){const y=w.textures;for(let U=0,Y=y.length;U<Y;U++){const j=y[U];if(g(j)){const q=x(w),yt=n.get(j).__webglTexture;e.bindTexture(q,yt),u(q),e.unbindTexture()}}}const he=[],D=[];function He(w){if(w.samples>0){if(zt(w)===!1){const y=w.textures,U=w.width,Y=w.height;let j=i.COLOR_BUFFER_BIT;const q=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,yt=n.get(w),ot=y.length>1;if(ot)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(w.resolveDepthBuffer&&(w.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),w.stencilBuffer&&w.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ot){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Vt=n.get(y[ft]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Vt,0)}i.blitFramebuffer(0,0,U,Y,0,0,U,Y,j,i.NEAREST),l===!0&&(he.length=0,D.length=0,he.push(i.COLOR_ATTACHMENT0+ft),w.depthBuffer&&w.resolveDepthBuffer===!1&&(he.push(q),D.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,D)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);const Vt=n.get(y[ft]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,yt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,Vt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(w.depthBuffer&&w.resolveDepthBuffer===!1&&l){const y=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Bt(w){return Math.min(s.maxSamples,w.samples)}function zt(w){const y=n.get(w);return w.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function Ct(w){const y=o.render.frame;f.get(w)!==y&&(f.set(w,y),w.update())}function se(w,y){const U=w.colorSpace,Y=w.format,j=w.type;return w.isCompressedTexture===!0||w.isVideoTexture===!0||U!==qi&&U!==Hn&&(Wt.getTransfer(U)===Zt?(Y!==Je||j!==Sn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),y}function Et(w){return typeof HTMLImageElement<"u"&&w instanceof HTMLImageElement?(c.width=w.naturalWidth||w.width,c.height=w.naturalHeight||w.height):typeof VideoFrame<"u"&&w instanceof VideoFrame?(c.width=w.displayWidth,c.height=w.displayHeight):(c.width=w.width,c.height=w.height),c}this.allocateTextureUnit=H,this.resetTextureUnits=z,this.setTexture2D=$,this.setTexture2DArray=G,this.setTexture3D=K,this.setTextureCube=V,this.rebindTextures=Ht,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=He,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=Mt,this.useMultisampledRTT=zt}function Jm(i,t){function e(n,s=Hn){let a;const o=Wt.getTransfer(s);if(n===Sn)return i.UNSIGNED_BYTE;if(n===io)return i.UNSIGNED_SHORT_4_4_4_4;if(n===so)return i.UNSIGNED_SHORT_5_5_5_1;if(n===ac)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===ic)return i.BYTE;if(n===sc)return i.SHORT;if(n===ds)return i.UNSIGNED_SHORT;if(n===no)return i.INT;if(n===ai)return i.UNSIGNED_INT;if(n===xn)return i.FLOAT;if(n===fs)return i.HALF_FLOAT;if(n===rc)return i.ALPHA;if(n===oc)return i.RGB;if(n===Je)return i.RGBA;if(n===lc)return i.LUMINANCE;if(n===cc)return i.LUMINANCE_ALPHA;if(n===Di)return i.DEPTH_COMPONENT;if(n===Vi)return i.DEPTH_STENCIL;if(n===hc)return i.RED;if(n===ao)return i.RED_INTEGER;if(n===uc)return i.RG;if(n===ro)return i.RG_INTEGER;if(n===oo)return i.RGBA_INTEGER;if(n===js||n===Ks||n===Js||n===Qs)if(o===Zt)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(n===js)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ks)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Js)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Qs)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(n===js)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ks)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Js)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Qs)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===vr||n===Mr||n===yr||n===br)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(n===vr)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mr)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===yr)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===br)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Sr||n===Er||n===Cr)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(n===Sr||n===Er)return o===Zt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(n===Cr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Tr||n===wr||n===Ar||n===Rr||n===Pr||n===Or||n===Lr||n===Nr||n===Ir||n===Dr||n===Ur||n===Hr||n===Fr||n===Br)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(n===Tr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===wr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ar)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Rr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Pr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Or)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Lr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Nr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Ir)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Dr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ur)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Hr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Fr)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Br)return o===Zt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ta||n===zr||n===Gr)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(n===ta)return o===Zt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zr)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Gr)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===dc||n===kr||n===Vr||n===Wr)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(n===ta)return a.COMPRESSED_RED_RGTC1_EXT;if(n===kr)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Vr)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Wr)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}class Qm extends Le{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class xe extends ve{constructor(){super(),this.isGroup=!0,this.type="Group"}}const t0={type:"move"};class Za{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,a=null,o=null;const r=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const _ of t.hand.values()){const g=e.getJointPose(_,n),u=this._getHandJoint(c,_);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}const f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],p=f.position.distanceTo(d.position),h=.02,m=.005;c.inputState.pinching&&p>h+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&p<=h-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,n),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));r!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&a!==null&&(s=a),s!==null&&(r.matrix.fromArray(s.transform.matrix),r.matrix.decompose(r.position,r.rotation,r.scale),r.matrixWorldNeedsUpdate=!0,s.linearVelocity?(r.hasLinearVelocity=!0,r.linearVelocity.copy(s.linearVelocity)):r.hasLinearVelocity=!1,s.angularVelocity?(r.hasAngularVelocity=!0,r.angularVelocity.copy(s.angularVelocity)):r.hasAngularVelocity=!1,this.dispatchEvent(t0)))}return r!==null&&(r.visible=s!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const n=new xe;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}}const e0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class i0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){const s=new Re,a=t.properties.get(s);a.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,n=new kn({vertexShader:e0,fragmentShader:n0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new nt(new ms(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class s0 extends li{constructor(t,e){super();const n=this;let s=null,a=1,o=null,r="local-floor",l=1,c=null,f=null,d=null,p=null,h=null,m=null;const _=new i0,g=e.getContextAttributes();let u=null,x=null;const M=[],v=[],P=new J;let C=null;const T=new Le;T.viewport=new Jt;const A=new Le;A.viewport=new Jt;const S=[T,A],b=new Qm;let O=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=M[X];return et===void 0&&(et=new Za,M[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=M[X];return et===void 0&&(et=new Za,M[X]=et),et.getGripSpace()},this.getHand=function(X){let et=M[X];return et===void 0&&(et=new Za,M[X]=et),et.getHandSpace()};function H(X){const et=v.indexOf(X.inputSource);if(et===-1)return;const Mt=M[et];Mt!==void 0&&(Mt.update(X.inputSource,X.frame,c||o),Mt.dispatchEvent({type:X.type,data:X.inputSource}))}function W(){s.removeEventListener("select",H),s.removeEventListener("selectstart",H),s.removeEventListener("selectend",H),s.removeEventListener("squeeze",H),s.removeEventListener("squeezestart",H),s.removeEventListener("squeezeend",H),s.removeEventListener("end",W),s.removeEventListener("inputsourceschange",$);for(let X=0;X<M.length;X++){const et=v[X];et!==null&&(v[X]=null,M[X].disconnect(et))}O=null,z=null,_.reset(),t.setRenderTarget(u),h=null,p=null,d=null,s=null,x=null,te.stop(),n.isPresenting=!1,t.setPixelRatio(C),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return p!==null?p:h},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",H),s.addEventListener("selectstart",H),s.addEventListener("selectend",H),s.addEventListener("squeeze",H),s.addEventListener("squeezestart",H),s.addEventListener("squeezeend",H),s.addEventListener("end",W),s.addEventListener("inputsourceschange",$),g.xrCompatible!==!0&&await e.makeXRCompatible(),C=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){const et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:a};h=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),x=new ri(h.framebufferWidth,h.framebufferHeight,{format:Je,type:Sn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,Mt=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Vi:Di,Mt=g.stencil?ki:ai);const wt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:a};d=new XRWebGLBinding(s,e),p=d.createProjectionLayer(wt),s.updateRenderState({layers:[p]}),t.setPixelRatio(1),t.setSize(p.textureWidth,p.textureHeight,!1),x=new ri(p.textureWidth,p.textureHeight,{format:Je,type:Sn,depthTexture:new wc(p.textureWidth,p.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(r),te.setContext(s),te.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function $(X){for(let et=0;et<X.removed.length;et++){const Mt=X.removed[et],rt=v.indexOf(Mt);rt>=0&&(v[rt]=null,M[rt].disconnect(Mt))}for(let et=0;et<X.added.length;et++){const Mt=X.added[et];let rt=v.indexOf(Mt);if(rt===-1){for(let Pt=0;Pt<M.length;Pt++)if(Pt>=v.length){v.push(Mt),rt=Pt;break}else if(v[Pt]===null){v[Pt]=Mt,rt=Pt;break}if(rt===-1)break}const wt=M[rt];wt&&wt.connect(Mt)}}const G=new R,K=new R;function V(X,et,Mt){G.setFromMatrixPosition(et.matrixWorld),K.setFromMatrixPosition(Mt.matrixWorld);const rt=G.distanceTo(K),wt=et.projectionMatrix.elements,Pt=Mt.projectionMatrix.elements,Ht=wt[14]/(wt[10]-1),oe=wt[14]/(wt[10]+1),kt=(wt[9]+1)/wt[5],he=(wt[9]-1)/wt[5],D=(wt[8]-1)/wt[0],He=(Pt[8]+1)/Pt[0],Bt=Ht*D,zt=Ht*He,Ct=rt/(-D+He),se=Ct*-D;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(se),X.translateZ(Ct),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),wt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{const Et=Ht+Ct,w=oe+Ct,y=Bt-se,U=zt+(rt-se),Y=kt*oe/w*Et,j=he*oe/w*Et;X.projectionMatrix.makePerspective(y,U,Y,j,Et,w),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function at(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,Mt=X.far;_.texture!==null&&(_.depthNear>0&&(et=_.depthNear),_.depthFar>0&&(Mt=_.depthFar)),b.near=A.near=T.near=et,b.far=A.far=T.far=Mt,(O!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),O=b.near,z=b.far),T.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,b.layers.mask=T.layers.mask|A.layers.mask;const rt=X.parent,wt=b.cameras;at(b,rt);for(let Pt=0;Pt<wt.length;Pt++)at(wt[Pt],rt);wt.length===2?V(b,T,A):b.projectionMatrix.copy(T.projectionMatrix),dt(X,b,rt)};function dt(X,et,Mt){Mt===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(Mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Xr*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(p===null&&h===null))return l},this.setFoveation=function(X){l=X,p!==null&&(p.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(b)};let St=null;function Ut(X,et){if(f=et.getViewerPose(c||o),m=et,f!==null){const Mt=f.views;h!==null&&(t.setRenderTargetFramebuffer(x,h.framebuffer),t.setRenderTarget(x));let rt=!1;Mt.length!==b.cameras.length&&(b.cameras.length=0,rt=!0);for(let Pt=0;Pt<Mt.length;Pt++){const Ht=Mt[Pt];let oe=null;if(h!==null)oe=h.getViewport(Ht);else{const he=d.getViewSubImage(p,Ht);oe=he.viewport,Pt===0&&(t.setRenderTargetTextures(x,he.colorTexture,p.ignoreDepthValues?void 0:he.depthStencilTexture),t.setRenderTarget(x))}let kt=S[Pt];kt===void 0&&(kt=new Le,kt.layers.enable(Pt),kt.viewport=new Jt,S[Pt]=kt),kt.matrix.fromArray(Ht.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Ht.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(oe.x,oe.y,oe.width,oe.height),Pt===0&&(b.matrix.copy(kt.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),rt===!0&&b.cameras.push(kt)}const wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")){const Pt=d.getDepthInformation(Mt[0]);Pt&&Pt.isValid&&Pt.texture&&_.init(t,Pt,s.renderState)}}for(let Mt=0;Mt<M.length;Mt++){const rt=v[Mt],wt=M[Mt];rt!==null&&wt!==void 0&&wt.update(rt,et,c||o)}St&&St(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}const te=new Cc;te.setAnimationLoop(Ut),this.setAnimationLoop=function(X){St=X},this.dispose=function(){}}}const jn=new cn,a0=new ie;function r0(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,bc(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,x,M,v){u.isMeshBasicMaterial||u.isMeshLambertMaterial?a(g,u):u.isMeshToonMaterial?(a(g,u),d(g,u)):u.isMeshPhongMaterial?(a(g,u),f(g,u)):u.isMeshStandardMaterial?(a(g,u),p(g,u),u.isMeshPhysicalMaterial&&h(g,u,v)):u.isMeshMatcapMaterial?(a(g,u),m(g,u)):u.isMeshDepthMaterial?a(g,u):u.isMeshDistanceMaterial?(a(g,u),_(g,u)):u.isMeshNormalMaterial?a(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&r(g,u)):u.isPointsMaterial?l(g,u,x,M):u.isSpriteMaterial?c(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function a(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Ae&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Ae&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);const x=t.get(u),M=x.envMap,v=x.envMapRotation;M&&(g.envMap.value=M,jn.copy(v),jn.x*=-1,jn.y*=-1,jn.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),g.envMapRotation.value.setFromMatrix4(a0.makeRotationFromEuler(jn)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function r(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function l(g,u,x,M){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*x,g.scale.value=M*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function c(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function f(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function d(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function p(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function h(g,u,x){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ae&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=x.texture,g.transmissionSamplerSize.value.set(x.width,x.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,u){u.matcap&&(g.matcap.value=u.matcap)}function _(g,u){const x=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(x.matrixWorld),g.nearDistance.value=x.shadow.camera.near,g.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function o0(i,t,e,n){let s={},a={},o=[];const r=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,M){const v=M.program;n.uniformBlockBinding(x,v)}function c(x,M){let v=s[x.id];v===void 0&&(m(x),v=f(x),s[x.id]=v,x.addEventListener("dispose",g));const P=M.program;n.updateUBOMapping(x,P);const C=t.render.frame;a[x.id]!==C&&(p(x),a[x.id]=C)}function f(x){const M=d();x.__bindingPointIndex=M;const v=i.createBuffer(),P=x.__size,C=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,P,C),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,v),v}function d(){for(let x=0;x<r;x++)if(o.indexOf(x)===-1)return o.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(x){const M=s[x.id],v=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let C=0,T=v.length;C<T;C++){const A=Array.isArray(v[C])?v[C]:[v[C]];for(let S=0,b=A.length;S<b;S++){const O=A[S];if(h(O,C,S,P)===!0){const z=O.__offset,H=Array.isArray(O.value)?O.value:[O.value];let W=0;for(let $=0;$<H.length;$++){const G=H[$],K=_(G);typeof G=="number"||typeof G=="boolean"?(O.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,z+W,O.__data)):G.isMatrix3?(O.__data[0]=G.elements[0],O.__data[1]=G.elements[1],O.__data[2]=G.elements[2],O.__data[3]=0,O.__data[4]=G.elements[3],O.__data[5]=G.elements[4],O.__data[6]=G.elements[5],O.__data[7]=0,O.__data[8]=G.elements[6],O.__data[9]=G.elements[7],O.__data[10]=G.elements[8],O.__data[11]=0):(G.toArray(O.__data,W),W+=K.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,O.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(x,M,v,P){const C=x.value,T=M+"_"+v;if(P[T]===void 0)return typeof C=="number"||typeof C=="boolean"?P[T]=C:P[T]=C.clone(),!0;{const A=P[T];if(typeof C=="number"||typeof C=="boolean"){if(A!==C)return P[T]=C,!0}else if(A.equals(C)===!1)return A.copy(C),!0}return!1}function m(x){const M=x.uniforms;let v=0;const P=16;for(let T=0,A=M.length;T<A;T++){const S=Array.isArray(M[T])?M[T]:[M[T]];for(let b=0,O=S.length;b<O;b++){const z=S[b],H=Array.isArray(z.value)?z.value:[z.value];for(let W=0,$=H.length;W<$;W++){const G=H[W],K=_(G),V=v%P,at=V%K.boundary,dt=V+at;v+=at,dt!==0&&P-dt<K.storage&&(v+=P-dt),z.__data=new Float32Array(K.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=K.storage}}}const C=v%P;return C>0&&(v+=P-C),x.__size=v,x.__cache={},this}function _(x){const M={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(M.boundary=4,M.storage=4):x.isVector2?(M.boundary=8,M.storage=8):x.isVector3||x.isColor?(M.boundary=16,M.storage=12):x.isVector4?(M.boundary=16,M.storage=16):x.isMatrix3?(M.boundary=48,M.storage=48):x.isMatrix4?(M.boundary=64,M.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),M}function g(x){const M=x.target;M.removeEventListener("dispose",g);const v=o.indexOf(M.__bindingPointIndex);o.splice(v,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete a[M.id]}function u(){for(const x in s)i.deleteBuffer(s[x]);o=[],s={},a={}}return{bind:l,update:c,dispose:u}}class Lc{constructor(t={}){const{canvas:e=Zh(),context:n=null,depth:s=!0,stencil:a=!1,alpha:o=!1,antialias:r=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:p=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,u=null;const x=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ge,this.toneMapping=zn,this.toneMappingExposure=1;const v=this;let P=!1,C=0,T=0,A=null,S=-1,b=null;const O=new Jt,z=new Jt;let H=null;const W=new ut(0);let $=0,G=e.width,K=e.height,V=1,at=null,dt=null;const St=new Jt(0,0,G,K),Ut=new Jt(0,0,G,K);let te=!1;const X=new co;let et=!1,Mt=!1;const rt=new ie,wt=new ie,Pt=new R,Ht=new Jt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let kt=!1;function he(){return A===null?V:1}let D=n;function He(E,N){return e.getContext(E,N)}try{const E={alpha:!0,depth:s,stencil:a,antialias:r,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${to}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",lt,!1),D===null){const N="webgl2";if(D=He(N,E),D===null)throw He(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Bt,zt,Ct,se,Et,w,y,U,Y,j,q,yt,ot,ft,Vt,Q,pt,Tt,At,mt,Gt,It,ee,L;function st(){Bt=new fp(D),Bt.init(),It=new Jm(D,Bt),zt=new op(D,Bt,t,It),Ct=new Zm(D,Bt),zt.reverseDepthBuffer&&p&&Ct.buffers.depth.setReversed(!0),se=new gp(D),Et=new Im,w=new Km(D,Bt,Ct,Et,zt,It,se),y=new cp(v),U=new dp(v),Y=new bu(D),ee=new ap(D,Y),j=new pp(D,Y,se,ee),q=new xp(D,j,Y,se),At=new _p(D,zt,w),Q=new lp(Et),yt=new Nm(v,y,U,Bt,zt,ee,Q),ot=new r0(v,Et),ft=new Um,Vt=new km(Bt),Tt=new sp(v,y,U,Ct,q,h,l),pt=new $m(v,q,zt),L=new o0(D,se,zt,Ct),mt=new rp(D,Bt,se),Gt=new mp(D,Bt,se),se.programs=yt.programs,v.capabilities=zt,v.extensions=Bt,v.properties=Et,v.renderLists=ft,v.shadowMap=pt,v.state=Ct,v.info=se}st();const k=new s0(v,D);this.xr=k,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){const E=Bt.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Bt.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return V},this.setPixelRatio=function(E){E!==void 0&&(V=E,this.setSize(G,K,!1))},this.getSize=function(E){return E.set(G,K)},this.setSize=function(E,N,F=!0){if(k.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=E,K=N,e.width=Math.floor(E*V),e.height=Math.floor(N*V),F===!0&&(e.style.width=E+"px",e.style.height=N+"px"),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(G*V,K*V).floor()},this.setDrawingBufferSize=function(E,N,F){G=E,K=N,V=F,e.width=Math.floor(E*F),e.height=Math.floor(N*F),this.setViewport(0,0,E,N)},this.getCurrentViewport=function(E){return E.copy(O)},this.getViewport=function(E){return E.copy(St)},this.setViewport=function(E,N,F,B){E.isVector4?St.set(E.x,E.y,E.z,E.w):St.set(E,N,F,B),Ct.viewport(O.copy(St).multiplyScalar(V).round())},this.getScissor=function(E){return E.copy(Ut)},this.setScissor=function(E,N,F,B){E.isVector4?Ut.set(E.x,E.y,E.z,E.w):Ut.set(E,N,F,B),Ct.scissor(z.copy(Ut).multiplyScalar(V).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(E){Ct.setScissorTest(te=E)},this.setOpaqueSort=function(E){at=E},this.setTransparentSort=function(E){dt=E},this.getClearColor=function(E){return E.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor.apply(Tt,arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha.apply(Tt,arguments)},this.clear=function(E=!0,N=!0,F=!0){let B=0;if(E){let I=!1;if(A!==null){const tt=A.texture.format;I=tt===oo||tt===ro||tt===ao}if(I){const tt=A.texture.type,ct=tt===Sn||tt===ai||tt===ds||tt===ki||tt===io||tt===so,_t=Tt.getClearColor(),xt=Tt.getClearAlpha(),Rt=_t.r,Lt=_t.g,vt=_t.b;ct?(m[0]=Rt,m[1]=Lt,m[2]=vt,m[3]=xt,D.clearBufferuiv(D.COLOR,0,m)):(_[0]=Rt,_[1]=Lt,_[2]=vt,_[3]=xt,D.clearBufferiv(D.COLOR,0,_))}else B|=D.COLOR_BUFFER_BIT}N&&(B|=D.DEPTH_BUFFER_BIT),F&&(B|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",lt,!1),ft.dispose(),Vt.dispose(),Et.dispose(),y.dispose(),U.dispose(),q.dispose(),ee.dispose(),L.dispose(),yt.dispose(),k.dispose(),k.removeEventListener("sessionstart",Ao),k.removeEventListener("sessionend",Ro),Wn.stop()};function Z(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const E=se.autoReset,N=pt.enabled,F=pt.autoUpdate,B=pt.needsUpdate,I=pt.type;st(),se.autoReset=E,pt.enabled=N,pt.autoUpdate=F,pt.needsUpdate=B,pt.type=I}function lt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Ot(E){const N=E.target;N.removeEventListener("dispose",Ot),ce(N)}function ce(E){be(E),Et.remove(E)}function be(E){const N=Et.get(E).programs;N!==void 0&&(N.forEach(function(F){yt.releaseProgram(F)}),E.isShaderMaterial&&yt.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,F,B,I,tt){N===null&&(N=oe);const ct=I.isMesh&&I.matrixWorld.determinant()<0,_t=Zc(E,N,F,B,I);Ct.setMaterial(B,ct);let xt=F.index,Rt=1;if(B.wireframe===!0){if(xt=j.getWireframeAttribute(F),xt===void 0)return;Rt=2}const Lt=F.drawRange,vt=F.attributes.position;let qt=Lt.start*Rt,ne=(Lt.start+Lt.count)*Rt;tt!==null&&(qt=Math.max(qt,tt.start*Rt),ne=Math.min(ne,(tt.start+tt.count)*Rt)),xt!==null?(qt=Math.max(qt,0),ne=Math.min(ne,xt.count)):vt!=null&&(qt=Math.max(qt,0),ne=Math.min(ne,vt.count));const ae=ne-qt;if(ae<0||ae===1/0)return;ee.setup(I,B,_t,F,xt);let Pe,Xt=mt;if(xt!==null&&(Pe=Y.get(xt),Xt=Gt,Xt.setIndex(Pe)),I.isMesh)B.wireframe===!0?(Ct.setLineWidth(B.wireframeLinewidth*he()),Xt.setMode(D.LINES)):Xt.setMode(D.TRIANGLES);else if(I.isLine){let bt=B.linewidth;bt===void 0&&(bt=1),Ct.setLineWidth(bt*he()),I.isLineSegments?Xt.setMode(D.LINES):I.isLineLoop?Xt.setMode(D.LINE_LOOP):Xt.setMode(D.LINE_STRIP)}else I.isPoints?Xt.setMode(D.POINTS):I.isSprite&&Xt.setMode(D.TRIANGLES);if(I.isBatchedMesh)if(I._multiDrawInstances!==null)Xt.renderMultiDrawInstances(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount,I._multiDrawInstances);else if(Bt.get("WEBGL_multi_draw"))Xt.renderMultiDraw(I._multiDrawStarts,I._multiDrawCounts,I._multiDrawCount);else{const bt=I._multiDrawStarts,un=I._multiDrawCounts,$t=I._multiDrawCount,qe=xt?Y.get(xt).bytesPerElement:1,hi=Et.get(B).currentProgram.getUniforms();for(let Ne=0;Ne<$t;Ne++)hi.setValue(D,"_gl_DrawID",Ne),Xt.render(bt[Ne]/qe,un[Ne])}else if(I.isInstancedMesh)Xt.renderInstances(qt,ae,I.count);else if(F.isInstancedBufferGeometry){const bt=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,un=Math.min(F.instanceCount,bt);Xt.renderInstances(qt,ae,un)}else Xt.render(qt,ae)};function Yt(E,N,F){E.transparent===!0&&E.side===Ue&&E.forceSinglePass===!1?(E.side=Ae,E.needsUpdate=!0,ys(E,N,F),E.side=bn,E.needsUpdate=!0,ys(E,N,F),E.side=Ue):ys(E,N,F)}this.compile=function(E,N,F=null){F===null&&(F=E),u=Vt.get(F),u.init(N),M.push(u),F.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),E!==F&&E.traverseVisible(function(I){I.isLight&&I.layers.test(N.layers)&&(u.pushLight(I),I.castShadow&&u.pushShadow(I))}),u.setupLights();const B=new Set;return E.traverse(function(I){if(!(I.isMesh||I.isPoints||I.isLine||I.isSprite))return;const tt=I.material;if(tt)if(Array.isArray(tt))for(let ct=0;ct<tt.length;ct++){const _t=tt[ct];Yt(_t,F,I),B.add(_t)}else Yt(tt,F,I),B.add(tt)}),M.pop(),u=null,B},this.compileAsync=function(E,N,F=null){const B=this.compile(E,N,F);return new Promise(I=>{function tt(){if(B.forEach(function(ct){Et.get(ct).currentProgram.isReady()&&B.delete(ct)}),B.size===0){I(E);return}setTimeout(tt,10)}Bt.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let We=null;function hn(E){We&&We(E)}function Ao(){Wn.stop()}function Ro(){Wn.start()}const Wn=new Cc;Wn.setAnimationLoop(hn),typeof self<"u"&&Wn.setContext(self),this.setAnimationLoop=function(E){We=E,k.setAnimationLoop(E),E===null?Wn.stop():Wn.start()},k.addEventListener("sessionstart",Ao),k.addEventListener("sessionend",Ro),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),k.enabled===!0&&k.isPresenting===!0&&(k.cameraAutoUpdate===!0&&k.updateCamera(N),N=k.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,N,A),u=Vt.get(E,M.length),u.init(N),M.push(u),wt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),X.setFromProjectionMatrix(wt),Mt=this.localClippingEnabled,et=Q.init(this.clippingPlanes,Mt),g=ft.get(E,x.length),g.init(),x.push(g),k.enabled===!0&&k.isPresenting===!0){const tt=v.xr.getDepthSensingMesh();tt!==null&&Ma(tt,N,-1/0,v.sortObjects)}Ma(E,N,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(at,dt),kt=k.enabled===!1||k.isPresenting===!1||k.hasDepthSensing()===!1,kt&&Tt.addToRenderList(g,E),this.info.render.frame++,et===!0&&Q.beginShadows();const F=u.state.shadowsArray;pt.render(F,E,N),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();const B=g.opaque,I=g.transmissive;if(u.setupLights(),N.isArrayCamera){const tt=N.cameras;if(I.length>0)for(let ct=0,_t=tt.length;ct<_t;ct++){const xt=tt[ct];Oo(B,I,E,xt)}kt&&Tt.render(E);for(let ct=0,_t=tt.length;ct<_t;ct++){const xt=tt[ct];Po(g,E,xt,xt.viewport)}}else I.length>0&&Oo(B,I,E,N),kt&&Tt.render(E),Po(g,E,N);A!==null&&(w.updateMultisampleRenderTarget(A),w.updateRenderTargetMipmap(A)),E.isScene===!0&&E.onAfterRender(v,E,N),ee.resetDefaultState(),S=-1,b=null,M.pop(),M.length>0?(u=M[M.length-1],et===!0&&Q.setGlobalState(v.clippingPlanes,u.state.camera)):u=null,x.pop(),x.length>0?g=x[x.length-1]:g=null};function Ma(E,N,F,B){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)F=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)u.pushLight(E),E.castShadow&&u.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||X.intersectsSprite(E)){B&&Ht.setFromMatrixPosition(E.matrixWorld).applyMatrix4(wt);const ct=q.update(E),_t=E.material;_t.visible&&g.push(E,ct,_t,F,Ht.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||X.intersectsObject(E))){const ct=q.update(E),_t=E.material;if(B&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Ht.copy(E.boundingSphere.center)):(ct.boundingSphere===null&&ct.computeBoundingSphere(),Ht.copy(ct.boundingSphere.center)),Ht.applyMatrix4(E.matrixWorld).applyMatrix4(wt)),Array.isArray(_t)){const xt=ct.groups;for(let Rt=0,Lt=xt.length;Rt<Lt;Rt++){const vt=xt[Rt],qt=_t[vt.materialIndex];qt&&qt.visible&&g.push(E,ct,qt,F,Ht.z,vt)}}else _t.visible&&g.push(E,ct,_t,F,Ht.z,null)}}const tt=E.children;for(let ct=0,_t=tt.length;ct<_t;ct++)Ma(tt[ct],N,F,B)}function Po(E,N,F,B){const I=E.opaque,tt=E.transmissive,ct=E.transparent;u.setupLightsView(F),et===!0&&Q.setGlobalState(v.clippingPlanes,F),B&&Ct.viewport(O.copy(B)),I.length>0&&Ms(I,N,F),tt.length>0&&Ms(tt,N,F),ct.length>0&&Ms(ct,N,F),Ct.buffers.depth.setTest(!0),Ct.buffers.depth.setMask(!0),Ct.buffers.color.setMask(!0),Ct.setPolygonOffset(!1)}function Oo(E,N,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[B.id]===void 0&&(u.state.transmissionRenderTarget[B.id]=new ri(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")||Bt.has("EXT_color_buffer_float")?fs:Sn,minFilter:ni,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Wt.workingColorSpace}));const tt=u.state.transmissionRenderTarget[B.id],ct=B.viewport||O;tt.setSize(ct.z,ct.w);const _t=v.getRenderTarget();v.setRenderTarget(tt),v.getClearColor(W),$=v.getClearAlpha(),$<1&&v.setClearColor(16777215,.5),v.clear(),kt&&Tt.render(F);const xt=v.toneMapping;v.toneMapping=zn;const Rt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),u.setupLightsView(B),et===!0&&Q.setGlobalState(v.clippingPlanes,B),Ms(E,F,B),w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt),Bt.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let vt=0,qt=N.length;vt<qt;vt++){const ne=N[vt],ae=ne.object,Pe=ne.geometry,Xt=ne.material,bt=ne.group;if(Xt.side===Ue&&ae.layers.test(B.layers)){const un=Xt.side;Xt.side=Ae,Xt.needsUpdate=!0,Lo(ae,F,B,Pe,Xt,bt),Xt.side=un,Xt.needsUpdate=!0,Lt=!0}}Lt===!0&&(w.updateMultisampleRenderTarget(tt),w.updateRenderTargetMipmap(tt))}v.setRenderTarget(_t),v.setClearColor(W,$),Rt!==void 0&&(B.viewport=Rt),v.toneMapping=xt}function Ms(E,N,F){const B=N.isScene===!0?N.overrideMaterial:null;for(let I=0,tt=E.length;I<tt;I++){const ct=E[I],_t=ct.object,xt=ct.geometry,Rt=B===null?ct.material:B,Lt=ct.group;_t.layers.test(F.layers)&&Lo(_t,N,F,xt,Rt,Lt)}}function Lo(E,N,F,B,I,tt){E.onBeforeRender(v,N,F,B,I,tt),E.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),I.onBeforeRender(v,N,F,B,E,tt),I.transparent===!0&&I.side===Ue&&I.forceSinglePass===!1?(I.side=Ae,I.needsUpdate=!0,v.renderBufferDirect(F,N,B,I,E,tt),I.side=bn,I.needsUpdate=!0,v.renderBufferDirect(F,N,B,I,E,tt),I.side=Ue):v.renderBufferDirect(F,N,B,I,E,tt),E.onAfterRender(v,N,F,B,I,tt)}function ys(E,N,F){N.isScene!==!0&&(N=oe);const B=Et.get(E),I=u.state.lights,tt=u.state.shadowsArray,ct=I.state.version,_t=yt.getParameters(E,I.state,tt,N,F),xt=yt.getProgramCacheKey(_t);let Rt=B.programs;B.environment=E.isMeshStandardMaterial?N.environment:null,B.fog=N.fog,B.envMap=(E.isMeshStandardMaterial?U:y).get(E.envMap||B.environment),B.envMapRotation=B.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,Rt===void 0&&(E.addEventListener("dispose",Ot),Rt=new Map,B.programs=Rt);let Lt=Rt.get(xt);if(Lt!==void 0){if(B.currentProgram===Lt&&B.lightsStateVersion===ct)return Io(E,_t),Lt}else _t.uniforms=yt.getUniforms(E),E.onBeforeCompile(_t,v),Lt=yt.acquireProgram(_t,xt),Rt.set(xt,Lt),B.uniforms=_t.uniforms;const vt=B.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(vt.clippingPlanes=Q.uniform),Io(E,_t),B.needsLights=Kc(E),B.lightsStateVersion=ct,B.needsLights&&(vt.ambientLightColor.value=I.state.ambient,vt.lightProbe.value=I.state.probe,vt.directionalLights.value=I.state.directional,vt.directionalLightShadows.value=I.state.directionalShadow,vt.spotLights.value=I.state.spot,vt.spotLightShadows.value=I.state.spotShadow,vt.rectAreaLights.value=I.state.rectArea,vt.ltc_1.value=I.state.rectAreaLTC1,vt.ltc_2.value=I.state.rectAreaLTC2,vt.pointLights.value=I.state.point,vt.pointLightShadows.value=I.state.pointShadow,vt.hemisphereLights.value=I.state.hemi,vt.directionalShadowMap.value=I.state.directionalShadowMap,vt.directionalShadowMatrix.value=I.state.directionalShadowMatrix,vt.spotShadowMap.value=I.state.spotShadowMap,vt.spotLightMatrix.value=I.state.spotLightMatrix,vt.spotLightMap.value=I.state.spotLightMap,vt.pointShadowMap.value=I.state.pointShadowMap,vt.pointShadowMatrix.value=I.state.pointShadowMatrix),B.currentProgram=Lt,B.uniformsList=null,Lt}function No(E){if(E.uniformsList===null){const N=E.currentProgram.getUniforms();E.uniformsList=na.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function Io(E,N){const F=Et.get(E);F.outputColorSpace=N.outputColorSpace,F.batching=N.batching,F.batchingColor=N.batchingColor,F.instancing=N.instancing,F.instancingColor=N.instancingColor,F.instancingMorph=N.instancingMorph,F.skinning=N.skinning,F.morphTargets=N.morphTargets,F.morphNormals=N.morphNormals,F.morphColors=N.morphColors,F.morphTargetsCount=N.morphTargetsCount,F.numClippingPlanes=N.numClippingPlanes,F.numIntersection=N.numClipIntersection,F.vertexAlphas=N.vertexAlphas,F.vertexTangents=N.vertexTangents,F.toneMapping=N.toneMapping}function Zc(E,N,F,B,I){N.isScene!==!0&&(N=oe),w.resetTextureUnits();const tt=N.fog,ct=B.isMeshStandardMaterial?N.environment:null,_t=A===null?v.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:qi,xt=(B.isMeshStandardMaterial?U:y).get(B.envMap||ct),Rt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Lt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),vt=!!F.morphAttributes.position,qt=!!F.morphAttributes.normal,ne=!!F.morphAttributes.color;let ae=zn;B.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ae=v.toneMapping);const Pe=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Xt=Pe!==void 0?Pe.length:0,bt=Et.get(B),un=u.state.lights;if(et===!0&&(Mt===!0||E!==b)){const Fe=E===b&&B.id===S;Q.setState(B,E,Fe)}let $t=!1;B.version===bt.__version?(bt.needsLights&&bt.lightsStateVersion!==un.state.version||bt.outputColorSpace!==_t||I.isBatchedMesh&&bt.batching===!1||!I.isBatchedMesh&&bt.batching===!0||I.isBatchedMesh&&bt.batchingColor===!0&&I.colorTexture===null||I.isBatchedMesh&&bt.batchingColor===!1&&I.colorTexture!==null||I.isInstancedMesh&&bt.instancing===!1||!I.isInstancedMesh&&bt.instancing===!0||I.isSkinnedMesh&&bt.skinning===!1||!I.isSkinnedMesh&&bt.skinning===!0||I.isInstancedMesh&&bt.instancingColor===!0&&I.instanceColor===null||I.isInstancedMesh&&bt.instancingColor===!1&&I.instanceColor!==null||I.isInstancedMesh&&bt.instancingMorph===!0&&I.morphTexture===null||I.isInstancedMesh&&bt.instancingMorph===!1&&I.morphTexture!==null||bt.envMap!==xt||B.fog===!0&&bt.fog!==tt||bt.numClippingPlanes!==void 0&&(bt.numClippingPlanes!==Q.numPlanes||bt.numIntersection!==Q.numIntersection)||bt.vertexAlphas!==Rt||bt.vertexTangents!==Lt||bt.morphTargets!==vt||bt.morphNormals!==qt||bt.morphColors!==ne||bt.toneMapping!==ae||bt.morphTargetsCount!==Xt)&&($t=!0):($t=!0,bt.__version=B.version);let qe=bt.currentProgram;$t===!0&&(qe=ys(B,N,I));let hi=!1,Ne=!1,$i=!1;const re=qe.getUniforms(),en=bt.uniforms;if(Ct.useProgram(qe.program)&&(hi=!0,Ne=!0,$i=!0),B.id!==S&&(S=B.id,Ne=!0),hi||b!==E){Ct.buffers.depth.getReversed()?(rt.copy(E.projectionMatrix),Kh(rt),Jh(rt),re.setValue(D,"projectionMatrix",rt)):re.setValue(D,"projectionMatrix",E.projectionMatrix),re.setValue(D,"viewMatrix",E.matrixWorldInverse);const wn=re.map.cameraPosition;wn!==void 0&&wn.setValue(D,Pt.setFromMatrixPosition(E.matrixWorld)),zt.logarithmicDepthBuffer&&re.setValue(D,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&re.setValue(D,"isOrthographic",E.isOrthographicCamera===!0),b!==E&&(b=E,Ne=!0,$i=!0)}if(I.isSkinnedMesh){re.setOptional(D,I,"bindMatrix"),re.setOptional(D,I,"bindMatrixInverse");const Fe=I.skeleton;Fe&&(Fe.boneTexture===null&&Fe.computeBoneTexture(),re.setValue(D,"boneTexture",Fe.boneTexture,w))}I.isBatchedMesh&&(re.setOptional(D,I,"batchingTexture"),re.setValue(D,"batchingTexture",I._matricesTexture,w),re.setOptional(D,I,"batchingIdTexture"),re.setValue(D,"batchingIdTexture",I._indirectTexture,w),re.setOptional(D,I,"batchingColorTexture"),I._colorsTexture!==null&&re.setValue(D,"batchingColorTexture",I._colorsTexture,w));const Yi=F.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&At.update(I,F,qe),(Ne||bt.receiveShadow!==I.receiveShadow)&&(bt.receiveShadow=I.receiveShadow,re.setValue(D,"receiveShadow",I.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(en.envMap.value=xt,en.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&N.environment!==null&&(en.envMapIntensity.value=N.environmentIntensity),Ne&&(re.setValue(D,"toneMappingExposure",v.toneMappingExposure),bt.needsLights&&jc(en,$i),tt&&B.fog===!0&&ot.refreshFogUniforms(en,tt),ot.refreshMaterialUniforms(en,B,V,K,u.state.transmissionRenderTarget[E.id]),na.upload(D,No(bt),en,w)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(na.upload(D,No(bt),en,w),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&re.setValue(D,"center",I.center),re.setValue(D,"modelViewMatrix",I.modelViewMatrix),re.setValue(D,"normalMatrix",I.normalMatrix),re.setValue(D,"modelMatrix",I.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){const Fe=B.uniformsGroups;for(let wn=0,An=Fe.length;wn<An;wn++){const Do=Fe[wn];L.update(Do,qe),L.bind(Do,qe)}}return qe}function jc(E,N){E.ambientLightColor.needsUpdate=N,E.lightProbe.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Kc(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return C},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(E,N,F){Et.get(E.texture).__webglTexture=N,Et.get(E.depthTexture).__webglTexture=F;const B=Et.get(E);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,N){const F=Et.get(E);F.__webglFramebuffer=N,F.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,F=0){A=E,C=N,T=F;let B=!0,I=null,tt=!1,ct=!1;if(E){const xt=Et.get(E);if(xt.__useDefaultFramebuffer!==void 0)Ct.bindFramebuffer(D.FRAMEBUFFER,null),B=!1;else if(xt.__webglFramebuffer===void 0)w.setupRenderTarget(E);else if(xt.__hasExternalTextures)w.rebindTextures(E,Et.get(E.texture).__webglTexture,Et.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const vt=E.depthTexture;if(xt.__boundDepthTexture!==vt){if(vt!==null&&Et.has(vt)&&(E.width!==vt.image.width||E.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");w.setupDepthRenderbuffer(E)}}const Rt=E.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(ct=!0);const Lt=Et.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Lt[N])?I=Lt[N][F]:I=Lt[N],tt=!0):E.samples>0&&w.useMultisampledRTT(E)===!1?I=Et.get(E).__webglMultisampledFramebuffer:Array.isArray(Lt)?I=Lt[F]:I=Lt,O.copy(E.viewport),z.copy(E.scissor),H=E.scissorTest}else O.copy(St).multiplyScalar(V).floor(),z.copy(Ut).multiplyScalar(V).floor(),H=te;if(Ct.bindFramebuffer(D.FRAMEBUFFER,I)&&B&&Ct.drawBuffers(E,I),Ct.viewport(O),Ct.scissor(z),Ct.setScissorTest(H),tt){const xt=Et.get(E.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+N,xt.__webglTexture,F)}else if(ct){const xt=Et.get(E.texture),Rt=N||0;D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,xt.__webglTexture,F||0,Rt)}S=-1},this.readRenderTargetPixels=function(E,N,F,B,I,tt,ct){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){Ct.bindFramebuffer(D.FRAMEBUFFER,_t);try{const xt=E.texture,Rt=xt.format,Lt=xt.type;if(!zt.textureFormatReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-B&&F>=0&&F<=E.height-I&&D.readPixels(N,F,B,I,It.convert(Rt),It.convert(Lt),tt)}finally{const xt=A!==null?Et.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(E,N,F,B,I,tt,ct){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Et.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&ct!==void 0&&(_t=_t[ct]),_t){const xt=E.texture,Rt=xt.format,Lt=xt.type;if(!zt.textureFormatReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(N>=0&&N<=E.width-B&&F>=0&&F<=E.height-I){Ct.bindFramebuffer(D.FRAMEBUFFER,_t);const vt=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.bufferData(D.PIXEL_PACK_BUFFER,tt.byteLength,D.STREAM_READ),D.readPixels(N,F,B,I,It.convert(Rt),It.convert(Lt),0);const qt=A!==null?Et.get(A).__webglFramebuffer:null;Ct.bindFramebuffer(D.FRAMEBUFFER,qt);const ne=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await jh(D,ne,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,vt),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,tt),D.deleteBuffer(vt),D.deleteSync(ne),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,N=null,F=0){E.isTexture!==!0&&(is("WebGLRenderer: copyFramebufferToTexture function signature has changed."),N=arguments[0]||null,E=arguments[1]);const B=Math.pow(2,-F),I=Math.floor(E.image.width*B),tt=Math.floor(E.image.height*B),ct=N!==null?N.x:0,_t=N!==null?N.y:0;w.setTexture2D(E,0),D.copyTexSubImage2D(D.TEXTURE_2D,F,0,0,ct,_t,I,tt),Ct.unbindTexture()},this.copyTextureToTexture=function(E,N,F=null,B=null,I=0){E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1],N=arguments[2],I=arguments[3]||0,F=null);let tt,ct,_t,xt,Rt,Lt,vt,qt,ne;const ae=E.isCompressedTexture?E.mipmaps[I]:E.image;F!==null?(tt=F.max.x-F.min.x,ct=F.max.y-F.min.y,_t=F.isBox3?F.max.z-F.min.z:1,xt=F.min.x,Rt=F.min.y,Lt=F.isBox3?F.min.z:0):(tt=ae.width,ct=ae.height,_t=ae.depth||1,xt=0,Rt=0,Lt=0),B!==null?(vt=B.x,qt=B.y,ne=B.z):(vt=0,qt=0,ne=0);const Pe=It.convert(N.format),Xt=It.convert(N.type);let bt;N.isData3DTexture?(w.setTexture3D(N,0),bt=D.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(w.setTexture2DArray(N,0),bt=D.TEXTURE_2D_ARRAY):(w.setTexture2D(N,0),bt=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,N.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,N.unpackAlignment);const un=D.getParameter(D.UNPACK_ROW_LENGTH),$t=D.getParameter(D.UNPACK_IMAGE_HEIGHT),qe=D.getParameter(D.UNPACK_SKIP_PIXELS),hi=D.getParameter(D.UNPACK_SKIP_ROWS),Ne=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,ae.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,ae.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,xt),D.pixelStorei(D.UNPACK_SKIP_ROWS,Rt),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Lt);const $i=E.isDataArrayTexture||E.isData3DTexture,re=N.isDataArrayTexture||N.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const en=Et.get(E),Yi=Et.get(N),Fe=Et.get(en.__renderTarget),wn=Et.get(Yi.__renderTarget);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,Fe.__webglFramebuffer),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,wn.__webglFramebuffer);for(let An=0;An<_t;An++)$i&&D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(E).__webglTexture,I,Lt+An),E.isDepthTexture?(re&&D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(N).__webglTexture,I,ne+An),D.blitFramebuffer(xt,Rt,tt,ct,vt,qt,tt,ct,D.DEPTH_BUFFER_BIT,D.NEAREST)):re?D.copyTexSubImage3D(bt,I,vt,qt,ne+An,xt,Rt,tt,ct):D.copyTexSubImage2D(bt,I,vt,qt,ne+An,xt,Rt,tt,ct);Ct.bindFramebuffer(D.READ_FRAMEBUFFER,null),Ct.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else re?E.isDataTexture||E.isData3DTexture?D.texSubImage3D(bt,I,vt,qt,ne,tt,ct,_t,Pe,Xt,ae.data):N.isCompressedArrayTexture?D.compressedTexSubImage3D(bt,I,vt,qt,ne,tt,ct,_t,Pe,ae.data):D.texSubImage3D(bt,I,vt,qt,ne,tt,ct,_t,Pe,Xt,ae):E.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,I,vt,qt,tt,ct,Pe,Xt,ae.data):E.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,I,vt,qt,ae.width,ae.height,Pe,ae.data):D.texSubImage2D(D.TEXTURE_2D,I,vt,qt,tt,ct,Pe,Xt,ae);D.pixelStorei(D.UNPACK_ROW_LENGTH,un),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,$t),D.pixelStorei(D.UNPACK_SKIP_PIXELS,qe),D.pixelStorei(D.UNPACK_SKIP_ROWS,hi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Ne),I===0&&N.generateMipmaps&&D.generateMipmap(bt),Ct.unbindTexture()},this.copyTextureToTexture3D=function(E,N,F=null,B=null,I=0){return E.isTexture!==!0&&(is("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,E=arguments[2],N=arguments[3],I=arguments[4]||0),is('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,N,F,B,I)},this.initRenderTarget=function(E){Et.get(E).__webglFramebuffer===void 0&&w.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?w.setTextureCube(E,0):E.isData3DTexture?w.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?w.setTexture2DArray(E,0):w.setTexture2D(E,0),Ct.unbindTexture()},this.resetState=function(){C=0,T=0,A=null,Ct.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorspace=Wt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Wt._getUnpackColorSpace()}}class uo{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new ut(t),this.density=e}clone(){return new uo(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class fo extends ve{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new cn,this.environmentIntensity=1,this.environmentRotation=new cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class l0{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=qr,this.updateRanges=[],this.version=0,this.uuid=Gn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,a=this.stride;s<a;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Te=new R;class ha{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=an(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=jt(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=jt(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=an(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=an(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=an(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=an(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=jt(e,this.array),n=jt(n,this.array),s=jt(s,this.array),a=jt(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new ha(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let n=0;n<this.count;n++){const s=n*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[s+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class ia extends ci{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let Ci;const Qi=new R,Ti=new R,wi=new R,Ai=new J,ts=new J,Nc=new ie,Vs=new R,es=new R,Ws=new R,Nl=new J,ja=new J,Il=new J;class Ka extends ve{constructor(t=new ia){if(super(),this.isSprite=!0,this.type="Sprite",Ci===void 0){Ci=new ye;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new l0(e,5);Ci.setIndex([0,1,2,0,2,3]),Ci.setAttribute("position",new ha(n,3,0,!1)),Ci.setAttribute("uv",new ha(n,2,3,!1))}this.geometry=Ci,this.material=t,this.center=new J(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ti.setFromMatrixScale(this.matrixWorld),Nc.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ti.multiplyScalar(-wi.z);const n=this.material.rotation;let s,a;n!==0&&(a=Math.cos(n),s=Math.sin(n));const o=this.center;qs(Vs.set(-.5,-.5,0),wi,o,Ti,s,a),qs(es.set(.5,-.5,0),wi,o,Ti,s,a),qs(Ws.set(.5,.5,0),wi,o,Ti,s,a),Nl.set(0,0),ja.set(1,0),Il.set(1,1);let r=t.ray.intersectTriangle(Vs,es,Ws,!1,Qi);if(r===null&&(qs(es.set(-.5,.5,0),wi,o,Ti,s,a),ja.set(0,1),r=t.ray.intersectTriangle(Vs,Ws,es,!1,Qi),r===null))return;const l=t.ray.origin.distanceTo(Qi);l<t.near||l>t.far||e.push({distance:l,point:Qi.clone(),uv:ke.getInterpolation(Qi,Vs,es,Ws,Nl,ja,Il,new J),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function qs(i,t,e,n,s,a){Ai.subVectors(i,e).addScalar(.5).multiply(n),s!==void 0?(ts.x=a*Ai.x-s*Ai.y,ts.y=s*Ai.x+a*Ai.y):ts.copy(Ai),i.copy(t),i.x+=ts.x,i.y+=ts.y,i.applyMatrix4(Nc)}class Ic extends ci{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new ut(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const Dl=new ie,Yr=new lo,Xs=new _a,$s=new R;class c0 extends ve{constructor(t=new ye,e=new Ic){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const n=this.geometry,s=this.matrixWorld,a=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xs.copy(n.boundingSphere),Xs.applyMatrix4(s),Xs.radius+=a,t.ray.intersectsSphere(Xs)===!1)return;Dl.copy(s).invert(),Yr.copy(t.ray).applyMatrix4(Dl);const r=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=r*r,c=n.index,d=n.attributes.position;if(c!==null){const p=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let m=p,_=h;m<_;m++){const g=c.getX(m);$s.fromBufferAttribute(d,g),Ul($s,g,l,s,t,e,this)}}else{const p=Math.max(0,o.start),h=Math.min(d.count,o.start+o.count);for(let m=p,_=h;m<_;m++)$s.fromBufferAttribute(d,m),Ul($s,m,l,s,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){const s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,o=s.length;a<o;a++){const r=s[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[r]=a}}}}}function Ul(i,t,e,n,s,a,o){const r=Yr.distanceSqToPoint(i);if(r<e){const l=new R;Yr.closestPointToPoint(i,l),l.applyMatrix4(n);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;a.push({distance:c,distanceToRay:Math.sqrt(r),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}class Vn extends Re{constructor(t,e,n,s,a,o,r,l,c){super(t,e,n,s,a,o,r,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Tn{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){const n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){const e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){const t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const e=[];let n,s=this.getPoint(0),a=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),a+=n.distanceTo(s),e.push(a),s=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){const n=this.getLengths();let s=0;const a=n.length;let o;e?o=e:o=t*n[a-1];let r=0,l=a-1,c;for(;r<=l;)if(s=Math.floor(r+(l-r)/2),c=n[s]-o,c<0)r=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,n[s]===o)return s/(a-1);const f=n[s],p=n[s+1]-f,h=(o-f)/p;return(s+h)/(a-1)}getTangent(t,e){let s=t-1e-4,a=t+1e-4;s<0&&(s=0),a>1&&(a=1);const o=this.getPoint(s),r=this.getPoint(a),l=e||(o.isVector2?new J:new R);return l.copy(r).sub(o).normalize(),l}getTangentAt(t,e){const n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){const n=new R,s=[],a=[],o=[],r=new R,l=new ie;for(let h=0;h<=t;h++){const m=h/t;s[h]=this.getTangentAt(m,new R)}a[0]=new R,o[0]=new R;let c=Number.MAX_VALUE;const f=Math.abs(s[0].x),d=Math.abs(s[0].y),p=Math.abs(s[0].z);f<=c&&(c=f,n.set(1,0,0)),d<=c&&(c=d,n.set(0,1,0)),p<=c&&n.set(0,0,1),r.crossVectors(s[0],n).normalize(),a[0].crossVectors(s[0],r),o[0].crossVectors(s[0],a[0]);for(let h=1;h<=t;h++){if(a[h]=a[h-1].clone(),o[h]=o[h-1].clone(),r.crossVectors(s[h-1],s[h]),r.length()>Number.EPSILON){r.normalize();const m=Math.acos(fe(s[h-1].dot(s[h]),-1,1));a[h].applyMatrix4(l.makeRotationAxis(r,m))}o[h].crossVectors(s[h],a[h])}if(e===!0){let h=Math.acos(fe(a[0].dot(a[t]),-1,1));h/=t,s[0].dot(r.crossVectors(a[0],a[t]))>0&&(h=-h);for(let m=1;m<=t;m++)a[m].applyMatrix4(l.makeRotationAxis(s[m],h*m)),o[m].crossVectors(s[m],a[m])}return{tangents:s,normals:a,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){const t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}}class Dc extends Tn{constructor(t=0,e=0,n=1,s=1,a=0,o=Math.PI*2,r=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=s,this.aStartAngle=a,this.aEndAngle=o,this.aClockwise=r,this.aRotation=l}getPoint(t,e=new J){const n=e,s=Math.PI*2;let a=this.aEndAngle-this.aStartAngle;const o=Math.abs(a)<Number.EPSILON;for(;a<0;)a+=s;for(;a>s;)a-=s;a<Number.EPSILON&&(o?a=0:a=s),this.aClockwise===!0&&!o&&(a===s?a=-s:a=a-s);const r=this.aStartAngle+t*a;let l=this.aX+this.xRadius*Math.cos(r),c=this.aY+this.yRadius*Math.sin(r);if(this.aRotation!==0){const f=Math.cos(this.aRotation),d=Math.sin(this.aRotation),p=l-this.aX,h=c-this.aY;l=p*f-h*d+this.aX,c=p*d+h*f+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){const t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}}class h0 extends Dc{constructor(t,e,n,s,a,o){super(t,e,n,n,s,a,o),this.isArcCurve=!0,this.type="ArcCurve"}}function po(){let i=0,t=0,e=0,n=0;function s(a,o,r,l){i=a,t=r,e=-3*a+3*o-2*r-l,n=2*a-2*o+r+l}return{initCatmullRom:function(a,o,r,l,c){s(o,r,c*(r-a),c*(l-o))},initNonuniformCatmullRom:function(a,o,r,l,c,f,d){let p=(o-a)/c-(r-a)/(c+f)+(r-o)/f,h=(r-o)/f-(l-o)/(f+d)+(l-r)/d;p*=f,h*=f,s(o,r,p,h)},calc:function(a){const o=a*a,r=o*a;return i+t*a+e*o+n*r}}}const Ys=new R,Ja=new po,Qa=new po,tr=new po;class Uc extends Tn{constructor(t=[],e=!1,n="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=s}getPoint(t,e=new R){const n=e,s=this.points,a=s.length,o=(a-(this.closed?0:1))*t;let r=Math.floor(o),l=o-r;this.closed?r+=r>0?0:(Math.floor(Math.abs(r)/a)+1)*a:l===0&&r===a-1&&(r=a-2,l=1);let c,f;this.closed||r>0?c=s[(r-1)%a]:(Ys.subVectors(s[0],s[1]).add(s[0]),c=Ys);const d=s[r%a],p=s[(r+1)%a];if(this.closed||r+2<a?f=s[(r+2)%a]:(Ys.subVectors(s[a-1],s[a-2]).add(s[a-1]),f=Ys),this.curveType==="centripetal"||this.curveType==="chordal"){const h=this.curveType==="chordal"?.5:.25;let m=Math.pow(c.distanceToSquared(d),h),_=Math.pow(d.distanceToSquared(p),h),g=Math.pow(p.distanceToSquared(f),h);_<1e-4&&(_=1),m<1e-4&&(m=_),g<1e-4&&(g=_),Ja.initNonuniformCatmullRom(c.x,d.x,p.x,f.x,m,_,g),Qa.initNonuniformCatmullRom(c.y,d.y,p.y,f.y,m,_,g),tr.initNonuniformCatmullRom(c.z,d.z,p.z,f.z,m,_,g)}else this.curveType==="catmullrom"&&(Ja.initCatmullRom(c.x,d.x,p.x,f.x,this.tension),Qa.initCatmullRom(c.y,d.y,p.y,f.y,this.tension),tr.initCatmullRom(c.z,d.z,p.z,f.z,this.tension));return n.set(Ja.calc(l),Qa.calc(l),tr.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new R().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}}function Hl(i,t,e,n,s){const a=(n-t)*.5,o=(s-e)*.5,r=i*i,l=i*r;return(2*e-2*n+a+o)*l+(-3*e+3*n-2*a-o)*r+a*i+e}function u0(i,t){const e=1-i;return e*e*t}function d0(i,t){return 2*(1-i)*i*t}function f0(i,t){return i*i*t}function os(i,t,e,n){return u0(i,t)+d0(i,e)+f0(i,n)}function p0(i,t){const e=1-i;return e*e*e*t}function m0(i,t){const e=1-i;return 3*e*e*i*t}function g0(i,t){return 3*(1-i)*i*i*t}function _0(i,t){return i*i*i*t}function ls(i,t,e,n,s){return p0(i,t)+m0(i,e)+g0(i,n)+_0(i,s)}class x0 extends Tn{constructor(t=new J,e=new J,n=new J,s=new J){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new J){const n=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ls(t,s.x,a.x,o.x,r.x),ls(t,s.y,a.y,o.y,r.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class v0 extends Tn{constructor(t=new R,e=new R,n=new R,s=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=s}getPoint(t,e=new R){const n=e,s=this.v0,a=this.v1,o=this.v2,r=this.v3;return n.set(ls(t,s.x,a.x,o.x,r.x),ls(t,s.y,a.y,o.y,r.y),ls(t,s.z,a.z,o.z,r.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}}class M0 extends Tn{constructor(t=new J,e=new J){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new J){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new J){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class y0 extends Tn{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){const n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class b0 extends Tn{constructor(t=new J,e=new J,n=new J){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new J){const n=e,s=this.v0,a=this.v1,o=this.v2;return n.set(os(t,s.x,a.x,o.x),os(t,s.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class Hc extends Tn{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){const n=e,s=this.v0,a=this.v1,o=this.v2;return n.set(os(t,s.x,a.x,o.x),os(t,s.y,a.y,o.y),os(t,s.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){const t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}}class S0 extends Tn{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new J){const n=e,s=this.points,a=(s.length-1)*t,o=Math.floor(a),r=a-o,l=s[o===0?o:o-1],c=s[o],f=s[o>s.length-2?s.length-1:o+1],d=s[o>s.length-3?s.length-1:o+2];return n.set(Hl(r,l.x,c.x,f.x,d.x),Hl(r,l.y,c.y,f.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(s.clone())}return this}toJSON(){const t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){const s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){const s=t.points[e];this.points.push(new J().fromArray(s))}return this}}var E0=Object.freeze({__proto__:null,ArcCurve:h0,CatmullRomCurve3:Uc,CubicBezierCurve:x0,CubicBezierCurve3:v0,EllipseCurve:Dc,LineCurve:M0,LineCurve3:y0,QuadraticBezierCurve:b0,QuadraticBezierCurve3:Hc,SplineCurve:S0});class ua extends ye{constructor(t=[new J(0,-.5),new J(.5,0),new J(0,.5)],e=12,n=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:s},e=Math.floor(e),s=fe(s,0,Math.PI*2);const a=[],o=[],r=[],l=[],c=[],f=1/e,d=new R,p=new J,h=new R,m=new R,_=new R;let g=0,u=0;for(let x=0;x<=t.length-1;x++)switch(x){case 0:g=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,h.x=u*1,h.y=-g,h.z=u*0,_.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(_.x,_.y,_.z);break;default:g=t[x+1].x-t[x].x,u=t[x+1].y-t[x].y,h.x=u*1,h.y=-g,h.z=u*0,m.copy(h),h.x+=_.x,h.y+=_.y,h.z+=_.z,h.normalize(),l.push(h.x,h.y,h.z),_.copy(m)}for(let x=0;x<=e;x++){const M=n+x*f*s,v=Math.sin(M),P=Math.cos(M);for(let C=0;C<=t.length-1;C++){d.x=t[C].x*v,d.y=t[C].y,d.z=t[C].x*P,o.push(d.x,d.y,d.z),p.x=x/e,p.y=C/(t.length-1),r.push(p.x,p.y);const T=l[3*C+0]*v,A=l[3*C+1],S=l[3*C+0]*P;c.push(T,A,S)}}for(let x=0;x<e;x++)for(let M=0;M<t.length-1;M++){const v=M+x*t.length,P=v,C=v+t.length,T=v+t.length+1,A=v+1;a.push(P,C,A),a.push(T,A,C)}this.setIndex(a),this.setAttribute("position",new Qt(o,3)),this.setAttribute("uv",new Qt(r,2)),this.setAttribute("normal",new Qt(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ua(t.points,t.segments,t.phiStart,t.phiLength)}}class le extends ye{constructor(t=1,e=1,n=1,s=32,a=1,o=!1,r=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:a,openEnded:o,thetaStart:r,thetaLength:l};const c=this;s=Math.floor(s),a=Math.floor(a);const f=[],d=[],p=[],h=[];let m=0;const _=[],g=n/2;let u=0;x(),o===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(f),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(h,2));function x(){const v=new R,P=new R;let C=0;const T=(e-t)/n;for(let A=0;A<=a;A++){const S=[],b=A/a,O=b*(e-t)+t;for(let z=0;z<=s;z++){const H=z/s,W=H*l+r,$=Math.sin(W),G=Math.cos(W);P.x=O*$,P.y=-b*n+g,P.z=O*G,d.push(P.x,P.y,P.z),v.set($,T,G).normalize(),p.push(v.x,v.y,v.z),h.push(H,1-b),S.push(m++)}_.push(S)}for(let A=0;A<s;A++)for(let S=0;S<a;S++){const b=_[S][A],O=_[S+1][A],z=_[S+1][A+1],H=_[S][A+1];(t>0||S!==0)&&(f.push(b,O,H),C+=3),(e>0||S!==a-1)&&(f.push(O,z,H),C+=3)}c.addGroup(u,C,0),u+=C}function M(v){const P=m,C=new J,T=new R;let A=0;const S=v===!0?t:e,b=v===!0?1:-1;for(let z=1;z<=s;z++)d.push(0,g*b,0),p.push(0,b,0),h.push(.5,.5),m++;const O=m;for(let z=0;z<=s;z++){const W=z/s*l+r,$=Math.cos(W),G=Math.sin(W);T.x=S*G,T.y=g*b,T.z=S*$,d.push(T.x,T.y,T.z),p.push(0,b,0),C.x=$*.5+.5,C.y=G*.5*b+.5,h.push(C.x,C.y),m++}for(let z=0;z<s;z++){const H=P+z,W=O+z;v===!0?f.push(W,W+1,H):f.push(W+1,W,H),A+=3}c.addGroup(u,A,v===!0?1:2),u+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new le(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class mo extends le{constructor(t=1,e=1,n=32,s=1,a=!1,o=0,r=Math.PI*2){super(0,t,e,n,s,a,o,r),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:r}}static fromJSON(t){return new mo(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class gs extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};const a=[],o=[];r(s),c(n),f(),this.setAttribute("position",new Qt(a,3)),this.setAttribute("normal",new Qt(a.slice(),3)),this.setAttribute("uv",new Qt(o,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function r(x){const M=new R,v=new R,P=new R;for(let C=0;C<e.length;C+=3)h(e[C+0],M),h(e[C+1],v),h(e[C+2],P),l(M,v,P,x)}function l(x,M,v,P){const C=P+1,T=[];for(let A=0;A<=C;A++){T[A]=[];const S=x.clone().lerp(v,A/C),b=M.clone().lerp(v,A/C),O=C-A;for(let z=0;z<=O;z++)z===0&&A===C?T[A][z]=S:T[A][z]=S.clone().lerp(b,z/O)}for(let A=0;A<C;A++)for(let S=0;S<2*(C-A)-1;S++){const b=Math.floor(S/2);S%2===0?(p(T[A][b+1]),p(T[A+1][b]),p(T[A][b])):(p(T[A][b+1]),p(T[A+1][b+1]),p(T[A+1][b]))}}function c(x){const M=new R;for(let v=0;v<a.length;v+=3)M.x=a[v+0],M.y=a[v+1],M.z=a[v+2],M.normalize().multiplyScalar(x),a[v+0]=M.x,a[v+1]=M.y,a[v+2]=M.z}function f(){const x=new R;for(let M=0;M<a.length;M+=3){x.x=a[M+0],x.y=a[M+1],x.z=a[M+2];const v=g(x)/2/Math.PI+.5,P=u(x)/Math.PI+.5;o.push(v,1-P)}m(),d()}function d(){for(let x=0;x<o.length;x+=6){const M=o[x+0],v=o[x+2],P=o[x+4],C=Math.max(M,v,P),T=Math.min(M,v,P);C>.9&&T<.1&&(M<.2&&(o[x+0]+=1),v<.2&&(o[x+2]+=1),P<.2&&(o[x+4]+=1))}}function p(x){a.push(x.x,x.y,x.z)}function h(x,M){const v=x*3;M.x=t[v+0],M.y=t[v+1],M.z=t[v+2]}function m(){const x=new R,M=new R,v=new R,P=new R,C=new J,T=new J,A=new J;for(let S=0,b=0;S<a.length;S+=9,b+=6){x.set(a[S+0],a[S+1],a[S+2]),M.set(a[S+3],a[S+4],a[S+5]),v.set(a[S+6],a[S+7],a[S+8]),C.set(o[b+0],o[b+1]),T.set(o[b+2],o[b+3]),A.set(o[b+4],o[b+5]),P.copy(x).add(M).add(v).divideScalar(3);const O=g(P);_(C,b+0,x,O),_(T,b+2,M,O),_(A,b+4,v,O)}}function _(x,M,v,P){P<0&&x.x===1&&(o[M]=x.x-1),v.x===0&&v.z===0&&(o[M]=P/2/Math.PI+.5)}function g(x){return Math.atan2(x.z,-x.x)}function u(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new gs(t.vertices,t.indices,t.radius,t.details)}}class Un extends gs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=1/n,a=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-n,0,-s,n,0,s,-n,0,s,n,-s,-n,0,-s,n,0,s,-n,0,s,n,0,-n,0,-s,n,0,-s,-n,0,s,n,0,s],o=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(a,o,t,e),this.type="DodecahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Un(t.radius,t.detail)}}class go extends gs{constructor(t=1,e=0){const n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],a=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,a,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new go(t.radius,t.detail)}}class _o extends gs{constructor(t=1,e=0){const n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,s,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new _o(t.radius,t.detail)}}class cs extends ye{constructor(t=.5,e=1,n=32,s=1,a=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:s,thetaStart:a,thetaLength:o},n=Math.max(3,n),s=Math.max(1,s);const r=[],l=[],c=[],f=[];let d=t;const p=(e-t)/s,h=new R,m=new J;for(let _=0;_<=s;_++){for(let g=0;g<=n;g++){const u=a+g/n*o;h.x=d*Math.cos(u),h.y=d*Math.sin(u),l.push(h.x,h.y,h.z),c.push(0,0,1),m.x=(h.x/e+1)/2,m.y=(h.y/e+1)/2,f.push(m.x,m.y)}d+=p}for(let _=0;_<s;_++){const g=_*(n+1);for(let u=0;u<n;u++){const x=u+g,M=x,v=x+n+1,P=x+n+2,C=x+1;r.push(M,v,C),r.push(v,P,C)}}this.setIndex(r),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(c,3)),this.setAttribute("uv",new Qt(f,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new cs(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class _e extends ye{constructor(t=1,e=32,n=16,s=0,a=Math.PI*2,o=0,r=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:a,thetaStart:o,thetaLength:r},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));const l=Math.min(o+r,Math.PI);let c=0;const f=[],d=new R,p=new R,h=[],m=[],_=[],g=[];for(let u=0;u<=n;u++){const x=[],M=u/n;let v=0;u===0&&o===0?v=.5/e:u===n&&l===Math.PI&&(v=-.5/e);for(let P=0;P<=e;P++){const C=P/e;d.x=-t*Math.cos(s+C*a)*Math.sin(o+M*r),d.y=t*Math.cos(o+M*r),d.z=t*Math.sin(s+C*a)*Math.sin(o+M*r),m.push(d.x,d.y,d.z),p.copy(d).normalize(),_.push(p.x,p.y,p.z),g.push(C+v,1-M),x.push(c++)}f.push(x)}for(let u=0;u<n;u++)for(let x=0;x<e;x++){const M=f[u][x+1],v=f[u][x],P=f[u+1][x],C=f[u+1][x+1];(u!==0||o>0)&&h.push(M,v,C),(u!==n-1||l<Math.PI)&&h.push(v,P,C)}this.setIndex(h),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(_,3)),this.setAttribute("uv",new Qt(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new _e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hi extends ye{constructor(t=1,e=.4,n=12,s=48,a=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:s,arc:a},n=Math.floor(n),s=Math.floor(s);const o=[],r=[],l=[],c=[],f=new R,d=new R,p=new R;for(let h=0;h<=n;h++)for(let m=0;m<=s;m++){const _=m/s*a,g=h/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(_),d.y=(t+e*Math.cos(g))*Math.sin(_),d.z=e*Math.sin(g),r.push(d.x,d.y,d.z),f.x=t*Math.cos(_),f.y=t*Math.sin(_),p.subVectors(d,f).normalize(),l.push(p.x,p.y,p.z),c.push(m/s),c.push(h/n)}for(let h=1;h<=n;h++)for(let m=1;m<=s;m++){const _=(s+1)*h+m-1,g=(s+1)*(h-1)+m-1,u=(s+1)*(h-1)+m,x=(s+1)*h+m;o.push(_,g,x),o.push(g,u,x)}this.setIndex(o),this.setAttribute("position",new Qt(r,3)),this.setAttribute("normal",new Qt(l,3)),this.setAttribute("uv",new Qt(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Hi(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}}class xo extends ye{constructor(t=new Hc(new R(-1,-1,0),new R(-1,1,0),new R(1,1,0)),e=64,n=1,s=8,a=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:s,closed:a};const o=t.computeFrenetFrames(e,a);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;const r=new R,l=new R,c=new J;let f=new R;const d=[],p=[],h=[],m=[];_(),this.setIndex(m),this.setAttribute("position",new Qt(d,3)),this.setAttribute("normal",new Qt(p,3)),this.setAttribute("uv",new Qt(h,2));function _(){for(let M=0;M<e;M++)g(M);g(a===!1?e:0),x(),u()}function g(M){f=t.getPointAt(M/e,f);const v=o.normals[M],P=o.binormals[M];for(let C=0;C<=s;C++){const T=C/s*Math.PI*2,A=Math.sin(T),S=-Math.cos(T);l.x=S*v.x+A*P.x,l.y=S*v.y+A*P.y,l.z=S*v.z+A*P.z,l.normalize(),p.push(l.x,l.y,l.z),r.x=f.x+n*l.x,r.y=f.y+n*l.y,r.z=f.z+n*l.z,d.push(r.x,r.y,r.z)}}function u(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){const P=(s+1)*(M-1)+(v-1),C=(s+1)*M+(v-1),T=(s+1)*M+v,A=(s+1)*(M-1)+v;m.push(P,C,A),m.push(C,T,A)}}function x(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){const t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new xo(new E0[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}}class Ft extends ci{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new ut(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ut(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=fc,this.normalScale=new J(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new cn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ce extends Ft{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new J(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new ut(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ut(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ut(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class vo extends ve{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ut(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}const er=new ie,Fl=new R,Bl=new R;class Fc{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new J(512,512),this.map=null,this.mapPass=null,this.matrix=new ie,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new J(1,1),this._viewportCount=1,this._viewports=[new Jt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,n=this.matrix;Fl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Fl),Bl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Bl),e.updateMatrixWorld(),er.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(er),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(er)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const zl=new ie,ns=new R,nr=new R;class C0 extends Fc{constructor(){super(new Le(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new J(4,2),this._viewportCount=6,this._viewports=[new Jt(2,1,1,1),new Jt(0,1,1,1),new Jt(3,1,1,1),new Jt(1,1,1,1),new Jt(3,0,1,1),new Jt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const n=this.camera,s=this.matrix,a=t.distance||n.far;a!==n.far&&(n.far=a,n.updateProjectionMatrix()),ns.setFromMatrixPosition(t.matrixWorld),n.position.copy(ns),nr.copy(n.position),nr.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(nr),n.updateMatrixWorld(),s.makeTranslation(-ns.x,-ns.y,-ns.z),zl.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(zl)}}class Bc extends vo{constructor(t,e,n=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=s,this.shadow=new C0}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class T0 extends Fc{constructor(){super(new Tc(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class sa extends vo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ve.DEFAULT_UP),this.updateMatrix(),this.target=new ve,this.shadow=new T0}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class zc extends vo{constructor(t,e){super(t,e),this.isAmbientLight=!0,this.type="AmbientLight"}}class Gl{constructor(t=1,e=0,n=0){return this.radius=t,this.phi=e,this.theta=n,this}set(t,e,n){return this.radius=t,this.phi=e,this.theta=n,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,n){return this.radius=Math.sqrt(t*t+e*e+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,n),this.phi=Math.acos(fe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class w0 extends li{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:to}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=to);const kl={type:"change"},Mo={type:"start"},Gc={type:"end"},Zs=new lo,Vl=new Dn,A0=Math.cos(70*Yh.DEG2RAD),de=new R,Oe=2*Math.PI,Kt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},ir=1e-6;class R0 extends w0{constructor(t,e=null){super(t,e),this.state=Kt.NONE,this.enabled=!0,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ii.ROTATE,MIDDLE:Ii.DOLLY,RIGHT:Ii.PAN},this.touches={ONE:Oi.ROTATE,TWO:Oi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new oi,this._lastTargetPosition=new R,this._quat=new oi().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gl,this._sphericalDelta=new Gl,this._scale=1,this._panOffset=new R,this._rotateStart=new J,this._rotateEnd=new J,this._rotateDelta=new J,this._panStart=new J,this._panEnd=new J,this._panDelta=new J,this._dollyStart=new J,this._dollyEnd=new J,this._dollyDelta=new J,this._dollyDirection=new R,this._mouse=new J,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=O0.bind(this),this._onPointerDown=P0.bind(this),this._onPointerUp=L0.bind(this),this._onContextMenu=B0.bind(this),this._onMouseWheel=D0.bind(this),this._onKeyDown=U0.bind(this),this._onTouchStart=H0.bind(this),this._onTouchMove=F0.bind(this),this._onMouseDown=N0.bind(this),this._onMouseMove=I0.bind(this),this._interceptControlDown=z0.bind(this),this._interceptControlUp=G0.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(kl),this.update(),this.state=Kt.NONE}update(t=null){const e=this.object.position;de.copy(e).sub(this.target),de.applyQuaternion(this._quat),this._spherical.setFromVector3(de),this.autoRotate&&this.state===Kt.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(n)&&isFinite(s)&&(n<-Math.PI?n+=Oe:n>Math.PI&&(n-=Oe),s<-Math.PI?s+=Oe:s>Math.PI&&(s-=Oe),n<=s?this._spherical.theta=Math.max(n,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+s)/2?Math.max(n,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const o=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=o!=this._spherical.radius}if(de.setFromSpherical(this._spherical),de.applyQuaternion(this._quatInverse),e.copy(this.target).add(de),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let o=null;if(this.object.isPerspectiveCamera){const r=de.length();o=this._clampDistance(r*this._scale);const l=r-o;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const r=new R(this._mouse.x,this._mouse.y,0);r.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(r),this.object.updateMatrixWorld(),o=de.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;o!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(o).add(this.object.position):(Zs.origin.copy(this.object.position),Zs.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zs.direction))<A0?this.object.lookAt(this.target):(Vl.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zs.intersectPlane(Vl,this.target))))}else if(this.object.isOrthographicCamera){const o=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),o!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>ir||8*(1-this._lastQuaternion.dot(this.object.quaternion))>ir||this._lastTargetPosition.distanceToSquared(this.target)>ir?(this.dispatchEvent(kl),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Oe/60*this.autoRotateSpeed*t:Oe/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){de.setFromMatrixColumn(e,0),de.multiplyScalar(-t),this._panOffset.add(de)}_panUp(t,e){this.screenSpacePanning===!0?de.setFromMatrixColumn(e,1):(de.setFromMatrixColumn(e,0),de.crossVectors(this.object.up,de)),de.multiplyScalar(t),this._panOffset.add(de)}_pan(t,e){const n=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;de.copy(s).sub(this.target);let a=de.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/n.clientHeight,this.object.matrix),this._panUp(2*e*a/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const n=this.domElement.getBoundingClientRect(),s=t-n.left,a=e-n.top,o=n.width,r=n.height;this._mouse.x=s/o*2-1,this._mouse.y=-(a/r)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Oe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Oe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(Oe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateUp(-Oe*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(Oe*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this._rotateLeft(-Oe*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(n,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(n,s)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const n=this._getSecondPointerPosition(t),s=.5*(t.pageX+n.x),a=.5*(t.pageY+n.y);this._rotateEnd.set(s,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft(Oe*this._rotateDelta.x/e.clientHeight),this._rotateUp(Oe*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),n=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(n,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),n=t.pageX-e.x,s=t.pageY-e.y,a=Math.sqrt(n*n+s*s);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const o=(t.pageX+e.x)*.5,r=(t.pageY+e.y)*.5;this._updateZoomParameters(o,r)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new J,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,n={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}}function P0(i){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(i.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(i)&&(this._addPointer(i),i.pointerType==="touch"?this._onTouchStart(i):this._onMouseDown(i)))}function O0(i){this.enabled!==!1&&(i.pointerType==="touch"?this._onTouchMove(i):this._onMouseMove(i))}function L0(i){switch(this._removePointer(i),this._pointers.length){case 0:this.domElement.releasePointerCapture(i.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Gc),this.state=Kt.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function N0(i){let t;switch(i.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case Ii.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(i),this.state=Kt.DOLLY;break;case Ii.ROTATE:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kt.ROTATE}break;case Ii.PAN:if(i.ctrlKey||i.metaKey||i.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(i),this.state=Kt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(i),this.state=Kt.PAN}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Mo)}function I0(i){switch(this.state){case Kt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(i);break;case Kt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(i);break;case Kt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(i);break}}function D0(i){this.enabled===!1||this.enableZoom===!1||this.state!==Kt.NONE||(i.preventDefault(),this.dispatchEvent(Mo),this._handleMouseWheel(this._customWheelEvent(i)),this.dispatchEvent(Gc))}function U0(i){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(i)}function H0(i){switch(this._trackPointer(i),this._pointers.length){case 1:switch(this.touches.ONE){case Oi.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(i),this.state=Kt.TOUCH_ROTATE;break;case Oi.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(i),this.state=Kt.TOUCH_PAN;break;default:this.state=Kt.NONE}break;case 2:switch(this.touches.TWO){case Oi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(i),this.state=Kt.TOUCH_DOLLY_PAN;break;case Oi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(i),this.state=Kt.TOUCH_DOLLY_ROTATE;break;default:this.state=Kt.NONE}break;default:this.state=Kt.NONE}this.state!==Kt.NONE&&this.dispatchEvent(Mo)}function F0(i){switch(this._trackPointer(i),this.state){case Kt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(i),this.update();break;case Kt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(i),this.update();break;case Kt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(i),this.update();break;case Kt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(i),this.update();break;default:this.state=Kt.NONE}}function B0(i){this.enabled!==!1&&i.preventDefault()}function z0(i){i.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function G0(i){i.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}class kc extends fo{constructor(){super();const t=new ln;t.deleteAttribute("uv");const e=new Ft({side:Ae}),n=new Ft,s=new Bc(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);const a=new nt(t,e);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);const o=new nt(t,n);o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),this.add(o);const r=new nt(t,n);r.position.set(-5.607,-.754,-.758),r.rotation.set(0,.994,0),r.scale.set(1.97,1.534,3.955),this.add(r);const l=new nt(t,n);l.position.set(6.167,.857,7.803),l.rotation.set(0,.561,0),l.scale.set(3.927,6.285,3.687),this.add(l);const c=new nt(t,n);c.position.set(-2.017,.018,6.124),c.rotation.set(0,.333,0),c.scale.set(2.002,4.566,2.064),this.add(c);const f=new nt(t,n);f.position.set(2.291,-.756,-2.621),f.rotation.set(0,-.286,0),f.scale.set(1.546,1.552,1.496),this.add(f);const d=new nt(t,n);d.position.set(-2.193,-.369,-5.547),d.rotation.set(0,.516,0),d.scale.set(3.875,3.487,2.986),this.add(d);const p=new nt(t,Ri(50));p.position.set(-16.116,14.37,8.208),p.scale.set(.1,2.428,2.739),this.add(p);const h=new nt(t,Ri(50));h.position.set(-16.109,18.021,-8.207),h.scale.set(.1,2.425,2.751),this.add(h);const m=new nt(t,Ri(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);const _=new nt(t,Ri(43));_.position.set(-.462,8.89,14.52),_.scale.set(4.38,5.441,.088),this.add(_);const g=new nt(t,Ri(20));g.position.set(3.235,11.486,-12.541),g.scale.set(2.5,2,.1),this.add(g);const u=new nt(t,Ri(100));u.position.set(0,20,0),u.scale.set(1,.1,1),this.add(u)}dispose(){const t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(const e of t)e.dispose()}}function Ri(i){const t=new je;return t.color.setScalar(i),t}function k0(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d"),e=t.createRadialGradient(64,68,2,64,64,60);e.addColorStop(0,"rgba(255,255,255,1.0)"),e.addColorStop(.28,"rgba(255,248,230,0.85)"),e.addColorStop(.6,"rgba(255,220,180,0.32)"),e.addColorStop(1,"rgba(255,255,255,0.0)"),t.fillStyle=e,t.fillRect(0,0,128,128);const n=new Vn(i);return n.needsUpdate=!0,n}function V0(){const i=document.createElement("canvas");i.width=128,i.height=128;const t=i.getContext("2d"),e=[[64,64,44,.45],[48,56,32,.35],[80,60,30,.32],[58,78,30,.28],[72,46,26,.26]];for(const[s,a,o,r]of e){const l=t.createRadialGradient(s,a,2,s,a,o);l.addColorStop(0,`rgba(255,255,255,${r})`),l.addColorStop(.55,`rgba(240,248,255,${r*.45})`),l.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=l,t.fillRect(0,0,128,128)}const n=new Vn(i);return n.needsUpdate=!0,n}function W0(){const i=document.createElement("canvas");i.width=1024,i.height=512;const t=i.getContext("2d");t.clearRect(0,0,1024,512),t.strokeStyle="rgba(241, 245, 249, 0.78)",t.fillStyle="rgba(241, 245, 249, 0.82)",t.lineWidth=3,t.font="bold 20px ui-monospace, SFMono-Regular, monospace",t.textAlign="left",t.textBaseline="middle";const e=512;t.beginPath(),t.moveTo(e-26,95),t.lineTo(e-26,425),t.stroke(),[{y:115,label:"250 mL",major:!0},{y:152,label:"",major:!1},{y:188,label:"200",major:!0},{y:225,label:"",major:!1},{y:262,label:"150",major:!0},{y:298,label:"",major:!1},{y:335,label:"100",major:!0},{y:372,label:"",major:!1},{y:408,label:"50",major:!0}].forEach(a=>{t.beginPath(),t.moveTo(e-26,a.y),t.lineTo(e+(a.major?18:2),a.y),t.stroke(),a.label&&t.fillText(a.label,e+26,a.y)}),t.font="600 16px sans-serif",t.fillStyle="rgba(226, 232, 240, 0.62)",t.fillText("BOROSILICATE 3.3",e-64,456);const s=new Vn(i);return s.anisotropy=4,s.needsUpdate=!0,s}function q0(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d");t.fillStyle="#111722",t.fillRect(0,0,512,512);for(let n=0;n<4200;n++){const s=Math.random()*512,a=Math.random()*512,o=22+Math.floor(Math.random()*26);t.fillStyle=`rgba(${o},${o+5},${o+12},0.32)`,t.fillRect(s,a,2,2)}t.strokeStyle="rgba(255,255,255,0.025)",t.lineWidth=2,t.strokeRect(0,0,512,512);const e=new Vn(i);return e.wrapS=us,e.wrapT=us,e.repeat.set(5,5),e}function X0(){const i=document.createElement("canvas");i.width=512,i.height=512;const t=i.getContext("2d"),e=256,n=256,s=t.createRadialGradient(e,n,18,e,n,250);s.addColorStop(0,"#1a2333"),s.addColorStop(.62,"#222d40"),s.addColorStop(.92,"#182130"),s.addColorStop(1,"#2a374f"),t.fillStyle=s,t.fillRect(0,0,512,512),t.strokeStyle="rgba(255,255,255,0.045)",t.lineWidth=1.5;for(let o=80;o<=230;o+=30)t.beginPath(),t.arc(e,n,o,0,Math.PI*2),t.stroke();const a=new Vn(i);return a.needsUpdate=!0,a}function $0(){const i=document.createElement("canvas");i.width=256,i.height=256;const t=i.getContext("2d"),e=t.createRadialGradient(128,128,6,128,128,124);e.addColorStop(0,"rgba(255,255,255,0.55)"),e.addColorStop(.45,"rgba(255,255,255,0.22)"),e.addColorStop(1,"rgba(255,255,255,0.0)"),t.fillStyle=e,t.fillRect(0,0,256,256);const n=new Vn(i);return n.needsUpdate=!0,n}function Y0(){const i=document.createElement("canvas");i.width=512,i.height=256;const t=i.getContext("2d");t.clearRect(0,0,512,256);const e=t.createLinearGradient(70,0,140,0);e.addColorStop(0,"rgba(255,255,255,0)"),e.addColorStop(.45,"rgba(255,255,255,0.26)"),e.addColorStop(.7,"rgba(255,255,255,0.06)"),e.addColorStop(1,"rgba(255,255,255,0)"),t.fillStyle=e,t.fillRect(70,8,70,240);const n=t.createLinearGradient(355,0,400,0);n.addColorStop(0,"rgba(186,230,253,0)"),n.addColorStop(.5,"rgba(186,230,253,0.18)"),n.addColorStop(1,"rgba(186,230,253,0)"),t.fillStyle=n,t.fillRect(355,16,45,224);const s=new Vn(i);return s.needsUpdate=!0,s}function Z0(i,t){const e=document.createElement("canvas");e.width=128,e.height=128;const n=e.getContext("2d");n.clearRect(0,0,128,128),n.fillStyle="rgba(15, 23, 42, 0.78)",n.beginPath(),n.roundRect(22,34,84,60,18),n.fill(),n.strokeStyle=t||"#38bdf8",n.lineWidth=4,n.stroke(),n.fillStyle="#ffffff",n.font="bold 38px ui-monospace, SFMono-Regular, monospace",n.textAlign="center",n.textBaseline="middle",n.fillText(i.slice(0,3),64,65);const s=new Vn(e);return s.needsUpdate=!0,s}class j0{constructor(t){this.container=t,this.mode="macro",this.rx=null,this.elapsed=0,this.updaters=[];const e=t.clientWidth||760,n=t.clientHeight||440;this.scene=new fo,this.scene.background=new ut(593432),this.scene.fog=new uo(593432,.036),this.camera=new Le(36,e/n,.1,100),this.camera.position.set(0,2.85,6.2),this.renderer=new Lc({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e,n),this.renderer.toneMapping=eo,this.renderer.toneMappingExposure=1.18,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=tc,t.innerHTML="",t.appendChild(this.renderer.domElement);const s=new ca(this.renderer);this.scene.environment=s.fromScene(new kc,.04).texture,s.dispose(),this.controls=new R0(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.target.set(0,1.32,0),this.controls.minDistance=2.6,this.controls.maxDistance=11,this.controls.maxPolarAngle=Math.PI*.485,this.scene.add(new zc(9741240,.36));const a=new sa(16775149,2.35);a.position.set(4.5,8.2,5),a.castShadow=!0,a.shadow.mapSize.set(1024,1024),a.shadow.camera.near=1,a.shadow.camera.far=22,a.shadow.bias=-4e-4,this.scene.add(a);const o=new sa(8246268,1.45);o.position.set(-5.2,4.4,-4.2),this.scene.add(o);const r=new sa(14870768,.55);r.position.set(-2.5,2.2,4.5),this.scene.add(r),this.rxLight=new Bc(16777215,0,12,1.5),this.rxLight.position.set(0,1.5,0),this.scene.add(this.rxLight),this.flameTex=k0(),this.smokeTex=V0(),this.beakerScaleTex=W0(),this.glassSheenTex=Y0(),this.softGlowTex=$0(),this.isLightTheme=!1,this.envGroup=new xe,this._buildLabEnvironment(),this.scene.add(this.envGroup),this.stageGroup=new xe,this.scene.add(this.stageGroup),this._onResize=()=>{const l=this.container.clientWidth,c=this.container.clientHeight;!l||!c||(this.camera.aspect=l/c,this.camera.updateProjectionMatrix(),this.renderer.setSize(l,c))},window.addEventListener("resize",this._onResize)}_buildLabEnvironment(){this.benchMat=new Ft({map:q0(),roughness:.34,metalness:.06});const t=new nt(new ln(28,.6,18),this.benchMat);t.position.set(0,-.3,0),t.receiveShadow=!0,this.envGroup.add(t),this.coasterMat=new Ft({map:X0(),color:16777215,roughness:.56,metalness:.1});const e=new nt(new le(1.92,2.02,.068,64),this.coasterMat);e.position.set(0,.034,0),e.receiveShadow=!0,this.envGroup.add(e),this.causticMat=new je({map:this.softGlowTex,color:3718648,transparent:!0,opacity:.18,depthWrite:!1,blending:Jn});const n=new nt(new ms(3.15,3.15),this.causticMat);n.rotation.x=-Math.PI/2,n.position.y=.071,this.envGroup.add(n);const s=new nt(new Hi(1.91,.015,12,64),new Ft({color:6583435,metalness:.85,roughness:.24}));s.rotation.x=Math.PI/2,s.position.y=.069,this.envGroup.add(s)}_clearStage(){for(this.updaters=[],this.rxLight.intensity=0;this.stageGroup.children.length>0;){const t=this.stageGroup.children[0];this.stageGroup.remove(t),t.traverse(e=>{e.geometry&&e.geometry.dispose(),e.material&&(Array.isArray(e.material)?e.material.forEach(n=>n.dispose()):e.material.dispose())})}}_createBeaker(t=1.16,e=2.42){const n=new xe,s=.048,a=.078,o=[new J(.001,a),new J(t-.1,a),new J(t-.02,a+.03),new J(t,a+.1),new J(t,a+e-.06),new J(t+.045,a+e),new J(t+.01,a+e+.03),new J(t-s,a+e-.02),new J(t-s,a+.12),new J(t-s-.06,a+.075),new J(.001,a+.072)],r=new ua(o,64),l=new Ce({color:15135999,transparent:!0,opacity:.22,roughness:.05,metalness:.1,ior:1.48,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:1.8,depthWrite:!1,side:bn}),c=new nt(r,l);c.renderOrder=4,n.add(c);const f=new nt(new Hi(t+.02,.016,10,56),new Ft({color:16777215,emissive:12248829,emissiveIntensity:.2,transparent:!0,opacity:.52,roughness:.08,metalness:.35}));f.rotation.x=Math.PI/2,f.position.y=a+e+.018,f.renderOrder=5,n.add(f);const d=new nt(new le(t+.008,t+.008,e*.9,40,1,!0),new je({map:this.glassSheenTex,transparent:!0,opacity:this.isLightTheme?.42:.72,depthWrite:!1,blending:Jn}));d.position.y=a+e*.5,d.renderOrder=6,n.add(d),this.scaleMat=new je({map:this.beakerScaleTex,color:this.isLightTheme?3359061:15857145,transparent:!0,opacity:this.isLightTheme?.72:.85,depthWrite:!1});const p=new nt(new le(t+.004,t+.004,e*.84,48,1,!0),this.scaleMat);return p.position.y=a+e*.5,p.rotation.y=Math.PI,p.renderOrder=5,n.add(p),n}_createLiquid(t=1.095,e=1.44,n=3718648,s=.72){const a=new xe,o=.162,r=Math.max(.55,Math.min(.92,s+.24)),l=new Ce({color:n,emissive:new ut(n),emissiveIntensity:.18,transparent:!0,opacity:r,roughness:.12,metalness:.02,ior:1.333,clearcoat:.9,clearcoatRoughness:.05,side:Ue,depthWrite:!0}),c=new nt(new le(t,t,e,48),l);c.position.y=o+e/2,c.renderOrder=1,a.add(c);const f=new Ce({color:new ut(n).lerp(new ut(16777215),.45),transparent:!0,opacity:.65,roughness:.06,clearcoat:1,depthWrite:!1}),d=new nt(new Hi(t-.01,.02,12,56),f);d.rotation.x=Math.PI/2,d.position.y=o+e,d.renderOrder=2,a.add(d);const p=(h,m)=>{l.color.copy(h),l.emissive.copy(h),f.color.copy(h).lerp(new ut(16777215),.45),this.causticMat&&this.causticMat.color.copy(h),typeof m=="number"&&(l.opacity=Math.max(.55,Math.min(.94,m+.24)))};return this.causticMat&&this.causticMat.color.setHex(n),{group:a,mesh:c,meniscus:d,mat:l,menMat:f,setLiquidColor:p,baseHeight:e,yBottom:o,surfaceY:o+e}}_createPipette(t=-.22,e=2.75){const n=new xe,s=new Ce({color:15857145,transparent:!0,opacity:.34,roughness:.06,metalness:.08,clearcoat:1,envMapIntensity:1.8}),a=new nt(new le(.065,.065,1,20),s);a.position.y=.85;const o=new nt(new le(.065,.018,.38,16),s);o.position.y=.18;const r=new nt(new _e(.11,20,16),new Ft({color:12131356,roughness:.72}));return r.scale.set(1,1.45,1),r.position.y=1.48,n.add(a,o,r),n.position.set(t,e,0),n}_createThermometer(t=.56,e=.34){const n=new xe,s=new Ce({color:16317180,transparent:!0,opacity:.28,roughness:.06,metalness:.08,clearcoat:1,envMapIntensity:1.9,depthWrite:!1}),a=new nt(new le(.056,.056,2.8,20),s);a.position.y=1.44,a.renderOrder=3,n.add(a);const o=new nt(new ln(.042,2.35,.008),new Ft({color:15857145,roughness:.4}));o.position.set(0,1.45,-.022),n.add(o);const r=new nt(new _e(.105,24,24),new Ft({color:14427686,emissive:8330525,emissiveIntensity:.35,roughness:.15}));r.position.y=.08,n.add(r);const l=new nt(new le(.022,.022,1,14),new Ft({color:15680580,emissive:12131356,emissiveIntensity:.45,roughness:.15}));return l.position.set(0,.65,.008),n.add(l),n.position.set(t,e,.14),n.rotation.z=-.15,{group:n,mercury:l}}_spawnParticles(t,e,n,{additive:s=!0,smoke:a=!1,opacity:o=.88}={}){const r=new Float32Array(t*3),l=new ye;l.setAttribute("position",new Ve(r,3));const c=new Ic({color:e,size:n,map:a?this.smokeTex:this.flameTex,transparent:!0,opacity:o,depthWrite:!1,blending:s?Jn:ii}),f=new c0(l,c);return f.renderOrder=6,this.stageGroup.add(f),{points:f,positions:r,mat:c}}setTheme(t){this.isLightTheme=t;const e=t?14870768:593432;this.scene.background.setHex(e),this.scene.fog&&this.scene.fog.color.setHex(e),this.benchMat&&this.benchMat.color.setHex(t?13358561:16777215),this.coasterMat&&this.coasterMat.color.setHex(t?13358561:16777215),this.scaleMat&&(this.scaleMat.color.setHex(t?3359061:15857145),this.scaleMat.opacity=t?.72:.85),this.causticMat&&(this.causticMat.opacity=t?.12:.22)}setMode(t){this.mode=t,this.rx&&this.setReaction(this.rx)}replay(){this.elapsed=0,this.rx&&this.setReaction(this.rx)}setReaction(t){this.rx=t,this.elapsed=0,this._clearStage(),this.mode==="micro"?(this.envGroup.visible=!1,this.controls.target.set(0,.2,0),this.camera.position.set(0,1.35,7),this._buildMicroScene(t)):(this.envGroup.visible=!0,this.controls.target.set(0,1.32,0),this._buildMacroScene(t))}_buildMacroScene(t){const e=t.anim;if(e==="salt_crystal"||e==="ionic_synth"){const n=this._createBeaker(1.18,2.48);this.stageGroup.add(n);const s=new Ce({color:e==="salt_crystal"?10741301:3718648,transparent:!0,opacity:.24,roughness:.9,depthWrite:!1}),a=new nt(new le(1.09,1.09,2.2,36),s);a.position.y=1.28,this.stageGroup.add(a);const o=new Ft({color:14870768,emissive:16096779,emissiveIntensity:1.5,metalness:.9,roughness:.2}),r=new nt(new Un(.18,1),o);r.position.set(0,.28,0),this.stageGroup.add(r);const l=this._spawnParticles(120,16707722,.24,{additive:!0}),c=this._spawnParticles(70,15857145,.72,{additive:!1,smoke:!0,opacity:.45}),f=Array.from({length:120},()=>({ang:Math.random()*Math.PI*2,vx:.45+Math.random()*.75,vy:1.4+Math.random()*1.4,phase:Math.random()})),d=new Ce({color:16317180,emissive:14742270,emissiveIntensity:.14,roughness:.08,metalness:.08,transparent:!0,opacity:.88,clearcoat:1,clearcoatRoughness:.04,envMapIntensity:1.7}),p=[];for(let h=0;h<56;h++){const m=.085+Math.random()*.145,_=new nt(new ln(m,m,m),d),g=Math.sqrt(Math.random())*.88,u=Math.random()*Math.PI*2,x=Math.floor(h/20);_.position.set(Math.cos(u)*g,.165+m*.5+x*.095,Math.sin(u)*g),_.rotation.set((Math.random()-.5)*.4,Math.random()*Math.PI,(Math.random()-.5)*.4),_.scale.setScalar(.001),_.castShadow=!0,this.stageGroup.add(_),p.push({mesh:_,delay:h*.05})}this.rxLight.color.setHex(16638023),this.rxLight.position.set(0,.9,0),this.updaters.push(h=>{const m=Math.min(1,h/4.2);s.opacity=Math.max(0,.25*(1-m*.92)),r.scale.setScalar(Math.max(.05,1-m*.9)),o.emissiveIntensity=Math.max(0,(1-m)*3.5),this.rxLight.intensity=h<3.8?(4.2+Math.sin(h*22)*1.6)*(1-m*.85):.2;const _=l.positions;for(let u=0;u<120;u++){const x=f[u],M=(h*1.15+x.phase)%1,v=Math.min(.96,M*x.vx),P=Math.max(.18,.32+x.vy*M-1.55*M*M);_[u*3]=Math.cos(x.ang)*v,_[u*3+1]=P,_[u*3+2]=Math.sin(x.ang)*v}l.points.geometry.attributes.position.needsUpdate=!0,l.mat.opacity=Math.max(0,.95*(1-m*.8));const g=c.positions;for(let u=0;u<70;u++){const x=f[u],M=(h*.55+x.phase)%1;g[u*3]=Math.cos(x.ang+h*.5)*(.2+M*.65),g[u*3+1]=.45+M*2.25,g[u*3+2]=Math.sin(x.ang+h*.5)*(.2+M*.65)}c.points.geometry.attributes.position.needsUpdate=!0,c.mat.opacity=.42*(1-m*.45),p.forEach(u=>{const x=Math.max(.001,Math.min(1,(h-u.delay)*.95));u.mesh.scale.setScalar(x)})})}else if(e==="water_synth"){const n=this._createBeaker(1.18,2.48);this.stageGroup.add(n);const s=new nt(new le(.05,.06,1.3,18),new Ft({color:9741240,metalness:.9,roughness:.2}));s.rotation.z=Math.PI/2,s.position.set(-.55,1.15,0),this.stageGroup.add(s);const a=this._createLiquid(1.095,1.05,3718648,.44);this.stageGroup.add(a.group);const o=this._spawnParticles(120,3900150,.36,{additive:!0}),r=this._spawnParticles(60,14742270,.22,{additive:!0}),l=Array.from({length:120},()=>({ang:Math.random()*Math.PI*2,r:Math.random()*.24,phase:Math.random()})),c=new Ce({color:14742270,emissive:3718648,emissiveIntensity:.15,transparent:!0,opacity:.72,roughness:.04,clearcoat:1,envMapIntensity:2}),f=[];for(let d=0;d<48;d++){const p=new nt(new _e(.034+Math.random()*.02,12,12),c);p.scale.set(.85,1.3,.85),p.userData={ang:Math.random()*Math.PI*2,spd:.32+Math.random()*.42,off:Math.random()*2.2},this.stageGroup.add(p),f.push(p)}this.rxLight.color.setHex(6333946),this.rxLight.position.set(.15,1.3,0),this.updaters.push(d=>{const p=Math.min(1,d/4.5),h=Math.max(.15,1-d/4.5);this.rxLight.intensity=h*(4.8+Math.sin(d*24)*1);const m=o.positions;for(let u=0;u<120;u++){const x=l[u],M=(d*2.2+x.phase)%1,v=(1-M*.85)*x.r;m[u*3]=.08+M*.45+Math.cos(x.ang)*v,m[u*3+1]=1.15+M*.85,m[u*3+2]=Math.sin(x.ang)*v}o.points.geometry.attributes.position.needsUpdate=!0;const _=r.positions;for(let u=0;u<60;u++){const x=l[u],M=(d*2.6+x.phase)%1;_[u*3]=.08+M*.22+Math.cos(x.ang)*x.r*.35,_[u*3+1]=1.15+M*.48,_[u*3+2]=Math.sin(x.ang)*x.r*.35}r.points.geometry.attributes.position.needsUpdate=!0;const g=.06+p*.94;a.mesh.scale.y=g,a.mesh.position.y=a.yBottom+a.baseHeight*g/2,a.meniscus.position.y=a.yBottom+a.baseHeight*g,f.forEach(u=>{const x=2.32-(d*u.userData.spd+u.userData.off)%1.95;u.position.set(Math.cos(u.userData.ang)*1.09,Math.max(.24,x),Math.sin(u.userData.ang)*1.09),u.scale.set(.85,1.3,.85).multiplyScalar(Math.min(1,d*.7))})})}else if(e==="sodium_water"||e==="potassium_water"){const n=e==="potassium_water",s=this._createBeaker(1.36,2.1);this.stageGroup.add(s);const a=this._createLiquid(1.29,1.15,14742270,.34);this.stageGroup.add(a.group);const o=a.surfaceY,r=new nt(new _e(.16,28,28),new Ft({color:16317180,metalness:.98,roughness:.08}));r.castShadow=!0,this.stageGroup.add(r);const l=[];for(let g=0;g<4;g++){const u=new je({color:16317180,transparent:!0,opacity:.5,side:Ue,depthWrite:!1}),x=new nt(new cs(.14,.19,36),u);x.rotation.x=-Math.PI/2,x.position.y=o+.006,this.stageGroup.add(x),l.push({mesh:x,mat:u,phase:g*.25})}const c=this._spawnParticles(100,n?12616956:16638023,n?.42:.3,{additive:!0}),f=this._spawnParticles(45,n?16109822:16777215,.22,{additive:!0}),d=this._spawnParticles(75,15857145,.72,{additive:!1,smoke:!0,opacity:.42}),p=Array.from({length:100},()=>({ang:Math.random()*Math.PI*2,phase:Math.random(),r:Math.random()*.22}));this.rxLight.color.setHex(n?11819767:16436245);const h=new ut(14742270),m=new ut(16007063),_=new ut;this.updaters.push(g=>{const u=Math.min(1,g/5.5);_.lerpColors(h,m,u*.9),a.setLiquidColor(_,.36+u*.28);const x=Math.sin(g*3.2)*.72*Math.cos(g*1.1),M=Math.cos(g*2.7)*.66;r.position.set(x,o+.02+Math.sin(g*18)*.015,M),r.scale.setScalar(Math.max(.36,1-u*.54)),l.forEach(T=>{const A=(g*1.1+T.phase)%1;T.mesh.position.set(x,o+.008,M),T.mesh.scale.setScalar(.8+A*4.2),T.mat.opacity=(1-A)*.48}),this.rxLight.position.set(x,o+.48,M),this.rxLight.intensity=(n?5.8:3.6)+Math.sin(g*24)*1.4;const v=c.positions;for(let T=0;T<100;T++){const A=p[T],S=(g*2.4+A.phase)%1;v[T*3]=x+Math.cos(A.ang)*A.r*(1-S*.8),v[T*3+1]=o+.08+S*(n?1.18:.74),v[T*3+2]=M+Math.sin(A.ang)*A.r*(1-S*.8)}c.points.geometry.attributes.position.needsUpdate=!0;const P=f.positions;for(let T=0;T<45;T++){const A=p[T],S=(g*2.8+A.phase)%1;P[T*3]=x+Math.cos(A.ang)*A.r*.35,P[T*3+1]=o+.08+S*(n?.65:.42),P[T*3+2]=M+Math.sin(A.ang)*A.r*.35}f.points.geometry.attributes.position.needsUpdate=!0;const C=d.positions;for(let T=0;T<75;T++){const A=p[T],S=(g*.75+A.phase)%1;C[T*3]=x*(1-S*.55)+Math.cos(A.ang+g*.8)*(.14+S*.68),C[T*3+1]=o+.16+S*2.05,C[T*3+2]=M*(1-S*.55)+Math.sin(A.ang+g*.8)*(.14+S*.68)}d.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="mg_flash"){const n=[new J(.001,.08),new J(.68,.08),new J(1.08,.24),new J(1.22,.42),new J(1.15,.44),new J(1,.28),new J(.64,.15),new J(.001,.15)],s=new nt(new ua(n,48),new Ce({color:15857145,roughness:.22,clearcoat:.85}));s.receiveShadow=!0,this.stageGroup.add(s);const a=new Ft({color:9741240,metalness:.9,roughness:.22});[-.04,.04].forEach(p=>{const h=new nt(new le(.032,.028,2.35,14),a);h.position.set(-1.12,1.92,p),h.rotation.z=-1.12,this.stageGroup.add(h)});const o=new nt(new ln(.95,.045,.15),new Ft({color:14870768,metalness:.94,roughness:.18}));o.position.set(-.08,1.48,0),o.rotation.z=-.32,this.stageGroup.add(o);const r=new nt(new _e(.2,24,24),new je({color:16777215}));r.position.set(.32,1.34,0),this.stageGroup.add(r);const l=new Ka(new ia({map:this.flameTex,color:14742270,transparent:!0,blending:Jn}));l.position.copy(r.position),this.stageGroup.add(l);const c=this._spawnParticles(85,16317180,.78,{additive:!1,smoke:!0,opacity:.52}),f=Array.from({length:85},()=>({ang:Math.random()*Math.PI*2,phase:Math.random()})),d=new nt(new mo(.56,.28,28),new Ft({color:16317180,roughness:.96}));d.position.set(.28,.29,0),d.scale.setScalar(.01),this.stageGroup.add(d),this.rxLight.color.setHex(16777215),this.rxLight.position.copy(r.position),this.updaters.push(p=>{const h=.9+Math.sin(p*26)*.2;this.rxLight.intensity=11.5*h,l.scale.setScalar(2.75*h),r.scale.setScalar(.85+Math.sin(p*34)*.15);const m=Math.min(1,p/4.5);d.scale.setScalar(.1+m*.95);const _=c.positions;for(let g=0;g<85;g++){const u=f[g],x=(p*.65+u.phase)%1;_[g*3]=.32+Math.cos(u.ang+p*.7)*x*.72,_[g*3+1]=1.36+x*2,_[g*3+2]=Math.sin(u.ang+p*.7)*x*.72}c.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="sulfur_flame"||e==="carbon_burn"||e==="blue_flame"||e==="fe_s_glow"){const n=this._createBeaker(1.14,2.6);this.stageGroup.add(n);const s=new Ft({color:9741240,metalness:.88,roughness:.24}),a=new nt(new le(.028,.028,2.35,14),s);a.position.y=2.08,this.stageGroup.add(a);const o=new nt(new _e(.24,24,14,0,Math.PI*2,Math.PI/2,Math.PI/2),s);o.position.y=.92,this.stageGroup.add(o);const r=e==="sulfur_flame"?15381256:e==="carbon_burn"?1976635:3359061,l=e==="sulfur_flame"?7153881:e==="blue_flame"?1920728:15357964,c=new nt(new Un(.19,1),new Ft({color:r,emissive:l,emissiveIntensity:1.4,roughness:.65}));c.position.y=.92,this.stageGroup.add(c);const f=e==="sulfur_flame"?9133302:e==="blue_flame"?3900150:16347926,d=e==="sulfur_flame"?9684477:e==="blue_flame"?14742270:16707722,p=this._spawnParticles(120,f,.44,{additive:!0}),h=this._spawnParticles(65,d,.26,{additive:!0}),m=this._spawnParticles(50,13358561,.6,{additive:!1,smoke:!0,opacity:.32}),_=Array.from({length:120},()=>({ang:Math.random()*Math.PI*2,r:Math.random()*.22,phase:Math.random()}));this.rxLight.color.setHex(f),this.rxLight.position.set(0,1.32,0),this.updaters.push(g=>{this.rxLight.intensity=4.8+Math.sin(g*22)*1.2;const u=p.positions;for(let v=0;v<120;v++){const P=_[v],C=(g*2+P.phase)%1,T=(1-C*.85)*P.r;u[v*3]=Math.cos(P.ang+g*1.6)*T+Math.sin(g*12+v)*.025,u[v*3+1]=.95+C*1.22,u[v*3+2]=Math.sin(P.ang+g*1.6)*T}p.points.geometry.attributes.position.needsUpdate=!0;const x=h.positions;for(let v=0;v<65;v++){const P=_[v],C=(g*2.5+P.phase)%1;x[v*3]=Math.cos(P.ang)*P.r*.42*(1-C),x[v*3+1]=.96+C*.72,x[v*3+2]=Math.sin(P.ang)*P.r*.42*(1-C)}h.points.geometry.attributes.position.needsUpdate=!0;const M=m.positions;for(let v=0;v<50;v++){const P=_[v],C=(g*.65+P.phase)%1;M[v*3]=Math.cos(P.ang+g)*(.12+C*.48),M[v*3+1]=1.6+C*1.6,M[v*3+2]=Math.sin(P.ang+g)*(.12+C*.48)}m.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="iron_rust"||e==="copper_oxidize"){const n=e==="copper_oxidize",s=new nt(new le(1.32,.98,.22,48),new Ce({color:14870768,roughness:.3,clearcoat:.7}));s.position.y=.19,this.stageGroup.add(s);const a=new Ft({color:n?14251782:9741240,metalness:.9,roughness:.2}),o=new nt(new le(.22,.22,1.85,32),a);o.rotation.z=Math.PI/2,o.position.y=.54,o.castShadow=!0,this.stageGroup.add(o);const r=new Ft({color:n?988970:10105874,roughness:.96,metalness:.04}),l=[];for(let d=0;d<64;d++){const p=new nt(new Un(.052,0),r),h=(Math.random()-.5)*1.72,m=Math.random()*Math.PI*2;p.position.set(h,.54+Math.cos(m)*.215,Math.sin(m)*.215),p.scale.setScalar(.001),this.stageGroup.add(p),l.push({mesh:p,delay:d*.05})}const c=new ut(n?14251782:9741240),f=new ut(n?1976635:10105874);this.updaters.push(d=>{const p=Math.min(1,d/4.4);a.color.lerpColors(c,f,p),a.roughness=.2+p*.74,a.metalness=.9-p*.76,l.forEach(h=>{const m=Math.max(.001,Math.min(1,(d-h.delay)*1.1));h.mesh.scale.setScalar(m)})})}else if(e==="neutralize"){const n=this._createBeaker(1.18,2.42);this.stageGroup.add(n);const s=this._createLiquid(1.095,1.46,15680580,.48);this.stageGroup.add(s.group);const a=this._createThermometer(.54,.34);this.stageGroup.add(a.group);const o=this._createPipette(-.24,2.62);this.stageGroup.add(o);const r=new nt(new _e(.052,16,16),new Ce({color:14742270,emissive:3718648,emissiveIntensity:.18,transparent:!0,opacity:.78,roughness:.04,clearcoat:1,envMapIntensity:1.8}));r.scale.set(.85,1.35,.85),this.stageGroup.add(r);const l=new je({color:16777215,transparent:!0,opacity:.5,side:Ue,depthWrite:!1}),c=new nt(new cs(.08,.13,32),l);c.rotation.x=-Math.PI/2,c.position.set(-.24,s.surfaceY+.008,0),this.stageGroup.add(c);const f=new ut(15680580),d=new ut(16096779),p=new ut(2278750),h=new ut;this.updaters.push(m=>{const _=Math.min(1,m/4.2);_<.5?h.lerpColors(f,d,_*2):h.lerpColors(d,p,(_-.5)*2),s.setLiquidColor(h,.54);const g=.48+_*1.45;a.mercury.scale.y=g,a.mercury.position.y=.14+g*.5;const u=m*1.25%1;r.position.set(-.24,2.62-u*(2.62-s.surfaceY),0);const x=(m*1.25+.1)%1;c.scale.setScalar(.6+x*4.5),l.opacity=(1-x)*.45})}else if(e==="bubbles_co2"||e==="bubbles_h2"||e==="o2_catalysis"||e==="soda_fizz"||e==="volcano_foam"){const n=e==="volcano_foam",s=this._createBeaker(1.18,2.42);this.stageGroup.add(s);let a=14742270,o=14742270,r=.28,l=.32;e==="o2_catalysis"?(a=14742270,o=9741240,r=.3,l=.42):e==="bubbles_h2"&&t.balance&&(t.balance.Fe?(o=8843180,l=.48):t.balance.Co?(o=16020150,l=.52):t.balance.Ni?(o=4906624,l=.52):t.balance.Cr?(o=3003583,l=.52):t.balance.Mn&&(o=16502760,l=.44));const c=this._createLiquid(1.095,1.45,a,r);this.stageGroup.add(c.group);const f=new ut(a),d=new ut(o);if(e!=="soda_fizz"){const u=e==="o2_catalysis"?1976635:e==="bubbles_h2"?9741240:15857145,x=new Ft({color:u,roughness:e==="bubbles_h2"?.25:.85,metalness:e==="bubbles_h2"?.85:.04});for(let M=0;M<11;M++){const v=new nt(new Un(.14+Math.random()*.07,0),x),P=M/11*Math.PI*2,C=.18+Math.random()*.38;v.position.set(Math.cos(P)*C,.25,Math.sin(P)*C),this.stageGroup.add(v)}}const p=new Ce({color:16777215,emissive:14742270,emissiveIntensity:.18,roughness:.05,metalness:.1,transparent:!0,opacity:.56,clearcoat:1,envMapIntensity:2,depthWrite:!1}),h=n?78:56,m=[];for(let u=0;u<h;u++){const x=n?.065+Math.random()*.1:.028+Math.random()*.042,M=new nt(new _e(x,14,14),p);M.userData={ang:Math.random()*Math.PI*2,rad:Math.random()*.88,spd:.75+Math.random()*.85,phase:Math.random()},this.stageGroup.add(M),m.push(M)}const _=[];if(n){const u=new Ce({color:16317180,roughness:.35,clearcoat:.65});for(let x=0;x<48;x++){const M=new nt(new _e(.14+Math.random()*.12,16,16),u),v=Math.random()*Math.PI*2,P=Math.sqrt(Math.random())*.94;M.position.set(Math.cos(v)*P,1.62+Math.random()*.88,Math.sin(v)*P),M.scale.setScalar(.001),this.stageGroup.add(M),_.push({mesh:M,delay:x*.04})}}const g=new ut;this.updaters.push(u=>{const x=Math.min(1,u/4.2);g.lerpColors(f,d,x),c.setLiquidColor(g,r+(l-r)*x);const M=n?2.2:1.44;m.forEach(v=>{const P=v.userData,C=(u*P.spd+P.phase)%1;v.position.set(Math.cos(P.ang+u*1.4)*P.rad,.25+C*M,Math.sin(P.ang+u*1.4)*P.rad)}),_.forEach(v=>{const P=Math.max(.001,Math.min(1,(u-v.delay)*1.15));v.mesh.scale.setScalar(P*(.95+Math.sin(u*5+v.delay)*.06))})})}else if(e==="limewater_cloudy"||e==="precipitate_snow"){const n=this._createBeaker(1.18,2.42);this.stageGroup.add(n);const s=this._createLiquid(1.095,1.48,16317180,.18);this.stageGroup.add(s.group);const a=this._createPipette(0,2.64);this.stageGroup.add(a);const o=this._spawnParticles(240,16777215,.14,{additive:!1,smoke:!0,opacity:.85}),r=Array.from({length:240},()=>({ang:Math.random()*Math.PI*2,rad:Math.sqrt(Math.random())*.96,spd:.22+Math.random()*.34,phase:Math.random()})),l=new nt(new le(1.06,1.08,.28,40),new Ft({color:16317180,roughness:.92}));l.position.y=.22,l.scale.y=.02,this.stageGroup.add(l);const c=t.liquidEndColor!==void 0?new ut(t.liquidEndColor):null,f=new ut(16317180),d=new ut;this.updaters.push(p=>{const h=Math.min(1,p/4.5);c?(d.lerpColors(f,c,h),s.setLiquidColor(d,.25+h*.55)):s.mat.opacity=.18+h*(e==="limewater_cloudy"?.56:.3),l.scale.y=.05+h*.95,l.position.y=.17+.14*l.scale.y;const m=o.positions;for(let _=0;_<240;_++){const g=r[_],u=(p*g.spd+g.phase)%1;m[_*3]=Math.cos(g.ang+p*.4)*g.rad,m[_*3+1]=1.62-u*1.4,m[_*3+2]=Math.sin(g.ang+p*.4)*g.rad}o.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="copper_replace"||e==="silver_tree"){const n=e==="silver_tree",s=this._createBeaker(1.18,2.42);this.stageGroup.add(s);const a=new ut(n?14742270:2450411),o=new ut(n?959977:4906624),r=this._createLiquid(1.095,1.54,a.getHex(),n?.22:.48);if(this.stageGroup.add(r.group),n){const d=[];for(let h=0;h<=40;h++){const m=h/40,_=m*Math.PI*5,g=m>.85?.04:.18;d.push(new R(Math.cos(_)*g,.34+m*1.95,Math.sin(_)*g))}const p=new nt(new xo(new Uc(d),72,.032,12,!1),new Ft({color:14251782,metalness:.94,roughness:.18}));this.stageGroup.add(p)}else{const d=new Ft({color:9741240,metalness:.92,roughness:.22}),p=new xe,h=new nt(new le(.06,.042,2.25,20),d),m=new nt(new le(.14,.14,.05,20),d);m.position.y=1.14,p.add(h,m),p.position.set(.04,1.32,0),p.rotation.z=.22,this.stageGroup.add(p)}const l=new Ft({color:n?16317180:12730636,metalness:n?.98:.72,roughness:n?.08:.52}),c=[];for(let d=0;d<72;d++){const p=.08+Math.random()*.65,h=n?new _o(.05+Math.random()*.065,0):new Un(.05+Math.random()*.045,0),m=new nt(h,l),_=Math.random()*Math.PI*2,g=n?.14+Math.random()*.28:.06+Math.random()*.09,u=.34+p*1.24,x=n?0:.24-p*.28;m.position.set(x+Math.cos(_)*g,u,Math.sin(_)*g),m.rotation.set(Math.random()*3,Math.random()*3,Math.random()*3),m.scale.setScalar(.001),this.stageGroup.add(m),c.push({mesh:m,delay:d*.045})}const f=new ut;this.updaters.push(d=>{const p=Math.min(1,d/4.4);f.lerpColors(a,o,p),r.setLiquidColor(f,n?.3+p*.34:.54),c.forEach(h=>{const m=Math.max(.001,Math.min(1,(d-h.delay)*1.05));h.mesh.scale.setScalar(m)})})}else if(e==="steam_heat"){const n=this._createBeaker(1.18,2.42);this.stageGroup.add(n);const s=this._createLiquid(1.095,1.16,14742270,.3);this.stageGroup.add(s.group);const a=new ut(14742270),o=new ut(16317180),r=this._createThermometer(.58,.34);this.stageGroup.add(r.group);const l=new Ft({color:16317180,roughness:.94});for(let p=0;p<8;p++){const h=new nt(new Un(.21,0),l);h.position.set((Math.random()-.5)*.85,.28,(Math.random()-.5)*.85),this.stageGroup.add(h)}const c=this._spawnParticles(95,15857145,.85,{additive:!1,smoke:!0,opacity:.48}),f=Array.from({length:95},()=>({ang:Math.random()*Math.PI*2,r:Math.random()*.65,phase:Math.random()})),d=new ut;this.updaters.push(p=>{const h=Math.min(1,p/3.4);d.lerpColors(a,o,h),s.setLiquidColor(d,.34+h*.38);const m=.48+h*1.75;r.mercury.scale.y=m,r.mercury.position.y=.14+m*.5;const _=c.positions;for(let g=0;g<95;g++){const u=f[g],x=(p*.85+u.phase)%1;_[g*3]=Math.cos(u.ang+p*.7)*(u.r+x*.52),_[g*3+1]=1.25+x*2.2,_[g*3+2]=Math.sin(u.ang+p*.7)*(u.r+x*.52)}c.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="toxic_gas"){const n=this._createBeaker(1.18,2.42);this.stageGroup.add(n);const s=t.gasColor??10741301,a=t.liquidEndColor??14285213,o=this._createLiquid(1.095,1.38,14742270,.36);this.stageGroup.add(o.group);const r=new ut(14742270),l=new ut(a),c=new Ce({color:16777215,emissive:s,emissiveIntensity:.28,roughness:.06,transparent:!0,opacity:.62,depthWrite:!1}),f=[];for(let m=0;m<42;m++){const _=new nt(new _e(.032+Math.random()*.038,12,12),c);_.userData={ang:Math.random()*Math.PI*2,rad:Math.random()*.86,spd:.7+Math.random()*.7,phase:Math.random()},this.stageGroup.add(_),f.push(_)}const d=this._spawnParticles(110,s,.92,{additive:!1,smoke:!0,opacity:.56}),p=Array.from({length:110},()=>({ang:Math.random()*Math.PI*2,r:Math.random()*.72,phase:Math.random()}));this.rxLight.color.setHex(s),this.rxLight.position.set(0,1.9,0);const h=new ut;this.updaters.push(m=>{const _=Math.min(1,m/3.8);h.lerpColors(r,l,_),o.setLiquidColor(h,.4+_*.26),this.rxLight.intensity=2.6+Math.sin(m*7)*.85,f.forEach(u=>{const x=u.userData,M=(m*x.spd+x.phase)%1;u.position.set(Math.cos(x.ang+m*1.2)*x.rad,.26+M*1.24,Math.sin(x.ang+m*1.2)*x.rad)});const g=d.positions;for(let u=0;u<110;u++){const x=p[u],M=(m*.62+x.phase)%1;g[u*3]=Math.cos(x.ang+m*.6)*(x.r*(.45+M*1.05)),g[u*3+1]=1.48+M*2.15,g[u*3+2]=Math.sin(x.ang+m*.6)*(x.r*(.45+M*1.05))}d.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="alloy_mix"){const n=new nt(new le(1.12,.8,1.32,40),new Ft({color:2699842,roughness:.85}));n.position.y=.74,this.stageGroup.add(n);const s=new nt(new le(1.02,1.02,.12,40),new Ft({color:16096779,emissive:15357964,emissiveIntensity:1.5,metalness:.88,roughness:.18}));s.position.y=1.36,this.stageGroup.add(s),this.rxLight.color.setHex(16347926),this.rxLight.position.set(0,1.85,0),this.updaters.push(a=>{this.rxLight.intensity=3.5+Math.sin(a*7)*.6,s.rotation.y=a*.6})}else if(e==="noble_shield"){const n=new nt(new _e(.42,32,32),new Ft({color:15485081,emissive:12458077,emissiveIntensity:.65,roughness:.2}));n.position.set(-.55,1.42,0),this.stageGroup.add(n);const s=new nt(new _e(.92,36,36),new Ce({color:16020150,transparent:!0,opacity:.28,roughness:.08,clearcoat:1,emissive:15485081,emissiveIntensity:.42,envMapIntensity:1.8,depthWrite:!1}));s.position.copy(n.position),this.stageGroup.add(s);const a=new nt(new _e(.32,24,24),new Ft({color:3718648,roughness:.22,metalness:.3}));this.stageGroup.add(a),this.rxLight.color.setHex(15485081),this.rxLight.position.copy(n.position),this.updaters.push(o=>{const r=Math.abs(Math.sin(o*2.4));a.position.set(.65+r*1.42,1.42,0),s.scale.setScalar(r<.15?1.14:1),this.rxLight.intensity=r<.15?5.2:1.8})}else if(e==="gas_merge"){const n=this._createBeaker(1.18,2.45);this.stageGroup.add(n);const s=this._spawnParticles(85,6333946,.36,{additive:!0}),a=this._spawnParticles(85,11032055,.36,{additive:!0}),o=Array.from({length:85},()=>({ang:Math.random()*Math.PI*2,y:Math.random()*1.85,r:.2+Math.random()*.72}));this.rxLight.color.setHex(8490232),this.rxLight.intensity=2.4,this.updaters.push(r=>{for(let l=0;l<85;l++){const c=o[l];s.positions[l*3]=Math.cos(c.ang+r*1.3)*c.r,s.positions[l*3+1]=.34+(c.y+r*.5)%1.85,s.positions[l*3+2]=Math.sin(c.ang+r*1.3)*c.r,a.positions[l*3]=Math.cos(c.ang-r*1.1)*c.r,a.positions[l*3+1]=.34+(c.y-r*.45+10)%1.85,a.positions[l*3+2]=Math.sin(c.ang-r*1.1)*c.r}s.points.geometry.attributes.position.needsUpdate=!0,a.points.geometry.attributes.position.needsUpdate=!0})}else if(e==="radioactive_glow"){const n=this._createBeaker(1.18,2.45);this.stageGroup.add(n);const s=new nt(new go(.42,1),new Ft({color:2282478,emissive:1096065,emissiveIntensity:1.8,roughness:.18,metalness:.55}));s.position.set(0,1.15,0),this.stageGroup.add(s);const a=new Ka(new ia({map:this.flameTex,color:3462041,transparent:!0,blending:Jn}));a.position.copy(s.position),this.stageGroup.add(a);const o=this._spawnParticles(110,6809849,.22,{additive:!0}),r=Array.from({length:110},()=>({theta:Math.random()*Math.PI*2,phi:Math.acos(2*Math.random()-1),phase:Math.random()}));this.rxLight.color.setHex(3003583),this.rxLight.position.copy(s.position),this.updaters.push(l=>{const c=1+Math.sin(l*9)*.16;s.rotation.y=l*.9,s.rotation.x=l*.6,a.scale.setScalar(2.15*c),this.rxLight.intensity=4.4*c;const f=o.positions;for(let d=0;d<110;d++){const p=r[d],m=.28+(l*1.2+p.phase)%1*.92;f[d*3]=m*Math.sin(p.phi)*Math.cos(p.theta),f[d*3+1]=1.15+m*Math.cos(p.phi),f[d*3+2]=m*Math.sin(p.phi)*Math.sin(p.theta)}o.points.geometry.attributes.position.needsUpdate=!0})}else{const n=this._createBeaker(1.18,2.42);this.stageGroup.add(n);const s=this._createLiquid(1.095,1.34,9741240,.2);this.stageGroup.add(s.group)}}_buildMolecule3D(t){const e=new xe,n=t.length,s=[];t.forEach((o,r)=>{let l=new R(0,0,0);if(n===2)l.set(r===0?-.34:.34,0,0);else if(n===3){const p=r*Math.PI*2/3;l.set(Math.cos(p)*.42,Math.sin(p)*.36,0)}else if(n>=4){const p=Math.acos(1-2*(r+.5)/n),h=Math.PI*(1+Math.sqrt(5))*r;l.set(.52*Math.sin(p)*Math.cos(h),.52*Math.sin(p)*Math.sin(h),.52*Math.cos(p))}s.push(l);const c=Qr[o]??3718648,f=new nt(new _e(.28,24,24),new Ce({color:c,roughness:.2,metalness:.14,clearcoat:.9}));f.position.copy(l),e.add(f);const d=new Ka(new ia({map:Z0(o,"#"+c.toString(16).padStart(6,"0")),transparent:!0,depthTest:!1}));d.position.copy(l).add(new R(0,.38,0)),d.scale.set(.45,.45,1),e.add(d)});const a=new Ft({color:13358561,roughness:.28,metalness:.45});for(let o=1;o<s.length;o++){const r=s[0],l=s[o],c=new R().subVectors(l,r),f=c.length();if(f<.01)continue;const d=new nt(new le(.055,.055,f,12),a);d.position.copy(r).addScaledVector(c,.5),d.quaternion.setFromUnitVectors(new R(0,1,0),c.normalize()),e.add(d)}return e}_buildMicroScene(t){const e=t.micro||{reactants:[["A"],["B"]],products:[["A","B"]]},n=new xe,s=new xe;this.stageGroup.add(n,s);const a=e.reactants.map(c=>{const f=this._buildMolecule3D(c);return n.add(f),f}),o=e.products.map(c=>{const f=this._buildMolecule3D(c);return s.add(f),f}),r=new je({color:16436245,transparent:!0,opacity:0,side:Ue}),l=new nt(new cs(.5,.72,48),r);this.stageGroup.add(l),this.rxLight.color.setHex(16638023),this.rxLight.position.set(0,.5,1.5),this.updaters.push(c=>{const f=c%6/6;if(f<.42){n.visible=!0,s.visible=!1,r.opacity=0,this.rxLight.intensity=.5;const d=Math.min(1,f/.38);a.forEach((p,h)=>{const m=h/a.length*Math.PI*2+Math.PI,_=(1-d)*2.7+.45;p.position.set(Math.cos(m)*_,Math.sin(m)*_*.55,0),p.rotation.y=c*.8+h,p.rotation.x=c*.35})}else if(f<.54){n.visible=!1,s.visible=!0;const d=(f-.42)/.12;r.opacity=1-d,l.scale.setScalar(.6+d*3.2),this.rxLight.intensity=(1-d)*6,o.forEach((p,h)=>{p.position.set(Math.sin(c*40+h)*.2,Math.cos(c*36+h)*.2,0),p.rotation.y=c*2.2})}else{n.visible=!1,s.visible=!0,r.opacity=0,this.rxLight.intensity=.8;const d=Math.min(1,(f-.54)/.3);o.forEach((p,h)=>{const m=o.length===1?0:1.95*d,_=o.length===2?h===0?Math.PI:0:h/o.length*Math.PI*2;p.position.set(Math.cos(_)*m,Math.sin(_)*m*.55,0),p.rotation.y=c*.7+h,p.rotation.x=Math.sin(c*.5+h)*.22})}})}render(t){this.elapsed+=t,this.controls.update();for(const e of this.updaters)e(this.elapsed,t);this.renderer.render(this.scene,this.camera)}}class K0{constructor(t){this.container=t,this.scene=new fo;const e=t.clientWidth||340,n=t.clientHeight||220;this.camera=new Le(42,e/n,.1,100),this.camera.position.set(0,2.2,6.2),this.camera.lookAt(0,0,0),this.renderer=new Lc({antialias:!0,alpha:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.setSize(e,n),this.renderer.toneMapping=eo,this.renderer.toneMappingExposure=1.2,t.innerHTML="",t.appendChild(this.renderer.domElement);const s=new ca(this.renderer);this.scene.environment=s.fromScene(new kc,.04).texture,s.dispose();const a=new sa(16777215,2);a.position.set(4,6,5),this.scene.add(a),this.scene.add(new zc(9741240,.8)),this.root=new xe,this.scene.add(this.root),this.electronGroups=[],this._onResize=()=>{const o=this.container.clientWidth,r=this.container.clientHeight;!o||!r||(this.camera.aspect=o/r,this.camera.updateProjectionMatrix(),this.renderer.setSize(o,r))},window.addEventListener("resize",this._onResize)}setElement(t){for(;this.root.children.length>0;){const _=this.root.children[0];this.root.remove(_)}this.electronGroups=[];const e=Qr[t.sym]??3718648,n=new xe,s=new Ft({color:e,roughness:.25,metalness:.3}),a=new Ft({color:6583435,roughness:.35,metalness:.25}),o=new _e(.18,20,20),r=Math.min(14,Math.max(1,t.z));for(let _=0;_<r;_++){const g=new nt(o,_%2===0?s:a);if(r>1){const u=Math.acos(1-2*(_+.5)/r),x=Math.PI*(1+Math.sqrt(5))*_,M=.24;g.position.set(M*Math.sin(u)*Math.cos(x),M*Math.sin(u)*Math.sin(x),M*Math.cos(u))}n.add(g)}this.root.add(n),this.nucGroup=n;const l=t.shells,c=.95,d=l.length>1?(2.35-c)/(l.length-1):0,p=new _e(.085,16,16),h=new Ft({color:9684477,emissive:1920728,emissiveIntensity:.5,roughness:.2}),m=new Ft({color:3718648,emissive:959977,emissiveIntensity:1.1,roughness:.15});l.forEach((_,g)=>{const u=l.length===1?1.35:c+g*d,x=g===l.length-1,M=new xe;M.rotation.x=(g%2===0?1:-1)*(.28+g*.12),M.rotation.z=(g%3-1)*.22;const v=new Hi(u,.012,10,80),P=new je({color:x?3718648:6583435,transparent:!0,opacity:x?.55:.28});M.add(new nt(v,P));const C=new xe;for(let T=0;T<_;T++){const A=Math.PI*2*T/_,S=new nt(p,x?m:h);S.position.set(Math.cos(A)*u,Math.sin(A)*u,0),C.add(S)}M.add(C),this.root.add(M),this.electronGroups.push({rotator:C,speed:.9/(g+.7)*(g%2===0?1:-1)})})}render(t){this.nucGroup&&(this.nucGroup.rotation.y+=t*.5,this.nucGroup.rotation.x+=t*.3),this.root.rotation.y+=t*.18;for(const e of this.electronGroups)e.rotator.rotation.z+=t*e.speed;this.renderer.render(this.scene,this.camera)}}let Me=null,rn=null,sr=null,da=new Set,fa=new Set,va=0,pa=null,Zr=0,as=0;function J0(){if(!Me){const i=window.AudioContext||window.webkitAudioContext;if(!i)return null;Me=new i,rn=Me.createGain(),rn.gain.setValueAtTime(1,Me.currentTime),rn.connect(Me.destination)}return Me.state==="suspended"&&Me.resume().catch(()=>{}),Me}function _s(i){return rn||i.destination}function Vc(i){if(sr)return sr;const t=i.sampleRate,e=t*2.5,n=i.createBuffer(1,e,t),s=n.getChannelData(0);for(let a=0;a<e;a++)s[a]=Math.random()*2-1;return sr=n,n}function xs(i){return da.add(i),i.onended=()=>{try{i.disconnect()}catch{}da.delete(i)},i}function jr(i,t,e){const n=setTimeout(()=>{fa.delete(n),e===va&&i()},t);return fa.add(n),n}function yo(){va++,pa=null,fa.forEach(i=>clearTimeout(i)),fa.clear(),da.forEach(i=>{try{i.onended=null,i.stop&&i.stop(),i.disconnect&&i.disconnect()}catch{}}),da.clear()}function Ze(i,{freq:t=1200,q:e=1,type:n="bandpass",gain:s=.05,attack:a=.25}){const o=xs(i.createBufferSource());o.buffer=Vc(i),o.loop=!0;const r=i.createBiquadFilter();r.type=n,r.frequency.setValueAtTime(t,i.currentTime),r.Q.setValueAtTime(e,i.currentTime);const l=i.createGain(),c=i.currentTime;return l.gain.setValueAtTime(1e-4,c),l.gain.linearRampToValueAtTime(s,c+a),o.connect(r),r.connect(l),l.connect(_s(i)),o.start(c),{src:o,filter:r,env:l}}function Pi(i,{freq:t=1200,q:e=1,type:n="bandpass",dur:s=.4,gain:a=.07,attack:o=.02}){const r=xs(i.createBufferSource());r.buffer=Vc(i),r.loop=!0;const l=i.createBiquadFilter();l.type=n,l.frequency.setValueAtTime(t,i.currentTime),l.Q.setValueAtTime(e,i.currentTime);const c=i.createGain(),f=i.currentTime;c.gain.setValueAtTime(1e-4,f),c.gain.linearRampToValueAtTime(a,f+o),c.gain.exponentialRampToValueAtTime(1e-4,f+s),r.connect(l),l.connect(c),c.connect(_s(i)),r.start(f),r.stop(f+s+.05)}function Ni(i,t=320,e=680,n=.085,s=.05){const a=xs(i.createOscillator());a.type="sine";const o=i.currentTime;a.frequency.setValueAtTime(t,o),a.frequency.exponentialRampToValueAtTime(e,o+n);const r=i.createGain();r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(s,o+.01),r.gain.exponentialRampToValueAtTime(1e-4,o+n),a.connect(r),r.connect(_s(i)),a.start(o),a.stop(o+n+.02)}function Fi(i,t=1046,e=.46,n=.036,s="triangle"){const a=xs(i.createOscillator());a.type=s;const o=i.currentTime;a.frequency.setValueAtTime(t,o);const r=i.createGain();r.gain.setValueAtTime(1e-4,o),r.gain.linearRampToValueAtTime(n,o+.02),r.gain.exponentialRampToValueAtTime(1e-4,o+e),a.connect(r),r.connect(_s(i)),a.start(o),a.stop(o+e+.02)}function Wl(i,t=440,e=.18,n=.055){const s=xs(i.createOscillator());s.type="triangle";const a=i.currentTime;s.frequency.setValueAtTime(t,a);const o=i.createGain();o.gain.setValueAtTime(1e-4,a),o.gain.linearRampToValueAtTime(n,a+.015),o.gain.exponentialRampToValueAtTime(1e-4,a+e),s.connect(o),o.connect(_s(i)),s.start(a),s.stop(a+e+.02)}function ze(i,t,e){e===va&&(i(),jr(()=>ze(i,t,e),t,e))}function bo(i,t=!0,e="macro"){if(yo(),!t||!i)return;const n=J0();if(!n||n.state!=="running")return;pa=i,Zr=0,as=0,rn.gain.setTargetAtTime(1,n.currentTime,.06);const s=va;if(e==="micro"){Ze(n,{freq:340,q:1.2,type:"lowpass",gain:.032,attack:.2});return}const a=i.anim;if(a==="bubbles_co2"||a==="bubbles_h2"||a==="o2_catalysis"||a==="soda_fizz"||a==="volcano_foam"){const o=a==="volcano_foam"||a==="soda_fizz";Ze(n,{freq:2400,q:1.4,gain:o?.05:.036}),ze(()=>{const r=240+Math.random()*340;Ni(n,r,r*(1.8+Math.random()*.6),.075+Math.random()*.04,.042)},o?190:280,s)}else if(a==="toxic_gas")Ze(n,{freq:1100,q:.9,gain:.055}),ze(()=>{Wl(n,440,.16,.05),jr(()=>Wl(n,330,.22,.05),220,s),jr(()=>{const o=190+Math.random()*140;Ni(n,o,o*1.9,.1,.036)},650,s)},2400,s);else if(a==="sodium_water"||a==="potassium_water")Ze(n,{freq:1850,q:.8,gain:a==="potassium_water"?.08:.06}),ze(()=>{Pi(n,{freq:900+Math.random()*1400,q:2,dur:.13,gain:.085,attack:.01})},340,s);else if(a==="mg_flash")Pi(n,{freq:3e3,q:.6,dur:.65,gain:.1,attack:.02}),Ze(n,{freq:1800,q:1,gain:.05,attack:.18}),ze(()=>{Pi(n,{freq:2600+Math.random()*900,q:2.2,dur:.07,gain:.05,attack:.008})},280,s);else if(a==="sulfur_flame"||a==="carbon_burn"||a==="blue_flame"||a==="fe_s_glow")Ze(n,{freq:a==="blue_flame"?680:480,q:.7,type:"lowpass",gain:.085}),ze(()=>{Pi(n,{freq:2200+Math.random()*600,q:2.5,dur:.065,gain:.05,attack:.006})},420,s);else if(a==="water_synth"){Ze(n,{freq:720,q:.7,type:"lowpass",gain:.06});const o=[520,640,580,720];let r=0;ze(()=>{const l=o[r++%o.length];Ni(n,l*.7,l*1.4,.09,.048)},520,s)}else if(a==="salt_crystal"||a==="ionic_synth"){Ze(n,{freq:2600,q:1.4,gain:.032});const o=[1046,1318,1568,1760];let r=0;ze(()=>{Fi(n,o[r++%o.length],.48,.034,"triangle")},480,s)}else if(a==="silver_tree"||a==="copper_replace"){const o=[880,1174,1396,1568,1760];let r=0;ze(()=>{Fi(n,o[r++%o.length],.56,.03,"sine")},620,s)}else if(a==="neutralize")Ze(n,{freq:420,q:.9,type:"lowpass",gain:.018});else if(a==="limewater_cloudy"||a==="precipitate_snow"){const o=[659,784,987,1046];let r=0;ze(()=>{Fi(n,o[r++%o.length],.52,.026,"sine")},600,s)}else a==="steam_heat"?(Ze(n,{freq:1600,q:.75,gain:.068}),ze(()=>{Ni(n,180+Math.random()*120,420+Math.random()*180,.11,.04)},380,s)):a==="radioactive_glow"?ze(()=>{Pi(n,{freq:3800,q:4,dur:.018,gain:.07,attack:.002})},240,s):a==="noble_shield"||(a==="iron_rust"||a==="copper_oxidize"||a==="gas_merge"||a==="alloy_mix")&&Ze(n,{freq:520,q:.8,type:"lowpass",gain:.042})}function Q0(i,t="macro",e=!0){if(!e||!pa||!Me||Me.state!=="running"||!rn)return;const n=Me.currentTime;if(t==="micro"){const a=i%6/6;Zr<.42&&a>=.42&&(Pi(Me,{freq:1500,q:.9,dur:.28,gain:.095,attack:.012}),Fi(Me,880,.45,.055,"triangle"),Fi(Me,1318,.52,.04,"sine"));const o=a<.42?.45+a/.42*.55:a<.56?1:Math.max(.38,1-(a-.56)*1.1);rn.gain.setTargetAtTime(o,n,.08),Zr=a;return}const s=pa.anim;if(s==="neutralize"){const a=i*1.25%1;if(a<as){const o=430+Math.random()*90;Ni(Me,o*.72,o*1.55,.09,.058),Math.random()>.55&&Fi(Me,659,.36,.025,"sine")}as=a}else if(s==="noble_shield"){const o=Math.abs(Math.sin(i*2.4))<.15?1:0;o===1&&as===0&&Ni(Me,340,195,.15,.065),as=o}else if(s==="mg_flash"||s==="salt_crystal"||s==="ionic_synth"||s==="water_synth"){const a=.78+.22*Math.sin(i*6.5);rn.gain.setTargetAtTime(a,n,.08)}else if(s==="toxic_gas"){const a=.75+.25*Math.sin(i*7);rn.gain.setTargetAtTime(a,n,.08)}else if(s==="sodium_water"||s==="potassium_water"){const a=.72+.28*Math.abs(Math.sin(i*3.2));rn.gain.setTargetAtTime(a,n,.08)}}const gt={tab:"lab",selectedEl:sh.Na,filterCat:"all",slotA:"Na",slotB:"Cl",cond:"auto",sceneMode:"macro",currentRx:null},tg={mg_flash:{target:1800,label:"極劇烈放熱 🔥",color:"#ef4444"},alloy_mix:{target:950,label:"高溫熔融 🔥",color:"#f97316"},carbon_burn:{target:850,label:"燃燒放熱 🔥",color:"#f97316"},blue_flame:{target:820,label:"燃燒放熱 🔥",color:"#38bdf8"},water_synth:{target:680,label:"燃燒放熱 🔥",color:"#38bdf8"},sulfur_flame:{target:420,label:"燃燒放熱 🔥",color:"#a855f7"},fe_s_glow:{target:480,label:"加熱放熱 🔥",color:"#f97316"},salt_crystal:{target:340,label:"放熱化合 ⚡",color:"#facc15"},ionic_synth:{target:280,label:"放熱化合 ⚡",color:"#facc15"},copper_oxidize:{target:320,label:"加熱氧化 🔥",color:"#f97316"},potassium_water:{target:165,label:"劇烈放熱 💥",color:"#c084fc"},steam_heat:{target:98,label:"劇烈放熱 ♨️",color:"#ef4444"},sodium_water:{target:92,label:"劇烈放熱 💥",color:"#f97316"},gas_merge:{target:450,label:"高溫高壓 🔥",color:"#818cf8"},neutralize:{target:44,label:"放熱反應 ↑",color:"#f97316"},bubbles_h2:{target:38,label:"微放熱 ↑",color:"#fb923c"},o2_catalysis:{target:41,label:"放熱分解 ↑",color:"#fb923c"},iron_rust:{target:28,label:"緩慢微放熱",color:"#4ade80"},copper_replace:{target:29,label:"緩慢微放熱",color:"#4ade80"},silver_tree:{target:27,label:"緩慢微放熱",color:"#4ade80"},bubbles_co2:{target:29,label:"微放熱 ↑",color:"#4ade80"},volcano_foam:{target:19,label:"吸熱反應 ↓",color:"#38bdf8"},limewater_cloudy:{target:25.5,label:"近常溫",color:"#4ade80"},precipitate_snow:{target:25,label:"常溫沉澱",color:"#4ade80"},soda_fizz:{target:24,label:"常溫微涼",color:"#38bdf8"},noble_shield:{target:25,label:"常溫無變化",color:"#94a3b8"},no_reaction:{target:25,label:"常溫無變化",color:"#94a3b8"},radioactive_glow:{target:520,label:"核衰變放熱 ☢",color:"#2dd4bf"}};function eg(i){var e,n,s,a;if(!i)return{hex:"#e0f2fe",text:"清澈無色液體"};if(i.colorInfo)return i.colorInfo;const t=i.anim;return t==="neutralize"?{hex:"#22c55e",text:"紅 → 翠綠色（中性 pH 7）"}:t==="copper_replace"?{hex:"#86efac",text:"深藍 → 淺綠色 FeSO₄ 溶液"}:t==="silver_tree"?{hex:"#0ea5e9",text:"無色 → 天空藍 Cu(NO₃)₂ 溶液"}:t==="sodium_water"||t==="potassium_water"?{hex:"#f43f97",text:"無色 → 桃紅色（強鹼＋酚酞）"}:t==="limewater_cloudy"?{hex:"#f8fafc",text:"澄清 → 乳白色 CaCO₃ 混濁液"}:t==="precipitate_snow"?{hex:"#f1f5f9",text:"無色 → 乳白 AgCl 沉澱懸濁"}:t==="steam_heat"?{hex:"#f1f5f9",text:"無色 → 乳白色石灰乳 Ca(OH)₂"}:t==="o2_catalysis"?{hex:"#94a3b8",text:"無色水＋黑色 MnO₂ 懸浮"}:t==="water_synth"?{hex:"#bae6fd",text:"凝結成清澈無色純水 H₂O"}:t==="soda_fizz"?{hex:"#dbeafe",text:"清澈無色氣泡碳酸水"}:t==="bubbles_co2"||t==="volcano_foam"?{hex:"#e0f2fe",text:"清澈無色鹽類水溶液＋白沫"}:t==="bubbles_h2"?(e=i.balance)!=null&&e.Fe?{hex:"#86efac",text:"無色 → 淺綠色 FeCl₂ 溶液"}:(n=i.balance)!=null&&n.Co?{hex:"#f472b6",text:"無色 → 粉紅色 CoCl₂ 溶液"}:(s=i.balance)!=null&&s.Ni?{hex:"#4ade80",text:"無色 → 翠綠色 NiCl₂ 溶液"}:(a=i.balance)!=null&&a.Cr?{hex:"#2dd4bf",text:"無色 → 藍綠色 CrCl₃ 溶液"}:{hex:"#e0f2fe",text:"清澈無色金屬鹽水溶液"}:t==="salt_crystal"||t==="ionic_synth"?{hex:"#f8fafc",text:"黃綠氣體 → 白色立方結晶"}:t==="mg_flash"?{hex:"#f8fafc",text:"銀白鎂帶 → 白色 MgO 灰燼"}:t==="iron_rust"?{hex:"#9a3412",text:"銀灰金屬 → 紅褐色鐵鏽"}:t==="copper_oxidize"?{hex:"#1e293b",text:"紅棕色銅 → 黑色氧化銅"}:t==="sulfur_flame"?{hex:"#a855f7",text:"藍紫火焰 → 無色 SO₂ 氣體"}:t==="carbon_burn"||t==="blue_flame"?{hex:"#94a3b8",text:"燃燒 → 無色 CO₂ 氣體"}:t==="fe_s_glow"?{hex:"#1e293b",text:"生成黑色固體硫化亞鐵 FeS"}:t==="alloy_mix"?{hex:"#f59e0b",text:"高溫熔融金橘色金屬合金"}:t==="radioactive_glow"?{hex:"#2dd4bf",text:"藍綠色契忍可夫輻射光暈"}:t==="noble_shield"?{hex:"#ec4899",text:"無色惰性氣體（不反應）"}:{hex:"#cbd5e1",text:"無色透明（無顏色變化）"}}function ng(){const i=eg(gt.currentRx),t=document.getElementById("color-swatch"),e=document.getElementById("color-label");t&&(t.style.backgroundColor=i.hex),e&&(e.textContent=i.text)}function So(){if(!gt.currentRx)return;const i=gt.currentRx.tempProfile||tg[gt.currentRx.anim]||{target:25,label:"常溫",color:"#4ade80"},t=25,e=Math.min(1,En.elapsed/4.5),n=1-Math.pow(1-e,2.2),s=e>.05&&i.target!==t?Math.sin(En.elapsed*4)*(i.target>100?1.8:.2):0,a=t+(i.target-t)*n+s,o=document.getElementById("temp-value"),r=document.getElementById("temp-tag"),l=document.getElementById("temp-bar-fill");o.textContent=a>=100?`${Math.round(a)} °C`:`${a.toFixed(1)} °C`,r.textContent=i.label,r.style.color=i.color,r.style.borderColor=`${i.color}66`,r.style.background=`${i.color}22`;let c;a<25?c=Math.max(8,22-(25-a)*2.2):a<=100?c=22+(a-25)/75*48:c=70+Math.min(30,Math.log10(a/100)/Math.log10(20)*30),l.style.width=`${Math.round(c)}%`,l.style.backgroundColor=i.color}const En=new j0(document.getElementById("three-lab-container"));let si=null;const Kr=window.matchMedia("(prefers-color-scheme: light)"),aa=["auto","light","dark"],ig={auto:"🌓 自動",light:"☀️ 淺色",dark:"🌙 深色"};let yn=localStorage.getItem("xiyu-lab-theme")||"auto";aa.includes(yn)||(yn="auto");function Eo(){const i=yn==="light"||yn==="auto"&&Kr.matches;document.documentElement.dataset.theme=i?"light":"dark",En.setTheme(i);const t=document.getElementById("btn-theme");t&&(t.textContent=ig[yn])}Eo();Kr.addEventListener&&Kr.addEventListener("change",()=>{yn==="auto"&&Eo()});var Yl;(Yl=document.getElementById("btn-theme"))==null||Yl.addEventListener("click",()=>{const i=(aa.indexOf(yn)+1)%aa.length;yn=aa[i],localStorage.setItem("xiyu-lab-theme",yn),Eo()});const Ke=document.getElementById("changelog-dialog");var Zl;(Zl=document.getElementById("btn-changelog"))==null||Zl.addEventListener("click",()=>{Ke==null||Ke.showModal()});var jl;(jl=document.getElementById("btn-close-changelog"))==null||jl.addEventListener("click",()=>{Ke==null||Ke.close()});Ke==null||Ke.addEventListener("click",i=>{i.target===Ke&&Ke.close()});function sg(){si||(si=new K0(document.getElementById("three-bohr-container")),si.setElement(gt.selectedEl))}let ar=0;const ag=["albert","bad news","bahh","bells","boing","bubbles","cellos","wobble","fred","good news","grandma","grandpa","jester","junior","organ","superstar","ralph","reed","rocko","trinoids","whisper","zarvox","eddy"];function Jr(i){const t=i.toLowerCase();return t.includes("google")?!0:ag.some(e=>t.includes(e))}function rg(){if(!("speechSynthesis"in window))return null;const t=window.speechSynthesis.getVoices().filter(n=>{const s=n.lang.toLowerCase().replace("_","-");return(s==="zh-tw"||s.startsWith("zh-hant")||s.startsWith("zh"))&&!Jr(n.name)}),e=["meijia","美佳","美嘉","shelley","sandy","flo","tingting","sinji","yaoyao","hsiaochen","yating"];for(const n of e){const s=t.find(a=>a.name.toLowerCase().includes(n));if(s)return s}return t.find(n=>n.lang.toLowerCase().replace("_","-")==="zh-tw")||t[0]||null}function og(){if(!("speechSynthesis"in window))return null;const i=window.speechSynthesis.getVoices(),t=i.filter(n=>n.lang.toLowerCase().replace("_","-")==="en-us"&&!Jr(n.name)),e=["samantha","ava","allison","zoe","nicky","susan","victoria","shelley","sandy","flo","kathy","aria","jenny","zira"];for(const n of e){const s=t.find(a=>a.name.toLowerCase().includes(n));if(s)return s}return t[0]||i.find(n=>n.lang.toLowerCase().startsWith("en")&&!Jr(n.name))||null}const Wc={H:"輕",He:"害",Li:"理",Be:"皮",B:"彭",C:"碳",N:"蛋",O:"氧",F:"福",Ne:"乃",Na:"納",Mg:"美",Al:"呂",Si:"細",P:"林",S:"流",Cl:"綠",Ar:"啞",K:"甲",Ca:"蓋",Sc:"抗",Ti:"太",V:"凡",Cr:"各",Mn:"猛",Fe:"鐵",Co:"古",Ni:"聶",Cu:"銅",Zn:"心",Ga:"家",Ge:"者",As:"深",Se:"西",Br:"秀",Kr:"克",Rb:"如",Sr:"思",Y:"乙",Zr:"告",Nb:"尼",Mo:"目",Tc:"塔",Ru:"瞭",Rh:"老",Pd:"把",Ag:"銀",Cd:"隔",In:"因",Sn:"席",Sb:"梯",Te:"帝",I:"點",Xe:"仙",Cs:"色",Ba:"貝",La:"蘭",Ce:"市",Pr:"普",Nd:"女",Pm:"頗",Sm:"山",Eu:"有",Gd:"嘎",Tb:"特",Dy:"敵",Ho:"火",Er:"耳",Tm:"丟",Yb:"意",Lu:"留",Hf:"哈",Ta:"坦",W:"烏",Re:"來",Os:"鵝",Ir:"衣",Pt:"博",Au:"金",Hg:"拱",Tl:"他",Pb:"鉛",Bi:"必",Po:"破",At:"厄",Rn:"東",Fr:"法",Ra:"雷",Ac:"啊",Th:"土",Pa:"僕",U:"由",Np:"奈",Pu:"布",Am:"梅",Cm:"局",Bk:"北",Cf:"卡",Es:"愛",Fm:"費",Md:"門",No:"諾",Lr:"勞",Rf:"爐",Db:"杜",Sg:"喜",Bh:"波",Hs:"黑",Mt:"麥",Ds:"達",Rg:"倫",Cn:"哥",Nh:"你",Fl:"夫",Mc:"莫",Lv:"立",Ts:"田",Og:"奧"};function qc(i){if(!i||!("speechSynthesis"in window))return;const t=window.speechSynthesis,e=++ar;t.cancel();const n=Wc[i.sym]||i.name,s=new SpeechSynthesisUtterance(n);s.lang="zh-TW",s.rate=.94,s.pitch=1;const a=rg();a&&(s.voice=a);const o=new SpeechSynthesisUtterance(i.en);o.lang="en-US",o.rate=.94,o.pitch=1;const r=og();r&&(o.voice=r),s.onend=()=>{e===ar&&setTimeout(()=>{e===ar&&t.speak(o)},150)},t.speak(s)}"speechSynthesis"in window&&(window.speechSynthesis.getVoices(),window.speechSynthesis.onvoiceschanged=()=>window.speechSynthesis.getVoices());function ql(i){const t=document.createElement("button"),e=gt.filterCat==="all"||(gt.filterCat==="liquid"?i.state==="liquid":gt.filterCat==="radioactive"?i.radioactive:i.cat===gt.filterCat),n=gt.selectedEl.sym===i.sym;t.className=`el-cell cat-${i.cat} ${e?"":"dimmed"} ${n?"selected":""}`;const s=i.radioactive?"☢":i.state==="gas"?"💨":i.state==="liquid"?"💧":"";return t.innerHTML=`
    <div style="width:100%; display:flex; justify-content:space-between; font-size:9px; color:var(--muted); font-family:monospace;">
      <span>${i.z}</span><span>${s}</span>
    </div>
    <div style="font-size:13px; font-weight:800; font-family:monospace; line-height:1.1;">${i.sym}</div>
    <div style="font-size:10px; line-height:1.1;">${i.name}</div>
  `,t.addEventListener("click",()=>{gt.selectedEl=i,Co(),Xc(),qc(i)}),t}function Co(){const i=document.getElementById("pt-main"),t=document.getElementById("pt-fblock");i.innerHTML="",t.innerHTML="";for(let e=1;e<=7;e++)for(let n=1;n<=18;n++){if(e===6&&n===3){const a=document.createElement("div");a.className="el-placeholder cat-lanthanide",a.innerHTML="<span>57–71</span><span>鑭系</span>",i.appendChild(a);continue}if(e===7&&n===3){const a=document.createElement("div");a.className="el-placeholder cat-actinide",a.innerHTML="<span>89–103</span><span>錒系</span>",i.appendChild(a);continue}const s=ra.find(a=>a.row===e&&a.col===n);s?i.appendChild(ql(s)):i.appendChild(document.createElement("div"))}for(let e=8;e<=9;e++)for(let n=1;n<=18;n++){if(n===3){const a=document.createElement("div");a.className="el-placeholder",a.innerHTML=e===8?"<span>鑭系</span><span>57-71</span>":"<span>錒系</span><span>89-103</span>",t.appendChild(a);continue}const s=ra.find(a=>a.row===e&&a.col===n);s?t.appendChild(ql(s)):t.appendChild(document.createElement("div"))}}function Xc(){const i=gt.selectedEl;document.getElementById("el-num").textContent=`#${i.z}`;const t=document.getElementById("el-cat");t.textContent=nh[i.cat],t.className=`pill cat-${i.cat}`,document.getElementById("el-state").textContent=i.state==="gas"?"💨 氣態":i.state==="liquid"?"💧 液態":"🧊 固態",document.getElementById("el-sym").textContent=i.sym;const e=Wc[i.sym];document.getElementById("el-name").textContent=e&&e!==i.name?`${i.name}（音同${e}）`:i.name,document.getElementById("el-en").textContent=i.en,document.getElementById("el-ion").textContent=i.ion,document.getElementById("el-shells").textContent=i.shells.join(" - "),document.getElementById("el-mass").textContent=i.mass.toFixed(1),document.getElementById("el-desc").textContent=i.desc,document.getElementById("el-life").textContent=i.life,si&&si.setElement(i)}function lg(){const i=document.getElementById("select-a"),t=document.getElementById("select-b"),e=["居家清潔劑","常見試劑/化合物","全部 118 元素單質"],n=(r,l)=>{if(r.innerHTML="",l){const c=document.createElement("option");c.value="NONE",c.textContent="（無 — 單獨觀察 / 分解反應）",r.appendChild(c)}e.forEach(c=>{const f=document.createElement("optgroup");f.label=c,Kl.filter(d=>d.group===c).forEach(d=>{const p=document.createElement("option");p.value=d.id,p.textContent=`${d.formula} — ${d.name}`,f.appendChild(p)}),r.appendChild(f)})};n(i,!1),n(t,!0),i.value=gt.slotA,t.value=gt.slotB;const s=document.getElementById("preset-grid");s.innerHTML="",rr.forEach(r=>{const l=document.createElement("button");l.className="btn btn-sm",l.textContent=r.label,l.addEventListener("click",()=>{gt.slotA=r.a,gt.slotB=r.b,i.value=r.a,t.value=r.b,Cn(),tn()}),s.appendChild(l)});const a=document.getElementById("cleaning-preset-grid"),o=document.getElementById("tip-preset-grid");a&&(a.innerHTML=""),o&&(o.innerHTML=""),rh.forEach(r=>{const l=r.label.startsWith("✅"),c=r.label.startsWith("💡"),f=l||c?o:a;if(!f)return;const d=document.createElement("button");d.className=l?"btn btn-sm btn-tip-preset":c?"btn btn-sm btn-myth-preset":"btn btn-sm btn-danger-preset";const p=r.label.match(/^(\S+)\s+(.+)$/);if(p){const h=document.createElement("span");h.className="danger-icon",h.textContent=p[1];const m=document.createElement("span");m.textContent=p[2],d.append(h,m)}else d.textContent=r.label;d.addEventListener("click",()=>{gt.slotA=r.a,gt.slotB=r.b,i.value=r.a,t.value=r.b,Cn(),tn()}),f.appendChild(d)})}function Cn(){const i=rs[gt.slotA],t=gt.slotB==="NONE"?null:rs[gt.slotB];document.getElementById("tray-a").textContent=i?`${i.formula} ${i.name}`:"—",document.getElementById("tray-b").textContent=t?`${t.formula} ${t.name}`:"（無）"}function To(){const i=document.getElementById("mode-macro"),t=document.getElementById("mode-micro");i.classList.toggle("btn-primary",gt.sceneMode==="macro"),t.classList.toggle("btn-primary",gt.sceneMode==="micro"),gt.sceneMode==="micro"?(document.getElementById("hud-mode").textContent="⚛️ 3D 微觀球棍模式｜碰撞斷鍵與分子重組",En.setMode("micro")):(document.getElementById("hud-mode").textContent="🧪 3D 寫實實驗室｜12 FPS 物理光影與折射",En.setMode("macro")),vs&&gt.currentRx&&bo(gt.currentRx,Fn,gt.sceneMode)}function tn(){const i=oh(gt.slotA,gt.slotB,gt.cond);gt.currentRx=i;const t=document.getElementById("rx-badge");t.classList.toggle("badge-danger",!!i.danger);const e=i.danger&&i.type.match(/^(\S+)\s+(.+)$/);e?t.innerHTML=`<span class="danger-icon">${e[1]}</span><span>${e[2]}</span>`:t.textContent=i.type;const n=document.getElementById("danger-overlay"),s=document.getElementById("danger-overlay-icon"),a=document.getElementById("danger-overlay-text");if(n&&s&&a){const c=i.type||"",f=c.includes("☠")||c.includes("極度危險")||c.includes("劇毒")||c.includes("易燃"),d=!!i.danger||c.includes("⚠️");n.classList.remove("hidden","danger-level-high","danger-level-warn"),f?(s.textContent="☠",a.textContent="危險",n.classList.add("danger-level-high")):d?(s.textContent="⚠️",a.textContent="小心",n.classList.add("danger-level-warn")):n.classList.add("hidden")}document.getElementById("rx-title").textContent=i.title,document.getElementById("rx-eq").innerHTML=i.eqHtml,document.getElementById("rx-zh").textContent=i.zhEq,document.getElementById("rx-explain").textContent=i.explain,document.getElementById("rx-obs").textContent=i.obs,document.getElementById("rx-life").textContent=i.life;const o=document.getElementById("mass-pills"),r=document.getElementById("mass-status");o.innerHTML="";const l=Object.entries(i.balance||{});l.length===0?(r.textContent="無化學鍵重組",r.style.color="var(--muted)",o.innerHTML='<span style="color:var(--muted)">反應前後分子不變</span>'):(r.textContent="✓ 左右原子數完全相等！",r.style.color="var(--success)",l.forEach(([c,[f,d]])=>{const p=document.createElement("span");p.className="pill",p.innerHTML=`<span class="atom-dot" style="background:${ih[c]||"#38bdf8"}"></span>${c}: 左${f}＝右${d}`,o.appendChild(p)})),En.setReaction(i),To(),So(),ng()}function wo(i){gt.tab=i,document.getElementById("view-lab").classList.toggle("hidden",i!=="lab"),document.getElementById("view-pt").classList.toggle("hidden",i!=="pt"),document.getElementById("tab-lab").classList.toggle("active",i==="lab"),document.getElementById("tab-pt").classList.toggle("active",i==="pt"),i==="pt"?(yo(),requestAnimationFrame(()=>{sg(),window.dispatchEvent(new Event("resize"))})):requestAnimationFrame(()=>window.dispatchEvent(new Event("resize")))}document.getElementById("tab-lab").addEventListener("click",()=>wo("lab"));document.getElementById("tab-pt").addEventListener("click",()=>wo("pt"));document.getElementById("btn-go-lab").addEventListener("click",()=>wo("lab"));document.getElementById("select-a").addEventListener("change",i=>{gt.slotA=i.target.value,Cn(),tn()});document.getElementById("select-b").addEventListener("change",i=>{gt.slotB=i.target.value,Cn(),tn()});document.getElementById("select-cond").addEventListener("change",i=>{gt.cond=i.target.value,tn()});let Fn=localStorage.getItem("xiyu-lab-sfx")!=="off",vs=!1;const hs=document.getElementById("btn-sfx");function $c(){hs&&(hs.textContent=Fn?"🔊 音效開":"🔇 音效關")}$c();hs==null||hs.addEventListener("click",()=>{vs=!0,Fn=!Fn,localStorage.setItem("xiyu-lab-sfx",Fn?"on":"off"),$c(),Fn&&gt.currentRx?bo(gt.currentRx,!0,gt.sceneMode):yo()});document.addEventListener("pointerdown",()=>{vs=!0},{once:!0});document.getElementById("btn-run").addEventListener("click",()=>{vs=!0,tn()});document.getElementById("btn-replay").addEventListener("click",()=>{vs=!0,En.replay(),So(),gt.currentRx&&bo(gt.currentRx,Fn,gt.sceneMode)});document.getElementById("btn-swap").addEventListener("click",()=>{gt.slotB!=="NONE"&&([gt.slotA,gt.slotB]=[gt.slotB,gt.slotA],document.getElementById("select-a").value=gt.slotA,document.getElementById("select-b").value=gt.slotB,Cn(),tn())});document.getElementById("btn-random").addEventListener("click",()=>{const i=rr[Math.floor(Math.random()*rr.length)];gt.slotA=i.a,gt.slotB=i.b,document.getElementById("select-a").value=i.a,document.getElementById("select-b").value=i.b,Cn(),tn()});document.getElementById("mode-macro").addEventListener("click",()=>{gt.sceneMode="macro",To()});document.getElementById("mode-micro").addEventListener("click",()=>{gt.sceneMode="micro",To()});document.getElementById("cat-filters").addEventListener("click",i=>{const t=i.target.closest(".filter-btn");t&&(gt.filterCat=t.dataset.cat,Co())});document.getElementById("btn-speak-el").addEventListener("click",()=>{qc(gt.selectedEl)});document.getElementById("btn-add-a").addEventListener("click",()=>{gt.slotA=gt.selectedEl.sym,document.getElementById("select-a").value=gt.slotA,Cn(),tn()});document.getElementById("btn-add-b").addEventListener("click",()=>{gt.slotB=gt.selectedEl.sym,document.getElementById("select-b").value=gt.slotB,Cn(),tn()});const cg=12,Xl=1e3/cg,hg=.65;let $l=performance.now();function Yc(i){requestAnimationFrame(Yc);const t=i-$l;if(t<Xl)return;$l=i-t%Xl;const e=Math.min(.12,t/1e3)*hg;gt.tab==="lab"?(En.render(e),So(),Q0(En.elapsed,gt.sceneMode,Fn)):si&&si.render(e)}Co();Xc();lg();Cn();tn();requestAnimationFrame(Yc);
