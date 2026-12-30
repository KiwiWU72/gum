/* ═══════════════════ 吸的凍飲 ═══════════════════ */
const DRINK_LIT = [
  { k:'jp2005', t:'日本專利 JP2005176749A（凍飲用膠）', u:'https://patents.google.com/patent/JP2005176749A/ja', n:'三仙膠搭配鹿角菜膠、蒟蒻或刺槐豆膠；總量與凝固溫度' },
  { k:'jp3607', t:'日本專利 JP3607240B2（凍飲）', u:'https://patents.google.com/patent/JP3607240B2/en', n:'三仙膠、刺槐豆膠／蒟蒻、鹿角菜膠／洋菜三類膠併用，用量 0.17–0.18%' },
  { k:'jp2567', t:'日本專利 JP2567566B2（凍飲製法）', u:'https://patents.google.com/patent/JP2567566B2/ja', n:'低溫凝固鹿角菜膠：刺槐豆膠：蒟蒻＝7：2：1，用量 0.5%，80°C 攪拌 10 分鐘' },
  { k:'jp2012', t:'日本專利 JP2012024055A（凍飲與製法）', u:'https://patents.google.com/patent/JP2012024055A/en', n:'低、高醯基結蘭膠併用的離水與強度；20°C 放一週的評估方法（讀到摘要段落）' },
  { k:'us2004', t:'美國專利公開 US 2004/0025700（果汁凍飲）', u:'https://patents.google.com/patent/US20040025700A1/en', n:'三仙膠＋刺槐豆膠，含 5% 果汁，凝固後仍會流動，裝在軟袋' },
  { k:'lowcal', t:'美國專利 US 11,779,035（低熱量凍飲）', u:'https://patents.google.com/patent/US11779035B2/en', n:'以結蘭膠為主；小而軟的凝膠塊喉感較好' },
  ...pick(JELLY_LIT, 'nestle lowk cation kpage'), ...pick(GUMMY_LIT, 'tanis'),
];
function SuckDia() {
  const t = useTime(), c = (t + 3) % 8, lv = 104 + 46*smooth(c/7), op = c > 7.5 ? (8 - c)/.5 : Math.min(1, c/.35 + .001), G = '#BFA3EA', D = '#A583DC';
  const P = (x, k, title, res, col) => {
    const lumps = [];
    if (k === 'mid') for (let r = 0; r < 7; r++) for (let i = 0; i < 5; i++) { const y = 176 - r*12.5; if (y > lv) lumps.push(<rect key={r + '-' + i} x={-5.6} y={-5.2} width={11.2} height={10.4} rx="3" fill={(r + i) % 2 ? G : D} transform={`translate(${x - 27 + i*13.5 + (r % 2)*2},${y}) rotate(${(r*37 + i*23) % 24 - 12})`}/>); }
    return (
      <g key={k}>
        <Label x={x} y={20} t={title} fs={15} c={C.ink} w={800}/>
        <rect x={x - 6.5} y={64} width={13} height={26} fill="#fff" stroke="#8f96a5" strokeWidth="1.8"/>
        <circle cx={x} cy={50} r={20} fill="#ffe1c6" stroke="#f0c29a" strokeWidth="1.4"/>
        {[-7, 7].map(d => k === 'hard' ? <path key={d} d={d < 0 ? `M${x - 10} 43 l6 3 l-6 3` : `M${x + 10} 43 l-6 3 l6 3`} fill="none" stroke="#3a3a3a" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round"/> : <circle key={d} cx={x + d} cy={46} r="2.4" fill="#3a3a3a"/>)}
        {[-12, 12].map(d => <ellipse key={d} cx={x + d} cy={53} rx="3.6" ry="2.4" fill="#ff9d9d" opacity=".7"/>)}
        <ellipse cx={x} cy={62} rx={k === 'hard' ? 5 : 4.4} ry={k === 'hard' ? 5 : 4} fill="#c8574c"/>
        <g opacity={op}>
          {k === 'soft' && <path d={'M' + Array.from({length:10}, (_, i) => `${x - 34 + i*68/9} ${lv + 2*Math.sin(i*1.3 + t*5)}`).join(' L') + ` L${x + 36} 182 L${x - 36} 182 Z`} fill={G}/>}
          {lumps}
          {k === 'hard' && <g><rect x={x - 34} y={98} width={68} height={84} rx="6" fill={D}/>{[-17, 0, 17].map(d => <line key={d} x1={x + d} x2={x + d} y1={100} y2={180} stroke="#fff" strokeWidth="1.6" opacity=".45"/>)}{[118, 162].map(y => <line key={y} x1={x - 33} x2={x + 33} y1={y} y2={y} stroke="#fff" strokeWidth="1.6" opacity=".45"/>)}
            <g transform={`translate(${x + Math.sin(t*22)*.8} 140)`}><circle cx="-6" cy="0" r="2.4" fill="#3a3a3a"/><circle cx="6" cy="0" r="2.4" fill="#3a3a3a"/><path d="M-4 9 Q0 4 4 9" fill="none" stroke="#3a3a3a" strokeWidth="1.9" strokeLinecap="round"/></g></g>}
          {k === 'soft' && [0, .33, .66].map(o => <Drop key={o} x={x} y={90 - ((t*2 + o) % 1)*24} r={3} c={D}/>)}
          {k === 'mid' && [0, .5].map(o => { const u = (t*1.1 + o) % 1; return <rect key={o} x={-4} y={-4} width={8} height={8} rx="2.4" fill={D} transform={`translate(${x},${89 - u*22}) rotate(${u*160})`}/>; })}
        </g>
        <path d={`M${x - 7} 90 H${x - 24} Q${x - 36} 91 ${x - 37} 102 L${x - 40} 178 Q${x - 40} 187 ${x - 31} 187 H${x + 31} Q${x + 40} 187 ${x + 40} 178 L${x + 37} 102 Q${x + 36} 91 ${x + 24} 90 H${x + 7}`} fill="none" stroke="#8f96a5" strokeWidth="2.6" strokeLinecap="round"/>
        <Label x={x} y={207} t={res} fs={12.5} c={col} w={800}/>
      </g>
    );
  };
  return <FitSVG h={218} label="吸的凍飲：膠太少像喝飲料，剛好會碎成小塊滑進嘴，膠太多吸不動">
    {P(54, 'soft', '太軟', '像喝飲料', '#b45309')}{P(160, 'mid', '剛好', '碎成小塊滑進嘴', '#1e6f43')}{P(266, 'hard', '太硬', '吸不動', '#c62828')}
  </FitSVG>;
}
function DoseScale() {
  const X = v => 88 + v*74, R = [['吸的凍飲', .1, .3, '#8E6CC8'], ['杯裝果凍', .5, 1.5, '#bcc3d0'], ['植物軟糖', 1.5, 2.5, '#bcc3d0']];
  return (
    <FitSVG h={132} label="常見膠量：吸的凍飲 0.1–0.3%，杯裝果凍 0.5–1.5%，植物軟糖 1.5–2.5%">
      {[0, 1, 2, 3].map(v => <g key={v}><line x1={X(v)} x2={X(v)} y1={8} y2={108} stroke="#e5e5ea"/><text x={X(v)} y={124} fontSize="11.5" textAnchor="middle" fill={C.sub}>{v}%</text></g>)}
      {R.map(([n, a, b, c], i) => <g key={n}><title>{`${n}：${a}–${b}%`}</title>
        <text x={80} y={30 + i*32} fontSize="13" fontWeight="700" textAnchor="end" fill={C.ink}>{n}</text>
        <rect x={X(a)} y={16 + i*32} width={X(b) - X(a)} height={18} rx="4" fill={c}/>
        <text x={i === 2 ? X(a) - 6 : X(b) + 6} y={30 + i*32} fontSize="12.5" textAnchor={i === 2 ? 'end' : 'start'} fill={C.ink}>{a}–{b}%</text></g>)}
    </FitSVG>
  );
}
const DG = [GUM.xan, {n:'鹿角菜膠', c:C.kappa}, GUM.lbg, GUM.kgm, GUM.agar, GUM.la, GUM.ha];
const DRINK_REC = [ // [名稱, 比例(對應 DG), 用量, 特色, 文獻]
  ['三類膠併用', [29, 17, 12, 17, 13, 0, 0], '0.17%', '專利把三仙膠、刺槐豆膠／蒟蒻、鹿角菜膠／洋菜一起用。長條是市售複方的比例，其餘 12% 是糊精。', 'jp3607'],
  ['鹿角菜膠系', [0, 7, 2, 1, 0, 0, 0], '0.5%', '選 10–25°C 才凝固的鹿角菜膠，充填時不會先凝固。80°C 攪拌 10 分鐘溶解。', 'jp2567'],
];
function DrinkPanel() {
  return (
    <LitCtx.Provider value={DRINK_LIT}>
      <Sect id="p-drink-ans" title="🧃 吸的凍飲：先看結論">
        <div className="hero">要 <b>凝得住，又吸得動</b>。<br/>膠量大多只要 <b>0.1–0.3%</b>，約是杯裝果凍的五分之一。</div>
        <div className="ans">
          <div style={{'--c':C.xanthan}}><b>主角常是三仙膠</b>搭配刺槐豆膠或蒟蒻，會凝固但還能流動。<Cite k="jp2005 us2004"/></div>
          <div style={{'--c':C.kappa}}><b>鹿角菜膠要挑型號</b>選低溫才凝固的，充填時才不會先凝在機器裡。用量約 0.5%。<Cite k="jp2567"/></div>
          <div style={{'--c':C.haGellan}}><b>怕出水，用兩種結蘭膠</b>專利比較後認為，低醯基＋高醯基的離水和強度最理想。<Cite k="jp2012"/></div>
        </div>
      </Sect>

      <Sect id="p-drink-suck" title="怎樣叫「吸得動」？" sub="示意動畫：同樣用力吸，三種凝膠的差別。">
        <SuckDia/>
        <Tip>小而軟的凝膠塊，比大而硬的好入喉<Cite k="lowcal"/>。膠太少也不行：有專利測過，κ＋刺槐豆膠合計 0.15% 只會微微凝固，一搖就變成液體<Cite k="jp2012"/>。</Tip>
      </Sect>

      <Sect id="p-drink-dose" title="要放多少膠？和其他成品比一比" sub="占成品重量的百分比">
        <DoseScale/>
        <div className="pnote" style={{fontSize:14}}>吸的凍飲：專利的較佳範圍 0.1–0.3%，最佳 0.15–0.25%<Cite k="jp2005"/>。杯裝果凍：鹿角菜膠 0.5–1.5%<Cite k="nestle"/>。植物軟糖：鹿角菜膠 1.5–2.5%<Cite k="tanis"/>。</div>
      </Sect>

      <Sect id="p-drink-trial" title="建議測試比例" sub="選好批量，直接照克數秤。每組的總膠量不同，已經算在裡面。">
        <TrialBox gums={DG} groups={[
          {n:'三仙膠：鹿角菜膠：刺槐豆膠：蒟蒻：洋菜＝2：1：1：1：1', p:[2, 1, 1, 1, 1, 0, 0], tot:.18, star:'先做這組', d:'依專利的用量：三仙膠、刺槐豆膠、蒟蒻合計 0.12%，鹿角菜膠和洋菜合計 0.06%。三仙膠的占比取中間值', k:'jp3607', guess:true},
          {n:'三仙膠：刺槐豆膠＝1：1', p:[1, 0, 1, 0, 0, 0, 0], tot:.2, star:'最簡單', d:'只要兩支膠，軟、會流動。組合有專利，比例是建議起點', k:'us2004', guess:true},
          {n:'鹿角菜膠：刺槐豆膠：蒟蒻＝7：2：1', p:[0, 7, 2, 1, 0, 0, 0], tot:.5, d:'膠量較高，會比較像軟果凍。鹿角菜膠要選 10–25°C 才凝固的', k:'jp2567'},
          {n:'低醯基：高醯基結蘭膠＝1：1', p:[0, 0, 0, 0, 0, 1, 1], tot:.15, d:'較不出水。組合有專利，比例和用量是建議起點', k:'jp2012', guess:true},
        ]}/>
        <GuessNote/>
        <h3>怎麼量才客觀？</h3>
        <div className="duo">
          <div><b>出水和強度</b>20°C 放一週，再量離水和凝膠強度<Cite k="jp2012"/>。</div>
          <div><b>吸得動嗎</b>用同一款吸嘴袋、同樣的力擠 10 秒，秤流出幾克。<Guess/></div>
        </div>
      </Sect>

      <Sect id="p-drink-rec" title="公開配方長什麼樣？">
        <div className="trial"><div className="tr-list">{DRINK_REC.map(([n, p, u, d, k]) => (
          <div key={n}><div className="tr-h"><b>{n}</b><span className="use">用量 {u}</span></div><GumBar gums={DG} p={p} amt={v => v}/><div className="tr-d">{d}<Cite k={k}/></div></div>
        ))}</div></div>
      </Sect>

      <Sect id="p-drink-make" title="製程順序">
        <Steps items={[
          ['🥄', '先乾拌', <>不同的膠粉先拌勻<Cite k="us2004"/></>],
          ['💧', '煮溶', <>專利做法是 80°C 攪拌 10 分鐘<Cite k="jp2567"/></>],
          ['🍊', '加果汁、酸、機能原料', <>最後才加，避免膠被酸和熱切短<Cite k="kpage"/></>],
          ['🧃', '趁熱充填吸嘴袋', <>溫度要高於凝固溫度；鉀、鈣越多，凝固溫度越高<Cite k="cation"/></>],
          ['🔥', '殺菌', <>溫度和時間要依成品 pH 驗證，請殺菌負責人確認</>],
          ['🧊', '冷卻定型', <>放到全涼再判斷口感<Guess/></>],
        ]}/>
        <h3>遇到狀況，先查這裡</h3>
        <div className="qa">
          {[['吸不動', '總膠量先降一點，鉀也減少；或換成三仙膠系', ''], ['一搖就變水', '膠太少。κ＋刺槐豆膠合計 0.15% 就會這樣，先往 0.2% 以上試', 'jp2012'], ['放久出水', '低、高醯基結蘭膠併用', 'jp2012'], ['充填時就凝固', '換低鉀的 κ，專利把鉀含量壓在 1% 以下；或提高充填溫度', 'lowk'], ['果肉沉底', '加少量高醯基結蘭膠幫忙懸浮', '']].map(([a, b, k]) => <div key={a}><b>{a}</b><span>{b}{k ? <Cite k={k}/> : <Guess/>}</span></div>)}
        </div>
        <Tip c="#c62828" bg="#fdeeee">⚖️ 配方有蒟蒻時要留意外銷：香港要求其他包裝的蒟蒻果凍標示中英文防噎警語，歐盟不准蒟蒻用在果凍糖果。<GoBtn z={5}>看法規分頁 →</GoBtn></Tip>
      </Sect>
      <LitList id="p-drink-lit"/>
    </LitCtx.Provider>
  );
}
PRODUCTS.push({ id:'drink', icon:'🧃', name:'吸的凍飲', sub:'凝得住、吸得動', c:'#BFA3EA', el:<DrinkPanel/>,
  jump:[['p-drink-ans', '先看結論'], ['p-drink-suck', '吸得動'], ['p-drink-dose', '放多少膠'], ['p-drink-trial', '測試比例'], ['p-drink-rec', '公開配方'], ['p-drink-make', '製程與狀況'], ['p-drink-lit', '資料來源']] });
