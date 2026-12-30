/* ═══════════════════ 植物軟糖 ═══════════════════ */
const GUMMY_LIT = [
  { k:'tanis', t:'Tanis（糖果設備商）鹿角菜膠軟糖製程說明', u:'https://tanis.com/news/gummies-carrageenan/', n:'κ、ι 與複配、用量、凝固溫度、pH、澆注條件' },
  { k:'fmc', t:'FMC Marine Colloids 鹿角菜膠技術手冊', u:'https://www.google.com/search?q=' + encodeURIComponent('FMC Marine Colloids carrageenan general technology pdf earthsuppliedproducts'), n:'κ 與 ι 的口感、離子、溶解、耐酸比較（連到搜尋頁）' },
  { k:'film', t:'美國專利 US 6,375,981', u:'https://patents.google.com/patent/US6375981B1/en', n:'澱粉＋鹿角菜膠膜：只用 ι、只用 κ、κ/ι 各半的比較' },
  { k:'nu', t:'美國專利 US 6,586,032', u:'https://patents.google.com/patent/US6586032B2/en', n:'無明膠軟糖；明膠軟糖的 TPA 數值' },
  { k:'cmc', t:'Song 等 (2022) J. Sci. Food Agric. 102:3693–3702', u:'https://doi.org/10.1002/jsfa.11716', n:'κ-鹿角菜膠軟糖加 CMC 的改善效果' },
  { k:'fao', t:'FAO Fisheries Technical Paper 288, Ch.1 Agar', u:'https://www.fao.org/4/x5822e/x5822e03.htm', n:'洋菜的凝固、融化溫度與用量' },
  { k:'jecfa', t:'JECFA 鹿角菜膠規格（FAO）', u:'https://www.fao.org/fileadmin/user_upload/jecfa_additives/docs/Monograph1/Additive-353.pdf', n:'加氯化鉀分辨 κ 型與 ι 型的方法' },
  { k:'chopin', t:'Chopin & Whalen (1993) Carbohydrate Research 246:51–59', u:encodeURI('https://chopinlab.ext.unb.ca/articles/files/Chopin and Whalen 1993 A new and rapid method for carrageenan identification by FT IR diffuse reflectance spectroscopy.pdf'), n:'紅外光譜分辨鹿角菜膠類型' },
  { k:'ftir', t:'Marine Drugs (2021) 19(3):164', u:'https://pmc.ncbi.nlm.nih.gov/articles/PMC8003528/', n:'紅外光譜吸收峰對照表' },
  { k:'usp', t:'USP 35 藥典：Carrageenan（轉載頁）', u:'https://www.drugfuture.com/Pharmacopoeia/USP35/data/v35300/usp35nf30s0_m13640.html', n:'κ 與 ι 之間是連續的組成' },
  { k:'moringa', t:'Gemilang 等 (2023) NRLS-BIO 2022 論文集', u:'https://doi.org/10.2991/978-94-6463-322-1_21', n:'咀嚼軟糖：總膠量 2%，κ：ι＝1：0、1：1、2：1、3：1 的出水、崩解與口感' },
  { k:'rg', t:'κ／ι 軟糖配方最佳化（ResearchGate 引用摘要）', u:'https://www.researchgate.net/figure/Chemical-structures-of-the-kappa-carrageenan-diad-k-and-the-iota-carrageenan-diad-i_fig1_389300653', n:'最佳配方 κ 0.632%＋ι 0.368%。只讀到引用摘要，沒有讀到全文' },
  { k:'vcap', t:'美國專利 US 9,452,140（植物軟膠囊）', u:'https://patents.google.com/patent/US9452140B2/en', n:'ι 7.592%、κ 2.118%：ι 為 κ 的 3 倍以上' },
  { k:'nestle', t:'美國專利 US 6,183,801／歐洲專利 EP 0931463（水果凍）', u:'https://patents.google.com/patent/US6183801B1/en', n:'鹿角菜膠、刺槐豆膠、結蘭膠的用量範圍與糖度' },
  { k:'gush', t:'Gushers（美國）成分標示', u:'https://www.amazon.com/Gushers-Flavored-Snacks-Tropical-Flavors/dp/B0B4PLR1K5', n:'同時列出修飾玉米澱粉、鹿角菜膠、洋菜' },
  { k:'sour', t:'SourMania Gushies（標示 Vegan）成分標示', u:'https://www.amazon.com/SourMania-Gushies-Extreme-Flavors-Blue-Raspberry/dp/B0GW42T19K', n:'同時列出修飾玉米澱粉、鹿角菜膠、洋菜' },
];
const BITES = [
  { k:'kappa',   n:'κ 單獨用',  d:'硬、脆，會裂開出水' },
  { k:'iota',    n:'ι 單獨用',  d:'軟、彈，壓了會回來' },
  { k:'mix',     n:'κ＋ι 複配', d:'有咬勁，又會回彈' },
  { k:'agar',    n:'洋菜',      d:'一咬就斷，切面乾淨' },
  { k:'gelatin', n:'明膠（對照）', d:'Q 彈，回彈最明顯' },
];
function Bite({kind}) {
  const t = useTime(), c = (t + 4.6) % 6, col = GC[kind];
  // 0–1 靠近、1–2.4 咬下、2.4–3.2 咬住、3.2 之後放開、5.4–6 淡出重來
  const bite = c < 1 ? 0 : c < 2.4 ? smooth((c - 1)/1.4) : 1, rel = Math.max(0, c - 3.2);
  const cut = {kappa:.35, agar:.15}[kind];
  const eMax = {iota:.5, mix:.3, gelatin:.55, kappa:.6, agar:.6}[kind];
  const damp = {iota:[.2, 1.7, 6], mix:[.1, 4, 10], gelatin:[.25, 1.3, 9]}[kind];   // 回彈的幅度、衰減、快慢
  const jaw = bite*eMax;                                            // 上排牙齒壓下的比例
  const broke = cut && c >= 1 && c < 5.95 && (jaw >= cut || c > 2.4);
  const back = eMax*(1 - smooth(rel/.35)), r2 = rel - .35;
  const e = broke ? 0 : c < 3.2 ? jaw : r2 < 0 ? back : damp ? -damp[0]*Math.exp(-damp[1]*r2)*Math.sin(damp[2]*r2) : 0;
  const b = broke ? smooth((c - 1.6)/.7) : 0;
  const H = 48, W = 54, B = 100, h = H*(1 - e), w = W*(1 + .5*e);
  const lift = c < 1 ? 14*(1 - smooth((c - .3)/.7)) : 26*smooth(rel/.5);
  const ty = B - H*(1 - (c < 3.2 ? jaw : back)) - lift;
  const fade = !cut ? 1 : c > 5.4 ? 1 - smooth((c - 5.4)/.5) : Math.min(1, c/.3);
  const teeth = (y, up) => <g>
    <rect x={20} y={up ? y - 17 : y + 8} width={80} height={9} rx="4" fill="#f2a7ae"/>
    {[0, 1, 2, 3].map(i => <rect key={i} x={22 + i*19.2} y={up ? y - 11 : y} width={17.4} height={11} rx="4" fill="#fff" stroke="#cfd3dc" strokeWidth="1.2"/>)}</g>;
  return (
    <svg viewBox="0 0 120 124" aria-hidden="true" style={{width:'100%', maxWidth:180, display:'block', margin:'0 auto'}}>
      {teeth(B, false)}
      <g opacity={fade}>
        {!broke && <g>
          <rect x={60 - w/2} y={B - h} width={w} height={h} rx={Math.min(15, h/2.4)} fill={kind === 'mix' ? 'url(#gmix)' : col}/>
          <ellipse cx={60 - w*.27} cy={B - h*.78} rx="6" ry="3.4" fill="#fff" opacity=".65"/>
          <Mini x={60} y={B - h*.5} s={1.2}/></g>}
        {broke && kind === 'agar' && [-1, 1].map(s => <path key={s} d={s < 0 ? 'M0 0 H-16 Q-27 0 -27 -12 V-36 Q-27 -48 -16 -48 H0 Z' : 'M0 0 H16 Q27 0 27 -12 V-36 Q27 -48 16 -48 H0 Z'} fill={col}
          transform={`translate(${60 + s*(2 + 9*b)},${B}) rotate(${s*7*b})`}/>)}
        {broke && kind === 'kappa' && [['M-26 0 L-10 0 L-13 -17 L-27 -20 Z', -9, 0, -6], ['M-10 0 L8 0 L4 -20 L-14 -17 Z', 0, 0, 2], ['M8 0 L26 0 L27 -22 L5 -19 Z', 9, 0, 7], ['M-26 -22 L-12 -19 L-2 -46 L-18 -48 Z', -14, 9, -28], ['M-10 -19 L5 -22 L14 -48 L0 -47 Z', 2, 14, 8], ['M7 -22 L26 -24 L25 -40 L16 -47 Z', 15, 10, 26]].map(([d, dx, dy, r], i) =>
          <path key={i} d={d} fill={col} stroke="#fff" strokeWidth="1.4" strokeLinejoin="round" transform={`translate(${60 + dx*b},${B + dy*b*.9}) rotate(${r*b*.6})`}/>)}
        {kind === 'kappa' && broke && [[22, 92], [98, 90]].map(([x, y], i) => <g key={i} opacity={b}><Drop x={x} y={y + 3*Math.sin(t*2 + i)} r={4}/></g>)}
      </g>
      {teeth(ty, true)}
    </svg>
  );
}
function SulfateDia() {
  const rows = [
    ['洋菜', ['Gal', 'AnL'], [], '幾乎 0 個', '硬脆、耐熱'],
    ['κ', ['GalS', 'AnG'], [0], '1 個', '硬、脆、會出水'],
    ['ι', ['GalS', 'AnGS'], [0, 1], '2 個', '軟、彈、不出水'],
  ];
  return (
    <FitSVG h={206} label="洋菜、κ、ι 每兩顆糖的硫酸根數量比較">
      {rows.map(([n, seq, s, num, d], r) => {
        const y = 38 + r*56, pts = chainPts(8, 58, 18, y, 0);
        return (
          <g key={n}>
            {r > 0 && <line x1={10} x2={310} y1={y - 28} y2={y - 28} stroke="#e5e5ea"/>}
            <text x={12} y={y + 5} fontSize="15" fontWeight="800" fill={C.ink}>{n}</text>
            <Chain pts={pts} seq={seq} r={7.5} faceAt={0} wob={1}/>
            {pts.map((p, i) => s.includes(i % 2) ? <g key={i}>
              <line x1={p.x} x2={p.x} y1={p.y + (i % 2 ? 7 : -7)} y2={p.y + (i % 2 ? 12 : -12)} stroke="#ff8a5c" strokeWidth="2"/>
              <circle cx={p.x} cy={p.y + (i % 2 ? 17 : -17)} r="5.6" fill="#ff8a5c"/><text x={p.x} y={p.y + (i % 2 ? 20.4 : -13.6)} fontSize="10" fontWeight="800" textAnchor="middle" fill="#fff">−</text></g> : null)}
            <text x={200} y={y - 1} fontSize="14" fontWeight="800" fill={C.ink}>{num}</text><text x={200} y={y + 16} fontSize="12" fill={C.ink}>{d}</text>
          </g>
        );
      })}
      <Label x={160} y={196} t="橘球＝硫酸根，帶負電：互相推開，也抓得住水" fs={12} c="#b4501e" w={700}/>
    </FitSVG>
  );
}
function SynBars() {
  const D = [['1：0', 2.22, .11], ['3：1', 1.60, .16], ['2：1', 1.34, .19], ['1：1', .93, .11]];
  return (
    <FitSVG h={146} max={460} label="κ 與 ι 比例和出水量：1比0 是 2.22%，3比1 是 1.60%，2比1 是 1.34%，1比1 是 0.93%">
      {D.map(([n, v, sd], i) => <g key={n}><title>{`κ：ι＝${n}：出水 ${v.toFixed(2)} ± ${sd}%`}</title>
        <text x={62} y={27 + i*32} fontSize="13" fontWeight="700" textAnchor="end" fill={C.ink}>{n}</text>
        <rect x={70} y={12 + i*32} width={v*88} height={20} rx="4" fill={i === 3 ? '#6f7fd6' : '#c3caf0'}/>
        <text x={76 + v*88} y={27 + i*32} fontSize="13" fontWeight={i === 3 ? 800 : 600} fill={C.ink}>{v.toFixed(2)}%</text></g>)}
      <line x1={70} x2={70} y1={8} y2={132} stroke="#c7c7cc"/>
      <Label x={306} y={140} t="κ：ι 比例　長條＝出水量" fs={11} a="end"/>
    </FitSVG>
  );
}
function HopperDia() {
  const t = useTime(), c = (t + 3.6) % 11, T = 105 - 80*Math.max(0, Math.min(1, (c - 1)/8)), yT = v => 62 + (105 - v)*1.75;
  const op = c > 10.4 ? (11 - c)/.6 : Math.min(1, c/.4 + .001);
  const fillL = Math.min(1, (105 - T)/55), gelL = T < 45, gelR = T < 100;
  const Hop = ({x, lvl, col, gel}) => {
    const hw = lvl <= 104 ? 41 : Math.max(8, 41 - (lvl - 104)*33/18), wv = gel || lvl > 100 ? 0 : 1.8;
    const wave = Array.from({length:12}, (_, i) => `${x - hw + i*2*hw/11} ${lvl + wv*Math.sin(i*1.2 + t*3)}`).join(' L');
    return (
      <g>
        {lvl < 133 && <path d={`M${wave} ${lvl <= 104 ? `L${x + 41} 104` : ''} L${x + 8} ${Math.max(122, lvl)} L${x + 8} 134 L${x - 8} 134 L${x - 8} ${Math.max(122, lvl)} ${lvl <= 104 ? `L${x - 41} 104` : ''} Z`} fill={col}/>}
        {gel && <g stroke="#fff" strokeWidth="1.8" opacity=".55">{[-28, -14, 0, 14, 28].map(d => <line key={d} x1={x + d} x2={x + d} y1={lvl + 2} y2={102}/>)}{[80, 92].map(y => y > lvl + 3 && <line key={y} x1={x - 40} x2={x + 40} y1={y} y2={y}/>)}</g>}
        <path d={`M${x - 42} 54 V104 L${x - 9} 122 V135 M${x + 42} 54 V104 L${x + 9} 122 V135`} fill="none" stroke="#8f96a5" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>
      </g>
    );
  };
  return (
    <FitSVG h={252} label="果凍與軟糖降溫時的凝固時機比較動畫">
      <Label x={52} y={20} t="果凍：水多" fs={14} c={C.ink} w={800}/><Label x={268} y={20} t="軟糖：糖多" fs={14} c={C.ink} w={800}/>
      <Label x={52} y={38} t="40–50°C 才凝固" fs={12}/><Label x={266} y={38} t="約 100°C 就凝固" fs={12}/>
      <g opacity={op}>
        <Hop x={52} lvl={mix(64, 134, fillL)} col="#9BD3EA" gel={false}/>
        {!gelL && fillL < 1 && <Drop x={52} y={142 + ((t*1.5) % 1)*34} r={5} c="#7EC8E3"/>}
        <path d={`M${mix(32, 27, fillL)} ${216 - 32*fillL} L${mix(72, 77, fillL)} ${216 - 32*fillL} L72 216 L32 216 Z`} fill="#7EC8E3"/>
        {gelL && <Mini x={52} y={198} s={1.3}/>}
        <Hop x={268} lvl={66} col={gelR ? '#EE8FA6' : '#F4A6B8'} gel={gelR}/>
        {gelR ? <g><g transform="translate(268 80)"><circle cx="-6" cy="0" r="2.4" fill="#3a3a3a"/><circle cx="6" cy="0" r="2.4" fill="#3a3a3a"/><path d="M-4 9 Q0 4 4 9" fill="none" stroke="#3a3a3a" strokeWidth="1.9" strokeLinecap="round"/></g>
          <path d="M263 134 C264 146 266 150 265.6 158 A3.4 3.4 0 1 0 270.4 158 C270 150 272 146 273 134 Z" fill="#EE8FA6"/></g>
          : <Drop x={268} y={142 + ((t*1.5) % 1)*40} r={5} c="#F4A6B8"/>}
      </g>
      <path d="M26 178 L31 218 H73 L78 178" fill="none" stroke="#b8d8ea" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round"/>
      <path d="M226 188 H240 V200 Q240 210 250 210 H252 Q262 210 262 200 V188 H274 V200 Q274 210 284 210 H286 Q296 210 296 200 V188 H310 V220 H226 Z" fill="#F3E3C3" stroke="#dcc697" strokeWidth="1.4"/>
      <rect x={153} y={56} width={14} height={152} rx="7" fill="#fff" stroke="#c7c7cc" strokeWidth="1.6"/>
      <rect x={156} y={yT(T)} width={8} height={212 - yT(T)} rx="4" fill="#e0533d"/><circle cx={160} cy={212} r="11" fill="#e0533d"/>
      <rect x={144} y={yT(50)} width={7} height={17.5} fill="#7EC8E3"/><Label x={140} y={yT(45) + 4} t="40–50" fs={12} a="end" c={C.ink} w={700}/>
      <rect x={169} y={yT(100) - 1.5} width={7} height={3} fill="#EE8FA6"/><Label x={180} y={yT(100) + 4} t="約 100" fs={12} a="start" c={C.ink} w={700}/>
      <Label x={160} y={46} t={`${Math.round(T)}°C`} fs={17} c={C.ink} w={800}/>
      <Label x={62} y={242} t={gelL ? '倒進杯子後才凝固' : '順順流進杯子'} fs={13} c="#1e6f43" w={800}/>
      <Label x={256} y={242} t={gelR ? '還在料斗裡就凝固' : '順順流進模具'} fs={13} c={gelR ? '#c62828' : '#1e6f43'} w={800}/>
    </FitSVG>
  );
}
function GummyPanel() {
  const COLS = [{t:'κ kappa', c:GC.kappa}, {t:'ι iota', c:GC.iota}, {t:'κ＋ι 複配', c:GC.mix}, {t:'洋菜', c:GC.agar}, {t:'明膠（對照）', c:GC.gelatin}];
  return (
    <LitCtx.Provider value={GUMMY_LIT}>
      <Sect id="p-gummy-ans" title="🍬 植物軟糖用的是 κ、ι，還是洋菜？">
        <div className="hero">常見做法是 <b>κ＋ι 一起用</b>，先從 <b>1：1</b> 試起。<br/>想要像明膠那樣 Q 彈，關鍵在 <b>ι</b>。</div>
        <div className="ans">
          <div style={{'--c':GC.kappa}}><b>κ kappa 撐硬度</b>單獨用會偏脆、會出水。<Cite k="tanis fmc"/></div>
          <div style={{'--c':GC.iota}}><b>ι iota 給彈性</b>單獨用偏軟、強度不夠。<Cite k="tanis film"/></div>
          <div style={{'--c':GC.agar}}><b>洋菜是另一種口感</b>它不是鹿角菜膠。硬脆、一咬就斷，適合水晶軟糖、羊羹，不像明膠軟糖。<Cite k="fao"/></div>
        </div>
        <div className="pnote" style={{fontSize:14}}>依據是糖果設備商、原料商的技術資料和專利。沒有找到公開的市占統計，所以只能說「常見」，給不出百分比。</div>
      </Sect>

      <Sect id="p-gummy-bite" title="咬一口比比看" sub="示意動畫：同一副牙齒咬下去再放開。">
        <svg width="0" height="0" style={{position:'absolute'}} aria-hidden="true"><defs><linearGradient id="gmix" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor={GC.kappa}/><stop offset="1" stopColor={GC.iota}/></linearGradient></defs></svg>
        <div className="bites">{BITES.map(b => <div key={b.k}><Bite kind={b.k}/><b>{b.n}</b><span>{b.d}</span></div>)}</div>
      </Sect>

      <Sect id="p-gummy-why" title="為什麼差這麼多？看硫酸根" sub="三種都來自紅藻，骨架很像。最好記的差別，是每兩顆糖掛了幾個硫酸根。">
        <SulfateDia/>
        <Tip>硫酸根越多，螺旋越不容易抱緊。抱得緊就硬、脆、把水擠出來；抱得鬆就軟、彈、留得住水。另外，洋菜的脫水半乳糖是 L 型，鹿角菜膠是 D 型，所以洋菜不能算是鹿角菜膠的一種。
          <div style={{display:'flex', flexWrap:'wrap', gap:8, marginTop:8}}><GoBtn z={0} id="gum-kappa">κ 的分子 →</GoBtn><GoBtn z={0} id="gum-iota">ι 的分子 →</GoBtn><GoBtn z={0} id="gum-agar">洋菜的分子 →</GoBtn></div></Tip>
      </Sect>

      <Sect id="p-gummy-table" title="五種一次比較">
        <CmpTable cols={COLS} min={760} rows={[
          ['咬起來', '硬、脆', '軟、彈', '有咬勁又回彈', '硬脆、一咬就斷', 'Q 彈、入口化'],
          ['出水', <>會<Cite k="fmc tanis"/></>, <>不會<Cite k="fmc"/></>, <>比只用 κ 少<Cite k="tanis"/></>, '放久會', <>少<Guess/></>],
          ['靠什麼凝固', <>冷卻＋鉀<Cite k="fmc"/></>, <>冷卻＋鈣<Cite k="fmc"/></>, '冷卻；鉀和鈣都要控制', <>只要冷卻<Cite k="fao"/></>, '只要冷卻'],
          ['在熱的 50% 糖水裡', <>溶不開<Cite k="fmc"/></>, <>溶得開<Cite k="fmc"/></>, <>照 κ 處理：先用水溶開<Guess/></>, '要先煮沸溶開', '先泡水再溫熱'],
          ['怕酸又怕熱', <>怕；pH 3.8 以下不穩<Cite k="tanis fmc"/></>, <>怕；pH 3.8 以下不穩<Cite k="tanis fmc"/></>, '同左', <>pH 約 5–8 較適合<Cite k="fao"/></>, '長時間高溫會變弱'],
          ['軟糖常見用量', <>鹿角菜膠合計 1.5–2.5%<Cite k="tanis"/></>, '同左', '同左', <>做凝膠時最多約 1%<Cite k="fao"/></>, <>5–7%<Cite k="tanis"/></>],
          ['吃素', '可', '可', '可', '可', '不可'],
        ]}/>
        <GuessNote/>
        <h3>為什麼要把 κ 和 ι 混在一起？</h3>
        <div style={{fontSize:15, lineHeight:1.8}}>有一件澱粉膜專利做過對照<Cite k="film"/>：只用 ι 的膜很有彈性，但軟、強度弱；κ 和 ι 各半時，強度比只用 κ 最多高 50%。這是薄膜的數據，做軟糖要自己打樣確認。</div>
        <h3>市售標示長什麼樣？</h3>
        <div style={{fontSize:15, lineHeight:1.8}}>美國的 Gushers<Cite k="gush"/> 和標示 Vegan 的 SourMania<Cite k="sour"/>，都把<b>修飾玉米澱粉、鹿角菜膠、洋菜</b>寫在同一份配方裡，而且鹿角菜膠和洋菜都在「2% 以下」那一組。所以實務上不一定是三選一。標示只寫鹿角菜膠，不會寫是 κ 還是 ι。</div>
      </Sect>

      <Sect id="p-gummy-ratio" title="κ：ι 建議測試比例" sub="先做 1：1，再往兩邊各做一組。選好批量，直接照克數秤。">
        <TrialBox gums={[{n:'κ', c:GC.kappa}, {n:'ι', c:GC.iota}]} totals={[1.5, 2, 2.5]} def={2} groups={[
          {n:'κ：ι＝1：1', p:[1, 1], star:'先做這組', d:'研究中出水最少、有彈性', k:'moringa'},
          {n:'κ：ι＝2：1', p:[2, 1], d:'研究中彈性較少，出水也比 1：1 多', k:'moringa'},
          {n:'κ：ι＝1：2', p:[1, 2], d:'預期更軟、更彈'},
          {n:'κ：ι＝3：2', p:[3, 2], d:'接近另一篇研究的最佳點（約 1.7：1）', k:'rg'},
          {n:'κ：ι＝1：3', p:[1, 3], d:'預期最軟彈。植物軟膠囊專利的 ι 就是 κ 的 3 倍以上', k:'vcap'},
          {n:'只用 κ（對照）', p:[1, 0], d:'看 κ 本身的硬度和出水', k:'moringa'},
        ]}/>
        <Tip><b>時間不夠就做三組：</b>2：1、1：1、1：2，再放一顆明膠軟糖當對照。</Tip>
        <h3>為什麼從 1：1 開始？</h3>
        <div className="psub" style={{color:C.ink}}>一篇咀嚼軟糖研究固定總膠量 2%，只改比例<Cite k="moringa"/>。ι 越多，出水越少：</div>
        <SynBars/>
        <div style={{marginTop:10}}>1：1 出水 0.93%，不到只用 κ（2.22%）的一半，口感也有彈性。另一篇研究的最佳點是 κ 0.632%＋ι 0.368%，約 1.7：1<Cite k="rg"/>。兩篇都落在 <b>1：1 到 2：1</b> 之間。</div>
        <Tip c="#b45309" bg="#fff6e9">那篇研究的糖（蔗糖 30%＋甘露醇 10%）比一般軟糖低很多。<b>比例可以參考，用量和凝固溫度要重新測。</b></Tip>
        <h3>每組量什麼？</h3>
        <div>開始變稠的溫度、質構儀的硬度與彈性、放 30 天的出水量、成品 pH。明膠軟糖的彈性和內聚性大約都在 80–90%<Cite k="nu"/>，可以當作目標。</div>
        <div className="pnote" style={{fontSize:14}}>第二輪再調鹽。κ 靠鉀、ι 靠鈣<Cite k="fmc"/>，比例定了以後，一次只改一種。</div>
      </Sect>

      <Sect id="p-gummy-temp" title="糖一多，鹿角菜膠會提早凝固" sub="這是軟糖和果凍最大的差別之一。看溫度往下掉時，誰先凝固。">
        <HopperDia/>
        <Tip>水多時，鹿角菜膠約 40–50°C 才凝固；糖漿很濃時，最高可拉到約 100°C<Cite k="tanis"/>。另一件專利中，只用 κ 的料在固形物 44% 時，約 71°C 就變硬<Cite k="film"/>。鉀、鈣越多，凝固溫度也越高<Cite k="fmc"/>。</Tip>
      </Sect>

      <Sect id="p-gummy-jelly" title="果凍用和軟糖用的鹿角菜膠，差在哪？">
        <CmpTable cols={[{t:'果凍用', c:'#9BD3EA'}, {t:'軟糖用', c:'#F4A6B8'}]} rows={[
          ['型號', <>κ＋刺槐豆膠或蒟蒻<Cite k="fmc"/></>, <>κ＋ι 複配<Cite k="tanis"/>，或軟糖專用等級<Guess/></>],
          ['糖的濃度', <>低；一件水果凍專利用 15–30%<Cite k="nestle"/></>, <>很高；100°C 澆注時，固形物最高約 76%<Cite k="tanis"/></>],
          ['用量', <>鹿角菜膠 0.4–1%＋刺槐豆膠 0.1–0.5%<Cite k="nestle"/></>, <>約 1.5–2.5%<Cite k="tanis"/></>],
          ['凝固溫度', <>約 40–50°C<Cite k="tanis"/></>, <>最高約 100°C<Cite k="tanis"/></>],
          ['鉀、鈣', <>常先混好氯化鉀，讓凝膠變強<Guess/></>, <>少放，熬煮後才加<Cite k="tanis fmc"/></>],
          ['溶解', '水多，好溶', <>先在水裡溶開，再加糖<Cite k="fmc"/></>],
          ['加酸', <>降溫後加，馬上灌裝<Guess/></>, <>最後才加，搭配緩衝鹽<Cite k="tanis fmc"/>。在料斗停越久，越要耐酸熱<Guess/></>],
          ['要的口感', '彈脆、滑、不出水', '有嚼勁、不脆、不黏牙'],
        ]}/>
        <GuessNote/>
        <Tip c="#b45309" bg="#fff6e9">拿果凍等級去做軟糖，要留意三件事：<b>太早變稠、口感偏脆、放久出水</b>。</Tip>
      </Sect>

      <Sect id="p-gummy-make" title="製程順序">
        <Steps items={[
          ['🥄', '先乾拌', <>膠粉和部分糖拌勻，較不會結塊<Guess/></>],
          ['💧', '用水煮溶', <>用軟水；糖太多時膠會溶不開<Cite k="fmc tanis"/></>],
          ['🍯', '加糖漿熬煮', <>pH 保持 5.5 以上，避免膠被切斷<Cite k="tanis"/></>],
          ['🧂', '加鉀、鈣', <>熬煮完才加<Cite k="tanis"/></>],
          ['🍋', '最後加酸', <>搭配緩衝鹽，成品 pH 不低於 3.8<Cite k="tanis fmc"/></>],
          ['⭐', '澆注成型', <>約 100°C，固形物不超過約 76%；多用澱粉模<Cite k="tanis"/></>],
        ]}/>
        <h3>κ 太脆、會出水，可以加什麼？</h3>
        <div className="qa">
          {[['加 ι', '變有彈性、減少出水', 'tanis film'], ['加 CMC', 'κ 軟糖變得較柔韌、不易碎、少出水', 'cmc'], ['加阿拉伯膠', '減少出水', 'tanis'], ['加刺槐豆膠', '更強、更有彈性、保水更好；只對 κ 有效，對 ι 沒有', 'fmc']].map(([a, b, k]) => <div key={a}><b>{a}</b><span>{b}<Cite k={k}/></span></div>)}
        </div>
      </Sect>

      <Sect id="p-gummy-id" title="怎麼分辨別人用的是哪一種？">
        <div className="qa">
          <div><b>1. 看標示</b><span>只會寫「鹿角菜膠」或 E407，分不出 κ 和 ι。有氯化鉀可以猜 κ、有鈣鹽可以猜 ι，但檸檬酸鉀也常當緩衝鹽，只能當線索。<Guess/></span></div>
          <div><b>2. 原料粉加氯化鉀</b><span>50 mL 膠液加 200 mg 氯化鉀，加熱混勻再放涼。凝膠短又脆是 κ 為主；柔軟有彈性是 ι 為主<Cite k="jecfa"/>。這是測原料粉，不是測軟糖。</span></div>
          <div><b>3. 送驗紅外光譜（FTIR）</b><span>看三個位置就能分開：</span></div>
        </div>
        <div className="cmp-wrap" style={{marginTop:12}}>
          <table className="cmp mtx">
            <thead><tr><th>吸收峰</th><th scope="col" style={{background:GC.kappa}}>κ</th><th scope="col" style={{background:GC.iota}}>ι</th><th scope="col" style={{background:GC.agar}}>洋菜</th></tr></thead>
            <tbody>{[['805 cm⁻¹', '脫水半乳糖上的硫酸根', 0, 1, 0], ['845 cm⁻¹', '半乳糖上的硫酸根', 1, 1, 0], ['930 cm⁻¹', '脫水半乳糖', 1, 1, 1]].map(r => <tr key={r[0]}><th scope="row">{r[0]}<small>{r[1]}</small></th>
              {r.slice(2).map((v, j) => <td key={j}>{v ? <span className="yes">✓</span> : <span className="no">—</span>}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="pnote">κ、ι 依文獻<Cite k="chopin ftir"/>；洋菜的 805、845 是由結構（幾乎沒有硫酸根）推論<Guess/>。混合配方會疊在一起，要請實驗室判讀。</div>
      </Sect>

      <Sect id="p-gummy-limit" title="規格書要看什麼？什麼時候結論會不同？">
        <div className="duo">
          <div style={{background:'#f5f5f7'}}><b>規格書要看</b>
            <ul><li>κ 和 ι 的比例，是不是複配</li><li>凝膠強度，以及測試的濃度、鹽類、溫度</li><li>凝固溫度、溶解溫度</li><li>鉀含量，有沒有先混氯化鉀、刺槐豆膠或糖</li><li>精製或半精製（影響透明度）</li><li>原廠建議的用途和用量</li></ul></div>
          <div style={{background:'#f5f5f7'}}><b>這些情況要重新判斷</b>
            <ul><li>主要靠澱粉成型、鹿角菜膠只是輔助：κ 和 ι 的差別會變小<Guess/></li><li>專用等級已調過鉀和凝固溫度：以原廠規格為準</li><li>原料本身就是混合型：κ 和 ι 之間其實是連續的，沒有明確分界<Cite k="usp"/></li><li>特殊的 ν/ι 型：有專利指出彈性比一般 ι 更好<Cite k="nu"/></li><li>用果膠做的植物軟糖：是另一套條件（酸和糖）</li></ul></div>
        </div>
      </Sect>
      <LitList id="p-gummy-lit"/>
    </LitCtx.Provider>
  );
}
PRODUCTS.push({ id:'gummy', icon:'🍬', name:'植物軟糖', sub:'κ、ι、測試比例', c:GC.iota, el:<GummyPanel/>,
    jump:[['p-gummy-ans', '先看結論'], ['p-gummy-bite', '咬一口比比看'], ['p-gummy-why', '為什麼不同'], ['p-gummy-table', '五種比較'], ['p-gummy-ratio', '測試比例'], ['p-gummy-temp', '提早凝固'], ['p-gummy-jelly', '果凍用／軟糖用'], ['p-gummy-make', '製程順序'], ['p-gummy-id', '怎麼分辨'], ['p-gummy-limit', '規格書'], ['p-gummy-lit', '資料來源']] });
