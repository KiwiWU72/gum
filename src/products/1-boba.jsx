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
PRODUCTS.push({ id:'boba', icon:'🫧', name:'爆爆珠', sub:'低中高黏度、優缺點', c:C.alginate, el:<BobaPanel/>,
    jump:[['p-boba-ans', '先看結論'], ['p-boba-make', '怎麼做的'], ['p-boba-visc', '低中高黏度'], ['p-boba-pros', '優點和缺點'], ['p-boba-spec', '黏度規格'], ['p-boba-market', '市售加了哪些膠'], ['p-boba-trial', '試作與狀況'], ['p-boba-lit', '資料來源']] });
