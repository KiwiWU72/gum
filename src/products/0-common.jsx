/* ═══════════════════════════════════════════════════════════
   成品區：共用元件
   build.js 會依檔名順序，把 src/products/ 裡的檔案接起來，
   插進 app.jsx 的 PRODUCTS 標記處，所以可以直接用 app.jsx 裡的
   C、S、Bead、Chain、Mini、Label、useTime、mix、smooth…
   要新增成品：複製一個成品檔，改內容，最後 PRODUCTS.push({...}) 即可。
   ═══════════════════════════════════════════════════════════ */
const PRODUCTS = [];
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
const BTN = { boba:'🫧 看成品：爆爆珠 →', gummy:'🍬 看成品：植物軟糖 →', jelly:'🍊 看成品：果汁果凍 →', drink:'🧃 看成品：吸的凍飲 →' };
const MADE = { alginate:'boba', 'alginate-ca':'boba', kappa:'gummy', iota:'gummy', agar:'gummy', kgm:'jelly', lbg:'jelly', jelly:'jelly', 'kappa-lbg':'jelly', 'kgm-kappa':'jelly',
  xanthan:'drink', 'ha-gellan':'drink', 'la-gellan':'drink', 'xanthan-lbg':'drink', 'xanthan-kgm':'drink' };
function MadeBtn({id}) {
  return MADE[id] ? <div style={{margin:'0 16px 10px'}}><GoBtn z={6} pid={MADE[id]}>{BTN[MADE[id]]}</GoBtn></div> : null;
}
function Steps({items}) {
  return (
    <ol className="steps">{items.map(([ic, h, d], i) => (
      <li key={h}><div className="st-n">{i + 1}</div><div className="st-i" aria-hidden="true">{ic}</div><b>{h}</b><div>{d}</div></li>
    ))}</ol>
  );
}
const pick = (list, ks) => ks.split(' ').map(k => list.find(l => l.k === k));   // 跨成品共用文獻
const fmtG = v => v >= 10 ? Math.round(v*10)/10 : Math.round(v*100)/100;
// 比例長條＋每支膠的量；amt(v, sum) 回傳要顯示的字
function GumBar({gums, p, amt, tail}) {
  const sum = p.reduce((a, b) => a + b, 0);
  return (
    <div>
      <div className="tr-bar">{p.map((v, i) => v > 0 && <i key={i} style={{flex:v, background:gums[i].c}}/>)}</div>
      <div className="tr-amt">{p.map((v, i) => v > 0 && <span key={i}><i style={{background:gums[i].c}}/>{gums[i].n} <b>{amt(v, sum)}</b></span>)}{tail && <span className="tt">{tail}</span>}</div>
    </div>
  );
}
// 試作比例：選批量（和總膠量），自動換算每支膠要秤幾克。tot 寫在組別裡就用該組自己的總膠量
function TrialBox({gums, groups, totals, def}) {
  const [kg, setKg] = useState(1), [tot, setTot] = useState(def);
  return (
    <div className="trial">
      <div className="tr-ctl">
        <div><b>做多少</b>{[.5, 1, 5].map(v => <button key={v} aria-pressed={kg === v} className={kg === v ? 'on' : ''} onClick={() => setKg(v)}>{v} kg</button>)}</div>
        {totals && <div><b>總膠量</b>{totals.map(v => <button key={v} aria-pressed={tot === v} className={tot === v ? 'on' : ''} onClick={() => setTot(v)}>{v}%</button>)}</div>}
      </div>
      <div className="tr-list">{groups.map(g => {
        const T = g.tot || tot, G = kg*10*T;
        return (
          <div key={g.n} className={g.star ? 'star' : ''}>
            <div className="tr-h"><b>{g.n}</b>{g.star && <span>⭐ {g.star}</span>}</div>
            <GumBar gums={gums} p={g.p} amt={(v, sum) => fmtG(G*v/sum) + ' g'} tail={`合計 ${fmtG(G)} g（${T}%）`}/>
            <div className="tr-d">{g.d}{g.k && <Cite k={g.k}/>}{(!g.k || g.guess) && <Guess/>}</div>
          </div>
        );
      })}</div>
    </div>
  );
}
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
