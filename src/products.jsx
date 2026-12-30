/* ═══════════════════════════════════════════════════════════
   成品區：爆爆珠、植物軟糖
   build.js 會把這個檔案插進 app.jsx 的 PRODUCTS 標記處，
   所以可以直接用 app.jsx 裡的 C、S、Bead、Mini、Label、useTime、mix、smooth…
   要新增成品：在檔案最下面的 PRODUCTS 加一筆即可。
   ═══════════════════════════════════════════════════════════ */
const P_DATE = '2026-12-30';
const VC = { low:'#8cc47c', mid:'#4a9a55', high:'#1d6236' };       // 低 / 中 / 高黏度：同一個綠色由淺到深
const GC = { kappa:'#7EC8E3', mix:'#9DA9E6', iota:'#C9A6E0', agar:'#A7E0D6', gelatin:'#F4A6B8' };
const JUICE = '#FFB84D';
const NavCtx = createContext(() => {});

/* ── 共用小元件 ── */
// 不用左右滑動的圖：手機上直接縮到剛好
function FitSVG({w=320, h=200, max=500, label, children}) {
  return (
    <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={label} style={{width:'100%', maxWidth:max, height:'auto', display:'block', margin:'0 auto'}}>
      <rect width={w} height={h} rx="14" fill="#fbfbfd"/>{children}
    </svg>
  );
}
function Sect({id, title, sub, children}) {
  return (
    <section id={id} className="jump psec">
      <h2>{title}</h2>
      {sub && <div className="psub">{sub}</div>}
      <div style={{marginTop:14}}>{children}</div>
    </section>
  );
}
function CmpTable({cols, rows, min=0, first=''}) {   // min=0：手機上直接放得下；欄位多才設最小寬度
  return (
    <div style={{margin:'14px 0 4px'}}>
      <div className="cmp-wrap">
        <table className={'cmp' + (min ? '' : ' fix')} style={{minWidth:min}}>
          <thead><tr><th>{first}</th>{cols.map(k => <th key={k.t} scope="col" style={{background:k.c, color:k.tc || C.ink}}>{k.t}</th>)}</tr></thead>
          <tbody>{rows.map(r => <tr key={r[0]}><th scope="row">{r[0]}</th>
            {r.slice(1).map((c, j) => <td key={j} style={{background:`color-mix(in srgb, ${cols[j].c} 14%, #fff)`}}>{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
      {min > 0 && <div className="swipe-hint">← 左右滑動看完整表格 →</div>}
    </div>
  );
}
// 文獻編號：點了直接開原文
const LitCtx = createContext([]);
function Cite({k}) {
  const lit = useContext(LitCtx);
  const ids = k.split(' ').map(x => lit.findIndex(l => l.k === x)).sort((a, b) => a - b);
  return <span style={{whiteSpace:'nowrap'}}>{'\u2060'}{ids.map(i => <a key={i} href={lit[i].u} target="_blank" rel="noopener noreferrer" className="cite" title={lit[i].t}>[{i + 1}]</a>)}</span>;
}
function LitList({id}) {
  const lit = useContext(LitCtx), [open, setOpen] = useState(false);
  return (
    <Sect id={id} title="📚 資料來源" sub={`查核日期 ${P_DATE}。內文的 [1][2]… 點了就直接開原文。`}>
      <button className="gobtn" style={{marginTop:0}} aria-expanded={open} onClick={() => setOpen(o => !o)}>{open ? '收起 ▴' : `展開全部 ${lit.length} 筆 ▾`}</button>
      {open && <ol className="lit">{lit.map(l => (
        <li key={l.k}><a href={l.u} target="_blank" rel="noopener noreferrer">{l.t} ↗</a><div>{l.n}</div></li>
      ))}</ol>}
    </Sect>
  );
}
const Guess = () => <span style={{whiteSpace:'nowrap'}}>{'\u2060'}<span className="gs" title="推論或業界常見說法，沒有找到公開數據">△</span></span>;
const GuessNote = () => <div className="pnote"><b>[編號]</b>＝有公開資料，點了開原文。<span className="gs">△</span>＝依原理推論或業界常見說法，沒有找到公開數據，要打樣確認。</div>;
function Tip({c='#0071e3', bg='#eef5fd', children}) {
  return <div style={{background:bg, borderLeft:`4px solid ${c}`, borderRadius:12, padding:'12px 16px', fontSize:15, lineHeight:1.75, margin:'14px 0 0'}}>{children}</div>;
}
function GoBtn({z, id, pid, children}) {
  const go = useContext(NavCtx);
  return <button className="gobtn" onClick={() => go(z, id, pid)}>{children}</button>;
}
// 分子卡片 → 成品的連結
const MADE = { alginate:['boba', '🫧 看成品：爆爆珠 →'], 'alginate-ca':['boba', '🫧 看成品：爆爆珠 →'], kappa:['gummy', '🍬 看成品：植物軟糖 →'], iota:['gummy', '🍬 看成品：植物軟糖 →'], agar:['gummy', '🍬 看成品：植物軟糖 →'] };
function MadeBtn({id}) {
  return MADE[id] ? <div style={{margin:'0 16px 10px'}}><GoBtn z={6} pid={MADE[id][0]}>{MADE[id][1]}</GoBtn></div> : null;
}
function Steps({items}) {
  return (
    <ol className="steps">{items.map(([ic, h, d], i) => (
      <li key={h}><div className="st-n">{i + 1}</div><div className="st-i" aria-hidden="true">{ic}</div><b>{h}</b><div>{d}</div></li>
    ))}</ol>
  );
}

/* ═══════════════════ 爆爆珠 ═══════════════════ */
const BOBA_LIT = [
  { k:'saqib', t:'Saqib M.N. 等 (2022) Carbohydrate Polymers 284:119047', u:'https://doi.org/10.1016/j.carbpol.2021.119047', n:'液態芯海藻酸鈣珠：分子量與 M/G 比對皮厚、爆破力、彈性的影響' },
  { k:'heat', t:'Saqib M.N. 等 (2022) Food Hydrocolloids 131:107777', u:'https://doi.org/10.1016/j.foodhyd.2022.107777', n:'液態芯海藻酸鈣珠加熱 60–121°C：分子量與 M/G 比對爆破力、皮厚的影響' },
  { k:'capsule', t:'美國專利 US 8,980,312（無縫海藻酸鈣膠囊）', u:'https://patents.google.com/patent/US8980312B2/en', n:'槽液稠度、分子鏈長短與膠囊破裂強度（魚油膠囊）' },
  { k:'mix', t:'美國專利 US 7,972,620', u:'https://patents.google.com/patent/US7972620B2/en', n:'低、高分子量海藻酸鈉混用的比例與效果' },
  { k:'cn', t:'中國專利 CN114794097A', u:'https://patents.google.com/patent/CN114794097A/zh', n:'爆珠（非食品用途）：中黏度 150–400 mPa·s 與濃度的影響' },
  { k:'grade', t:'美國專利 US 12,048,320', u:'https://patents.google.com/patent/US12048320B2/en', n:'低、中、高黏度的分級方式（1%、20°C）' },
  { k:'core', t:'美國專利 US 10,413,515', u:'https://patents.google.com/patent/US10413515B2/en', n:'低黏度可提高海藻酸鈉含量；高黏度可提高膠囊強度' },
  { k:'jeong', t:'Jeong 等 (2020) Foods 9(2):180', u:'https://doi.org/10.3390/foods9020180', n:'海藻酸鈉黏度與珠子圓度、拖尾（正向滴入乳酸鈣）' },
  { k:'cape', t:'Cape Crystal Brands：海藻酸鈉常見問題', u:'https://www.capecrystalbrands.com/pages/sodium-alginate-faqs', n:'供應商說明：高黏度較難攪散、容易包住氣泡' },
  { k:'kimica', t:'KIMICA 海藻酸鈉產品規格', u:'https://kimica-algin.com/products/NaAlgin/', n:'各規格的黏度範圍（1% 水溶液、20°C）與高 G 型' },
  { k:'berry1', t:'小檗果汁反向晶球化研究（一）', u:'https://www.researchgate.net/publication/305760752', n:'海藻酸鈉濃度與硬度、膜厚、珠子形狀（ResearchGate）' },
  { k:'berry2', t:'小檗果汁反向晶球化研究（二）', u:'https://www.researchgate.net/publication/339577888', n:'同主題的另一篇（ResearchGate）' },
  { k:'bevan', t:'Bevan 等 (2024) Polymers 16(19):2746', u:'https://doi.org/10.3390/polym16192746', n:'冷凍反向晶球化：三仙膠、洋菜對皮的影響' },
  { k:'dundar', t:'Dundar 等 (2022) Foods 11(23):3785', u:'https://doi.org/10.3390/foods11233785', n:'明膠＋海藻酸鈉的 boba 珠：配方、質地與結構' },
  { k:'foodind', t:'食品工業 (2024) 45(10) 口氣清新爆珠', u:'https://scholar.google.com/scholar?q=' + encodeURIComponent('食品工業 2024 45(10) 爆珠 反向成球 二次成膜 海藻酸鈉'), n:'反向成球＋二次成膜的最佳條件（連到搜尋頁）' },
  { k:'double', t:'美國專利 US 11,406,124（奶茶雙層爆珠）', u:'https://patents.google.com/patent/US11406124B2/en', n:'內外層的膠體組合、海藻酸鈉黏度、殺菌後破損率' },
  { k:'shack', t:'Boba Shack（英國）成分標示', u:'https://bobashack.co.uk/menu/view-details', n:'爆爆珠各口味成分' },
  { k:'lunar', t:'Lunar Lifts（美國）成分標示', u:'https://lunarliftsnutrition.com/products/honey-popping-boba-6-pack-copy', n:'荔枝口味爆爆珠成分' },
  { k:'gozo', t:'Gozo Bubble Tea（希臘）成分標示', u:'https://www.gozobubbletea.com/product-page/popping-boba-strawberry-3-4kg', n:'草莓口味爆爆珠成分' },
  { k:'bauble', t:'Bauble Boba 成分標示', u:'https://baubleboba.com/pages/ingredients-nutrition-facts', n:'含多種果凍膠的配方' },
];
function BobaMakeDia() {
  const t = useTime(), c = (t + 6) % 11, q = smooth((c - 1.3)/4), g = smooth(c/1.1), y = mix(80, 118, g), z = mix(.5, 1, g);
  const op = c > 10.4 ? (11 - c)/.6 : Math.min(1, c/.3);
  const ring = (n, r, ph) => Array.from({length:n}, (_, i) => [r*Math.cos(i*2*Math.PI/n + ph), r*Math.sin(i*2*Math.PI/n + ph)]);
  const wave = (x0, x1, y0, s) => 'M' + Array.from({length:19}, (_, i) => `${x0 + (x1 - x0)*i/18} ${y0 + 3*Math.sin(i*1.1 + s + t)}`).join(' L');
  const Ca = ({x, y}) => <g><circle cx={x} cy={y} r="6.5" fill={C.ca} stroke="#fff" strokeWidth="1.4"/><text x={x} y={y + 2.6} fontSize="7" textAnchor="middle" fontWeight="800" fill="#5a4200">Ca</text></g>;
  const outer = ring(8, mix(51, 24, q), .4 + t*.12).map(([a, b], i) => <Ca key={i} x={80 + a} y={118 + b}/>);
  return (
    <FitSVG h={222} label="正向與反向晶球化的比較動畫">
      <Label x={80} y={20} t="正向：鈣在外面" fs={14} c={C.ink} w={800}/><Label x={240} y={20} t="反向：鈣在裡面" fs={14} c={C.ink} w={800}/>
      <Label x={80} y={36} t="果汁＋海藻酸鈉，滴進鈣水" fs={11}/><Label x={240} y={36} t="果汁＋鈣，滴進海藻酸鈉水" fs={11}/>
      <rect x={6} y={62} width={148} height={116} rx="14" fill="#fff6cc"/><rect x={166} y={62} width={148} height={116} rx="14" fill="#e4f1dc"/>
      {[[172, 200, 84], [280, 308, 84], [172, 196, 120], [284, 308, 120], [172, 202, 156], [278, 308, 156]].map(([a, b, h], i) => <path key={i} d={wave(a, b, h, i)} fill="none" stroke="#5f9a52" strokeWidth="2.6" strokeLinecap="round" opacity=".75"/>)}
      <g opacity={op}>
        {g < 1 && outer}
        <circle cx={80} cy={y} r={36*z} fill={C.alginate}/><circle cx={80} cy={y} r={q > .96 ? 0 : 36*z*(1 - q)} fill={JUICE}/>
        <circle cx={240} cy={y} r={26*z + 10*q} fill={C.alginate}/><circle cx={240} cy={y} r={26*z} fill={JUICE}/>
        {q > .96 && <Mini x={80} y={y} s={1.2}/>}{q > .3 && <Mini x={240} y={y} s={1.2}/>}
        {g === 1 && outer}
        {ring(6, mix(17*z, 31, q), t*.12).map(([a, b], i) => <Ca key={i} x={240 + a} y={y + b}/>)}
      </g>
      <Label x={80} y={196} t="鈣一直往內走，久了變實心" fs={12} c="#b45309" w={800}/><Label x={240} y={196} t="皮往外長，芯保持液體" fs={12} c="#1e6f43" w={800}/>
      <Label x={160} y={215} t="綠色＝已凝固　橘色＝果汁　黃球＝鈣" fs={11}/>
    </FitSVG>
  );
}
const GRADES = [['IL-2', 20, 50, 'low'], ['IL-6', 40, 80, 'low'], ['I-1', 100, 200, 'mid'], ['I-3', 300, 400, 'mid'], ['I-5', 500, 600, 'high'], ['I-8', 800, 900, 'high']];
const VN = { low:'低黏度', mid:'中黏度', high:'高黏度' };
function ViscRange() {
  const X = v => 44 + v*.24;
  return (
    <div>
      <div className="lgd">{Object.keys(VN).map(k => <span key={k}><i style={{background:VC[k]}}/>{VN[k]}</span>)}</div>
      <FitSVG h={176} label="KIMICA 六種海藻酸鈉規格的黏度範圍，1% 水溶液，20 度，單位 mPa·s">
        <rect x={X(30)} y={6} width={X(100) - X(30)} height={146} rx="3" fill="#d9eafd"><title>膠囊專利建議的膠液稠度：30–100 mPa·s</title></rect>
        {[0, 300, 600, 900].map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={10} y2={152} stroke="#e5e5ea" strokeWidth="1"/><text x={X(v)} y={167} fontSize="11" textAnchor="middle" fill={C.sub}>{v}</text></g>)}
        {GRADES.map(([n, a, b, k], i) => {
          const y = 14 + i*23;
          return (
            <g key={n}><title>{`${n}：${a}–${b} mPa·s（${VN[k]}）`}</title>
              <rect x={0} y={y - 2} width={320} height={22} fill="transparent"/>
              <text x={38} y={y + 13} fontSize="12.5" fontWeight="700" textAnchor="end" fill={C.ink}>{n}</text>
              <rect x={X(a)} y={y + 1} width={X(b) - X(a)} height={16} rx="4" fill={VC[k]}/>
              <text x={b > 700 ? X(a) - 6 : X(b) + 6} y={y + 13} fontSize="12" textAnchor={b > 700 ? 'end' : 'start'} fill={C.ink}>{a}–{b}</text>
            </g>
          );
        })}
      </FitSVG>
    </div>
  );
}
const PRESS = [
  { k:'low',  a:'皮厚、軟',   e:'小', x:54,  th:10,  bp:.28, d:[[-18, 26], [16, 22]] },
  { k:'mid',  a:'介於中間',   e:'中', x:160, th:6,   bp:.55, d:[[-26, 40], [24, 44], [-6, 34]] },
  { k:'high', a:'皮薄、有彈性', e:'大', x:266, th:2.8, bp:.86, d:[[-36, 46], [34, 50], [-20, 58], [18, 55], [2, 60]] },
];
function BobaPress() {
  const t = useTime(), c = t % 10, R = 32, F = 146, back = c > 9.3;
  const p = back ? 0 : Math.max(0, Math.min(1, (c - 1.2)/5));
  const op = back ? smooth((c - 9.3)/.7) : c > 8.6 ? 1 - smooth((c - 8.6)/.7) : 1;
  return (
    <FitSVG h={216} label="低、中、高黏度海藻酸鈉做的爆珠，同時往下壓：低黏度最先破，高黏度最後破">
      {PRESS.map(b => {
        const broke = p >= b.bp, e = Math.min(p, b.bp)*.5, tb = broke ? c - 1.2 - b.bp*5 : 0, f = smooth(tb/.45);
        const rx = R*(1 + e*.55), ry = R*(1 - e), top = F - 2*R*(1 - p*.5), col = VC[b.k];
        return (
          <g key={b.k}>
            <Label x={b.x} y={21} t={VN[b.k]} fs={15} c={C.ink} w={800}/><Label x={b.x} y={38} t={b.a} fs={12}/>
            <line x1={b.x - 48} x2={b.x + 48} y1={F + 1} y2={F + 1} stroke="#d2d2d7" strokeWidth="2" strokeLinecap="round"/>
            <g opacity={op}>
              {!broke ? <g>
                <ellipse cx={b.x} cy={F - ry} rx={rx} ry={ry} fill={col}/><ellipse cx={b.x} cy={F - ry} rx={rx - b.th} ry={ry - b.th} fill={JUICE}/>
                <ellipse cx={b.x - rx*.4} cy={F - ry*1.45} rx="5" ry="3" fill="#fff" opacity=".6"/><Mini x={b.x} y={F - ry} s={1.15}/>
              </g> : <g>
                <ellipse cx={b.x} cy={F - 4} rx={mix(rx, 46, f)} ry={mix(ry*.5, 5, f)} fill={JUICE}/>
                {b.k === 'low' && [[-30, 9, 20], [-17, 5, 70], [-5, 9, 10], [8, 6, 45], [20, 9, 80], [32, 5, 30]].map(([dx, dy, r], i) =>
                  <rect key={i} x={-6} y={-4.5} width={12} height={9} rx="3" fill={col} transform={`translate(${b.x + dx*f},${F - 4 - dy*(1 - f*.5)}) rotate(${r})`}/>)}
                {b.k === 'mid' && [-1, 1].map(s => <path key={s} d="M0 0 A19 19 0 0 1 19 -19" fill="none" stroke={col} strokeWidth="6" strokeLinecap="round" transform={`translate(${b.x + s*mix(20, 38, f)},${F - 5}) scale(${s*-1},1)`}/>)}
                {b.k === 'high' && <path d={'M' + Array.from({length:21}, (_, i) => `${b.x - 40 + i*4} ${F - 5 - mix(26, 7, f)*Math.abs(Math.sin(i*.55 + 1))*Math.sin(Math.PI*i/20)}`).join(' L')} fill="none" stroke={col} strokeWidth="3" strokeLinejoin="round" strokeLinecap="round"/>}
                {b.d.map(([vx, vy], i) => { const dy = 18 + vy*tb - 62*tb*tb; return dy > 0 ? <Drop key={i} x={b.x + vx*tb} y={F - dy} r={3.6} c="#F29A1F"/> : null; })}
              </g>}
              <rect x={b.x - 42} y={top - 9} width={84} height={8} rx="4" fill="#aeb4c0"/>
              <rect x={b.x - 38} y={164} width={76} height={9} rx="4.5" fill="#e9ebef"/>
              <rect x={b.x - 38} y={164} width={76*Math.min(p, b.bp)} height={9} rx="4.5" fill={col}/>
              {broke && <Label x={b.x} y={188} t="破了" fs={12} c={C.ink} w={800}/>}
            </g>
            <line x1={b.x - 38 + 76*b.bp} x2={b.x - 38 + 76*b.bp} y1={160} y2={177} stroke={C.ink} strokeWidth="1.6"/>
            <Label x={b.x} y={206} t={`咬破的力：${b.e}`} fs={12} c={C.ink} w={700}/>
          </g>
        );
      })}
    </FitSVG>
  );
}
// 蹺蹺板：皮的強度與好操作互相拉扯
function TradeWedge() {
  return (
    <FitSVG h={148} max={520} label="黏度越高，皮越強、越有彈性、越耐加熱；黏度越低，越好攪拌、越不會拖尾">
      {[['低', 54, 'low'], ['中', 160, 'mid'], ['高', 266, 'high']].map(([n, x, k]) => <g key={n}><circle cx={x} cy={21} r="14" fill={VC[k]}/><text x={x} y={26.5} fontSize="15" fontWeight="800" textAnchor="middle" fill={k === 'low' ? C.ink : '#fff'}>{n}</text></g>)}
      <path d="M16 78 L304 44 V78 Z" fill="#bfe0b4" stroke="#bfe0b4" strokeWidth="6" strokeLinejoin="round"/>
      <path d="M16 92 H304 L16 126 Z" fill="#ffdca8" stroke="#ffdca8" strokeWidth="6" strokeLinejoin="round"/>
      <Label x={300} y={74} t="皮強、有彈性、耐加熱" fs={13} c="#1d6236" w={800} a="end"/>
      <Label x={20} y={107} t="好攪拌、少拖尾、少氣泡" fs={13} c="#8a4b00" w={800} a="start"/>
      <Label x={304} y={141} t="示意：越粗代表越有優勢" fs={11} a="end"/>
    </FitSVG>
  );
}
const VISC_PC = [ // 每條：[文字, 文獻]；沒有文獻的會自動標 △
  { k:'low', spec:'IL-2、IL-6｜1% 為 20–80 mPa·s',
    pro:[['膠液稀，好攪拌、好輸送。1% 時大致就在膠囊專利建議的 30–100 mPa·s', 'kimica capsule'], ['成膜速度較理想', 'mix'], ['可以放進更多海藻酸鈉，不會一下就太稠', 'core'], ['皮軟，適合一抿就破的口感', '']],
    con:[['皮含水多、強度弱、容易碎', 'saqib'], ['加熱後縮得最多：低分子量那組，皮厚最多少了 63.4%', 'heat'], ['加濃也不一定補得回來。魚油膠囊專利中，鏈較短的用到 5%，破裂強度只有 406 g，乾燥時約 42% 破掉；鏈較長的只用 3.5%，強度 1,914 g，沒有破（兩組都比 IL-2 稀，只看趨勢）', 'capsule'], ['正向做法時，太稀的膠滴碰到液面會變形', 'jeong'], ['用量要增加，成本和台灣 10 g/kg 上限要一起算', '']],
    fit:'要軟皮、現做現吃、產線怕膠液太稠' },
  { k:'mid', spec:'I-1、I-3｜1% 為 100–400 mPa·s',
    pro:[['皮的強度和好操作之間比較平衡', ''], ['一件爆珠專利（非食品用途）認為 150–400 mPa·s 效果最好', 'cn'], ['有高 G 型可選（I-1G、I-3G）：黏度一樣，凝膠更硬', 'kimica'], ['濃度往上、往下都還有調整空間', '']],
    con:[['皮的強度、彈性不如高黏度，膠液也沒有低黏度好操作', ''], ['濃度太高時，珠子一樣會變形、拖尾', 'cn jeong'], ['「中黏度」各家定義不同，有的指 150–400，有的指 201–700 mPa·s，換供應商要重新核對', 'cn grade']],
    fit:'第一次打樣、一般爆爆珠' },
  { k:'high', spec:'I-5、I-8｜1% 為 500–900 mPa·s',
    pro:[['皮薄、緊實、有彈性，較難咬破', 'saqib'], ['比較耐加熱：分子量高、高 G 的珠子，高溫處理後咬破的力最多提高約 50%', 'heat'], ['少量就夠稠', 'kimica'], ['奶茶雙層爆珠專利中，要最強的內層就選 600–800 mPa·s', 'double']],
    con:[['膠液太稠，濃度要壓低。膠囊專利指出 106 mPa·s 對量產就太稠，而高黏度 1% 就有 500–900', 'kimica capsule'], ['珠子容易拖尾，像蝌蚪或水滴', 'berry1 berry2 jeong'], ['較難攪散，容易包住氣泡', 'cape'], ['皮有彈性，咬破後口中較容易留下皮', '']],
    fit:'要加熱殺菌、耐搖晃、長途運送' },
];
function ViscCards() {
  return (
    <div className="pc">{VISC_PC.map(v => (
      <div key={v.k} style={{borderColor:VC[v.k]}}>
        <div className="pc-h" style={{background:VC[v.k], color:v.k === 'low' ? C.ink : '#fff'}}><b>{VN[v.k]}</b><span>{v.spec}</span></div>
        {[['👍 優點', v.pro, 'pro'], ['⚠️ 缺點', v.con, 'con']].map(([h, list, cl]) => (
          <div key={cl} className={'pc-' + cl}><b>{h}</b><ul>{list.map(([t, k]) => <li key={t}>{t}{k ? <Cite k={k}/> : <Guess/>}</li>)}</ul></div>
        ))}
        <div className="pc-f"><b>適合</b>{v.fit}<Guess/></div>
      </div>
    ))}</div>
  );
}
function BeadCut({kind}) {
  const g = '#4a9a55';
  const el = {
    std: <g><circle cx="32" cy="32" r="25" fill={g}/><circle cx="32" cy="32" r="21.5" fill={JUICE}/><Mini x={32} y={31} s={1.2}/></g>,
    multi: <g><circle cx="32" cy="32" r="25" fill={g}/><circle cx="32" cy="32" r="20" fill={JUICE}/>
      {[20, 27, 44].map(y => <path key={y} d={`M18 ${y} q4 -4 8 0 t8 0 t8 0`} fill="none" stroke="#fff" strokeWidth="1.8" opacity=".75" strokeLinecap="round"/>)}<Mini x={32} y={34} s={1.1}/></g>,
    gel: <g><circle cx="32" cy="32" r="25" fill="#F4A6B8"/>{[[14, 26, 50, 20], [12, 38, 52, 44], [22, 11, 26, 54], [42, 11, 38, 54]].map((a, i) => <line key={i} x1={a[0]} y1={a[1]} x2={a[2]} y2={a[3]} stroke="#fff" strokeWidth="1.8" opacity=".6"/>)}<Mini x={32} y={31} s={1.2}/></g>,
    mix: <g><circle cx="32" cy="32" r="25" fill="#BFE3F1"/>{[[20, 20], [44, 22], [18, 42], [46, 42], [32, 14], [32, 50]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="3.4" fill={['#7EC8E3', '#F5E6C8', '#8DBF7A', '#FFC2D1', '#F4A235', '#C9A6E0'][i]}/>)}<Mini x={32} y={31} s={1.2}/></g>,
    double: <g><circle cx="32" cy="32" r="27" fill="#1d6236"/><circle cx="32" cy="32" r="23.5" fill="#FFE0A6"/><circle cx="32" cy="32" r="18" fill="#8cc47c"/><circle cx="32" cy="32" r="14.5" fill={JUICE}/><Mini x={32} y={31} s={.95}/></g>,
    crystal: <g><circle cx="32" cy="32" r="25" fill="#EAF6F4" stroke="#A7E0D6" strokeWidth="2.4"/><ellipse cx="23" cy="21" rx="6" ry="3.6" fill="#fff"/><Mini x={32} y={33} s={1.2}/></g>,
  }[kind];
  return <svg viewBox="0 0 64 64" width="64" height="64" aria-hidden="true" style={{flex:'none'}}>{el}</svg>;
}
const LABELS = [ // [膠體, 作用, Boba Shack, Lunar Lifts, Gozo, Bauble Boba]
  ['海藻酸鈉', '做成皮', 1, 1, 1, 1], ['乳酸鈣', '讓皮凝固', 1, 1, 1, 1], ['三仙膠', '讓果汁變稠', 1, 1, 1, 1],
  ['修飾澱粉', '讓果汁變稠', 1, 1, 1, 0], ['刺槐豆膠', '增稠、保水', 0, 1, 1, 1], ['CMC', '增稠、穩定', 0, 1, 1, 0],
  ['瓜爾膠', '增稠', 0, 0, 0, 1], ['鹿角菜膠、蒟蒻、結蘭膠', '果凍口感', 0, 0, 0, 1], ['明膠', '整顆有嚼勁', 0, 0, 0, 0],
];
const TYPES = [ // [圖, 名稱, 用料, 說明, 文獻, 依據]
  ['std', '標準爆漿', '海藻酸鈉＋鈣做皮；果汁加三仙膠、修飾澱粉', '皮薄，一咬就流出果汁。4 個品牌的標示都有海藻酸鈉、乳酸鈣和三仙膠。', 'shack lunar gozo bauble', '市售標示'],
  ['multi', '多膠加強', '再加刺槐豆膠、CMC', '果汁更稠，比較好成圓球、不易漏。實驗中，海藻酸鈣膜加入三仙膠後，拉伸強度由 0.120 升到 0.243 MPa，伸長率由 58.9% 降到 36.0%：膜更強，但比較拉不長。', 'lunar gozo bevan', '市售標示'],
  ['gel', '明膠複合', '果汁 70 mL＋明膠 10 g，混入水 30 mL＋海藻酸鈉 1.5 g', '剖面是整塊凝膠，咬起來有嚼勁（彈性 0.98，1 為完全回彈），不會爆漿。明膠再增加，結構會變鬆、容易滲漏。含明膠就不是素食；上面 4 個品牌都沒有列。', 'dundar', '研究配方'],
  ['mix', '果凍混合', '鹿角菜膠、蒟蒻、結蘭膠、刺槐豆膠，配鉀鹽和鈣鹽', '標示同時有氯化鉀和鈣鹽，推測口感偏軟果凍。', 'bauble', '市售標示'],
  ['double', '雙層爆珠', '內層皮：海藻酸鈉（600–800 mPa·s）＋果膠；外層皮：海藻酸鈉（400–600 mPa·s）＋結蘭膠', '為奶茶設計，茶和奶分兩層放。對照組內層只用果膠、不加海藻酸鈉，殺菌後約 95% 破損，看得出海藻酸鈉是撐住皮的關鍵。', 'double', '專利'],
  ['crystal', '寒天晶球', '洋菜、蒟蒻等', '實心、脆彈，沒有果汁芯，所以不會爆漿。常和爆爆珠搞混。', '', '另一種產品'],
];
function BobaPanel() {
  const VCOLS = [{t:'低黏度', c:VC.low}, {t:'中黏度', c:VC.mid, tc:'#fff'}, {t:'高黏度', c:VC.high, tc:'#fff'}];
  return (
    <LitCtx.Provider value={BOBA_LIT}>
      <Sect id="p-boba-ans" title="🫧 爆爆珠：先看結論">
        <div className="ans">
          <div><b>皮＝海藻酸鈉＋鈣</b>查了 4 個海外品牌的成分標示，全部都用這一組，沒有一個列出明膠。</div>
          <div><b>黏度越高，皮越強，但越難操作</b>黏度高代表分子鏈長：皮薄、有彈性、要用力才咬破<Cite k="saqib"/>，但膠液稠、珠子易拖尾<Cite k="berry1 berry2"/>。黏度低剛好相反。</div>
          <div><b>加明膠會變成另一種珠子</b>整顆凝固、有嚼勁，和一咬就流出果汁的爆爆珠不同，也不再是素食。<Cite k="dundar"/></div>
        </div>
      </Sect>

      <Sect id="p-boba-make" title="怎麼做的？看鈣放在哪一邊" sub="海藻酸鈉一碰到鈣就凝固。鈣從哪邊來，決定芯會不會一直是液體。">
        <BobaMakeDia/>
        <Tip>4 個品牌中有 3 個把乳酸鈣標在海藻酸鈉前面。標示依用量由多到少排，所以推測鈣放在果汁裡，也就是<b>反向做法</b>。<Guess/></Tip>
      </Sect>

      <Sect id="p-boba-visc" title="低、中、高黏度，皮差在哪？" sub="示意動畫：同時往下壓，看誰先破。皮厚和力道是相對比較，不是量測值。">
        <BobaPress/>
        <CmpTable cols={VCOLS} rows={[
          ['分子鏈', '短', '中', '長'],
          ['皮', <>較厚、含水多<Cite k="saqib"/></>, <>介於中間<Guess/></>, <>較薄、緊實<Cite k="saqib"/></>],
          ['咬下去', <>軟、容易碎<Cite k="saqib"/></>, <>介於中間<Guess/></>, <>有彈性，較難咬破<Cite k="saqib"/></>],
        ]}/>
        <GuessNote/>
        <h3>差多少？同一篇研究裡的兩個極端<Cite k="saqib"/></h3>
        <div className="duo">
          <div><div className="big">0.78 mm</div><div className="bar" style={{width:'100%', background:VC.low}}/>分子量最低、M/G 也最低的那支：皮最厚</div>
          <div><div className="big">0.11 mm</div><div className="bar" style={{width:'14%', background:VC.high}}/>分子量最高、M/G 也最高的那支：皮最薄，約前者的 1/7</div>
        </div>
        <div className="pnote">兩支的鈣濃度與浸泡時間相同。M/G 也不同，所以這 7 倍的差距不能全部算在黏度上。</div>

      </Sect>

      <Sect id="p-boba-pros" title="低、中、高黏度的優點和缺點" sub="沒有一支全贏：黏度越高皮越強，黏度越低越好操作。">
        <TradeWedge/>
        <ViscCards/>
        <GuessNote/>
        <div className="pnote">中黏度做爆爆珠的公開比較數據最少，打樣時請優先確認。</div>
        <h3>不一定只能選一支</h3>
        <div className="duo">
          <div style={{background:'#eef7ea'}}><b>低黏度＋高黏度混用</b>多放高黏度，皮更有彈性；多放低黏度，膠液較稀、成膜速度較理想。專利建議的重量比是低：高＝1–16：1<Cite k="mix"/>。專利用的是 3–4 萬和 15–50 萬道爾頓，和 KIMICA 規格不能直接對應，比例要重新試。</div>
          <div style={{background:'#eef7ea'}}><b>低、中黏度的高 G 型</b>膠液不會更稠，凝膠卻更硬。KIMICA 公開的有 IL-6G、I-1G、I-3G<Cite k="kimica"/></div>
        </div>
        <Tip><b>要加熱殺菌的話：</b>研究中，100°C 以內珠子保持圓形、強度提高；超過 100°C 會變形。高 G 型比較適合加熱。<Cite k="heat"/></Tip>
      </Sect>

      <Sect id="p-boba-spec" title="黏度規格怎麼看？" sub={<>以日本 KIMICA 公開規格為例：1% 水溶液、20°C，單位 mPa·s（數字越大越稠）<Cite k="kimica"/></>}>
        <ViscRange/>
        <div className="pnote" style={{fontSize:14}}>藍色區是膠囊專利建議的膠液稠度 30–100 mPa·s<Cite k="capsule"/>。1% 時，低黏度大致在範圍內，中、高黏度要降低濃度。</div>
        <Tip c="#b45309" bg="#fff6e9"><b>低、中、高沒有統一標準。</b>這裡的分界是本站為了說明而畫的。有專利把 200 以下算低、201–700 算中、超過 700 算高<Cite k="grade"/>。下單和比較時，請看 mPa·s 數字，不要只看「中黏度」三個字。</Tip>
        <h3>想讓皮更結實，有兩條路，結果不一樣</h3>
        <div className="duo">
          <div style={{background:'#eef7ea'}}><b>換高黏度規格，濃度不變</b>分子鏈變長 → 皮變薄、變有彈性<Cite k="saqib"/></div>
          <div style={{background:'#fdf3e2'}}><b>同一支，濃度加高</b>皮變厚、變硬。小檗果汁研究中，海藻酸鈉濃度提高後，硬度由 67.2 g 升到 207 g<Cite k="berry1 berry2"/></div>
        </div>
        <Tip c="#b45309" bg="#fff6e9"><b>黏度一樣，皮不一定一樣。</b>KIMICA 的 I-1 和 I-1G 都標 100–200 mPa·s，但 I-1G 是高 G 型，凝膠更硬<Cite k="kimica"/>。選規格要問兩件事：<b>黏度</b>和 <b>M/G 比</b>。<GoBtn z={0} id="gum-alginate">看海藻酸鈉的 M 和 G →</GoBtn></Tip>
      </Sect>

      <Sect id="p-boba-market" title="市售爆爆珠，還加了哪些膠？" sub="4 個海外品牌的成分標示對照（✓＝有列出）。台灣品牌還沒逐一查。">
        <div className="cmp-wrap">
          <table className="cmp mtx">
            <thead><tr><th>原料</th>{[['Boba Shack', 'shack'], ['Lunar Lifts', 'lunar'], ['Gozo', 'gozo'], ['Bauble Boba', 'bauble']].map(([n, k]) => <th key={n} scope="col">{n}</th>)}</tr></thead>
            <tbody>{LABELS.map(r => <tr key={r[0]} className={r[0] === '明膠' ? 'hl' : ''}><th scope="row">{r[0]}<small>{r[1]}</small></th>
              {r.slice(2).map((v, j) => <td key={j}>{v ? <span className="yes">✓</span> : <span className="no">—</span>}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="pnote">標示原文：Boba Shack（英國）<Cite k="shack"/>、Lunar Lifts（美國）<Cite k="lunar"/>、Gozo（希臘）<Cite k="gozo"/>、Bauble Boba<Cite k="bauble"/></div>
        <h3>六種做法，口感各不相同</h3>
        <div className="types">{TYPES.map(([k, n, f, d, c, src]) => (
          <div key={k}><BeadCut kind={k}/><div><b>{n}</b><span className="src">{src}</span><div className="fm">{f}</div><div>{d}{c && <Cite k={c}/>}</div></div></div>
        ))}</div>
      </Sect>

      <Sect id="p-boba-trial" title="試作起點與常見狀況">
        <h3 style={{marginTop:0}}>三個公開配方的條件</h3>
        <CmpTable cols={[{t:'反向＋二次成膜', c:'#8cc47c'}, {t:'冷凍反向', c:'#9FD3FF'}, {t:'明膠複合', c:'#F4A6B8'}]} rows={[
          ['海藻酸鈉', '1.4%', '0.6%', '1.5 g 溶在 30 mL 水'],
          ['鈣', '芯：乳酸鈣 5%；固化液：乳酸鈣 1%', '芯：乳酸鈣 0.6%', '10% 氯化鈣液'],
          ['成形', '芯液滴進海藻酸鈉水', '芯先冷凍，再放進海藻酸鈉水', '40°C 混合，滴進 −9°C 玉米油，再泡鈣水'],
          ['時間', '成膜 30 秒，固化 15 分鐘', '見原文', '泡鈣水 2 分鐘'],
          ['其他膠', '見原文', '三仙膠 0–0.14%、洋菜 0–0.2%', '明膠 10 g（溶在 70 mL 果汁）'],
          ['成品', '口氣清新爆珠，每顆 100 µL', '液態芯晶球', '有嚼勁的實心珠'],
          ['來源', <Cite k="foodind"/>, <Cite k="bevan"/>, <Cite k="dundar"/>],
        ]}/>
        <h3>怎麼比三種黏度才公平？</h3>
        <div className="duo">
          <div><b>第 1 輪：濃度一樣</b>只換低、中、高黏度，其他全部固定。看的是<b>分子鏈長短</b>的影響。</div>
          <div><b>第 2 輪：稠度一樣</b>低黏度加濃、高黏度減量，調到一樣稠再比。看的是<b>上生產線</b>會怎樣。稠度可以先抓 30–100 mPa·s<Cite k="capsule"/>。</div>
        </div>
        <div className="pnote" style={{fontSize:14}}>每組都量四件事：皮厚、咬破的力（質構儀）、加熱後縮多少、放 7 天與 30 天漏多少。</div>
        <h3>遇到狀況，先查這裡</h3>
        <div className="qa">
          {[['珠子拖尾，像蝌蚪', '海藻酸鈉水太稠。先降濃度，再考慮換低一級黏度', 'berry1 berry2'], ['皮太厚、咬不破', '先縮短浸泡時間，再降海藻酸鈉濃度', ''], ['放久變實心', '確認是不是正向做法；改成反向，或把表面的鈣洗乾淨', ''], ['一碰就破、會漏', '換高一級黏度或高 G 型；出槽後再泡一次鈣水（二次成膜）', 'foodind'], ['果汁流動太快、球不圓', '芯加少量三仙膠增稠；研究用到 0.14%', 'bevan']].map(([a, b, k]) => <div key={a}><b>{a}</b><span>{b}{k ? <Cite k={k}/> : <Guess/>}</span></div>)}
        </div>
        <Tip c="#c62828" bg="#fdeeee">⚖️ 海藻酸鈉在台灣的用量上限是 <b>10 g/kg</b>。<GoBtn z={5}>看法規分頁 →</GoBtn></Tip>
      </Sect>
      <LitList id="p-boba-lit"/>
    </LitCtx.Provider>
  );
}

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
        <div className="hero">常見做法是 <b>κ＋ι 一起用</b>。<br/>想要像明膠那樣 Q 彈，關鍵在 <b>ι</b>。</div>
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

      <Sect id="p-gummy-temp" title="糖一多，鹿角菜膠會提早凝固" sub="這是軟糖和果凍最大的差別之一。看溫度往下掉時，誰先凝固。">
        <HopperDia/>
        <Tip>水多時，鹿角菜膠約 40–50°C 才凝固；糖漿很濃時，最高可拉到約 100°C<Cite k="tanis"/>。另一件專利中，只用 κ 的料在固形物 44% 時，約 71°C 就變硬<Cite k="film"/>。鉀、鈣越多，凝固溫度也越高<Cite k="fmc"/>。</Tip>
      </Sect>

      <Sect id="p-gummy-jelly" title="果凍用和軟糖用的鹿角菜膠，差在哪？">
        <CmpTable cols={[{t:'果凍用', c:'#9BD3EA'}, {t:'軟糖用', c:'#F4A6B8'}]} rows={[
          ['型號', <>κ＋刺槐豆膠或蒟蒻<Cite k="fmc"/></>, <>κ＋ι 複配<Cite k="tanis"/>，或軟糖專用等級<Guess/></>],
          ['糖的濃度', <>低，常見約 15–25 °Brix<Guess/></>, <>很高；100°C 澆注時，固形物最高約 76%<Cite k="tanis"/></>],
          ['用量', <>約 0.5–1%<Guess/></>, <>約 1.5–2.5%<Cite k="tanis"/></>],
          ['凝固溫度', <>約 40–50°C<Cite k="tanis"/></>, <>最高約 100°C<Cite k="tanis"/></>],
          ['鉀、鈣', <>常先混好氯化鉀，讓凝膠變強<Guess/></>, <>少放，熬煮後才加<Cite k="tanis fmc"/></>],
          ['溶解', '水多，好溶', <>先在水裡溶開，再加糖<Cite k="fmc"/></>],
          ['加酸', <>降溫後加，馬上灌裝<Guess/></>, <>最後才加，搭配緩衝鹽<Cite k="tanis fmc"/>。在料斗停越久，越要耐酸熱<Guess/></>],
          ['要的口感', '彈脆、滑、不出水', '有嚼勁、不脆、不黏牙'],
        ]}/>
        <GuessNote/>
        <Tip c="#b45309" bg="#fff6e9">拿果凍等級去做軟糖，要留意三件事：<b>太早變稠、口感偏脆、放久出水</b>。</Tip>
      </Sect>

      <Sect id="p-gummy-make" title="製程順序與試作">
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
        <h3>第一輪打樣建議</h3>
        <div style={{fontSize:15, lineHeight:1.8}}>總膠量先固定 2%（在 1.5–2.5% 的中間），只改比例，做五組：κ：ι＝10：0、7：3、5：5、3：7、0：10，再放一組明膠軟糖當對照。每組量四件事：開始變稠的溫度、質構儀的硬度與彈性、放 30 天的出水量、成品 pH。明膠軟糖的彈性和內聚性大約都在 80–90%<Cite k="nu"/>，可以當作目標。比例是建議的起點，不是文獻配方。</div>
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

/* ═══════════════════ 成品清單與外框 ═══════════════════ */
const PRODUCTS = [
  { id:'boba', icon:'🫧', name:'爆爆珠', sub:'低中高黏度、優缺點', c:C.alginate, el:<BobaPanel/>,
    jump:[['p-boba-ans', '先看結論'], ['p-boba-make', '怎麼做的'], ['p-boba-visc', '低中高黏度'], ['p-boba-pros', '優點和缺點'], ['p-boba-spec', '黏度規格'], ['p-boba-market', '市售加了哪些膠'], ['p-boba-trial', '試作與狀況'], ['p-boba-lit', '資料來源']] },
  { id:'gummy', icon:'🍬', name:'植物軟糖', sub:'κ、ι，還是洋菜？', c:GC.iota, el:<GummyPanel/>,
    jump:[['p-gummy-ans', '先看結論'], ['p-gummy-bite', '咬一口比比看'], ['p-gummy-why', '為什麼不同'], ['p-gummy-table', '五種比較'], ['p-gummy-temp', '提早凝固'], ['p-gummy-jelly', '果凍用／軟糖用'], ['p-gummy-make', '製程與試作'], ['p-gummy-id', '怎麼分辨'], ['p-gummy-limit', '規格書'], ['p-gummy-lit', '資料來源']] },
];
function ProductPanel({pid, setPid}) {
  const p = PRODUCTS.find(x => x.id === pid);
  return (
    <div>
      <div className="ptabs">{PRODUCTS.map(x => (
        <button key={x.id} aria-pressed={x.id === pid} className={x.id === pid ? 'on' : ''} style={{'--c':x.c}} onClick={() => setPid(x.id)}>
          <span aria-hidden="true">{x.icon}</span><span><b>{x.name}</b><small>{x.sub}</small></span>
        </button>
      ))}</div>
      <div className="chips">{p.jump.map(([id, n]) => <button key={id} onClick={() => document.getElementById(id).scrollIntoView({behavior:'smooth', block:'start'})}>{n}</button>)}</div>
      {p.el}
    </div>
  );
}
