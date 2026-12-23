const { useState, useEffect, useContext, createContext } = React;
const TimeCtx = createContext(0);
const useTime = () => useContext(TimeCtx);
const anim = (name, dur=6, delay=0) => ({ animation:`${name} ${dur}s ease-in-out ${delay}s infinite`, transformBox:'view-box' });

/* ═══════════════════════════════════════════════════════════
   顏色：每一種「糖」一個顏色（珠子），每一種「取代基」一個小標籤
   ═══════════════════════════════════════════════════════════ */
const S = {
  Glc:   { c:'#FFD66B', n:'葡萄糖 Glc' },
  Man:   { c:'#FFF1C9', n:'甘露糖 Man' },
  Gal:   { c:'#8FD694', n:'半乳糖 Gal' },
  GalS:  { c:'#7EC8E3', n:'半乳糖-4-硫酸 G4S' },
  AnG:   { c:'#B9E4F5', n:'3,6-脫水半乳糖 DA' },
  AnGS:  { c:'#C9A6E0', n:'3,6-脫水半乳糖-2-硫酸 DA2S' },
  GalA:  { c:'#FF9E8A', n:'半乳糖醛酸 GalA' },
  GlcA:  { c:'#F4A235', n:'葡萄糖醛酸 GlcA' },
  Rha:   { c:'#D7B8F3', n:'鼠李糖 Rha' },
  Ara:   { c:'#F3E3B3', n:'阿拉伯糖 Ara' },
  AnL:   { c:'#A7E0D6', n:'3,6-脫水-L-半乳糖（洋菜）' },
  ManA:  { c:'#C5D86D', n:'甘露糖醛酸 M' },
  GulA:  { c:'#5FA777', n:'古羅糖醛酸 G' },
  AA:    { c:'#FFB3C7', n:'胺基酸（蛋白質）' },
};
const C = {
  kgm:'#F5E6C8', kappa:'#7EC8E3', iota:'#C9A6E0', lbg:'#7DBD6A', guar:'#B5D99C',
  xanthan:'#F4A235', cmc:'#A8C4D4', laGellan:'#9FD3FF', haGellan:'#FFC2D1',
  hmPectin:'#FF7E6B', lmPectin:'#FFB085', arabic:'#E8D8B0', gel:'#C9DDF7',
  agar:'#A7E0D6', alginate:'#8DBF7A', pga:'#D5E08A', citrus:'#FFC46B',
  ca:'#FFD700', k:'#C7C7D6', blue:'#0071e3', ink:'#1d1d1f', sub:'#6e6e73', line:'#e5e5ea',
};

/* ═══════════════════ 繪圖小積木 ═══════════════════ */
// 一顆糖 = 一顆有光澤的珠子；head=true 的珠子會有小臉（只是可愛記號，不是真實結構）
function Bead({x, y, r=7, c, face, op=1, k}) {
  return (
    <g opacity={op} key={k}>
      <circle cx={x} cy={y} r={r} fill={c} stroke="#ffffff" strokeWidth="1.6"/>
      <circle cx={x} cy={y} r={r} fill="none" stroke="rgba(0,0,0,.10)" strokeWidth=".8"/>
      <circle cx={x - r*0.35} cy={y - r*0.38} r={r*0.28} fill="#fff" opacity=".6"/>
      {face && <Face x={x} y={y} r={r}/>}
    </g>
  );
}
function Face({x, y, r}) {
  return (
    <g>
      <g style={{transformOrigin:`${x}px ${y}px`, animation:'blink 4s infinite'}}>
        <circle cx={x - r*0.32} cy={y - r*0.02} r={r*0.12} fill="#333"/>
        <circle cx={x + r*0.32} cy={y - r*0.02} r={r*0.12} fill="#333"/>
      </g>
      <path d={`M${x - r*0.22} ${y + r*0.28} Q${x} ${y + r*0.5} ${x + r*0.22} ${y + r*0.28}`}
        stroke="#333" strokeWidth={Math.max(1, r*0.1)} fill="none" strokeLinecap="round"/>
      <circle cx={x - r*0.62} cy={y + r*0.22} r={r*0.15} fill="#ff8fa3" opacity=".55"/>
      <circle cx={x + r*0.62} cy={y + r*0.22} r={r*0.15} fill="#ff8fa3" opacity=".55"/>
    </g>
  );
}
// 取代基小標籤（乙醯基、甲酯、硫酸根…）
function Tag({x, y, t, c='#fff', tc='#333', fs=7}) {
  const w = t.length * fs * 0.62 + 8;
  return (
    <g>
      <rect x={x - w/2} y={y - fs*0.85} width={w} height={fs*1.6} rx={fs*0.8}
        fill={c} stroke="rgba(0,0,0,.15)" strokeWidth=".6"/>
      <text x={x} y={y + fs*0.32} fontSize={fs} textAnchor="middle" fill={tc} fontWeight="700">{t}</text>
    </g>
  );
}
// 離子：發光小球
function Ion({x, y, t, c=C.ca, r=9}) {
  return (
    <g>
      <circle cx={x} cy={y} r={r + 4} fill={c} opacity=".25" style={anim('formMelt', 2.4)}/>
      <circle cx={x} cy={y} r={r} fill={c} stroke="#fff" strokeWidth="1.6"/>
      <text x={x} y={y + 3} fontSize={r*0.85} textAnchor="middle" fontWeight="800" fill="#5a4200">{t}</text>
    </g>
  );
}
function Label({x, y, t, c=C.sub, fs=8.5, a='middle', w=600}) {
  return <text x={x} y={y} fontSize={fs} textAnchor={a} fill={c} fontWeight={w}
    stroke="#fbfbfd" strokeWidth="3" paintOrder="stroke" strokeLinejoin="round">{t}</text>;
}
function Zone({x, y, w, h, c, t, tc}) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="10" fill={c} opacity=".18"
        stroke={c} strokeWidth="1.2" strokeDasharray="4 3"/>
      {t && <text x={x + w/2} y={y + h + 11} fontSize="8" textAnchor="middle" fill={tc || '#555'} fontWeight="700">{t}</text>}
    </g>
  );
}
// 沿著平緩波浪排列的鏈（鏈的「骨架」+ 珠子）
function chainPts(n, x0, dx, y0, amp=4, per=8, ph=0) {
  return Array.from({length:n}, (_, i) => ({ x: x0 + i*dx, y: y0 + amp*Math.sin((i/per)*2*Math.PI + ph) }));
}
function Chain({pts: raw, seq, r=7, faceAt=0, bond='#c7c7cc', wob=1.6}) {
  const t = useTime();
  const pts = raw.map((p, i) => ({ x: p.x, y: p.y + wob*Math.sin(t*2.2 + i*0.7) }));
  return (
    <g>
      <polyline points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none"
        stroke={bond} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
      {pts.map((p, i) => <Bead key={i} x={p.x} y={p.y} r={r} c={S[seq[i % seq.length]].c} face={i === faceAt}/>)}
    </g>
  );
}
// 雙螺旋：兩股相位差 180°，後面那股畫小一點、淡一點，看起來有前後立體感
function helixStrands(x0, x1, y0, amp, per, nPer, phase=0, strands=2) {
  const n = Math.round((x1 - x0) / per * nPer);
  const out = [];
  for (let s = 0; s < strands; s++) {
    const ph = phase + s * (2*Math.PI / strands);
    out.push(Array.from({length:n + 1}, (_, i) => {
      const x = x0 + i * (x1 - x0) / n;
      const t = ((x - x0) / per) * 2*Math.PI + ph;
      return { x, y: y0 + amp*Math.sin(t), z: Math.cos(t), i, s };
    }));
  }
  return out;
}
function Helix({x0, x1, y, amp=14, per=70, nPer=7, seqs, r=6, phase=0, strands=2, deco, faceStrand=0, spin=0.9}) {
  const t = useTime();
  const st = helixStrands(x0, x1, y, amp, per, nPer, phase + t*spin, strands);
  const beads = st.flat().sort((a, b) => a.z - b.z);
  return (
    <g>
      {st.map((pts, s) => (
        <polyline key={s} points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none"
          stroke="#c7c7cc" strokeWidth="2.2" strokeLinecap="round" opacity=".8"/>
      ))}
      {beads.map((p, j) => {
        const seq = seqs[p.s % seqs.length];
        const front = p.z > -0.2;
        return (
          <g key={j}>
            <Bead x={p.x} y={p.y} r={front ? r : r*0.78} op={front ? 1 : 0.55}
              c={S[seq[p.i % seq.length]].c} face={p.s === faceStrand && p.i === 0}/>
            {deco && front && deco(p, seq[p.i % seq.length])}
          </g>
        );
      })}
    </g>
  );
}
const SVGBox = ({vb='0 0 320 120', children, bg='#fbfbfd'}) => (
  <div>
    <div className="swipe"><svg className={vb.startsWith('0 0 440') ? 'dia' : 'art'} viewBox={vb} style={{width:'100%', height:'auto', display:'block'}}>
      <rect x="0" y="0" width={vb.split(' ')[2]} height={vb.split(' ')[3]} rx="14" fill={bg}/>
      {children}
    </svg></div>
    <div className="swipe-hint">← 左右滑動看完整圖 →</div>
  </div>
);

/* ═══════════════════════════════════════════════════════════
   Zone 0：單一膠體的「可愛分子鏈」
   每張圖的寫實程度另在 realism 欄位說明
   ═══════════════════════════════════════════════════════════ */
function ArtKGM() {
  const seq = 'MGMMGMMGMMMGMGMMGMMG'.split('').map(s => s === 'M' ? 'Man' : 'Glc');
  const pts = chainPts(20, 16, 15, 66, 6, 10);
  return (
    <SVGBox>
      <Chain pts={pts} seq={seq} faceAt={0}/>
      {[6, 17].map(i => (
        <g key={i}><line x1={pts[i].x} y1={pts[i].y} x2={pts[i].x} y2={pts[i].y - 18} stroke="#c7c7cc" strokeWidth="1.5"/>
        <Tag x={pts[i].x} y={pts[i].y - 22} t="Ac" c="#FFE9A8"/></g>
      ))}
      <line x1={pts[11].x} y1={pts[11].y} x2={pts[11].x + 8} y2={pts[11].y - 22} stroke="#c7c7cc" strokeWidth="2"/>
      <Bead x={pts[11].x + 8} y={pts[11].y - 22} r={5} c={S.Glc.c}/>
      <Bead x={pts[11].x + 16} y={pts[11].y - 32} r={5} c={S.Glc.c}/>
      <Label x={pts[11].x + 22} y={pts[11].y - 44} t="少量分支（約 8%）" fs={7.5}/>
      <Label x={86} y={18} t="Ac = 乙醯基：每 9–19 顆糖才 1 個" fs={8}/>
      <Label x={160} y={112} t="超長、幾乎直線的中性鏈 · 甘露糖：葡萄糖 ≈ 1.6：1" fs={8.5} c="#8a6a2a"/>
    </SVGBox>
  );
}
function ArtKappa() {
  return (
    <SVGBox>
      <Helix x0={22} x1={292} y={58} amp={16} per={90} nPer={8} seqs={[['GalS','AnG'],['AnG','GalS']]}
        deco={(p, s) => s === 'GalS' && p.i % 4 === 0 ? <Tag x={p.x} y={p.y - 14} t="SO₃⁻" c="#E1F4FB" fs={6.5}/> : null}/>
      <Ion x={300} y={30} t="K⁺" c={C.k}/>
      <Ion x={300} y={88} t="K⁺" c={C.k}/>
      <Label x={160} y={104} t="雙股螺旋（冷卻時形成）· 每 2 顆糖 1 個硫酸根" fs={8.5} c="#1a6a8a"/>
      <Label x={160} y={115} t="K⁺ 把螺旋「抓在一起」→ 硬、脆、會出水" fs={8}/>
    </SVGBox>
  );
}
function ArtIota() {
  return (
    <SVGBox>
      <Helix x0={22} x1={292} y={58} amp={16} per={90} nPer={8} seqs={[['GalS','AnGS'],['AnGS','GalS']]}
        deco={(p) => p.i % 3 === 0 ? <Tag x={p.x} y={p.y - 14} t="SO₃⁻" c="#F1E7FA" fs={6.5}/> : null}/>
      <Ion x={302} y={58} t="Ca²⁺"/>
      <Label x={160} y={104} t="雙股螺旋 · 每 2 顆糖 2 個硫酸根（比 κ 多一倍負電）" fs={8.5} c="#6b3fa0"/>
      <Label x={160} y={115} t="負電多 → 螺旋不會擠太緊 → 軟、有彈性、不太出水" fs={8}/>
    </SVGBox>
  );
}
function galactomannan(galAt, n=21) {
  const pts = chainPts(n, 16, 14.3, 62, 3, 12);
  return { pts, seq: Array(n).fill('Man'), galAt };
}
function ArtLBG() {
  const { pts, seq, galAt } = galactomannan([6, 8, 9, 11, 12]);
  return (
    <SVGBox>
      <Zone x={8} y={46} w={78} h={32} c="#34a853" t="平滑區（光禿禿，可黏合）" tc="#2a7a3a"/>
      <Zone x={175} y={46} w={136} h={32} c="#34a853" t="平滑區" tc="#2a7a3a"/>
      <Chain pts={pts} seq={seq} faceAt={0}/>
      {galAt.map(i => (
        <g key={i}><line x1={pts[i].x} y1={pts[i].y} x2={pts[i].x} y2={pts[i].y - 22} stroke="#c7c7cc" strokeWidth="2"/>
        <Bead x={pts[i].x} y={pts[i].y - 25} r={6.5} c={S.Gal.c}/></g>
      ))}
      <Label x={136} y={22} t="毛茸區（半乳糖側枝擠在一起）" fs={8} c="#2a7a3a"/>
      <Label x={160} y={110} t="甘露糖：半乳糖 ≈ 4：1 → 有大段光禿的平滑區" fs={8.5} c="#2a7a3a"/>
    </SVGBox>
  );
}
function ArtGuar() {
  const { pts, seq, galAt } = galactomannan([1, 3, 5, 7, 9, 11, 13, 15, 17, 19]);
  return (
    <SVGBox>
      <Chain pts={pts} seq={seq} faceAt={0}/>
      {galAt.map(i => (
        <g key={i}><line x1={pts[i].x} y1={pts[i].y} x2={pts[i].x} y2={pts[i].y - 22} stroke="#c7c7cc" strokeWidth="2"/>
        <Bead x={pts[i].x} y={pts[i].y - 25} r={6.5} c={S.Gal.c}/></g>
      ))}
      <Label x={160} y={96} t="甘露糖：半乳糖 ≈ 2：1 → 幾乎每隔一顆就有側枝" fs={8.5} c="#4a7a2a"/>
      <Label x={160} y={110} t="沒有平滑區 → 冷水就溶、很黏，但很難跟別人「黏合」" fs={8}/>
    </SVGBox>
  );
}
function ArtXanthan() {
  const pts = chainPts(18, 16, 16.5, 70, 1.5, 18);
  return (
    <SVGBox>
      <Chain pts={pts} seq={['Glc']} faceAt={0}/>
      {pts.map((p, i) => i % 2 === 1 ? (
        <g key={i}>
          <line x1={p.x} y1={p.y} x2={p.x} y2={p.y - 42} stroke="#c7c7cc" strokeWidth="2"/>
          <Bead x={p.x} y={p.y - 14} r={5.5} c={S.Man.c}/>
          <Bead x={p.x} y={p.y - 27} r={5.5} c={S.GlcA.c}/>
          <Bead x={p.x} y={p.y - 40} r={5.5} c={S.Man.c}/>
          {i % 4 === 1 && <Tag x={p.x + 10} y={p.y - 49} t="Pyr" c="#FFE0B2" fs={6}/>}
          {i % 4 === 3 && <Tag x={p.x + 9} y={p.y - 14} t="Ac" c="#FFE9A8" fs={6}/>}
          <text x={p.x - 9} y={p.y - 24} fontSize="8" fill="#c06000" fontWeight="800">−</text>
        </g>
      ) : null)}
      <Label x={160} y={94} t="纖維素骨架，每隔一顆葡萄糖掛一串三糖側鏈" fs={8.5} c="#a06010"/>
      <Label x={160} y={108} t="側鏈帶負電 → 鏈很硬（像棒子）→ 剪切變稀、耐鹽耐酸" fs={8}/>
    </SVGBox>
  );
}
function ArtCMC() {
  const pts = chainPts(18, 18, 16.5, 62, 7, 12);
  const sub = [0, 1, 3, 4, 6, 7, 9, 11, 12, 14, 15, 17];
  return (
    <SVGBox>
      <Chain pts={pts} seq={['Glc']} faceAt={0}/>
      {sub.map(i => (
        <g key={i}><line x1={pts[i].x} y1={pts[i].y} x2={pts[i].x + 4} y2={pts[i].y + (i % 2 ? -18 : 18)} stroke="#c7c7cc" strokeWidth="1.5"/>
        <circle cx={pts[i].x + 4} cy={pts[i].y + (i % 2 ? -21 : 21)} r="4" fill="#5BA4D8"/>
        <text x={pts[i].x + 4} y={pts[i].y + (i % 2 ? -18.5 : 23.5)} fontSize="6.5" textAnchor="middle" fill="#fff" fontWeight="800">−</text></g>
      ))}
      <Label x={160} y={102} t="纖維素鏈 + 羧甲基（–CH₂COO⁻，藍色小水滴）" fs={8.5} c="#3a6a88"/>
      <Label x={160} y={114} t="食品級每顆葡萄糖平均 0.6–0.95 個 → 互相排斥、伸展、只增稠" fs={8}/>
    </SVGBox>
  );
}
function GellanHelix({x0, x1, y, acyl, faceStrand=0}) {
  return (
    <Helix x0={x0} x1={x1} y={y} amp={13} per={80} nPer={8} faceStrand={faceStrand}
      seqs={[['Glc','GlcA','Glc','Rha'],['Rha','Glc','GlcA','Glc']]}
      deco={(p, s) => {
        if (acyl && s === 'Glc' && p.i % 4 === 0) return (
          <g><circle cx={p.x} cy={p.y + (p.y > y ? 14 : -14)} r="6" fill="#FFD1DC" stroke="#fff" strokeWidth="1"/>
          <circle cx={p.x + 6} cy={p.y + (p.y > y ? 18 : -18)} r="4.5" fill="#FFE3EA" stroke="#fff" strokeWidth="1"/></g>
        );
        if (!acyl && s === 'GlcA') return <text x={p.x} y={p.y + (p.y > y ? 15 : -10)} fontSize="9" textAnchor="middle" fill="#1a5a90" fontWeight="800">−</text>;
        return null;
      }}/>
  );
}
function ArtHAGellan() {
  return (
    <SVGBox>
      <GellanHelix x0={20} x1={300} y={56} acyl={true}/>
      <Label x={160} y={100} t="粉紅小毛球 = 醯基（每單元 1 個甘油酸 + 每 2 單元 1 個乙醯基）" fs={8} c="#b04060"/>
      <Label x={160} y={113} t="毛球擋住螺旋互相靠近 → 軟 Q、有彈性、霧霧的" fs={8}/>
    </SVGBox>
  );
}
function ArtLAGellan() {
  return (
    <SVGBox>
      <GellanHelix x0={20} x1={300} y={40} acyl={false}/>
      <GellanHelix x0={20} x1={300} y={78} acyl={false} faceStrand={-1}/>
      {[70, 160, 250].map(x => <Ion key={x} x={x} y={59} t="Ca²⁺" r={8}/>)}
      <Label x={160} y={110} t="醯基拿掉 → 螺旋光滑 → Ca²⁺ 把螺旋緊緊扣在一起 → 硬、脆、透明" fs={8} c="#1a5a90"/>
    </SVGBox>
  );
}
function ArtHMPectin() {
  const pts = chainPts(19, 18, 15.5, 62, 5, 10);
  const me = [0, 1, 2, 4, 5, 6, 8, 9, 11, 12, 13, 15, 16, 18];
  const seq = Array(19).fill('GalA'); seq[10] = 'Rha';
  return (
    <SVGBox>
      <Chain pts={pts} seq={seq} faceAt={0}/>
      {pts.map((p, i) => i === 10 ? null : me.includes(i)
        ? <Tag key={i} x={p.x} y={p.y - 15} t="Me" c="#FFE0D6" fs={6.5}/>
        : <text key={i} x={p.x} y={p.y - 11} fontSize="9" textAnchor="middle" fill="#c02020" fontWeight="800">−</text>)}
      {[0, 1, 2].map(j => <Bead key={j} x={pts[10].x - 8 + j*9} y={pts[10].y + 18 + j*7} r={4.5} c={j === 1 ? S.Gal.c : S.Ara.c}/>)}
      <Label x={160} y={100} t="Me = 甲酯：超過一半的羧基被「戴帽子」（DE > 50%）" fs={8.5} c="#c02020"/>
      <Label x={160} y={113} t="帶電少 → 要靠「酸 + 高糖」把水搶走才會凝膠" fs={8}/>
    </SVGBox>
  );
}
function ArtLMPectin() {
  const top = chainPts(16, 30, 17, 40, 0, 8);
  const bot = chainPts(16, 30, 17, 80, 0, 8);
  const meTop = [0, 1, 12, 14], meBot = [1, 13, 15];
  return (
    <SVGBox>
      <Zone x={88} y={30} w={146} h={60} c="#F2B300"/>
      <Chain pts={top} seq={['GalA']} faceAt={0}/>
      <Chain pts={bot} seq={['GalA']} faceAt={-1}/>
      {top.map((p, i) => meTop.includes(i) ? <Tag key={i} x={p.x} y={p.y - 14} t="Me" c="#FFE0D6" fs={6.5}/> : null)}
      {bot.map((p, i) => meBot.includes(i) ? <Tag key={i} x={p.x} y={p.y + 15} t="Me" c="#FFE0D6" fs={6.5}/> : null)}
      {[4, 6, 8, 10].map(i => <Ion key={i} x={top[i].x + 8} y={60} t="Ca²⁺" r={7.5}/>)}
      <Label x={160} y={108} t="蛋盒（Egg-Box）：兩條鏈的 COO⁻ 夾住 Ca²⁺，像雞蛋放進蛋盒" fs={8} c="#c05010"/>
      <Label x={160} y={18} t="甲酯少（DE < 50%）→ 一整段裸露的負電，才扣得住 Ca²⁺" fs={8}/>
    </SVGBox>
  );
}
function ArtArabic() {
  const disk = [];
  [[-1, 5], [0, 7], [1, 5]].forEach(([row, n]) => { for (let i = 0; i < n; i++) disk.push([72 + (i - (n - 1)/2)*12, 50 + row*11]); });
  const cols = [S.Gal.c, S.Ara.c, S.Rha.c, S.GlcA.c];
  const blocks = [192, 238, 284];
  return (
    <SVGBox>
      <ellipse cx="72" cy="50" rx="54" ry="27" fill="#f6efd9" stroke="#e8d8b0" strokeWidth="1.2"/>
      {disk.map(([x, y], i) => <Bead key={i} x={x} y={y} r={5.5} c={cols[i % 4]} face={i === 8}/>)}
      <Label x={72} y={92} t="AG 約 88%：扁平的醣盤" fs={8.5} c="#806020"/>
      <Label x={72} y={103} t="（幾乎全是醣，只有一點點胜肽）" fs={7}/>
      <path d="M160 52 C 180 44, 200 60, 220 52 S 260 44, 308 52" stroke={S.AA.c} strokeWidth="4" fill="none" strokeLinecap="round"/>
      {blocks.map((x, k) => (
        <g key={x}>
          <line x1={x} y1={52} x2={x} y2={52 + (k % 2 ? 24 : -24)} stroke={S.AA.c} strokeWidth="2"/>
          <line x1={x} y1={52} x2={x} y2={52 + (k % 2 ? -16 : 16)} stroke={S.AA.c} strokeWidth="2"/>
          {[[0, -12], [-8, -20], [8, -20], [0, -28], [-6, 12], [6, 12], [0, 20]].map(([dx, dy], j) => (
            <Bead key={j} x={x + dx} y={52 + (k % 2 ? -dy : dy)} r={4.6} c={cols[(j + k) % 4]}/>
          ))}
        </g>
      ))}
      <Label x={176} y={38} t="蛋白質繩" fs={7.5} c="#c0507a"/>
      <Label x={234} y={92} t="AGP 約 10%：蛋白質細繩 + 醣塊" fs={8.5} c="#c0507a"/>
      <Label x={234} y={103} t="蛋白質端可抓住油 → 乳化" fs={7}/>
      <Label x={160} y={116} t="兩種都很緊密 → 50% 濃度也不太黏" fs={7.5}/>
    </SVGBox>
  );
}
function ArtAgar() {
  const seqs = [['Gal','AnL'],['AnL','Gal']];
  return (
    <SVGBox>
      <Helix x0={20} x1={300} y={36} amp={11} per={80} nPer={8} seqs={seqs}/>
      <Helix x0={20} x1={300} y={68} amp={11} per={80} nPer={8} seqs={seqs} phase={1} faceStrand={-1}/>
      <Label x={160} y={101} t="螺旋幾乎不帶電 → 不用加離子就會自己靠在一起" fs={8.5} c="#1f7a6c"/>
      <Label x={160} y={114} t="約 32–43°C 凝固，要到約 85°C 才融化" fs={8}/>
    </SVGBox>
  );
}
function ArtAlginate() {
  const seq = ['ManA','GulA','ManA','ManA','GulA','GulA','GulA','GulA','GulA','GulA','GulA','GulA','ManA','GulA','ManA','ManA'];
  const top = chainPts(16, 30, 17, 40, 0, 8), bot = chainPts(16, 30, 17, 78, 0, 8);
  return (
    <SVGBox>
      <Zone x={86} y={28} w={148} h={62} c="#5FA777"/>
      <Chain pts={top} seq={seq} faceAt={0}/>
      <Chain pts={bot} seq={seq} faceAt={-1}/>
      {[4, 6, 8, 10].map(i => <Ion key={i} x={top[i].x + 8} y={59} t="Ca²⁺" r={7.5}/>)}
      <Label x={160} y={17} t="G 段（深綠）扣住 Ca²⁺ = 蛋盒；M 段（淺綠）負責柔軟" fs={8.5} c="#2f6b45"/>
      <Label x={160} y={110} t="室溫遇鈣就凝膠，加熱也不會融化" fs={8.5}/>
    </SVGBox>
  );
}
function ArtPGA() {
  const pts = chainPts(18, 18, 16.5, 58, 6, 11);
  const free = [4, 10, 15];
  return (
    <SVGBox>
      <Chain pts={pts} seq={['ManA','GulA','ManA','ManA','GulA']} faceAt={0}/>
      {pts.map((p, i) => free.includes(i)
        ? <text key={i} x={p.x} y={p.y - 11} fontSize="11" textAnchor="middle" fill="#c02020" fontWeight="800">−</text>
        : <Tag key={i} x={p.x} y={p.y + (i % 2 ? 16 : -16)} t="PG" c="#EEF5C4" fs={6.5}/>)}
      <Label x={160} y={17} t="PG = 丙二醇酯：蓋住大部分負電" fs={8.5} c="#6b7a1a"/>
      <Label x={160} y={102} t="負電少 → 不怕酸、不太受鈣影響" fs={8.5} c="#6b7a1a"/>
      <Label x={160} y={114} t="酯化度越高越耐酸、耐鈣" fs={8}/>
    </SVGBox>
  );
}
function ArtCitrus() {
  const L = [[20,30,120,74],[24,72,130,34],[70,20,92,88],[118,24,196,82],[112,80,214,32],[168,20,186,90],[204,28,296,78],[200,82,300,34],[256,20,264,90]];
  return (
    <SVGBox>
      {L.map(([a, b, c, d], i) => (
        <g key={i} style={anim('bobble', 3 + i*0.2)}>
          {[-3, 0, 3].map(k => <path key={k} d={`M${a} ${b + k} Q${(a + c)/2 + 8} ${(b + d)/2 - 8 + k} ${c} ${d + k}`} stroke={k ? '#F2C879' : '#E0A040'} strokeWidth="2" fill="none" strokeLinecap="round"/>)}
        </g>
      ))}
      {[[48,56],[100,58],[146,40],[150,74],[226,58],[240,36],[282,58],[186,58]].map(([x, y], i) => <Drop key={i} x={x} y={y} r={4.6}/>)}
      <Mini x={160} y={56} s={.9}/>
      <Label x={160} y={104} t="打開的纖維互相勾成網子，把水卡在裡面" fs={8.5} c="#9a6210"/>
      <Label x={160} y={116} t="這是「植物細胞壁碎片」，不是溶在水裡的單一分子鏈" fs={8}/>
    </SVGBox>
  );
}
function ArtGelatin() {
  return (
    <SVGBox>
      <path d="M12 30 C 40 10, 60 60, 90 52" stroke="#9fb8e0" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M12 95 C 45 100, 60 70, 90 66" stroke="#7d93c4" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M12 62 C 40 75, 60 48, 90 59" stroke="#b7c9ea" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <Helix x0={90} x1={230} y={59} amp={9} per={46} nPer={6} strands={3} r={5.5}
        seqs={[['AA'], ['AA'], ['AA']]}/>
      <path d="M230 52 C 260 40, 280 20, 308 30" stroke="#9fb8e0" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M230 66 C 260 80, 280 100, 308 92" stroke="#7d93c4" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <path d="M230 59 C 260 60, 280 66, 308 60" stroke="#b7c9ea" strokeWidth="5" fill="none" strokeLinecap="round"/>
      <Zone x={86} y={38} w={148} h={42} c="#3050A0" t=""/>
      <Label x={160} y={30} t="冷卻 → 局部變回三股螺旋（＝交聯點）" fs={8} c="#3050A0"/>
      <Label x={160} y={108} t="其他部分是亂捲的蛋白質鏈 · 30–35°C 左右螺旋又散開 → 入口即化" fs={8}/>
    </SVGBox>
  );
}

/* ═══════════════════════════════════════════════════════════
   系統（協同 / 單一）示意圖
   ═══════════════════════════════════════════════════════════ */
const VB = '0 0 440 210';
function KappaBundle({y, x0=30, x1=410, k=true}) {
  return (
    <g>
      <Helix x0={x0} x1={x1} y={y - 16} amp={11} per={70} nPer={7} r={5.5} seqs={[['GalS','AnG'],['AnG','GalS']]} faceStrand={-1}/>
      <Helix x0={x0} x1={x1} y={y + 16} amp={11} per={70} nPer={7} r={5.5} seqs={[['GalS','AnG'],['AnG','GalS']]} phase={1} faceStrand={-1}/>
      {k && [x0 + 60, (x0 + x1)/2, x1 - 60].map(x => <Ion key={x} x={x} y={y} t="K⁺" c={C.k} r={7.5}/>)}
    </g>
  );
}
function XanthanRod({y, x0=30, n=12, dir=-1}) {
  const pts = chainPts(n, x0, 16, y, 0, 10);
  return (
    <g>
      <Chain pts={pts} seq={['Glc']} r={5.5} faceAt={-1}/>
      {pts.map((p, i) => i % 2 ? (
        <g key={i}><line x1={p.x} y1={p.y} x2={p.x} y2={p.y + dir*26} stroke="#c7c7cc" strokeWidth="1.6"/>
        <Bead x={p.x} y={p.y + dir*10} r={4} c={S.Man.c}/><Bead x={p.x} y={p.y + dir*18} r={4} c={S.GlcA.c}/><Bead x={p.x} y={p.y + dir*26} r={4} c={S.Man.c}/></g>
      ) : null)}
    </g>
  );
}
function Mannan({pts, galAt=[], r=6, faceAt=0, kgm=false}) {
  const seq = kgm ? 'MGMMGMMGMMMGMGMMGMMGMMGM'.split('').map(s => s === 'M' ? 'Man' : 'Glc') : ['Man'];
  return (
    <g>
      <Chain pts={pts} seq={seq} r={r} faceAt={faceAt}/>
      {galAt.map(i => pts[i] ? (
        <g key={i}><line x1={pts[i].x} y1={pts[i].y} x2={pts[i].x} y2={pts[i].y - 18} stroke="#c7c7cc" strokeWidth="1.8"/>
        <Bead x={pts[i].x} y={pts[i].y - 21} r={5.5} c={S.Gal.c}/></g>
      ) : null)}
    </g>
  );
}
function Glow({x, y, w, t, tx, ty}) {
  return (
    <g>
      <rect x={x} y={y - 9} width={w} height={18} rx="9" fill="#FFE066" opacity=".45"/>
      {t && <text x={tx ?? x + w/2} y={ty ?? y - 13} fontSize="8.5" textAnchor="middle" fill="#8a6500" fontWeight="800"
        stroke="#fbfbfd" strokeWidth="3" paintOrder="stroke">{t}</text>}
    </g>
  );
}

function Drop({x, y, r=5, c='#5BB8F5'}) {
  return <path d={`M${x} ${y - r*1.6} C ${x + r} ${y - r*0.3}, ${x + r} ${y + r}, ${x} ${y + r} C ${x - r} ${y + r}, ${x - r} ${y - r*0.3}, ${x} ${y - r*1.6} Z`} fill={c} opacity=".9"/>;
}
function KHelix({x0, x1, y, ph=0}) {
  return <Helix x0={x0} x1={x1} y={y} amp={8} per={52} nPer={6} r={4.6} phase={ph} faceStrand={-1} seqs={[['GalS','AnG'],['AnG','GalS']]}/>;
}
function SynCompare({kgm}) {
  const lbg = chainPts(12, 238, 16.5, 104, 2, 8);
  const gal = [1, 3, 4, 7, 9, 10];
  return (
    <SVGBox vb={VB}>
      <line x1="220" y1="14" x2="220" y2="196" stroke="#e5e5ea" strokeWidth="1.5"/>
      <Label x={110} y={16} t="只有 κ（冷藏放幾天）" fs={10} c="#1d1d1f" w={800}/>
      <Label x={330} y={16} t={kgm ? 'κ + KGM + LBG' : 'κ + LBG'} fs={10} c="#1d1d1f" w={800}/>
      <g style={anim('squeezeT', 6)}><KHelix x0={18} x1={202} y={58}/><KHelix x0={18} x1={202} y={78} ph={1}/></g>
      <g style={anim('squeezeB', 6)}><KHelix x0={18} x1={202} y={112} ph={2}/><KHelix x0={18} x1={202} y={132} ph={3}/></g>
      {[50, 84, 118, 152, 186].map((x, i) => (
        <g key={x} style={anim('dropOut', 6, i*0.12)}><Drop x={x} y={96}/></g>
      ))}
      {[60, 110, 160].map(x => <Ion key={x} x={x} y={96} t="K⁺" c={C.k} r={6}/>)}
      <ellipse cx="110" cy="166" rx="80" ry="6" fill="#5BB8F5" opacity=".5" style={{...anim('puddle', 6), transformOrigin:'110px 166px'}}/>
      <Label x={110} y={182} t="螺旋越抱越緊 → 網子收縮" fs={8.5} c="#1a6a8a"/>
      <Label x={110} y={196} t="水被擠出來（離水）→ 硬、脆" fs={8.5} c="#c62828" w={800}/>
      <KHelix x0={232} x1={428} y={46}/><KHelix x0={232} x1={428} y={66} ph={1}/>
      <KHelix x0={232} x1={428} y={142} ph={2}/><KHelix x0={232} x1={428} y={162} ph={3}/>
      <Chain pts={lbg} seq={['Man']} r={5.5} faceAt={0} wob={0}/>
      {gal.map((i, k) => {
        const up = k % 2 === 0, p = lbg[i];
        return (
          <g key={i}>
            <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + (up ? -16 : 16)} stroke="#c7c7cc" strokeWidth="1.6"/>
            <Bead x={p.x} y={p.y + (up ? -18 : 18)} r={4.8} c={S.Gal.c}/>
            <g style={anim('bobble', 2 + k*0.3)}><Drop x={p.x + 9} y={p.y + (up ? -22 : 24)} r={3.6}/></g>
          </g>
        );
      })}
      {kgm && <g style={anim('bobble', 3)}>
        <Chain pts={chainPts(12, 240, 16.5, 84, 1.5, 8)} seq={['Man','Glc','Man','Man','Glc']} r={4.6} faceAt={11} wob={0}/>
      </g>}
      <Label x={330} y={182} t="LBG 擋在螺旋之間 → 不會抱太緊 → 軟、有彈性" fs={8} c="#2a7a3a"/>
      <Label x={330} y={196} t="半乳糖側枝抓住水 → 冷藏也不出水" fs={8.5} c="#0071e3" w={800}/>
    </SVGBox>
  );
}
function DiaKGMKappa() {
  const kgm = [...chainPts(5, 20, 14, 30, 0, 8).map((p, i) => ({x:p.x, y:30 + i*10})),
               ...chainPts(14, 90, 14, 82, 1.5, 10),
               ...chainPts(5, 286, 14, 82, 0, 8).map((p, i) => ({x:p.x, y:82 - (i + 1)*11}))];
  return (
    <SVGBox vb={VB}>
      <KappaBundle y={132}/>
      <g style={anim('glowOn')}><Glow x={84} y={92} w={200} t="↓ KGM 光滑段貼在 κ 螺旋表面（主流模型之一）" tx={184} ty={22}/></g>
      <g style={anim('dock')}><Mannan pts={kgm} kgm={true}/></g>
      <Label x={220} y={198} t="κ 螺旋束（K⁺ 聚集）＋ KGM 長鏈 → 網子更韌、不易出水" fs={9} c="#1a6a8a"/>
    </SVGBox>
  );
}
function DiaKappaLBG() {
  const lbg = [...chainPts(4, 30, 14, 40, 0, 8).map((p, i) => ({x:p.x, y:40 + i*13})),
               ...chainPts(10, 86, 14, 92, 1, 10),
               ...chainPts(8, 226, 14, 70, 3, 8)];
  return (
    <SVGBox vb={VB}>
      <KappaBundle y={138}/>
      <g style={anim('glowOn')}><Glow x={82} y={100} w={140} t="平滑區貼上 κ 螺旋 ↓" tx={160} ty={72}/></g>
      <g style={anim('dock')}><Mannan pts={lbg} galAt={[15, 16, 18, 19, 21]}/></g>
      <Label x={322} y={44} t="毛茸區留在水裡（保水）" fs={8.5} c="#2a7a3a"/>
      <Label x={220} y={202} t="LBG 平滑區黏上 κ 螺旋 → 從硬脆變成有彈性、離水減少" fs={9} c="#2a7a3a"/>
    </SVGBox>
  );
}
function DiaJelly() {
  const kgm = chainPts(22, 24, 18, 66, 2, 10);
  const lbg = chainPts(16, 60, 19, 150, 2, 8);
  return (
    <SVGBox vb={VB}>
      <KappaBundle y={108} k={true}/>
      <g style={anim('dock')}><Mannan pts={kgm} kgm={true} faceAt={0}/></g>
      <g style={anim('dockUp', 6, 0.6)}><Mannan pts={lbg} galAt={[9, 10, 12, 13]} faceAt={15}/></g>
      <g style={anim('glowOn')}><Glow x={60} y={78} w={160} t="KGM 黏附段 ↓" tx={140} ty={46}/></g>
      <g style={anim('glowOn')}><Glow x={56} y={141} w={150} t=""/></g>
      <Label x={130} y={170} t="LBG 平滑區" fs={8.5} c="#8a6500" w={800}/>
      <Label x={220} y={200} t="同一個 κ 骨架上，KGM 給韌性、LBG 給柔軟與保水" fs={9} c="#1a6a8a"/>
    </SVGBox>
  );
}
function DiaIotaLBG() {
  const lbg = chainPts(20, 40, 18, 52, 6, 9);
  return (
    <SVGBox vb={VB}>
      <Helix x0={30} x1={410} y={128} amp={12} per={76} nPer={7} r={5.5} seqs={[['GalS','AnGS'],['AnGS','GalS']]} faceStrand={-1}/>
      <Helix x0={30} x1={410} y={172} amp={12} per={76} nPer={7} r={5.5} seqs={[['GalS','AnGS'],['AnGS','GalS']]} phase={1.2} faceStrand={-1}/>
      {[100, 220, 340].map(x => <Ion key={x} x={x} y={150} t="Ca²⁺" r={7.5}/>)}
      <g style={anim('miss', 6)}><Mannan pts={lbg} galAt={[5, 7, 8, 13, 15, 16]}/></g>
      <g>{[90, 210, 330].map(x => <text key={x} x={x} y={95} fontSize="16" textAnchor="middle" fill="#d93025" fontWeight="800" style={{...anim('missMark', 6), transformBox:'fill-box', transformOrigin:'center'}}>✕</text>)}</g>
      <Label x={220} y={112} t="LBG 幾乎黏不上 ι（ι 的硫酸根太多、螺旋表面不適合）" fs={8.5} c="#6b3fa0"/>
      <Label x={220} y={204} t="⚠️ 文獻：ι + LBG 協同很弱或沒有；LBG 在豆花裡主要是讓口感滑順、保水" fs={8.5} c="#b45309"/>
    </SVGBox>
  );
}
function DiaXanthanLBG() {
  const lbg = [...chainPts(4, 24, 14, 100, 0, 8).map((p, i) => ({x:p.x, y:110 - i*3})),
               ...chainPts(11, 80, 14, 100, 0.5, 10),
               ...chainPts(7, 234, 14, 110, 4, 8)];
  return (
    <SVGBox vb={VB}>
      <XanthanRod y={80} x0={40} n={14} dir={-1}/>
      <XanthanRod y={150} x0={130} n={14} dir={1}/>
      <g style={anim('glowOn')}><Glow x={76} y={100} w={160} t="↑ LBG 平滑區夾在三仙膠鏈之間" tx={150} ty={126}/></g>
      <g style={anim('dockLeft')}><Mannan pts={lbg} galAt={[16, 17, 19, 20]}/></g>
      <Label x={220} y={204} t="兩個都不會單獨凝膠，混在一起加熱後冷卻 → 有彈性、熱可逆凝膠" fs={9} c="#a06010"/>
    </SVGBox>
  );
}
function DiaXanthanGuar() {
  const guarA = chainPts(16, 40, 22, 110, 18, 6);
  const guarB = chainPts(14, 70, 24, 140, 16, 5, 1.5);
  return (
    <SVGBox vb={VB}>
      <XanthanRod y={60} x0={30} n={16} dir={1}/>
      <XanthanRod y={185} x0={160} n={14} dir={-1}/>
      <g style={anim('tangle', 3.2)}><Mannan pts={guarA} galAt={[1, 3, 5, 7, 9, 11, 13, 15]} faceAt={0}/></g>
      <g style={anim('tangle', 3.8, 0.8)}><Mannan pts={guarB} galAt={[0, 2, 4, 6, 8, 10, 12]} faceAt={13}/></g>
      <Label x={330} y={22} t="側枝太多＝沒有平滑區" fs={8.5} c="#4a7a2a"/>
      <Label x={330} y={34} t="→ 只會「纏繞」，不會「黏合」" fs={8.5} c="#4a7a2a"/>
      <Label x={110} y={204} t="結果：黏度大增，但不成膠" fs={9} c="#a06010"/>
    </SVGBox>
  );
}
function DiaXanthanKGM() {
  const kgm = [...chainPts(4, 20, 14, 30, 0, 8).map((p, i) => ({x:p.x, y:30 + i*13})),
               ...chainPts(15, 76, 14, 100, 0.5, 10),
               ...chainPts(4, 286, 14, 120, 0, 8).map((p, i) => ({x:p.x, y:110 + (i + 1)*13}))];
  return (
    <SVGBox vb={VB}>
      <XanthanRod y={78} x0={40} n={15} dir={-1}/>
      <XanthanRod y={150} x0={140} n={15} dir={1}/>
      <g style={anim('glowOn')}><Glow x={70} y={100} w={210} t="↑ KGM 長段跟三仙膠骨架結合" tx={170} ty={126}/></g>
      <g style={anim('dockLeft')}><Mannan pts={kgm} kgm={true}/></g>
      <Label x={220} y={204} t="KGM 完全沒有側枝 → 比 LBG 更容易黏合 → 凝膠更強更韌" fs={9} c="#a06010"/>
    </SVGBox>
  );
}
function DiaHAGellan() {
  return (
    <SVGBox vb={VB}>
      <GellanHelix x0={30} x1={410} y={52} acyl={true}/>
      <GellanHelix x0={30} x1={410} y={150} acyl={true} faceStrand={-1}/>
      <Label x={220} y={104} t="螺旋之間被醯基毛球隔開 → 只能鬆鬆地連在一起" fs={9} c="#b04060"/>
      <Label x={220} y={204} t="不需要另外加離子 · 約 70–80°C 就會凝固，加熱又融化（熱可逆）" fs={8.5}/>
    </SVGBox>
  );
}
function DiaLAGellan() {
  return (
    <SVGBox vb={VB}>
      <GellanHelix x0={30} x1={410} y={60} acyl={false}/>
      <GellanHelix x0={30} x1={410} y={105} acyl={false} faceStrand={-1}/>
      <GellanHelix x0={30} x1={410} y={150} acyl={false} faceStrand={-1}/>
      {[90, 220, 350].map((x, i) => <g key={x} style={anim('ionIn', 5, i*0.3)}><Ion x={x} y={82} t="Ca²⁺" r={7.5}/></g>)}
      {[150, 290].map((x, i) => <g key={x} style={anim('ionIn', 5, 0.9 + i*0.3)}><Ion x={x} y={128} t="Ca²⁺" r={7.5}/></g>)}
      <Label x={220} y={198} t="光滑螺旋被 Ca²⁺ 扣得很緊、排得很整齊 → 硬、脆、晶瑩透明" fs={9} c="#1a5a90"/>
    </SVGBox>
  );
}
function DiaHMPectin() {
  const a = chainPts(18, 30, 21, 70, 6, 9), b = chainPts(18, 50, 21, 130, 6, 9, 2);
  return (
    <SVGBox vb={VB}>
      <g style={anim('zipTop')}><Chain pts={a} seq={['GalA']} faceAt={0} wob={0}/>
      {a.map((p, i) => i % 4 !== 3 ? <Tag key={i} x={p.x} y={p.y + 14} t="Me" c="#FFE0D6" fs={6}/> : null)}</g>
      <g style={anim('zipBot')}><Chain pts={b} seq={['GalA']} faceAt={-1} wob={0}/>
      {b.map((p, i) => i % 4 !== 1 ? <Tag key={i} x={p.x} y={p.y - 14} t="Me" c="#FFE0D6" fs={6}/> : null)}</g>
      <g style={anim('glowOn')}><Glow x={120} y={100} w={170} t="甲酯互相靠攏（疏水作用）＋ 氫鍵" tx={205} ty={104}/></g>
      {[[40, 24], [120, 30], [210, 22], [300, 30], [380, 24], [70, 180], [180, 186], [300, 180]].map(([x, y], i) => (
        <g key={i}><polygon points={`${x},${y - 8} ${x + 7},${y - 4} ${x + 7},${y + 4} ${x},${y + 8} ${x - 7},${y + 4} ${x - 7},${y - 4}`} fill="#fff" stroke="#e0a090" strokeWidth="1.2"/>
        <text x={x} y={y + 3} fontSize="6.5" textAnchor="middle" fill="#c05040" fontWeight="800">糖</text></g>
      ))}
      <Label x={360} y={204} t="H⁺：壓掉負電" fs={8.5} c="#c02020"/>
      <Label x={150} y={204} t="糖：把水搶走，逼鏈靠近" fs={8.5} c="#c05040"/>
    </SVGBox>
  );
}
function DiaLMPectin() {
  const top = chainPts(22, 30, 18, 80, 0, 8), bot = chainPts(22, 30, 18, 124, 0, 8);
  return (
    <SVGBox vb={VB}>
      <Zone x={100} y={66} w={240} h={72} c="#F2B300"/>
      <g style={anim('zipTop')}><Chain pts={top} seq={['GalA']} faceAt={0} wob={0}/>
      {[0, 1, 19, 21].map(i => <Tag key={i} x={top[i].x} y={top[i].y - 14} t="Me" c="#FFE0D6" fs={6}/>)}</g>
      <g style={anim('zipBot')}><Chain pts={bot} seq={['GalA']} faceAt={-1} wob={0}/>
      {[2, 20].map(i => <Tag key={i} x={bot[i].x} y={bot[i].y + 15} t="Me" c="#FFE0D6" fs={6}/>)}</g>
      {[5, 8, 11, 14, 17].map((i, k) => <g key={i} style={anim('ionIn', 6, k*0.15)}><Ion x={top[i].x + 9} y={102} t="Ca²⁺" r={8}/></g>)}
      <Label x={220} y={40} t="一整段沒戴帽子的 COO⁻ 對齊 → Ca²⁺ 像雞蛋一樣卡進蛋盒" fs={9} c="#c05010"/>
      <Label x={220} y={196} t="不需要高糖，pH 範圍寬 → 低糖果醬、果凍、優格果粒" fs={9}/>
    </SVGBox>
  );
}
function DiaCMC() {
  const chains = [[20, 40, 0], [150, 60, 1], [280, 36, 2], [60, 120, 3], [200, 140, 4], [320, 118, 5]];
  return (
    <SVGBox vb={VB}>
      {chains.map(([x, y, s], i) => {
        const pts = chainPts(7, x, 15, y, 8, 6, s);
        return (
          <g key={i} style={anim('jitter', 2.4 + i*0.3, i*0.2)}><Chain pts={pts} seq={['Glc']} r={5.5} faceAt={i === 0 ? 0 : -1}/>
          {pts.map((p, j) => j % 2 ? <g key={j}><circle cx={p.x} cy={p.y - 13} r="3.6" fill="#5BA4D8"/>
            <text x={p.x} y={p.y - 10.6} fontSize="6" textAnchor="middle" fill="#fff" fontWeight="800">−</text></g> : null)}</g>
        );
      })}
      {[[130, 85], [270, 92], [180, 175], [60, 70]].map(([x, y], i) => <text key={i} x={x} y={y} fontSize="12" fill="#5BA4D8" fontWeight="800">⟷</text>)}
      <Label x={220} y={202} t="負電互相排斥 → 鏈伸展、佔空間 → 只增稠，不會互相扣住成膠" fs={9} c="#3a6a88"/>
    </SVGBox>
  );
}
function DiaArabic() {
  const drops = [[110, 105, 40], [300, 100, 46]];
  return (
    <SVGBox vb={VB}>
      {drops.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={r} fill="#FFF3B0" stroke="#F2C94C" strokeWidth="2"/>
          <text x={x} y={y + 4} fontSize="11" textAnchor="middle" fill="#a07800" fontWeight="800">油滴</text>
          <g style={{animation:`spin ${16 + i*4}s linear infinite`, transformOrigin:`${x}px ${y}px`, transformBox:'view-box'}}>
          {Array.from({length:9}, (_, j) => {
            const a = j / 9 * 2*Math.PI;
            const bx = x + Math.cos(a)*(r + 14), by = y + Math.sin(a)*(r + 14);
            return (
              <g key={j}><line x1={x + Math.cos(a)*r} y1={y + Math.sin(a)*r} x2={bx} y2={by} stroke={S.AA.c} strokeWidth="3"/>
              <Bead x={bx} y={by} r={7} c={[S.Gal.c, S.Ara.c, S.Rha.c][j % 3]} face={i === 0 && j === 7}/></g>
            );
          })}
          </g>
        </g>
      ))}
      <Label x={220} y={204} t="蛋白質端抓住油、醣球朝外撐開 → 油滴不會黏在一起（乳化）" fs={9} c="#806020"/>
    </SVGBox>
  );
}
function DiaGelatin() {
  const coils = [[20, 40], [20, 170], [330, 40], [330, 170], [170, 20], [170, 190]];
  return (
    <SVGBox vb={VB}>
      {coils.map(([x, y], i) => (
        <path key={i} d={`M${x} ${y} C ${x + 40} ${y + (i % 2 ? -50 : 50)}, ${x + 60} ${y + (i % 2 ? -10 : 10)}, ${x + 90} ${y + (i % 2 ? -30 : 30)}`}
          stroke={['#9fb8e0', '#7d93c4', '#b7c9ea'][i % 3]} strokeWidth="5" fill="none" strokeLinecap="round"/>
      ))}
      <g style={anim('formMelt', 6)}><Helix x0={110} x1={200} y={70} amp={8} per={36} nPer={6} strands={3} r={5} seqs={[['AA'], ['AA'], ['AA']]}/></g>
      <g style={anim('formMelt', 6, 0.5)}><Helix x0={230} x1={320} y={140} amp={8} per={36} nPer={6} strands={3} r={5} seqs={[['AA'], ['AA'], ['AA']]} phase={1}/></g>
      <Label x={396} y={24} t="❄️ 冷 → 形成 ／ 🔥 熱 → 散開" fs={8.5} c="#3050A0" a="end"/>
      <Label x={155} y={52} t="三股螺旋交聯點" fs={8.5} c="#3050A0"/>
      <Label x={275} y={122} t="三股螺旋交聯點" fs={8.5} c="#3050A0"/>
      <Label x={220} y={204} t="Bloom 越高 → 交聯點越多 → 越硬越彈；體溫附近就融化" fs={9} c="#3050A0"/>
    </SVGBox>
  );
}

/* ═══════════════════════════════════════════════════════════
   可愛食物小圖示（自繪 SVG，取代 emoji）
   ═══════════════════════════════════════════════════════════ */
function Mini({x, y, s=1}) {
  return (
    <g>
      <circle cx={x - 4*s} cy={y} r={1.6*s} fill="#3a3a3a"/>
      <circle cx={x + 4*s} cy={y} r={1.6*s} fill="#3a3a3a"/>
      <path d={`M${x - 2.4*s} ${y + 3*s} Q${x} ${y + 5.4*s} ${x + 2.4*s} ${y + 3*s}`} stroke="#3a3a3a" strokeWidth={1.3*s} fill="none" strokeLinecap="round"/>
      <circle cx={x - 7*s} cy={y + 2.6*s} r={1.8*s} fill="#ff8fa3" opacity=".6"/>
      <circle cx={x + 7*s} cy={y + 2.6*s} r={1.8*s} fill="#ff8fa3" opacity=".6"/>
    </g>
  );
}
function FoodIcon({kind, c='#7EC8E3', size=46}) {
  const body = {
    jelly: <g>
      <path d="M8 40 L12 22 L36 22 L40 40 Z" fill="#eef7fc" stroke="#b8d8ea" strokeWidth="1.5"/>
      <path d="M12 24 C12 6, 36 6, 36 24 Z" fill={c}/>
      <ellipse cx="18" cy="13" rx="3.5" ry="2" fill="#fff" opacity=".7"/>
      <Mini x={24} y={17} s={.9}/></g>,
    pudding: <g>
      <path d="M10 40 L14 16 L34 16 L38 40 Z" fill="#FFD976" stroke="#e8b84a" strokeWidth="1.2"/>
      <path d="M14 16 L34 16 L33 21 C28 24, 20 24, 15 21 Z" fill="#9b5a1a"/>
      <ellipse cx="17" cy="27" rx="2.5" ry="4" fill="#fff" opacity=".45"/>
      <Mini x={24} y={30} s={.9}/></g>,
    douhua: <g>
      <path d="M5 24 Q24 50 43 24 Z" fill="#dbe8ff" stroke="#9db7e8" strokeWidth="1.4"/>
      <ellipse cx="24" cy="24" rx="19" ry="4.5" fill="#c58a3c"/>
      <path d="M11 24 C12 14, 36 14, 37 24 Z" fill="#fffaf0" stroke="#efe3c8" strokeWidth="1"/>
      <circle cx="31" cy="21" r="2" fill="#e05050"/><circle cx="16" cy="22" r="1.8" fill="#f2c94c"/>
      <Mini x={24} y={33} s={.85}/></g>,
    gummy: <g>
      <rect x="10" y="12" width="28" height="26" rx="11" fill={c}/>
      <ellipse cx="17" cy="18" rx="3.5" ry="2.2" fill="#fff" opacity=".6"/>
      <Mini x={24} y={25} s={.95}/></g>,
    bear: <g>
      <circle cx="16" cy="10" r="4.5" fill={c}/><circle cx="32" cy="10" r="4.5" fill={c}/>
      <circle cx="24" cy="17" r="10" fill={c}/>
      <ellipse cx="24" cy="35" rx="11" ry="10" fill={c}/>
      <ellipse cx="19" cy="12" rx="2.5" ry="1.5" fill="#fff" opacity=".6"/>
      <Mini x={24} y={17} s={.85}/></g>,
    crystal: <g>
      <polygon points="24,5 40,14 40,34 24,43 8,34 8,14" fill="#d8efff" stroke="#8cc6f0" strokeWidth="1.5"/>
      <polygon points="24,5 40,14 24,23 8,14" fill="#ffffff" opacity=".7"/>
      <line x1="24" y1="23" x2="24" y2="43" stroke="#8cc6f0" strokeWidth="1"/>
      <Mini x={24} y={30} s={.85}/></g>,
    jam: <g>
      <rect x="11" y="9" width="26" height="6" rx="2" fill="#d9534f"/>
      <rect x="12" y="15" width="24" height="26" rx="5" fill={c}/>
      <rect x="15" y="23" width="18" height="11" rx="3" fill="#fff"/>
      <Mini x={24} y={27} s={.75}/></g>,
    yogurt: <g>
      <path d="M10 18 L14 41 L34 41 L38 18 Z" fill="#fff" stroke="#d0d0d8" strokeWidth="1.4"/>
      <ellipse cx="24" cy="18" rx="14" ry="4" fill="#f6eefc"/>
      <circle cx="19" cy="15" r="3" fill={c}/><circle cx="27" cy="14" r="3" fill="#6b4fd8"/>
      <Mini x={24} y={29} s={.85}/></g>,
    drink: <g>
      <line x1="28" y1="3" x2="24" y2="16" stroke="#ff7a90" strokeWidth="2.6" strokeLinecap="round"/>
      <path d="M12 14 L15 42 L33 42 L36 14 Z" fill={c} stroke="#9fb7c8" strokeWidth="1.2"/>
      <rect x="12" y="14" width="24" height="5" fill="#fff" opacity=".55"/>
      <Mini x={24} y={30} s={.85}/></g>,
    sauce: <g>
      <rect x="19" y="4" width="10" height="7" rx="2" fill="#e0533d"/>
      <path d="M17 11 L31 11 L35 20 L35 42 L13 42 L13 20 Z" fill={c}/>
      <rect x="16" y="24" width="16" height="10" rx="2" fill="#fff" opacity=".85"/>
      <Mini x={24} y={28} s={.7}/></g>,
    soda: <g>
      <rect x="15" y="10" width="18" height="32" rx="6" fill="#fff6c8" stroke="#e8d27a" strokeWidth="1.3"/>
      <rect x="20" y="4" width="8" height="7" rx="2" fill="#bde3a6"/>
      <circle cx="20" cy="18" r="1.4" fill="#fff"/><circle cx="27" cy="15" r="1" fill="#fff"/>
      <circle cx="35" cy="34" r="7" fill="#ffe14d" stroke="#e8c23a" strokeWidth="1.2"/>
      <Mini x={24} y={28} s={.8}/></g>,
    panna: <g>
      <path d="M10 40 L13 18 L35 18 L38 40 Z" fill="#fffaf2" stroke="#ecdcc4" strokeWidth="1.2"/>
      <path d="M13 18 L35 18 C33 24, 30 22, 27 25 C24 22, 18 25, 13 21 Z" fill={c}/>
      <Mini x={24} y={31} s={.85}/></g>,
  }[kind];
  return (
    <svg viewBox="0 0 48 48" width={size} height={size} style={{display:'block', animation:'iconBob 2.6s ease-in-out infinite'}}>
      {body}
    </svg>
  );
}

/* ═══════════════════════════════════════════════════════════
   巨觀口感：動畫形狀 + 生活比喻 + 湯匙測試 + 5 項相對評分
   ═══════════════════════════════════════════════════════════ */
function MacroShape({shape, color}) {
  const wrap = {width:120, height:110, display:'flex', alignItems:'center', justifyContent:'center', margin:'0 auto'};
  const el = {
    sphere: <div style={{width:96, height:96, borderRadius:'50%',
      background:`radial-gradient(circle at 35% 30%, #fff, ${color}dd 55%, ${color})`,
      boxShadow:`0 10px 26px ${color}88`, animation:'bounce 1.8s ease-in-out infinite'}}/>,
    blob: <div style={{width:100, height:88, background:`radial-gradient(circle at 38% 32%, #fff, ${color}ee, ${color})`,
      boxShadow:`0 6px 20px ${color}77`, animation:'wobble 3.2s ease-in-out infinite',
      borderRadius:'62% 38% 55% 45% / 52% 58% 42% 48%'}}/>,
    pudding: <div style={{width:96, height:70, borderRadius:'48% 48% 14px 14px / 70% 70% 14px 14px',
      background:`linear-gradient(180deg, #fff 0%, ${color} 45%, ${color}dd)`,
      boxShadow:`0 8px 18px ${color}66`, animation:'jiggle 1.6s ease-in-out infinite'}}/>,
    crystal: <div style={{width:84, height:84, clipPath:'polygon(50% 0%,100% 25%,100% 75%,50% 100%,0% 75%,0% 25%)',
      background:`linear-gradient(135deg, rgba(255,255,255,.95), ${color}bb 55%, rgba(180,225,255,.8))`,
      animation:'crack 2.6s ease-in-out infinite'}}/>,
    jam: <div style={{width:108, height:66, borderRadius:'58% 58% 50% 50% / 60% 60% 40% 40%',
      background:`radial-gradient(ellipse at 38% 28%, rgba(255,220,200,.95), ${color}cc)`,
      boxShadow:`0 8px 18px ${color}55`, animation:'drip 3s ease-in-out infinite'}}/>,
    fluid: <div style={{position:'relative', width:56, height:96, borderRadius:'50% 50% 38% 38% / 40% 40% 55% 55%',
      background:`linear-gradient(180deg, ${color}99, ${color})`}}>
      <div style={{position:'absolute', bottom:-20, left:'50%', transform:'translateX(-50%)', width:9, height:24,
        borderRadius:'0 0 50% 50%', background:color, animation:'drip 2s ease-in-out infinite'}}/></div>,
    cube: <div style={{width:90, height:86, borderRadius:12, border:'2px solid rgba(255,255,255,.85)',
      background:`linear-gradient(160deg, rgba(255,255,255,.96), ${color}bb)`,
      boxShadow:`0 0 24px ${color}88`, animation:'melt 3.4s ease-in-out infinite'}}/>,
  };
  return <div style={wrap}>{el[shape] || el.blob}</div>;
}
const RATING_KEYS = [['hard','硬度'], ['elastic','彈性'], ['brittle','脆度'], ['clear','透明'], ['heat','耐熱']];
function Ratings({r, color}) {
  return (
    <div style={{width:'100%'}}>
      {RATING_KEYS.map(([k, n]) => (
        <div key={k} style={{display:'flex', alignItems:'center', gap:8, margin:'3px 0'}}>
          <div style={{width:30, fontSize:11, color:C.sub}}>{n}</div>
          <div style={{display:'flex', gap:3}}>
            {[1, 2, 3, 4, 5].map(i => (
              <div key={i} style={{width:14, height:8, borderRadius:4,
                background: i <= r[k] ? color : '#ececf0'}}/>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
function MacroPanel({m}) {
  return (
    <div style={{display:'flex', flexDirection:'column', alignItems:'center', gap:8, width:'100%'}}>
      <div style={{fontSize:11, fontWeight:700, color:C.sub, letterSpacing:.5}}>巨觀口感 Macro Result</div>
      <div style={{position:'relative'}}>
        <MacroShape shape={m.shape} color={m.color}/>
        <div style={{position:'absolute', right:-34, top:-14}}><FoodIcon kind={m.icon} c={m.iconC} size={56}/></div>
      </div>
      <div style={{fontSize:15, fontWeight:800, color:C.ink, textAlign:'center'}}>{m.label}</div>
      <div style={{fontSize:12, color:C.ink, background:'#f5f5f7', borderRadius:10, padding:'6px 10px', width:'100%'}}>
        <b>像：</b>{m.like}
      </div>
      <div style={{fontSize:12, color:C.ink, background:'#f5f5f7', borderRadius:10, padding:'6px 10px', width:'100%'}}>
        <b>🥄 湯匙壓下去：</b>{m.spoon}
      </div>
      <Ratings r={m.r} color={m.color === '#F5E6C8' ? '#D4A84B' : m.color}/>
      <div style={{fontSize:10, color:'#a1a1a6', alignSelf:'flex-start'}}>評分為相對示意，會隨濃度、離子與糖量改變</div>
      {m.warning && <div style={{fontSize:11, color:'#c62828', fontWeight:700}}>⚠️ {m.warning}</div>}
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════
   Zone 0 資料（已依文獻修正，見頁尾「本次修訂」）
   ═══════════════════════════════════════════════════════════ */
const ZONE0 = [
  { id:'kgm', name:'KGM 蒟蒻膠', en:'Konjac Glucomannan', color:C.kgm, border:'#A07830', art:<ArtKGM/>,
    pros:['黏度極高，少量就能增稠、保水', '可溶性膳食纖維、熱量低', '與 κ-鹿角菜膠、三仙膠協同強，能做出Q彈有咬勁的口感', '加鹼凝膠熱不可逆，能做耐煮的蒟蒻麵、蒟蒻塊'],
    cons:['溶解慢、容易結塊，要先跟糖或其他粉預混', '鹼凝膠有鹼味，需要浸泡去鹼', '做成小杯果凍有噎嗆風險，台灣、香港、歐盟都有規定（見「法規」分頁）', '黏度高，濃度一高就很難攪拌、充填'],
    kid:['蒟蒻膠像一條超級長的珍珠項鍊，黃色和米色兩種珠子隨便串在一起', '偶爾會戴一頂小帽子（乙醯基）。帽子讓項鍊不會黏成一團，所以能溶在水裡；把帽子拿掉，項鍊就會自己黏起來變成果凍'],
    uni:['β-1,4 連結的甘露糖與葡萄糖無規共聚物（Man：Glc ≈ 1.6：1），C-3 位約 8% 分支', 'C-6 乙醯基（約每 9–19 個殘基 1 個）提供立體障礙與溶解度；鹼處理去乙醯後，鏈間締合形成熱不可逆凝膠'],
    real:['✔ 糖的比例、乙醯基頻率、少量分支：依 JECFA 與文獻比例畫', '✖ 真實鏈長 1,000 顆糖以上，這裡只畫 20 顆；溶液中是隨機捲曲，不是直線'],
    data:{ '分子量':'200–2,000 kDa（JECFA）', '組成':'β-1,4 甘露糖 + 葡萄糖，Man：Glc ≈ 1.6：1', '分支':'C-3 位少量 β-1,3 分支（約 8%）',
      '乙醯基':'約每 9–19 個糖 1 個（C-6 位），增加溶解度', '電荷':'中性（非離子）',
      '凝膠':'單獨：加鹼（pH 9–10）加熱去乙醯 → 熱不可逆凝膠；協同：κ-鹿角菜膠、三仙膠',
      '文獻':'JECFA (1996) Konjac flour spec.；Kök M.S. et al. (2009) Food Hydrocolloids 23:1910' } },
  { id:'kappa', name:'κ-鹿角菜膠', en:'Kappa Carrageenan', color:C.kappa, border:'#1a7da0', art:<ArtKappa/>,
    pros:['少量就能凝膠、成本合理', '凝膠透明，可做清透果凍', '能和牛奶蛋白作用，乳製品（布丁、巧克力牛奶）穩定效果好', '可與 LBG、KGM 協同，調整口感'],
    cons:['單用硬、脆，放久會出水（離水）', '冷凍解凍後結構會破壞、出水', '酸性下加熱會降解，酸性產品要晚一點加入', '需要 K⁺ 才能凝膠得好'],
    kid:['鹿角菜膠像兩條手牽手轉圈圈的項鍊（雙螺旋）', '鉀離子像小磁鐵，把好多條螺旋吸在一起，所以果凍會變硬、變脆，放久了還會流出水'],
    uni:['G4S–DA 交替雙糖重複，每雙糖 1 個硫酸酯；冷卻時發生 coil → helix 構形轉變', 'K⁺ 專一性促進螺旋聚集，形成高模量、易脆裂、會離水（syneresis）的熱可逆凝膠'],
    real:['✔ 交替的雙糖、硫酸根數量、冷卻成螺旋再被 K⁺ 聚集', '✖ 螺旋畫成平面波浪；學界對「單螺旋或雙螺旋」仍有討論'],
    data:{ '分子量':'約 200–800 kDa（商品常見 400–600）', '重複單元':'β-1,3 G4S + α-1,4 3,6-脫水半乳糖（DA）',
      '硫酸根':'每雙糖 1 個（約 25% 重量）', '電荷':'負電', '凝膠':'加熱溶解 → 冷卻成螺旋 → K⁺ 使螺旋聚集；硬脆、會離水、熱可逆',
      '文獻':'Rees D.A. (1972) Biochemical Journal 126:257；Morris E.R., Rees D.A., Robinson G. (1980) J. Mol. Biol. 138:349' } },
  { id:'iota', name:'ι-鹿角菜膠', en:'Iota Carrageenan', color:C.iota, border:'#6b3fa0', art:<ArtIota/>,
    pros:['柔軟有彈性，不太會出水', '冷凍解凍穩定', '攪拌後能回復，適合需要泵送、充填的產品', '遇鈣或牛奶蛋白就能凝膠，適合乳製甜點'],
    cons:['凝膠強度低，單用撐不太住形狀', '需要 Ca²⁺', '跟 LBG 幾乎沒有協同效果', '酸性下加熱同樣會降解'],
    kid:['跟 κ 很像，但每顆珠子都背著帶電的小書包（硫酸根），書包多一倍', '書包太多，螺旋擠不太近，所以做出來的果凍軟軟彈彈，冷凍再退冰也不太會出水'],
    uni:['G4S–DA2S 重複，每雙糖 2 個硫酸酯；靜電排斥限制螺旋緊密聚集', 'Ca²⁺ 橋接形成低模量彈性凝膠，剪切後可回復，凍融穩定、低離水'],
    real:['✔ 硫酸根數量（每雙糖 2 個）、Ca²⁺ 凝膠', '✖ 同 κ：螺旋平面化'],
    data:{ '分子量':'約 200–800 kDa', '重複單元':'G4S + 3,6-脫水半乳糖-2-硫酸（DA2S）', '硫酸根':'每雙糖 2 個（約 32% 重量）',
      '電荷':'強負電', '凝膠':'Ca²⁺ 下形成柔軟彈性凝膠；冷凍解凍穩定、幾乎不離水',
      '文獻':'Morris E.R. et al. (1980) J. Mol. Biol. 138:349；Imeson A.P. (2009) Handbook of Hydrocolloids, 2nd ed.' } },
  { id:'lbg', name:'LBG 刺槐豆膠', en:'Locust Bean Gum', color:C.lbg, border:'#3a7a28', art:<ArtLBG/>,
    pros:['和 κ-鹿角菜膠、三仙膠協同：凝膠變有彈性、減少離水', '冰淇淋中能減少冰晶、讓口感滑順', '中性、不受鹽和 pH 影響'],
    cons:['要加熱到約 80°C 才完全溶解', '單獨不會凝膠', '溶液會混濁，做不出很透明的產品', '角豆收成影響供應，價格容易波動'],
    kid:['刺槐豆膠是一條長項鍊，有些地方掛滿綠色小吊飾，有些地方光禿禿', '光禿禿的地方（平滑區）很黏人，可以貼在別的膠體身上，一起變成果凍'],
    uni:['半乳甘露聚醣：β-1,4 甘露聚醣主鏈 + α-1,6 半乳糖單糖側基，M/G ≈ 3.5–4', '未取代區段（smooth region）可與 κ-鹿角菜膠、三仙膠的有序結構形成鏈間締合，是協同凝膠的關鍵'],
    real:['✔ Man：Gal ≈ 4：1、平滑區 / 毛茸區分布', '✖ 半乳糖到底是成塊還是隨機分布，文獻仍有爭議；這裡畫成成塊方便理解'],
    data:{ '分子量':'約 300 kDa 以上（文獻常見 ~330 kDa）', '組成':'β-1,4 甘露糖主鏈 + α-1,6 半乳糖單糖側枝', 'Man：Gal':'約 3.5–4：1（半乳糖約 20%）',
      '電荷':'中性', '溶解':'需加熱約 80°C 才完全溶解', '凝膠':'單獨不凝膠；平滑區可與 κ-鹿角菜膠、三仙膠協同；洋菜則看海藻來源（見洋菜卡片）',
      '文獻':'Dea I.C.M. et al. (1977) Carbohydrate Research 57:249' } },
  { id:'guar', name:'瓜爾膠', en:'Guar Gum', color:C.guar, border:'#4a7a2a', art:<ArtGuar/>,
    pros:['冷水就能溶解，使用方便', '增稠效率高、價格低', '和三仙膠有黏度協同，可降低總用量', '冰品中能抑制冰晶'],
    cons:['不會凝膠，也很難和 κ 協同成膠', '高溫長時間加熱、或在酸性下，黏度會下降', '用量高時有豆腥味、口感黏糊', '容易結塊，要先分散'],
    kid:['瓜爾膠跟刺槐豆膠是兄弟，但身上的吊飾多一倍，幾乎沒有光禿禿的地方', '所以它很容易溶在冷水裡、變得很黏，可是很難跟別人黏成果凍'],
    uni:['M/G ≈ 2，半乳糖取代度高且分布較均勻，缺乏長的未取代區段', '高度水合、冷水可溶；與三仙膠只有黏度協同（viscosity synergism），不形成凝膠'],
    real:['✔ Man：Gal ≈ 2：1', '✖ 側枝畫成完全規律；真實是近似規律'],
    data:{ '分子量':'約 1,000–2,000 kDa', '組成':'β-1,4 甘露糖主鏈 + α-1,6 半乳糖側枝', 'Man：Gal':'約 2：1（半乳糖約 33%）',
      '電荷':'中性', '溶解':'冷水可溶，黏度很高', '凝膠':'不凝膠；與三仙膠只有「黏度協同」',
      '文獻':'Dea I.C.M. et al. (1977) Carbohydrate Research 57:249' } },
  { id:'xanthan', name:'三仙膠', en:'Xanthan Gum', color:C.xanthan, border:'#a06010', art:<ArtXanthan/>,
    pros:['少量就有黏度；耐酸鹼、耐鹽、耐熱', '懸浮能力強，顆粒、香料不會沉底', '冷熱水都可溶', '剪切變稀：好倒、好吞，停下來又變濃'],
    cons:['用量高時有「黏滑」的口感', '單獨不會凝膠', '溶液略混濁', '容易結塊，要先分散'],
    kid:['三仙膠的主幹像一根硬棒子，每隔一顆珠子就掛一串三顆珠子的小尾巴', '小尾巴帶電，讓棒子撐得直直的。攪拌時會變稀、停下來又變濃，所以醬汁好倒又不會流太快'],
    uni:['纖維素主鏈，每隔一個葡萄糖在 C-3 接上 Man–GlcA–Man 三糖側鏈；內側 Man 多乙醯化、外側 Man 多丙酮酸化', '有序態為剛性螺旋（棒狀），溶液高度假塑性（shear-thinning）、具弱凝膠性，耐鹽、耐酸鹼'],
    real:['✔ 側鏈位置與組成、乙醯基 / 丙酮酸位置', '✖ 真實是五重螺旋、側鏈會折回貼著主鏈；這裡攤平畫，方便看側鏈'],
    data:{ '分子量':'約 2,000–20,000 kDa', '重複單元':'β-1,4 葡萄糖 ×2 + 三糖側鏈（Man–GlcA–Man）',
      '取代基':'內側 Man 常有乙醯基；外側 Man 常有丙酮酸（比例依菌株）', '電荷':'負電（GlcA、丙酮酸）',
      '特性':'剪切變稀、耐鹽、耐酸鹼（約 pH 3–11）', '凝膠':'單獨不凝膠；與 LBG、KGM 協同成膠',
      '文獻':'Jansson P.E., Kenne L., Lindberg B. (1975) Carbohydrate Research 45:275' } },
  { id:'cmc', name:'CMC 羧甲基纖維素', en:'Carboxymethyl Cellulose', color:C.cmc, border:'#3a6a88', art:<ArtCMC/>,
    pros:['溶液透明', '冷熱水都可溶、價格低', '酸性乳飲中能防止蛋白質沉澱', '保水、在冰品中減少冰晶'],
    cons:['不會凝膠', 'pH 太低時黏度下降，甚至析出', '遇到多價金屬離子（如 Al³⁺、Fe³⁺）可能沉澱', '屬於化學改質的纖維素，不利「天然 / 清潔標章」訴求'],
    kid:['CMC 是把纖維素（植物的骨架）裝上很多藍色小水滴，讓它能溶在水裡', '小水滴都帶負電、互相推開，鏈會伸得長長的，讓飲料變稠，但不會變成果凍'],
    uni:['纖維素羧甲基化，食品級 DS 約 0.6–0.95；陰離子聚電解質', '靜電排斥使鏈伸展、流體力學體積大而增稠；可吸附於酪蛋白，在酸性乳飲中提供靜電與空間穩定'],
    real:['✔ 主鏈與取代基位置', '✖ 取代基其實分布在 C-2/C-3/C-6 不同位置，這裡只畫上下兩側'],
    data:{ '分子量':'約 90–700 kDa（黏度等級決定）', '重複單元':'β-1,4 葡萄糖，部分 –OH 被 –CH₂COO⁻ 取代',
      '取代度 DS':'食品級多為 0.6–0.95', '電荷':'負電', '特性':'取代度高 → 溶解度、耐鹽性較好；黏度主要由分子量決定',
      '凝膠':'不凝膠（增稠、保水、防蛋白沉澱）', '文獻':'Whistler R.L. & BeMiller J.N. (1993) Industrial Gums, 3rd ed.' } },
  { id:'ha-gellan', name:'HA 高醯基結蘭膠', en:'High Acyl Gellan', color:C.haGellan, border:'#b04060', art:<ArtHAGellan/>,
    pros:['極低用量就能懸浮顆粒（植物奶、果粒飲）', '軟、有彈性、幾乎不出水', '熱可逆，可加熱調整'],
    cons:['凝固溫度高（約 70–80°C），充填前容易提早凝固', '霧白不透明', '高糖、低 pH 下不易水合，要先溶好再加糖、加酸', '價格比鹿角菜膠高'],
    kid:['結蘭膠是四顆珠子一組的雙螺旋；高醯基版本身上長滿粉紅小毛球', '毛球把螺旋隔開，它們只能輕輕牽手，所以做出來的東西軟軟 Q Q、霧霧的'],
    uni:['四糖重複 Glc–GlcA–Glc–Rha；3-連結 Glc 上帶甘油酸基（約 1 個 / 重複）與乙醯基（約 0.5 個 / 重複）', '醯基阻礙雙螺旋緊密聚集，形成低模量、高彈性、幾乎無熱遲滯的凝膠（約 70–80°C 凝固 / 融化）'],
    real:['✔ 四糖重複、醯基數量', '✖ 醯基真實大小比毛球小很多；放大是為了說明「擋住」的效果'],
    data:{ '分子量':'約 1,000–2,000 kDa', '醯基':'每重複單元約 1 個甘油酸基 + 每 2 個單元 1 個乙醯基',
      '電荷':'負電', '凝膠':'不需外加離子；約 70–80°C 凝固，加熱至相近溫度又融化（熱可逆）',
      '口感':'軟、有彈性、不脆、不太出水、霧狀不透明', '文獻':'Morris E.R., Nishinari K., Rinaudo M. (2012) Food Hydrocolloids 28:373；Mao R. et al. (2000) Carbohydrate Polymers 41:331' } },
  { id:'la-gellan', name:'LA 低醯基結蘭膠', en:'Low Acyl Gellan', color:C.laGellan, border:'#1a5a90', art:<ArtLAGellan/>,
    pros:['極低用量就能凝膠', '非常透明，風味釋放佳', 'Ca²⁺ 足夠時很耐熱（接近熱不可逆）'],
    cons:['硬、脆，容易碎', '容易離水', '對離子濃度很敏感：太少不凝、太多反而變弱、變混濁', '需要另外補鈣或鎂'],
    kid:['把毛球拿掉，螺旋就變得滑溜溜', '鈣離子像釘書針，把螺旋一條條釘得整整齊齊，所以變成硬硬脆脆、亮晶晶的水晶凍'],
    uni:['脫醯後雙螺旋可緊密聚集；GlcA 羧基經 Ca²⁺ / Mg²⁺ 橋接（K⁺、Na⁺ 以電荷屏蔽促進）', '形成高模量、低斷裂應變、高透明度凝膠；陽離子足量時熔點大幅上升'],
    real:['✔ 螺旋聚集 + 二價陽離子橋接', '✖ 嚴格的「蛋盒模型」是描述海藻酸與低酯果膠；結蘭膠是「螺旋聚集」機制，概念相近但不相同'],
    data:{ '分子量':'約 200–500 kDa（去醯基過程會降解）', '醯基':'幾乎全部去除', '電荷':'負電（COO⁻ 外露）',
      '凝膠':'需要 Ca²⁺、Mg²⁺（或較高濃度 K⁺、Na⁺）；硬、脆、透明；Ca²⁺ 足夠時接近熱不可逆',
      '口感':'切口乾淨、碎裂、像水晶凍', '文獻':'Morris E.R. et al. (2012) Food Hydrocolloids 28:373；Mao R. et al. (2000) Carbohydrate Polymers 41:331' } },
  { id:'hm-pectin', name:'HM 高甲氧基果膠', en:'High Methoxyl Pectin', color:C.hmPectin, border:'#c02020', art:<ArtHMPectin/>,
    pros:['傳統果醬的標準膠體，透明有光澤', '酸性下穩定', '來自柑橘皮、蘋果渣，天然形象好'],
    cons:['一定要高糖（> 55%）＋ 低 pH，不適合低糖產品', '凝膠後不能再加熱融化重來', '凝固速度（快凝 / 慢凝）要依製程選對規格'],
    kid:['果膠是一串紅色珠子，高甲氧基果膠大部分珠子都戴著「Me」帽子', '要變成果醬，得加很多糖把水搶走、加酸讓珠子不再互相推開，鏈才會靠在一起'],
    uni:['α-1,4 聚半乳糖醛酸，酯化度 DE > 50%，間雜 RG-I 毛茸區', '低 pH 抑制羧基解離、高可溶性固形物降低水活性，促使甲酯疏水締合與氫鍵形成接合區'],
    real:['✔ 酯化度、鼠李糖彎折與毛茸區', '✖ 真實的毛茸區（RG-I）側鏈很長很複雜，這裡只畫 3 顆代表'],
    data:{ '分子量':'約 50–150 kDa', '主鏈':'α-1,4 半乳糖醛酸（夾雜少量鼠李糖）', '酯化度 DE':'> 50%（常見 55–75%）',
      '電荷':'弱負電', '凝膠':'pH 約 2.8–3.5 + 可溶性固形物 > 55%；疏水作用 + 氫鍵，不需 Ca²⁺',
      '文獻':'Oakenfull D. & Scott A. (1984) J. Food Science 49:1093；May C.D. (1990) Carbohydrate Polymers 12:79' } },
  { id:'lm-pectin', name:'LM 低甲氧基果膠', en:'Low Methoxyl Pectin', color:C.lmPectin, border:'#c05010', art:<ArtLMPectin/>,
    pros:['不需要高糖，適合低糖果醬、優格果粒', 'pH 範圍寬', '凝膠可加熱再融化（熱可逆）'],
    cons:['需要鈣，而且對鈣量很敏感：太多會提早凝膠、出現顆粒感', '原料本身的鈣（例如水果、牛奶）會影響結果，要實測調整'],
    kid:['低甲氧基果膠的帽子很少，一整段都帶負電', '鈣離子像雞蛋，剛好卡進兩條鏈中間的「蛋盒」，把它們扣在一起——不用加很多糖也能做果醬'],
    uni:['DE < 50%，連續未酯化的 GalA 區段可形成接合區', 'Ca²⁺ 與兩條鏈的羧基、羥基配位形成 egg-box 二聚體並進一步聚集；不依賴高糖與低 pH'],
    real:['✔ 蛋盒模型就是為這類多醣提出的', '✖ 真實蛋盒是鏈扭成 2 重螺旋後對齊；這裡畫成直線'],
    data:{ '分子量':'約 50–150 kDa', '酯化度 DE':'< 50%（常見 20–45%；另有醯胺化型）', '電荷':'較強負電',
      '凝膠':'Ca²⁺ 蛋盒交聯；不需高糖，pH 範圍寬', '文獻':'Grant G.T. et al. (1973) FEBS Letters 32:195；Braccini I. & Pérez S. (2001) Biomacromolecules 2:1089' } },
  { id:'arabic', name:'阿拉伯膠', en:'Gum Arabic (Acacia senegal)', color:C.arabic, border:'#806020', art:<ArtArabic/>,
    pros:['濃度很高仍然不黏', '乳化效果好：飲料香精乳化液的標準材料', '可成膜包覆（糖衣、香料微膠囊）', '可溶性膳食纖維'],
    cons:['產地集中（如蘇丹、查德），價格和供應波動大', '乳化需要較高用量', '幾乎不增稠', '天然原料，批次之間有差異'],
    kid:['阿拉伯膠大部分（約 9 成）是一塊塊扁扁、緊緊的「醣餅乾」，所以很濃也不黏', '少部分是一條蛋白質小繩子，上面掛滿醣；繩子那頭會抓住油，讓油滴不會黏在一起'],
    uni:['AG 部分（約 88%）：高度分支的阿拉伯半乳聚醣（只含少量胜肽），形狀是薄扁橢球', 'AGP 部分（約 10%）：富含羥脯胺酸的長多胜肽骨架，以 O-糖苷鍵接上醣側鏈；胜肽吸附油水界面、醣鏈提供空間穩定'],
    real:['✔ 兩大組成：AG（約 88%，扁平醣盤）與 AGP（約 10%，蛋白質骨架 + 醣）', '✖ AGP 的醣是「少數大塊」（花束模型）還是「很多小撮沿著繩子」（毛繩模型），學界仍有兩派；這裡畫成大塊比較好看清楚'],
    data:{ '分子量':'平均約 300–800 kDa；AG 約 290 kDa，AGP 可達約 2,000 kDa',
      '組成':'AG 約 88% ＋ AGP 約 10% ＋ GP 約 1%（Randall 1989）',
      '醣的部分':'是碳水化合物沒錯，但不是「長直鏈」：β-1,3 半乳糖主鏈上有大量 β-1,6 半乳糖分支，末端接 Ara、Rha、GlcA，整體縮成緊密、扁平的團塊',
      '蛋白質':'總量約 2%。AGP 的蛋白質是富含羥脯胺酸、約 400 個胺基酸的長鏈，被醣包住而伸展，不會摺成一般的球狀蛋白顆粒',
      '電荷':'弱負電（GlcA）', '特性':'可溶到約 50% 仍低黏度；優良乳化劑（飲料香精乳化）',
      '文獻':'Randall R.C., Phillips G.O., Williams P.A. (1989) Food Hydrocolloids 3:65；Qi W., Fong C., Lamport D.T.A. (1991) Plant Physiology 96:848；Sanchez C. et al. (2008) Biophysical Journal 94:629' } },
  { id:'agar', name:'洋菜（寒天）', en:'Agar', color:C.agar, border:'#1f7a6c', art:<ArtAgar/>,
    pros:['不用加離子、糖或酸就能凝膠', '凝固後很耐熱，約 85°C 才融化，適合常溫流通', '少量就能凝膠：食品中做凝膠用，用量通常不超過 1%', '植物性（紅藻）'],
    cons:['冷水不溶，要煮沸才溶得開', '口感硬、脆，沒有入口即化感', '放久會出水', '不同海藻來源差異大，換貨源要重新試'],
    kid:['洋菜是從紅色海藻來的，兩條項鍊會手牽手轉成麻花', '它很特別：變涼到體溫附近才凝固，可是凝固後要很燙才會融化，所以夏天放在外面也不怕'],
    uni:['凝膠成分為瓊脂糖（agarose）：β-1,3-D-半乳糖與 α-1,4-3,6-脫水-L-半乳糖交替；另含帶電、不凝膠的 agaropectin', '冷卻時形成螺旋並聚集；凝固（約 32–43°C）與融化（約 85°C）溫差大，屬明顯熱遲滯（hysteresis）'],
    real:['✔ 雙糖交替、不需離子就能聚集', '✖ 只畫瓊脂糖，沒有畫 agaropectin；螺旋畫成平面波浪'],
    data:{ '分子量':'未降解瓊脂糖約 120 kDa', '重複單元':'β-1,3 半乳糖 + α-1,4 3,6-脫水-L-半乳糖', '電荷':'瓊脂糖近中性',
      '溶解':'冷水不溶，沸水可溶', '凝膠':'1.5% 溶液約 32–43°C 凝固（依海藻來源），約 85°C 才融化；熱可逆', 'pH':'約 5–8 較適合',
      '用量':'做凝膠時最多約 1%（FAO）',
      '與 LBG':'看海藻來源：Gelidium 洋菜 1.33% + LBG 0.17% 時強度最高，再多就下降；Gracilaria 洋菜加 LBG 反而變弱（FAO）',
      '文獻':'Armisen R. & Galatas F. (1987) FAO Fisheries Technical Paper 288, Ch.1 Agar' } },
  { id:'alginate', name:'海藻酸鈉', en:'Sodium Alginate', color:C.alginate, border:'#2f6b45', art:<ArtAlginate/>,
    pros:['冷水可溶，室溫遇鈣就凝膠，不用加熱', '鈣凝膠加熱到 100°C 仍不融化，適合要再煮、再烤的產品', '可做晶球（爆珠）、人造魚卵、重組食品', '可選規格：高 G 較硬、高 M 較軟有彈性'],
    cons:['遇鈣反應很快，容易結塊不均，要控制鈣的釋放', '酸性下會析出海藻酸，不適合直接用在酸性飲料（可改用 PGA）', '硬水、牛奶裡的鈣會妨礙溶解', '台灣有用量上限：10 g/kg 以下'],
    kid:['海藻酸鈉來自褐色海藻，由深綠、淺綠兩種珠子串成', '一碰到鈣，深綠色那段就像蛋盒夾住雞蛋一樣扣起來，馬上變成果凍。珍珠一樣的「爆珠」就是這樣做的'],
    uni:['β-1,4-D-甘露糖醛酸（M）與 α-1,4-L-古羅糖醛酸（G）的線性嵌段共聚物，含 GG、MM、MG 段', 'G 段與 Ca²⁺ 協同結合成 egg-box 接合區，凝膠熱不可逆；G 比例越高越剛硬，Mg²⁺ 不會使其凝膠'],
    real:['✔ G / M 分段、Ca²⁺ 只扣在 G 段（蛋盒模型）', '✖ 真實 G 段是折起來的，這裡畫成直線；M / G 比例依海藻種類差很多'],
    data:{ '分子量':'商品約 32–400 kDa', '組成':'M 與 G 兩種糖醛酸；M/G 例：Macrocystis 約 1.6、L. hyperborea 約 0.45', '電荷':'負電（COO⁻）',
      '溶解':'冷水可溶；硬水與牛奶中較難水合', 'pH':'約 5–9 最穩定；快速降到 pH 2 會析出海藻酸', '凝膠':'Ca²⁺ 蛋盒交聯，熱不可逆；約 pH 3–4 也可形成酸凝膠（加熱會變軟）',
      '用量':'台灣上限 10 g/kg',
      '文獻':'Grant G.T. et al. (1973) FEBS Letters 32:195；Lee K.Y. & Mooney D.J. (2012) Progress in Polymer Science 37:106；McHugh D.J. (1987) FAO Fisheries Technical Paper 288, Ch.2 Alginates' } },
  { id:'pga', name:'PGA 海藻酸丙二醇酯', en:'Propylene Glycol Alginate', color:C.pga, border:'#6b7a1a', art:<ArtPGA/>,
    pros:['耐酸：pH 3–4 室溫下穩定，適合酸性飲料', '高酯化度規格不太受鈣影響，可用在乳品', '能穩定啤酒泡沫、讓果汁中的果肉懸浮', '同時有增稠和乳化穩定效果'],
    cons:['幾乎不凝膠，不能取代海藻酸鈉做爆珠', 'pH 高於 6 黏度很快下降，不適合中性偏鹼產品', '化學改質原料，不利「清潔標章」訴求', '台灣有用量上限：10 g/kg 以下'],
    kid:['PGA 是海藻酸鈉的親戚，大部分珠子都穿上了「PG」雨衣', '穿了雨衣就不怕酸、也不太會被鈣抓住，所以可以放進酸酸的飲料，還能讓啤酒泡泡撐久一點'],
    uni:['海藻酸羧基與環氧丙烷反應生成的部分酯，酯化度一般約 50–90%', '酯化降低負電荷，酸中不易析出、對 Ca²⁺ 不敏感；酯化度低於約 60% 時仍會與鈣作用而增稠'],
    real:['✔ 大部分羧基被酯化、少數保留負電', '✖ 酯化位置是隨機的，這裡畫得較整齊'],
    data:{ '分子量':'約 10–600 kDa', '酯化度':'約 50–90%；80–85% 的規格耐鈣、可用於乳品', '電荷':'弱負電（未酯化部分）',
      'pH':'pH 3–4 室溫穩定；低於 2 或高於 6 黏度很快下降', '凝膠':'一般不凝膠；酯化度 < 60% 遇鈣可形成軟凝膠', '用量':'台灣上限 10 g/kg；歐盟啤酒上限 100 mg/kg',
      '安全評估':'EFSA 2018：在核准用量下無安全疑慮',
      '文獻':'EFSA ANS Panel (2018) EFSA Journal 16(7):5371；McHugh D.J. (1987) FAO Fisheries Technical Paper 288, Ch.2 Alginates' } },
  { id:'citrus', name:'柑橘纖維', en:'Citrus Fiber', color:C.citrus, border:'#9a6210', art:<ArtCitrus/>,
    pros:['吸水、保水強，減少出水', '有「屈服值」：靜置撐得住、攪拌就流動，適合醬料、餡料', '來自柑橘加工副產物，天然形象好', '不靠離子、糖或酸，配方彈性大'],
    cons:['不會溶成透明液體，溶液混濁', '不能取代凝膠劑做出 Q 彈果凍', '要足夠的剪切（均質）才能發揮效果', '不同品牌的成分、粒徑、吸水力差很多，不能直接等量替換'],
    kid:['柑橘纖維不是一條項鍊，而是橘子皮和果肉裡細細的「小毛線」', '攪拌打開後，毛線會勾成一張網，把水卡在裡面，所以醬料不容易出水'],
    uni:['以纖維素微纖維為骨架的細胞壁材料，另含果膠、半纖維素與少量蛋白質；屬分散的不溶性網絡，不是真溶液', '高壓均質打散微纖維網絡、但保留單根微纖維；分散液具觸變性與屈服應力'],
    real:['✔ 微纖維束互相纏成網、把水留在空隙', '✖ 單根微纖維直徑只有 3–4 nm，這裡放大很多，也沒有畫出殘留的果膠'],
    data:{ '組成':'依製程差很多；一款文獻樣品為纖維素 60%、半纖維素 3.4%、蛋白質類 5%', '尺寸':'微纖維直徑約 3–4 nm', '溶解':'不溶，靠剪切分散',
      '流動性':'有屈服應力、觸變性（文獻測試濃度 0.4–2.0%）', '均質效果':'柳橙果肉經高壓均質後，屈服應力約增為 2 倍', '凝膠':'不形成典型凝膠，是纖維網絡',
      '文獻':'Serial M.R. et al. (2021) Food Structure 30:100237；Van Buggenhout S. et al. Influence of high-pressure homogenization on functional properties of orange pulp' } },
  { id:'gelatin', name:'動物明膠', en:'Gelatin (240 / 160 Bloom)', color:C.gel, border:'#3050A0', art:<ArtGelatin/>,
    pros:['入口即化（接近體溫就融化）', '彈性好、透明', '可起泡、成膜（棉花糖、膠囊）'],
    cons:['非素食；豬 / 牛來源有宗教飲食限制', '不耐熱：夏天或常溫流通容易融化', '新鮮鳳梨、奇異果、木瓜的蛋白酶會分解明膠，讓果凍凝不起來'],
    kid:['明膠是從膠原蛋白來的三條蛋白質繩子', '冰起來時繩子會一小段一小段重新纏成三股辮子，就變成果凍；一放進嘴巴（體溫）辮子就散開，所以入口即化'],
    uni:['Gly–X–Y 重複（X、Y 多為 Pro、Hyp），由膠原熱變性取得', '冷卻時部分片段回復成右旋三股超螺旋（每條鏈為左旋），作為物理交聯點；熔點約 30–35°C（依 Bloom 與濃度）'],
    real:['✔ 部分回復膠原三股螺旋的凝膠機制', '✖ 胺基酸畫成同色珠子；真實每 3 個胺基酸就有 1 個甘胺酸'],
    data:{ '分子量':'約 50–300 kDa（Bloom 越高通常越大）', '序列':'Gly–X–Y 重複（X、Y 常為 Pro、Hyp）',
      '螺旋':'每條鏈是左旋，三條鏈纏成右旋超螺旋', '電荷':'兩性（A 型 pI 約 7–9；B 型約 4.7–5.4）',
      '凝膠':'冷藏凝固；約 30–35°C 融化（依 Bloom 與濃度）→ 入口即化，但不耐熱、非植物性',
      '文獻':'Haug I.J. & Draget K.I. (2011) Handbook of Food Proteins；Ward A.G. & Courts A. (1977) The Science and Technology of Gelatin' } },
];

/* ═══════════════════════════════════════════════════════════
   系統資料（Zone 1–4）
   level: strong / medium / weak / none / single
   ═══════════════════════════════════════════════════════════ */
const LEVEL = {
  strong: { t:'強協同', c:'#1e8e3e', bg:'#e6f4ea' },
  medium: { t:'中等協同', c:'#0071e3', bg:'#e8f1fc' },
  visc:   { t:'黏度協同（不成膠）', c:'#a06010', bg:'#fdf1e3' },
  weak:   { t:'協同很弱 / 幾乎沒有', c:'#b45309', bg:'#fff4e5' },
  none:   { t:'不是協同，是分工', c:'#6e6e73', bg:'#f2f2f7' },
  single: { t:'單一膠體', c:'#6e6e73', bg:'#f2f2f7' },
};
const ZONES = [
  { id:0, name:'Zone 0', sub:'分子鏈長什麼樣', color:'#0071e3', systems:[] },
  { id:1, name:'Zone 1', sub:'協同凝膠', color:'#1e8e3e', systems:[
    { id:'kgm-kappa', short:'KGM+κ', title:'KGM + κ-鹿角菜膠', app:'蒟蒻凍條、彈Q果凍', level:'strong', dia:<DiaKGMKappa/>,
      arrow:'加熱溶解 → 冷卻', ions:['K⁺'],
      mech:'κ 冷卻後形成螺旋並被 K⁺ 聚集；KGM 的光滑長段被認為會貼附在 κ 螺旋表面，把原本硬脆的網子變得更韌、更有彈性、離水減少。貼附的確切方式學界仍有爭論（另一派認為兩者主要是相分離），但「凝膠強度明顯高於單獨使用」是一致的實驗結果。',
      cond:'需加熱完全溶解；K⁺ 促進；熱可逆（加熱會融化）；比例需依目標口感試配',
      lit:['Kohyama K., Iida H., Nishinari K. (1993) Food Hydrocolloids 7:213 — KGM + κ 混合凝膠', 'Goycoolea F.M., Morris E.R., Gidley M.J. (1995) Carbohydrate Polymers 28:351 — 稀溶液協同作用篩選'],
      m:{ label:'彈Q有咬勁', icon:'jelly', iconC:'#7EC8E3', like:'蒟蒻凍條、Q彈果凍', spoon:'壓下去會回彈，用力才裂開', shape:'sphere', color:C.kappa,
        r:{hard:3, elastic:5, brittle:2, clear:3, heat:3}, pos:68 } },
    { id:'kappa-lbg', short:'κ+LBG', title:'κ-鹿角菜膠 + LBG', app:'果凍、布丁、冰淇淋穩定劑', level:'strong', dia:<SynCompare/>,
      arrow:'加熱溶解 → 冷卻', ions:['K⁺'],
      mech:'只用 κ 時，冷卻後的螺旋被 K⁺ 越拉越緊、聚成一大束，網子收縮就把水擠出來（離水），口感硬又脆。加入 LBG 後，電子顯微鏡觀察到 LBG 會阻礙 κ 螺旋彼此聚集（Lundin & Hermansson 1995）：螺旋不能抱太緊，所以變軟、變有彈性；LBG 毛茸的半乳糖側枝又能抓住水，冷藏放置時比較不會出水。文獻也量到加入 LBG 後離水減少、斷裂前可拉伸得更長（Murayama 等 1990）。',
      cond:'需加熱溶解（LBG 約 80°C）；K⁺ 促進；熱可逆；LBG 會讓凝膠稍微混濁',
      lit:['Lundin L. & Hermansson A.M. (1995) Carbohydrate Polymers 28:91 — LBG 阻礙 κ 螺旋自我聚集（TEM 觀察）', 'Murayama A., Osako S., Kawabata A. (1990) 日本家政學會誌 41:133 — 加 LBG 減少離水、斷裂應變增加；κ：LBG 為 7：3 或 6：4（含 0.25% KCl）時斷裂能最高', 'Tako M. & Nakamura S. (1986) Agricultural and Biological Chemistry 50:2817 — κ + LBG 協同'],
      m:{ label:'有彈性、不出水', icon:'pudding', like:'雞蛋布丁、彈性果凍', spoon:'會凹下再回彈，切面濕潤不出水', shape:'pudding', color:'#8CC9B0',
        r:{hard:3, elastic:4, brittle:2, clear:2, heat:3}, pos:55 } },
    { id:'jelly', short:'果凍', title:'果凍：κ-鹿角菜膠 + KGM + LBG', app:'市售果凍粉、植物性果凍', level:'strong', dia:<SynCompare kgm={true}/>,
      arrow:'加熱溶解 → 冷卻', ions:['K⁺'],
      mech:'κ 提供螺旋骨架；KGM 長鏈貢獻韌性與咬勁；LBG 擋在螺旋之間不讓它們抱太緊（變軟、有彈性），半乳糖側枝抓住水（冷藏不出水）。這是業界常見的複配思路；三者的最佳比例沒有通用答案，需依目標口感（偏 Q 或偏嫩）試配。',
      cond:'需加熱溶解；K⁺ 促進；熱可逆；比例依目標口感調整。⚠️ 含蒟蒻的小型果凍各國有限制，見「法規」分頁',
      lit:['Kohyama K. et al. (1993) Food Hydrocolloids 7:213', 'Tako M. & Nakamura S. (1986) Agric. Biol. Chem. 50:2817', 'Williams P.A. & Phillips G.O. eds. (2009) Handbook of Hydrocolloids, 2nd ed.'],
      m:{ label:'Q彈滑嫩', icon:'jelly', iconC:'#FF9EB5', like:'台灣市售杯裝果凍', spoon:'彈回來，口中慢慢碎開不黏牙', shape:'sphere', color:'#6BB88A',
        r:{hard:3, elastic:5, brittle:1, clear:3, heat:3}, pos:62 } },
    { id:'tofu-pudding', short:'豆花 ι+LBG', title:'豆花：ι-鹿角菜膠 + LBG', app:'植物膠豆花、嫩布丁（傳統豆花其實是大豆蛋白凝膠，見下方比較）', level:'weak', dia:<DiaIotaLBG/>,
      arrow:'加熱溶解 → 冷卻', ions:['Ca²⁺'],
      mech:'⚠️ 誠實說明：稀溶液篩選實驗中，ι-鹿角菜膠與 LBG 在 KCl 裡沒有作用；在 CaCl₂ 裡混合後黏度反而下降，可能有少量締合，但沒有連成網子。和 κ 那種明顯的協同凝膠不同（ι 的硫酸根多一倍，螺旋表面不適合 LBG 的平滑區貼附）。豆花的柔嫩彈性主要來自 ι 本身遇 Ca²⁺（豆漿本身就有鈣）形成的軟彈凝膠；LBG 在配方裡主要負責滑順口感與保水。如果想要「更有支撐但仍滑嫩」，常見做法是加入少量 κ，讓 LBG 有對象可以協同。',
      cond:'需加熱溶解；Ca²⁺（豆漿鈣、乳酸鈣）促進；冷凍解凍穩定',
      lit:['Goycoolea F.M., Morris E.R., Gidley M.J. (1995) Carbohydrate Polymers 28:351 — ι + LBG：KCl 中無作用；CaCl₂ 中混合後黏度下降，未形成網絡', 'Morris E.R. et al. (1980) J. Mol. Biol. 138:349 — 鹿角菜膠離子專一性聚集',
        '日本食品科學工學會誌 (2005) 52(3):114 — GDL、CaSO₄、MgCl₂ 等凝固劑對豆腐凝膠的比較', 'Journal of Texture Studies 45(1):62 (2014) — CaSO₄ 與 GDL 軟豆腐型凝膠比較'],
      alts:[
        ['傳統豆花：豆漿 + 石膏（硫酸鈣）', 'Ca²⁺ 在大豆蛋白之間搭橋 → 蛋白質凝膠（不是植物膠）', '軟嫩細緻，略帶脆感', '常加地瓜粉 / 樹薯粉讓口感更綿、更Q'],
        ['豆漿 + 鹽滷（氯化鎂）', 'Mg²⁺ 搭橋，原理同上', '更滑嫩', '加太多會苦，技術門檻較高'],
        ['豆漿 + GDL 內酯', '慢慢水解成葡萄糖酸，pH 下降讓蛋白質凝結', '極細緻、像果凍', '常與硫酸鈣併用；盒裝豆花常見'],
        ['κ + ι + LBG', 'κ 給支撐並和 LBG 協同，ι 給彈性、減少出水', '可切、滑嫩、不太出水', '植物膠豆花 / 布丁粉常見思路，比例需試配'],
        ['HA 結蘭膠（可混少量 LA）', '醯基擋住螺旋 → 鬆軟彈性網；混 LA 可調硬度', '軟彈、不出水、霧白', '約 70–80°C 就凝固，充填前要保溫'],
        ['澱粉（玉米、樹薯、葛粉）', '糊化後冷卻，直鏈澱粉回凝形成網子', '綿密、較厚重', '放久會老化出水；常與膠體併用'],
        ['明膠（吉利丁）', '冷卻形成三股螺旋交聯', '滑嫩、入口即化', '非素食；加熱或放在室溫會融化'],
      ],
      m:{ label:'滑嫩、會晃', icon:'douhua', like:'豆花、嫩布丁', spoon:'輕輕就切開，切面滑順，會晃動', shape:'pudding', color:C.iota,
        r:{hard:1, elastic:3, brittle:1, clear:2, heat:3}, pos:28 } },
    { id:'xanthan-lbg', short:'三仙膠+LBG', title:'三仙膠 + LBG', app:'寵物罐頭、果凍、冰品', level:'strong', dia:<DiaXanthanLBG/>,
      arrow:'混合加熱 → 冷卻', ions:[],
      mech:'兩者單獨都不會凝膠，混在一起卻能形成有彈性、熱可逆的凝膠。主流解釋是 LBG 的平滑區與三仙膠骨架結合；三仙膠在有序（螺旋）與無序狀態都可能參與。文獻多報告最大協同在 1：1 附近。',
      cond:'加熱混合後冷卻效果最好；LBG 的甘露糖：半乳糖比越高，凝膠越強',
      lit:['Copetti G., Grassi M., Lapasin R., Pricl S. (1997) Glycoconjugate Journal 14:951', 'Dea I.C.M. et al. (1977) Carbohydrate Research 57:249'],
      m:{ label:'有彈性、偏軟', icon:'gummy', iconC:'#F7B955', like:'軟糖芯、寵物肉凍', spoon:'壓下去整塊變形再回彈', shape:'blob', color:'#F7B955',
        r:{hard:2, elastic:4, brittle:1, clear:2, heat:2}, pos:45 } },
    { id:'xanthan-kgm', short:'三仙膠+KGM', title:'三仙膠 + KGM', app:'低熱量果凍、素食加工品', level:'strong', dia:<DiaXanthanKGM/>,
      arrow:'混合加熱 → 冷卻', ions:[],
      mech:'機制類似三仙膠 + LBG，但 KGM 沒有半乳糖側枝，可結合的光滑段更多，所以通常比 LBG 更強更韌。研究指出依三仙膠構形不同，可能有兩種結合方式，形成融點不同的凝膠；在 pH > 6 加熱處理還可做成熱不可逆凝膠（專利）。',
      cond:'加熱後冷卻；鹽濃度會影響三仙膠構形與凝膠融點',
      lit:['Abbaszadeh A., MacNaughtan W., Sworn G., Foster T.J. (2016) Carbohydrate Polymers 144:168', 'US Patent 4,894,250 — 三仙膠 + 葡甘露聚醣熱不可逆凝膠'],
      m:{ label:'韌、有咬勁', icon:'jelly', iconC:'#B9A6E0', like:'蒟蒻果凍、素食加工品的Q彈感', spoon:'很難一次壓斷，會彈開', shape:'sphere', color:'#E8A33C',
        r:{hard:3, elastic:5, brittle:1, clear:2, heat:3}, pos:72 } },
    { id:'xanthan-guar', short:'三仙膠+瓜爾膠', title:'三仙膠 + 瓜爾膠', app:'醬汁、飲料、沙拉醬', level:'visc', dia:<DiaXanthanGuar/>,
      arrow:'冷水混合', ions:[],
      mech:'跟 LBG 不同，瓜爾膠幾乎每隔一顆甘露糖就有半乳糖側枝，沒有足夠的平滑區可以黏合三仙膠，所以兩者只會互相纏繞（側枝越多、越規律，越難互相貼合）。結果是黏度明顯比相加還高，但不會形成凝膠。',
      cond:'冷水即可；耐酸、耐鹽、耐溫度變化',
      lit:['Dea I.C.M. et al. (1977) Carbohydrate Research 57:249'],
      m:{ label:'濃稠、可倒', icon:'sauce', iconC:'#C9D98A', like:'沙拉醬、勾芡醬汁', spoon:'湯匙舀起會緩緩流下，不會成塊', shape:'fluid', color:'#C9D98A',
        r:{hard:0, elastic:1, brittle:0, clear:3, heat:4}, pos:10 } },
  ]},
  { id:2, name:'Zone 2', sub:'單一膠體凝膠', color:'#c05010', systems:[
    { id:'ha-gellan', short:'HA 結蘭膠', title:'HA 高醯基結蘭膠', app:'植物奶懸浮、奶酪、柔軟甜點', level:'single', dia:<DiaHAGellan/>,
      arrow:'加熱 → 冷卻（約 70–80°C 凝固）', ions:[],
      mech:'醯基像毛球一樣擋在螺旋外面，螺旋無法緊密聚集，只能形成鬆散、柔軟、有彈性的網子。凝固和融化溫度很接近（幾乎沒有熱遲滯）。',
      cond:'不需外加離子；熱可逆；高糖、低 pH 會影響溶解，建議先水合再加糖酸',
      lit:['Morris E.R., Nishinari K., Rinaudo M. (2012) Food Hydrocolloids 28:373', 'Mao R., Tang J., Swanson B.G. (2000) Carbohydrate Polymers 41:331'],
      m:{ label:'軟彈、不脆', icon:'panna', iconC:'#FFC2D1', like:'奶酪、麻糬感甜點', spoon:'會凹陷變形，不會裂開', shape:'blob', color:C.haGellan,
        r:{hard:1, elastic:4, brittle:1, clear:1, heat:3}, pos:35 } },
    { id:'la-gellan-ca', short:'LA 結蘭膠+Ca', title:'LA 低醯基結蘭膠 + Ca²⁺', app:'水晶凍、透明果凍、植物培養基', level:'single', dia:<DiaLAGellan/>,
      arrow:'+ Ca²⁺ → 冷卻', ions:['Ca²⁺'],
      mech:'醯基拿掉後螺旋變光滑，Ca²⁺ 可以在相鄰螺旋的羧基之間「搭橋」，讓螺旋排得又緊又整齊，形成硬、脆、透明的凝膠。（注意：這是「螺旋聚集」機制；嚴格的蛋盒模型是用在果膠和海藻酸。）',
      cond:'需 Ca²⁺ 或 Mg²⁺；Ca²⁺ 足夠時接近熱不可逆；太多離子反而會讓凝膠變弱、變混濁',
      lit:['Morris E.R. et al. (2012) Food Hydrocolloids 28:373', 'Mao R. et al. (2000) Carbohydrate Polymers 41:331'],
      m:{ label:'硬脆透明', icon:'crystal', like:'水晶凍、寒天方塊', spoon:'一壓就裂成乾淨的小塊', shape:'crystal', color:C.laGellan,
        r:{hard:5, elastic:1, brittle:5, clear:5, heat:5}, pos:92 } },
    { id:'hm-pectin', short:'HM 果膠', title:'HM 高甲氧基果膠', app:'傳統果醬、軟糖', level:'single', dia:<DiaHMPectin/>,
      arrow:'低 pH + 高糖', ions:[],
      mech:'大多數羧基戴上甲酯帽子，帶電很少。加酸把剩下的負電壓掉、加大量糖把水搶走，鏈就被逼得靠在一起，用疏水作用和氫鍵連成網子。',
      cond:'pH 約 2.8–3.5；可溶性固形物 > 55%；不需 Ca²⁺',
      lit:['Oakenfull D. & Scott A. (1984) Journal of Food Science 49:1093', 'May C.D. (1990) Carbohydrate Polymers 12:79'],
      m:{ label:'可塗抹的凝膠', icon:'jam', iconC:'#FF7E6B', like:'草莓果醬、果汁軟糖', spoon:'挖起來有形，抹開會散', shape:'jam', color:C.hmPectin,
        r:{hard:2, elastic:2, brittle:2, clear:4, heat:3}, pos:20 } },
    { id:'lm-pectin-ca', short:'LM 果膠+Ca', title:'LM 低甲氧基果膠 + Ca²⁺', app:'低糖果醬、優格果粒', level:'single', dia:<DiaLMPectin/>,
      arrow:'+ Ca²⁺', ions:['Ca²⁺'],
      mech:'沒戴帽子的整段羧基對齊，Ca²⁺ 卡在兩條鏈之間，就像雞蛋放進蛋盒（Egg-Box 模型）。不需要高糖，所以適合低糖產品。',
      cond:'需 Ca²⁺；pH 範圍寬；不需高糖',
      lit:['Grant G.T., Morris E.R., Rees D.A., Smith P.J.C., Thom D. (1973) FEBS Letters 32:195 — 蛋盒模型', 'Braccini I. & Pérez S. (2001) Biomacromolecules 2:1089 — 蛋盒模型更新'],
      m:{ label:'柔軟有形', icon:'yogurt', iconC:'#FFB085', like:'低糖果醬、優格果粒', spoon:'切得開，切面平滑，稍有彈性', shape:'pudding', color:C.lmPectin,
        r:{hard:3, elastic:2, brittle:3, clear:4, heat:3}, pos:40 } },
  ]},
  { id:3, name:'Zone 3', sub:'增稠與乳化（不凝膠）', color:'#3a6a88', systems:[
    { id:'cmc', short:'CMC', title:'CMC 羧甲基纖維素', app:'酸性乳飲、果汁、冰品', level:'single', dia:<DiaCMC/>,
      arrow:'溶於水', ions:[],
      mech:'羧甲基的負電讓鏈互相排斥而伸展，在水裡佔很大空間，所以很會增稠；但鏈之間沒有可以扣住的接合點，不會凝膠。在酸性乳飲中還能吸附在蛋白質上防止沉澱。',
      cond:'冷熱水皆可溶；pH 約 4 以上穩定；遇高價金屬離子可能沉澱',
      lit:['Whistler R.L. & BeMiller J.N. (1993) Industrial Gums, 3rd ed.'],
      m:{ label:'滑順增稠', icon:'drink', iconC:'#BFD8E6', like:'酸奶飲、濃稠果汁', spoon:'像稍稠的液體，順順流下', shape:'fluid', color:C.cmc,
        r:{hard:0, elastic:1, brittle:0, clear:5, heat:3}, pos:6 } },
    { id:'arabic', short:'阿拉伯膠', title:'阿拉伯膠', app:'飲料香精乳化、糖衣、軟糖', level:'single', dia:<DiaArabic/>,
      arrow:'溶於水 / 包覆油滴', ions:[],
      mech:'蛋白質部分抓住油滴表面，外圍的醣球向水中撐開，讓油滴彼此碰不在一起，所以是很好的乳化劑。分子是緊密的球，就算濃度很高也不太黏。',
      cond:'冷水可溶；可做到很高濃度；耐酸',
      lit:['Randall R.C., Phillips G.O., Williams P.A. (1989) Food Hydrocolloids 3:65'],
      m:{ label:'幾乎不黏、乳化', icon:'soda', like:'檸檬汽水的香精乳化液', spoon:'跟水差不多，但油不會浮上來', shape:'fluid', color:'#D9C48F',
        r:{hard:0, elastic:0, brittle:0, clear:4, heat:5}, pos:2 } },
  ]},
  { id:4, name:'Zone 4', sub:'動物明膠對照', color:'#3050A0', systems:[
    { id:'gelatin', short:'明膠', title:'動物明膠 240 / 160 Bloom', app:'軟糖、慕斯、奶酪', level:'single', dia:<DiaGelatin/>,
      arrow:'冷藏', ions:[],
      mech:'熱水中明膠鏈是散開的；冷卻後鏈的某些片段重新纏成膠原蛋白式的三股螺旋，這些螺旋片段就是交聯點。Bloom 越高，交聯點越多，凝膠越硬越彈。因為約 30–35°C 就會融化，所以有「入口即化」的特色，這是植物膠很難完全模仿的。',
      cond:'冷藏凝固；約 30–35°C 融化（依 Bloom 與濃度）；非植物性、不耐熱',
      lit:['Haug I.J. & Draget K.I. (2011) Handbook of Food Proteins', 'Ward A.G. & Courts A. (1977) The Science and Technology of Gelatin'],
      m:{ label:'Q彈、入口即化', icon:'bear', iconC:'#F4A6B8', like:'小熊軟糖（240B）、奶酪（160B）', spoon:'彈性好；放在嘴裡會慢慢融化', shape:'cube', color:C.gel,
        r:{hard:3, elastic:5, brittle:1, clear:5, heat:1}, pos:58, warning:'體溫附近就融化' } },
  ]},
  { id:5, name:'Zone 5', sub:'法規', color:'#c62828', systems:[] },
];
const REG_DATE = '2026-12-23';
const REG_URL = {
  twLimit:'https://www.laws.taipei.gov.tw/lawatt/Law/A040170050005600-20230810-2000-013.pdf',
  twJelly:'https://www.fda.gov.tw/tc/newsContent.aspx?cid=3&id=22261',
  twCarr:'https://www.fda.gov.tw/tc/newsContent.aspx?cid=3&id=31742',
  hk:'https://www.cfs.gov.hk/tc_chi/whatsnew/whatsnew_fstr/files/Trade_Guidelines_on_Regulation_of_Konjac-containing_Jelly_Confectionery_c_updated_in_Mar_2026.pdf',
  eu:'https://www.legislation.gov.uk/eur/2008/1333/annex/II/table/7',
  euJelly:'https://foodstandards.gov.scot/business-and-industry/safety-and-regulation/imports-exports/import-controls-and-bans/import-ban-on-jelly-sweets',
  efsaPga:'https://pmc.ncbi.nlm.nih.gov/articles/PMC7009538',
};
const JELLY = [
  ['🇹🇼 台灣', '小型蒟蒻果凍要標警語', '球形、類似球形：直徑 4.5 公分（含）以內；非球形：直徑 3.1 公分（含）以內。字體長寬至少 2 公厘，標在封膜開口處附近。警語例：「請細嚼慢嚥，以免噎到」。', '2006-01-01 起（製造日期）', [['食藥署公告', REG_URL.twJelly]]],
  ['🇭🇰 香港', '迷你杯不得含蒟蒻', '高度或闊度不超過 45 毫米的迷你杯果凍，不得含蒟蒻。其他包裝的蒟蒻果凍要用中英文標示防噎警語。', '2026-04-01 起', [['食安中心業界指引', REG_URL.hk]]],
  ['🇪🇺 歐盟', '蒟蒻不得用於任何果凍糖果；迷你杯限制更多膠體', '迷你杯果凍也不得使用：海藻酸鹽、洋菜、鹿角菜膠、刺槐豆膠、瓜爾膠、阿拉伯膠、三仙膠、結蘭膠、果膠。', '規章 1333/2008', [['附錄 II（英國保留版）', REG_URL.eu], ['蘇格蘭食品標準局說明', REG_URL.euJelly]]],
];
const QS = '視實際需要適量使用', NA = '粘稠劑類表中未列';
const LIMITS = [
  ['海藻酸鈉', '10 g/kg 以下', 'E 401', '迷你杯不可用'],
  ['PGA 海藻酸丙二醇酯', '10 g/kg 以下', 'E 405', '依食品類別，例：啤酒 100、醬料 8,000 mg/kg；迷你杯未核准'],
  ['CMC 羧甲基纖維素鈉', '20 g/kg 以下', 'E 466', '—'],
  ['鹿角菜膠（κ、ι）', QS, 'E 407', '迷你杯不可用'],
  ['三仙膠（玉米糖膠）', QS, 'E 415', '迷你杯、吞食後吸水膨脹的脫水食品不可用'],
  ['結蘭膠', QS, 'E 418', '迷你杯不可用'],
  ['瓜爾膠（關華豆膠）', QS, 'E 412', '迷你杯、吞食後吸水膨脹的脫水食品不可用'],
  ['LBG 刺槐豆膠', QS, 'E 410', '迷你杯、吞食後吸水膨脹的脫水食品不可用'],
  ['果膠', QS + '；嬰幼兒罐頭不得使用醯胺化果膠', 'E 440', '迷你杯不可用'],
  ['洋菜', NA, 'E 406', '迷你杯不可用'],
  ['阿拉伯膠', NA, 'E 414', '迷你杯不可用'],
  ['KGM 蒟蒻膠', NA, 'E 425', '10 g/kg 以下；果凍糖果、吞食後吸水膨脹的脫水食品不可用'],
];

/* ═══════════════════════════════════════════════════════════
   UI
   ═══════════════════════════════════════════════════════════ */
function Pill({children, c, bg}) {
  return <span style={{fontSize:11, fontWeight:700, color:c, background:bg, borderRadius:20, padding:'3px 10px', whiteSpace:'nowrap'}}>{children}</span>;
}
function Zone0Card({g, mode}) {
  const [open, setOpen] = useState(false);
  return (
    <div style={{background:'#fff', borderRadius:18, border:`1px solid ${C.line}`, overflow:'hidden'}}>
      <div style={{padding:'14px 16px 6px', display:'flex', alignItems:'center', gap:10}}>
        <div style={{width:12, height:12, borderRadius:'50%', background:g.color, border:`2px solid ${g.border}`}}/>
        <div>
          <div style={{fontSize:16, fontWeight:800, color:C.ink}}>{g.name}</div>
          <div style={{fontSize:11, color:C.sub}}>{g.en}</div>
        </div>
      </div>
      <div style={{padding:'4px 12px'}}>{g.art}</div>
      <div style={{padding:'6px 16px 4px'}}>
        {(mode === 'kid' ? g.kid : g.uni).map((t, i) => (
          <div key={i} style={{display:'flex', gap:8, fontSize:12.5, color:C.ink, lineHeight:1.65, marginBottom:3}}>
            <span style={{flex:'0 0 auto', marginTop:6, width:8, height:8, borderRadius:'50%', background:g.color, border:`1.5px solid ${g.border}`}}/>
            <span>{t}</span>
          </div>
        ))}
      </div>
      <div style={{margin:'8px 16px', background:'#f5f5f7', borderRadius:12, padding:'8px 12px'}}>
        <div style={{fontSize:11, fontWeight:800, color:C.sub, marginBottom:3}}>跟真實分子差在哪？</div>
        {g.real.map((t, i) => <div key={i} style={{fontSize:11.5, color: t.startsWith('✔') ? '#1e8e3e' : '#b45309', lineHeight:1.55}}>{t}</div>)}
      </div>
      <div style={{margin:'8px 16px', display:'grid', gridTemplateColumns:'1fr 1fr', gap:8}}>
        {[['👍 食品應用優點', g.pros, '#1e8e3e', '#e6f4ea'], ['⚠️ 食品應用缺點', g.cons, '#b45309', '#fff4e5']].map(([h, list, c, bg]) => (
          <div key={h} style={{background:bg, borderRadius:12, padding:'8px 10px'}}>
            <div style={{fontSize:11.5, fontWeight:800, color:c, marginBottom:4}}>{h}</div>
            {list.map((t, i) => <div key={i} style={{fontSize:11.5, color:C.ink, lineHeight:1.55, marginBottom:3}}>• {t}</div>)}
          </div>
        ))}
      </div>
      <button onClick={() => setOpen(o => !o)} style={{margin:'2px 16px 12px', border:'none', background:'none',
        color:C.blue, fontSize:12, fontWeight:600, cursor:'pointer', fontFamily:'inherit'}}>
        {open ? '收起數據 ▴' : '展開化學數據與文獻 ▾'}
      </button>
      {open && (
        <div style={{padding:'0 16px 14px'}}>
          {Object.entries(g.data).map(([k, v]) => (
            <div key={k} style={{display:'flex', gap:8, padding:'5px 0', borderTop:`1px solid ${C.line}`}}>
              <div style={{minWidth:70, fontSize:11, color:C.sub, fontWeight:700}}>{k}</div>
              <div style={{fontSize:12, color:C.ink, lineHeight:1.6}}>{k === '文獻' ? v.split('；').map((r, i) => <div key={i}><Ref t={r}/></div>) : v}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function Src({links}) {
  return <span>{links.map(([n, u], i) => <a key={i} href={u} target="_blank" rel="noopener noreferrer" style={{color:C.blue, marginRight:10}}>{n} ↗</a>)}</span>;
}
// 文獻連結：已核對書目者連到原文，其餘連到 Google Scholar 搜尋
const REF_URL = [
  ['Carbohydrate Polymers 28:351', 'https://doi.org/10.1016/0144-8617(95)00098-4'],
  ['Carbohydrate Polymers 28:91', 'https://agris.fao.org/search/es/records/65df8c2b0f3e94b9e5d9af3c'],
  ['41:133', 'https://www.jstage.jst.go.jp/article/jhej1987/41/2/41_2_133/_article/-char/en'],
  ['52(3):114', 'https://www.jstage.jst.go.jp/article/nskkk/52/3/52_3_114/_article'],
  ['45(1):62', 'https://doi.org/10.1111/jtxs.12052'],
  ['4,894,250', 'https://patents.google.com/patent/US4894250'],
  ['Ch.1 Agar', 'https://www.fao.org/4/x5822e/x5822e03.htm'],
  ['Ch.2 Alginates', 'https://www.fao.org/4/x5822e/x5822e04.htm'],
  ['Mooney D.J. (2012)', 'https://doi.org/10.1016/j.progpolymsci.2011.06.003'],
  ['16(7):5371', 'https://doi.org/10.2903/j.efsa.2018.5371'],
  ['30:100237', 'https://doi.org/10.1016/j.foostr.2021.100237'],
  ['Van Buggenhout', 'https://lirias.kuleuven.be/retrieve/320998'],
];
function Ref({t}) {
  const hit = REF_URL.find(([k]) => t.includes(k));
  const url = hit ? hit[1] : 'https://scholar.google.com/scholar?q=' + encodeURIComponent(t.split(' — ')[0]);
  return <span>{t} <a href={url} target="_blank" rel="noopener noreferrer" style={{color:C.blue, whiteSpace:'nowrap'}}>{hit ? '原文 ↗' : '搜尋 ↗'}</a></span>;
}
function RegPanel() {
  const th = {textAlign:'left', padding:'8px 10px', color:C.sub, fontWeight:700, borderBottom:`1px solid ${C.line}`};
  const td = {padding:'9px 10px', borderBottom:`1px solid ${C.line}`, lineHeight:1.6, verticalAlign:'top'};
  const card = {background:'#fff', borderRadius:20, border:`1px solid ${C.line}`, padding:'18px 20px', marginBottom:20};
  return (
    <div>
      <div style={{fontSize:14, color:C.ink, background:'#fdecec', borderRadius:14, padding:'12px 16px', marginBottom:18, lineHeight:1.7}}>
        ⚖️ <b>重點：</b>小型蒟蒻果凍在台灣要標警語；香港禁止迷你杯裝；歐盟禁止蒟蒻用於任何果凍糖果。海藻酸鈉、PGA、CMC 在台灣有用量上限。<br/>
        查核日期 {REG_DATE}；法規會修正，上市前請以主管機關最新公告為準。</div>
      <div style={card}>
        <div style={{fontSize:18, fontWeight:800, marginBottom:12}}>🍮 果凍噎嗆規定</div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(260px,1fr))', gap:14}}>
          {JELLY.map(([a, h, d, w, l]) => (
            <div key={a} style={{background:'#f5f5f7', borderRadius:14, padding:'14px 16px'}}>
              <div style={{fontSize:13, color:C.sub, fontWeight:700}}>{a}</div>
              <div style={{fontSize:15, fontWeight:800, margin:'4px 0 6px', lineHeight:1.45}}>{h}</div>
              <div style={{fontSize:13, lineHeight:1.7}}>{d}</div>
              <div style={{fontSize:12, color:C.sub, margin:'6px 0'}}>{w}</div>
              <div style={{fontSize:12}}><Src links={l}/></div>
            </div>
          ))}
        </div>
      </div>
      <div style={card}>
        <div style={{fontSize:18, fontWeight:800, marginBottom:10}}>📏 各膠體用量規定</div>
        <div style={{overflowX:'auto'}}>
          <table style={{borderCollapse:'collapse', width:'100%', minWidth:640, fontSize:13, color:C.ink}}>
            <thead><tr>{['膠體', '🇹🇼 台灣', '歐盟編號', '🇪🇺 歐盟限制'].map(h => <th key={h} style={th}>{h}</th>)}</tr></thead>
            <tbody>{LIMITS.map(r => <tr key={r[0]}>{r.map((c, j) => <td key={j} style={{...td, fontWeight: j === 0 || (j === 1 && c.includes('g/kg')) ? 700 : 400,
              color: j === 1 && c.includes('g/kg') ? '#c62828' : C.ink}}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
        <div className="swipe-hint">← 左右滑動看完整表格 →</div>
        <div style={{fontSize:12, color:C.sub, lineHeight:1.8, marginTop:10}}>
          台灣欄依「食品添加物使用範圍及限量暨規格標準」第（十二）類粘稠劑，查核版本為 2023-08-10。「未列」只代表不在這一類，不等於禁用；洋菜、阿拉伯膠、蒟蒻請另查食品原料或規格規定。<br/>
          柑橘纖維、動物明膠不在此表，請依食品原料規定確認。<br/>
          <Src links={[['台灣限量表', REG_URL.twLimit], ['歐盟附錄 II（英國保留版）', REG_URL.eu], ['PGA 限量（EFSA）', REG_URL.efsaPga]]}/>
        </div>
      </div>
      <div style={card}>
        <div style={{fontSize:15, fontWeight:800, marginBottom:6}}>🔔 近期異動</div>
        <div style={{fontSize:13, lineHeight:1.8}}>2026-10-06 食藥署修正「食品添加物規格檢驗方法－鹿角菜膠」，即日生效。收供應商 COA 時，可確認檢驗方法是否已更新。 <Src links={[['食藥署公告', REG_URL.twCarr]]}/></div>
      </div>
    </div>
  );
}
function Legend() {
  const items = ['Glc', 'Man', 'Gal', 'GalS', 'AnG', 'AnGS', 'GalA', 'GlcA', 'Rha', 'Ara', 'AnL', 'ManA', 'GulA', 'AA'];
  return (
    <div style={{display:'flex', flexWrap:'wrap', gap:'6px 14px', padding:'12px 16px', background:'#f5f5f7', borderRadius:14, marginBottom:20}}>
      <div style={{fontSize:12, fontWeight:800, color:C.ink, width:'100%'}}>🎨 看圖說明：一顆珠子 = 一個糖（或胺基酸）；小臉只是可愛記號，代表鏈的起點</div>
      {items.map(k => (
        <div key={k} style={{display:'flex', alignItems:'center', gap:5, fontSize:11.5, color:C.ink}}>
          <span style={{width:13, height:13, borderRadius:'50%', background:S[k].c, border:'1px solid rgba(0,0,0,.12)', display:'inline-block'}}/>{S[k].n}
        </div>
      ))}
      <div style={{fontSize:11.5, color:C.ink}}>⚡ 黃色發光球 = 離子（K⁺、Ca²⁺）</div>
      <div style={{fontSize:11.5, color:C.ink}}>🏷️ 小膠囊標籤 = 取代基（Ac 乙醯基、Me 甲酯、SO₃⁻ 硫酸根、Pyr 丙酮酸）</div>
    </div>
  );
}
function SystemCard({s}) {
  const [open, setOpen] = useState(false);
  const lv = LEVEL[s.level];
  return (
    <div style={{background:'#fff', borderRadius:20, border:`1px solid ${C.line}`, overflow:'hidden', marginBottom:20}}>
      <div style={{padding:'16px 20px', display:'flex', justifyContent:'space-between', alignItems:'center', gap:10, flexWrap:'wrap'}}>
        <div>
          <div style={{fontSize:18, fontWeight:800, color:C.ink}}>{s.title}</div>
          <div style={{fontSize:12, color:C.sub, marginTop:2}}>常見應用：{s.app}</div>
        </div>
        <div style={{display:'flex', gap:6, alignItems:'center'}}>
          <Pill c={lv.c} bg={lv.bg}>{lv.t}</Pill>
          {s.ions.map(i => <Pill key={i} c="#7a5a00" bg="#fff6cc">{i}</Pill>)}
        </div>
      </div>
      <div style={{display:'flex', flexWrap:'wrap', gap:16, padding:'0 20px 16px', alignItems:'center'}}>
        <div style={{flex:'1 1 420px', minWidth:280}}>
          <div style={{fontSize:11, fontWeight:700, color:C.sub, marginBottom:6}}>分子層級發生什麼事</div>
          {s.dia}
        </div>
        <div style={{flex:'0 0 auto', fontSize:12, fontWeight:700, color:C.blue, textAlign:'center', padding:'0 4px'}}>
          <div style={{fontSize:22}}>➜</div>{s.arrow}
        </div>
        <div style={{flex:'0 1 230px', minWidth:210}}><MacroPanel m={s.m}/></div>
      </div>
      {s.alts && (
        <div style={{margin:'0 20px 18px', background:'#f5f5f7', borderRadius:14, padding:'12px 14px', overflowX:'auto'}}>
          <div style={{fontSize:13, fontWeight:800, marginBottom:8}}>🥄 想做豆花 / 嫩布丁，還有哪些做法？</div>
          <table style={{borderCollapse:'collapse', width:'100%', minWidth:620, fontSize:12, color:C.ink}}>
            <thead><tr>{['做法', '原理', '口感', '注意'].map(h => <th key={h} style={{textAlign:'left', padding:'6px 8px', color:C.sub, fontWeight:700, borderBottom:`1px solid ${C.line}`}}>{h}</th>)}</tr></thead>
            <tbody>{s.alts.map((r, i) => <tr key={i}>{r.map((c, j) => <td key={j} style={{padding:'7px 8px', borderBottom:`1px solid ${C.line}`, fontWeight: j === 0 ? 700 : 400, lineHeight:1.5, verticalAlign:'top'}}>{c}</td>)}</tr>)}</tbody>
          </table>
        </div>
      )}
      <div style={{borderTop:`1px solid ${C.line}`}}>
        <button onClick={() => setOpen(o => !o)} style={{width:'100%', padding:'10px 20px', border:'none', background:'#fafafc',
          textAlign:'left', color:C.blue, fontSize:13, fontWeight:600, cursor:'pointer', fontFamily:'inherit'}}>
          {open ? '收起 ▴' : '作用機制、使用條件、文獻 ▾'}
        </button>
        {open && (
          <div style={{padding:'6px 20px 18px', display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:18}}>
            <div><div style={{fontSize:12, fontWeight:800, marginBottom:6}}>⚗️ 作用機制</div>
              <div style={{fontSize:13, lineHeight:1.75, color:C.ink}}>{s.mech}</div></div>
            <div><div style={{fontSize:12, fontWeight:800, marginBottom:6}}>📋 使用條件</div>
              <div style={{fontSize:13, lineHeight:1.75, color:C.ink}}>{s.cond}</div></div>
            <div><div style={{fontSize:12, fontWeight:800, marginBottom:6}}>📚 關鍵文獻</div>
              {s.lit.map((l, i) => <div key={i} style={{fontSize:12, lineHeight:1.55, color:C.ink, padding:'5px 9px', marginBottom:5,
                background:'#f5f5f7', borderRadius:8}}><Ref t={l}/></div>)}</div>
          </div>
        )}
      </div>
    </div>
  );
}
function Spectrum({systems}) {
  const ms = [...systems].sort((a, b) => a.m.pos - b.m.pos);
  const rowLast = [];
  const rowOf = {};
  ms.forEach(m => {
    let r = rowLast.findIndex(p => m.m.pos - p >= 13);
    if (r === -1) { r = rowLast.length; rowLast.push(m.m.pos); } else rowLast[r] = m.m.pos;
    rowOf[m.id] = r;
  });
  const ROW = 48, H = rowLast.length * ROW + 30;
  return (
    <div style={{background:'#fff', borderRadius:20, border:`1px solid ${C.line}`, padding:'20px 26px'}}>
      <div style={{fontSize:16, fontWeight:800, textAlign:'center'}}>口感質地光譜 Texture Spectrum</div>
      <div style={{fontSize:12, color:C.sub, textAlign:'center', margin:'4px 0 14px'}}>由左到右：越來越「有骨架」——從會流動的液體，到一壓就碎的硬凝膠（相對示意）</div>
      <div className="swipe"><div className="spectrum" style={{padding:'0 26px'}}>
      <div style={{position:'relative', height:H}}>
        <div style={{position:'absolute', left:0, right:0, top:H - 22, height:12, borderRadius:6,
          background:'linear-gradient(90deg,#A8C4D4,#C9A6E0,#FFC2D1,#F7B955,#7EC8E3,#6BB88A,#9FD3FF)'}}/>
        {ms.map((m, i) => {
          const r = rowOf[m.id];
          const top = H - 26 - (r + 1) * ROW;
          return (
            <div key={m.id} style={{position:'absolute', left:`${m.m.pos}%`, top, transform:'translateX(-50%)', textAlign:'center'}}>
              <div style={{display:'flex', justifyContent:'center'}}><FoodIcon kind={m.m.icon} c={m.m.iconC} size={26}/></div>
              <div style={{fontSize:11, color:C.ink, whiteSpace:'nowrap', background:'rgba(255,255,255,.85)', fontWeight:600}}>{m.short}</div>
              <div style={{position:'absolute', left:'50%', top:42, width:1, height:Math.max(0, (r + 1)*ROW - 38), background:'#d2d2d7'}}/>
            </div>
          );
        })}
      </div>
      <div style={{display:'flex', justifyContent:'space-between', fontSize:12, color:C.ink, marginTop:6, fontWeight:600}}>
        <span>💧 流動</span><span>🥣 滑嫩</span><span>🍡 Q彈</span><span>💎 硬脆</span>
      </div>
      <div style={{display:'flex', justifyContent:'space-between', fontSize:11, color:C.sub, marginTop:3}}>
        <span>飲料 / 醬汁</span><span>豆花 / 布丁</span><span>果凍 / 蒟蒻</span><span>水晶凍</span>
      </div>
      </div></div>
      <div className="swipe-hint">← 左右滑動看完整圖 →</div>
    </div>
  );
}
function Changelog() {
  const items = [
    'KGM：分支改為 C-3 位 β-1,3 少量分支（原寫 α-1,6 葡萄糖側枝）；乙醯基改為每 9–19 個糖 1 個；Man：Glc 改為 ≈ 1.6：1',
    'κ-鹿角菜膠：硫酸根改為「每雙糖 1 個（約 25% 重量）」（原寫 DS ≈ 0.25/sugar）',
    'HA 結蘭膠：醯基數量改為「每單元 1 個甘油酸 + 每 2 單元 1 個乙醯基」（原本寫反）；「耐熱 > 80°C」改為約 70–80°C 凝固 / 融化',
    'LA 結蘭膠：分子量改為約 200–500 kDa；說明「蛋盒模型」原本是描述果膠 / 海藻酸，結蘭膠是螺旋聚集；刪除「每 2 糖單元一個交聯點」',
    'CMC：分子量改為 90–700 kDa；刪除「高 DS 黏度更低」（黏度主要由分子量決定）',
    'LBG：分子量改為約 300 kDa 以上（原 50–3,000 kDa 範圍過寬）',
    '明膠：三股螺旋改為「每條鏈左旋、三條纏成右旋超螺旋」；凝固 / 融化溫度改為約 30–35°C',
    'KGM + κ：刪除「以 40–50° 斜角嵌入」（查無文獻依據）與「耐熱 > 80°C」；註明機制仍有爭論',
    'Iota + LBG：改為「協同很弱 / 幾乎沒有」並附文獻；重新定位為「豆花」配方說明',
    'CMC + 阿拉伯膠：不是公認的協同組合，拆成「增稠」與「乳化」兩個分工角色',
    '原 Zone 3（果膠、Iota、流體混在一起）與原 Zone 5 重複的協同內容，全部整併到 Zone 1「協同凝膠」',
    'HM 果膠文獻：原引用的 Grant 1973 是蛋盒模型（屬 LM 果膠），改為 Oakenfull & Scott 1984',
    '新增：瓜爾膠、κ + LBG、三仙膠 + LBG、三仙膠 + KGM、三仙膠 + 瓜爾膠、LM 果膠 + Ca²⁺',
    '阿拉伯膠：補充主要成分 AG（約 88%，扁平醣盤）與 AGP（約 10%）的差別；說明 AGP 的蛋白質是伸展的長胜肽鏈，不是球狀顆粒',
    'κ + LBG、果凍的示意圖改成「只有 κ vs. 加了 LBG」對照動畫，直接看到 LBG 如何讓凝膠變軟、冷藏不出水',
    '每種膠體新增「食品應用優點 / 缺點」',
    '分子圖與協同機制改為動畫；說明分成小學生版 / 大學生版；口感圖示改為自繪可愛食物；豆花卡片新增 7 種做法比較',
  ];
  const dec = [
    '新增 4 種膠體卡片：洋菜、海藻酸鈉、PGA、柑橘纖維',
    '新增「法規」分頁：台灣、香港、歐盟的果凍噎嗆規定，以及各膠體用量規定',
    '更正文獻：Goycoolea 等 1995 協同篩選應為 Carbohydrate Polymers 28:351–358（原誤植 27:69）；該研究沒有測瓜爾膠，已從「三仙膠 + 瓜爾膠」移除',
    'ι + LBG：補上不同鹽類下的實驗結果；補齊 Lundin & Hermansson 1995 期刊資訊',
    'LBG + 洋菜：改為「看海藻來源」，不再一律寫成協同',
    '每筆文獻加上原文或搜尋連結；手機上分子圖放大並可左右滑動；修正口感光譜文字重疊；網頁改為預先編譯，開啟較快',
  ];
  const [open, setOpen] = useState(false);
  return (
    <div style={{background:'#f5f5f7', borderRadius:16, padding:'14px 18px', marginTop:20}}>
      <button onClick={() => setOpen(o => !o)} style={{border:'none', background:'none', fontSize:13, fontWeight:700,
        color:C.ink, cursor:'pointer', fontFamily:'inherit'}}>📝 修訂紀錄（2026-12、2026-11）{open ? ' ▴' : ' ▾'}</button>
      {open && <div style={{fontSize:12, fontWeight:800, marginTop:10}}>2026-12</div>}
      {open && <ul style={{margin:'4px 0 0 18px', fontSize:12, lineHeight:1.8, color:C.ink}}>{dec.map((t, i) => <li key={i}>{t}</li>)}</ul>}
      {open && <div style={{fontSize:12, fontWeight:800, marginTop:10}}>2026-11</div>}
      {open && <ul style={{margin:'8px 0 0 18px', fontSize:12, lineHeight:1.8, color:C.ink}}>{items.map((t, i) => <li key={i}>{t}</li>)}</ul>}
    </div>
  );
}
function App() {
  const [zid, setZid] = useState(0);
  const [mode, setMode] = useState('kid');
  const reduce = typeof window !== 'undefined' && window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const [play, setPlay] = useState(!reduce);
  const [t, setT] = useState(0);
  useEffect(() => {
    if (!play) return;
    let id, last = 0;
    const loop = now => {
      if (now - last > 40) { setT(now / 1000); last = now; }
      id = requestAnimationFrame(loop);
    };
    id = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(id);
  }, [play]);
  const zone = ZONES.find(z => z.id === zid);
  const all = ZONES.flatMap(z => z.systems);
  return (
    <TimeCtx.Provider value={t}>
    <div className={play ? '' : 'paused'} style={{minHeight:'100vh', background:'#ffffff'}}>
      <div style={{padding:'40px 24px 22px', textAlign:'center', borderBottom:`1px solid ${C.line}`}}>
        <div style={{fontSize:12, color:C.sub, letterSpacing:2, textTransform:'uppercase'}}>食品科技研發工具 · Food Technology R&D</div>
        <h1 style={{fontSize:34, fontWeight:800, color:C.ink, margin:'8px 0 6px', letterSpacing:-.5}}>膠體分子，看得見。</h1>
        <div style={{fontSize:15, color:C.sub}}>Hydrocolloid Structure Interactive Display — 從分子鏈到口感</div>
        <button onClick={() => setPlay(p => !p)} style={{marginTop:14, border:`1px solid ${C.line}`, background:'#fff', borderRadius:20,
          padding:'6px 16px', fontSize:13, color:C.blue, cursor:'pointer', fontFamily:'inherit'}}>{play ? '⏸ 暫停動畫' : '▶ 播放動畫'}</button>
      </div>
      <div style={{position:'sticky', top:0, zIndex:10, background:'rgba(255,255,255,.92)', backdropFilter:'blur(12px)', borderBottom:`1px solid ${C.line}`}}>
        <div style={{maxWidth:1120, margin:'0 auto', display:'flex', gap:4, padding:'0 16px', overflowX:'auto'}}>
          {ZONES.map(z => (
            <button key={z.id} onClick={() => setZid(z.id)} style={{padding:'12px 16px', border:'none', background:'none', cursor:'pointer',
              borderBottom: zid === z.id ? `3px solid ${z.color}` : '3px solid transparent', fontFamily:'inherit',
              color: zid === z.id ? C.ink : C.sub, fontWeight: zid === z.id ? 700 : 500, fontSize:14, whiteSpace:'nowrap'}}>
              <span style={{fontSize:10, opacity:.7}}>{z.name}</span><br/>{z.sub}
            </button>
          ))}
        </div>
      </div>
      <div style={{maxWidth:1120, margin:'0 auto', padding:'24px 20px 10px'}}>
        {zid === 0 ? (
          <>
            <Legend/>
            <div style={{display:'flex', justifyContent:'center', marginBottom:18}}>
              <div style={{display:'inline-flex', background:'#f2f2f7', borderRadius:22, padding:3}}>
                {[['kid', '🐣 小學生版'], ['uni', '🎓 大學生版']].map(([k, n]) => (
                  <button key={k} onClick={() => setMode(k)} style={{border:'none', borderRadius:20, padding:'7px 18px', fontSize:13,
                    fontWeight:700, cursor:'pointer', fontFamily:'inherit', background: mode === k ? '#fff' : 'transparent',
                    color: mode === k ? C.ink : C.sub, boxShadow: mode === k ? '0 1px 4px rgba(0,0,0,.12)' : 'none'}}>{n}</button>
                ))}
              </div>
            </div>
            <div style={{display:'grid', gridTemplateColumns:'repeat(auto-fill,minmax(330px,1fr))', gap:18}}>
              {ZONE0.map(g => <Zone0Card key={g.id} g={g} mode={mode}/>)}
            </div>
          </>
        ) : zid === 5 ? <RegPanel/> : (
          <>
            {zid === 1 && <div style={{fontSize:13, color:C.ink, background:'#e6f4ea', borderRadius:14, padding:'10px 16px', marginBottom:18, lineHeight:1.7}}>
              🔑 <b>協同的關鍵：</b>一個膠體提供「骨架」（κ 螺旋、三仙膠），另一個用「光禿的平滑段」貼上去（LBG、KGM）。側枝越多（瓜爾膠）、或骨架表面不適合（ι），就越難黏合。</div>}
            {zid === 3 && <div style={{fontSize:13, color:C.ink, background:'#f2f2f7', borderRadius:14, padding:'10px 16px', marginBottom:18, lineHeight:1.7}}>
              ❓ <b>CMC + 阿拉伯膠是協同嗎？</b> 不是公認的協同組合。兩者常一起出現在飲料中，但是分工：CMC 負責增稠與穩定蛋白質，阿拉伯膠負責乳化。混合溶液的黏度大致可用加成模型預測，雖有些偏差顯示存在弱交互作用，但沒有形成凝膠或明顯增效（Quintáns-Riveiro L.C. et al. 2010, Carbohydrate Polymers 80:26）。</div>}
            {zone.systems.map(s => <SystemCard key={s.id} s={s}/>)}
          </>
        )}
        <Changelog/>
      </div>
      <div style={{maxWidth:1120, margin:'0 auto', padding:'16px 20px 40px'}}>
        <Spectrum systems={all}/>
        <div style={{fontSize:11, color:'#a1a1a6', textAlign:'center', marginTop:18, lineHeight:1.7}}>
          分子圖為教學示意：保留糖的種類、比例、取代基與連結位置等關鍵特徵；鏈長、立體螺旋與分子大小皆已簡化（各膠體卡片另有說明）。
        </div>
      </div>
    </div>
    </TimeCtx.Provider>
  );
}
ReactDOM.createRoot(document.getElementById('root')).render(<App/>);
