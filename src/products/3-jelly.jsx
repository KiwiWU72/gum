/* ═══════════════════ 果汁果凍／機能果凍 ═══════════════════ */
const JELLY_LIT = [
  ...pick(GUMMY_LIT, 'fmc fao nestle'),
  { k:'kpage', t:'Avijeh Farjood：Kappa carrageenan 技術頁', u:'https://www.avijehfarjood.com/index.php/features/beverages/stabilizers/maltodextrin/2-latest/118-kappa-carageenan', n:'供應商說明：pH 約 4.3 以下會變弱；凝固後較不怕酸；測試凝膠用 κ 0.5%＋氯化鉀 0.2%' },
  { k:'wiley', t:'Food Hydrocolloids 概論（Wiley-VCH 試讀章節）', u:'https://application.wiley-vch.de/books/sample/352733758X_c01.pdf', n:'pH 4.5–5.5 以下鹿角菜膠會水解，加熱會加速；κ、ι 凝膠本身耐酸' },
  { k:'acid', t:'美國專利 US 12,382,977', u:'https://patents.google.com/patent/US12382977B2/en', n:'1% λ-鹿角菜膠在 pH 2.5 加熱 10 分鐘，黏度下降 63%' },
  { k:'gellan', t:'日本專利 JP2009067886A（高強度結蘭膠）', u:'https://patents.google.com/patent/JP2009067886A/ja', n:'酸性果凍殺菌後變軟的問題；加 0.05% 結蘭膠改善耐熱' },
  { k:'lowk', t:'日本專利 JP3182393B2（低溫凝固的鹿角菜膠）', u:'https://patents.google.com/patent/JP3182393B2/en', n:'κ 與刺槐豆膠的比例、總量、鉀含量' },
  { k:'cation', t:'美國專利 US 8,268,808', u:'https://patents.google.com/patent/US8268808B2/en', n:'鉀、鈣離子越多，鹿角菜膠的凝固與融化溫度越高' },
  { k:'drug', t:'美國專利 US 9,452,150（藥用果凍）', u:'https://patents.google.com/patent/US9452150B2/en', n:'鹿角菜膠 0.1–2%＋刺槐豆膠 0.05–1%；三個例子的果凍強度' },
];
const GUM = { kappa:{n:'κ 鹿角菜膠', c:C.kappa}, lbg:{n:'刺槐豆膠', c:C.lbg}, kgm:{n:'蒟蒻', c:'#D9BE86'}, la:{n:'低醯基結蘭膠', c:C.laGellan}, ha:{n:'高醯基結蘭膠', c:'#F59DB5'}, xan:{n:'三仙膠', c:C.xanthan}, agar:{n:'洋菜', c:'#5FBFAE'} };

// 同樣的膠和酸，只差加酸的時機
function AcidHeatDia() {
  const t = useTime(), c = (t + 8.4) % 11, op = c > 10.4 ? (11 - c)/.6 : Math.min(1, c/.4 + .001);
  const lane = (x, early) => {
    const tl = early ? .5 : 5, fall = smooth((c - tl)/.7), acid = smooth((c - tl - .6)/.6);
    const q = early ? smooth((c - 1.7)/3) : 0, hot = early ? c < 5.8 : c < 4.6, fill = smooth((c - 6.2)/1), set = !early && c > 7.7;
    const strand = (y, ph) => Array.from({length:6}, (_, i) => {
      const dx = q*(i - 2.5)*1.6, dy = q*5.5*Math.sin(i*2.6 + ph);
      return <path key={i} d={'M' + Array.from({length:6}, (_, j) => { const u = (i + j/5*(1 - .28*q))/6; return `${x - 38 + u*76 + dx} ${y + 3.2*Math.sin(u*15 + ph + t*1.4) + dy}`; }).join(' L')} fill="none" stroke={C.kappa} strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round"/>;
    });
    const top = 204 - 34*fill, wob = !set ? 1.8 : 0;
    return (
      <g>
        <rect x={x - 50} y={66} width={100} height={62} rx="10" fill="#e3f1fb"/><rect x={x - 50} y={66} width={100} height={62} rx="10" fill="#ffe680" opacity={acid*.75}/>
        {[80, 97, 114].map((y, i) => <g key={y}>{strand(y, i*1.9)}</g>)}
        <path d={`M${x - 54} 58 V122 Q${x - 54} 132 ${x - 44} 132 H${x + 44} Q${x + 54} 132 ${x + 54} 122 V58`} fill="none" stroke="#8f96a5" strokeWidth="3" strokeLinecap="round"/>
        {fall > 0 && acid < 1 && <g opacity={1 - acid} transform={`translate(${x + 16},${mix(48, 78, fall)})`}><ellipse rx="11" ry="8" fill="#ffd21f" stroke="#e0a800" strokeWidth="1.4"/><text y="4" fontSize="11" fontWeight="800" textAnchor="middle" fill="#6b4c00">酸</text></g>}
        {hot && [-22, 0, 22].map((d, i) => <path key={d} d={`M${x + d - 6} 150 Q${x + d - 7} ${142 + 1.5*Math.sin(t*9 + i)} ${x + d} ${136 + 1.5*Math.sin(t*8 + i*2)} Q${x + d + 7} 143 ${x + d + 6} 150 Z`} fill="#ff8a3c"/>)}
        {fill > 0 && <path d={'M' + Array.from({length:9}, (_, i) => `${mix(x - 25, x + 25, i/8)} ${top + wob*Math.sin(i*1.5 + t*4)}`).join(' L') + ` L${x + 22} 204 L${x - 22} 204 Z`} fill={early ? '#cfe6f3' : C.kappa}/>}
        {set && <Mini x={x} y={188} s={1.2}/>}
        <path d={`M${x - 28} 162 L${x - 23} 206 H${x + 23} L${x + 28} 162`} fill="none" stroke="#b8d8ea" strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round"/>
      </g>
    );
  };
  return (
    <FitSVG h={236} label="酸先加一起煮，膠鏈會被切短而不凝固；膠煮溶後才加酸，膠鏈完整、可以凝固">
      <Label x={80} y={20} t="酸先加，一起煮" fs={14} c={C.ink} w={800}/><Label x={240} y={20} t="煮溶後才加酸" fs={14} c={C.ink} w={800}/>
      <Label x={80} y={37} t="酸和熱泡在一起" fs={11.5}/><Label x={240} y={37} t="關火、加酸、馬上充填" fs={11.5}/>
      <g opacity={op}>{lane(80, true)}{lane(240, false)}</g>
      <Label x={80} y={227} t="鏈被切短，凝不起來" fs={12.5} c="#c62828" w={800}/><Label x={240} y={227} t="鏈完整，正常凝固" fs={12.5} c="#1e6f43" w={800}/>
    </FitSVG>
  );
}
const FX = [ // [圖, 原料, 會怎樣, 文獻, 怎麼做, 文獻]
  ['🍋', '酸性原料', '果汁、檸檬酸、維生素 C、葡萄糖胺鹽酸鹽', 'pH 下降，加熱時膠被切短，果凍變軟', 'wiley', '膠煮溶後才加，加完馬上充填；用檸檬酸鈉或檸檬酸鉀緩衝', ''],
  ['🦴', '鈣、鎂', '乳酸鈣、檸檬酸鈣、海藻鈣', '鈣會讓 κ 變脆', 'fmc', '先算總鈣量，用水溶開後最後加。配方有 ι、低醯基結蘭膠或低甲氧基果膠時，更容易提早凝固', ''],
  ['⚡', '鉀、電解質', '檸檬酸鉀、氯化鉀、運動配方', '凝膠變硬，凝固溫度也變高', 'cation', '配方已有檸檬酸鉀時，氯化鉀要減量；充填溫度跟著調高', ''],
  ['🧬', '膠原胜肽、蛋白質', '每份幾公克的高用量', '胜肽本身不會凝固，加多會讓果凍變軟，也容易起泡', '', '先用溫水溶開、靜置消泡；從總膠量較高的那組開始測', ''],
  ['🦠', '益生菌', '活菌粉', '一般加熱殺菌後，活菌多半無法存活', '', '改用熱處理菌體或耐熱的芽孢型，標示也要跟著改', ''],
  ['🌼', '油溶性原料', '葉黃素、魚油、維生素 E', '容易浮油、混濁，照光加熱會褪色', '', '選水分散型，搭配避光包材', ''],
  ['🌾', '膳食纖維、糖醇', '高纖、低糖配方', '會搶水，膠比較難溶開', '', '先把膠煮溶，再加這些原料', ''],
];
function JellyPanel() {
  const COLS = [{t:'只用 κ', c:C.kappa}, {t:'κ＋刺槐豆膠', c:'#A9D39B'}, {t:'κ＋蒟蒻', c:'#E9D6AC'}, {t:'低醯基結蘭膠', c:C.laGellan}, {t:'洋菜', c:C.agar}];
  return (
    <LitCtx.Provider value={JELLY_LIT}>
      <Sect id="p-jelly-ans" title="🍊 果汁果凍／機能果凍：先看結論">
        <div className="hero">骨架靠 <b>κ</b>，彈性靠 <b>刺槐豆膠和蒟蒻</b>。<br/>加了果汁和機能原料，最要防的是 <b>酸＋熱</b>。</div>
        <div className="ans">
          <div style={{'--c':C.kappa}}><b>κ 是骨架</b>刺槐豆膠、蒟蒻在這裡是幫手，單獨不會凝固。κ 要有鉀才凝得硬。<Cite k="fmc"/></div>
          <div style={{'--c':'#ffd21f'}}><b>酸最後才加</b>pH 約 4.3 以下，鹿角菜膠加熱會變弱；凝固之後就比較不怕酸。<Cite k="kpage"/></div>
          <div style={{'--c':C.lbg}}><b>先看機能原料</b>酸、鈣、鉀都會改變硬度和凝固溫度，要一起算進配方。<Cite k="wiley cation"/></div>
        </div>
      </Sect>

      <Sect id="p-jelly-acid" title="為什麼酸要最後加？" sub="同樣的膠、同樣的酸，只差在什麼時候加。">
        <AcidHeatDia/>
        <Tip>pH 4.5–5.5 以下，酸就會把鹿角菜膠的鏈切短，溫度越高越快<Cite k="wiley"/>。有件專利把 1% 的 λ 型放在 pH 2.5 加熱 10 分鐘，黏度掉了 63%<Cite k="acid"/>。一旦凝固，κ 和 ι 的凝膠就比較耐酸<Cite k="wiley kpage"/>。</Tip>
      </Sect>

      <Sect id="p-jelly-mix" title="該用哪一組膠？">
        <CmpTable cols={COLS} min={800} rows={[
          ['口感', '硬、脆', '滑、有彈性', '更 Q、有咬勁', '硬脆、很透明', '硬脆'],
          ['出水', <>會<Cite k="fmc"/></>, <>較少<Cite k="fmc"/></>, <>較少<Cite k="fmc"/></>, '會', '放久會'],
          ['公開用量', <>鹿角菜膠 0.5%（軟）到 1.5%（很硬）<Cite k="nestle"/></>, <>κ 0.4–1%＋刺槐豆膠 0.1–0.5%<Cite k="nestle"/></>, '見下方測試比例', <>0.1–0.5%<Cite k="nestle"/></>, <>最多約 1%<Cite k="fao"/></>],
          ['酸性下殺菌', <>容易變軟<Cite k="gellan"/></>, <>容易變軟<Guess/></>, <>容易變軟<Guess/></>, <>較耐；少量加進鹿角菜膠也有幫助<Cite k="gellan"/></>, <>pH 約 5–8 較適合<Cite k="fao"/></>],
          ['要留意', '要有鉀', '刺槐豆膠約 80°C 才完全溶開；凝膠較不透明', '小型蒟蒻果凍要標噎嗆警語', '對鈣很敏感', '要煮沸才溶得開'],
        ]}/>
        <GuessNote/>
      </Sect>

      <Sect id="p-jelly-trial" title="建議測試比例" sub={<>選好批量和總膠量，直接照克數秤。總膠量先抓 0.7–1.0%<Guess/>；公開配方大約在 0.5–1.5%<Cite k="nestle"/>。</>}>
        <TrialBox gums={[GUM.kappa, GUM.lbg, GUM.kgm, GUM.la]} totals={[.7, .8, 1]} def={.8} groups={[
          {n:'κ：刺槐豆膠：蒟蒻＝2：1：1', p:[2, 1, 1, 0], star:'先做這組', d:'彈性、滑度、保水比較平衡'},
          {n:'上面那組＋結蘭膠（7：4：4：1）', p:[7, 4, 4, 1], star:'酸性、要殺菌時加做', d:'專利只加 0.05% 高強度結蘭膠，就改善鹿角菜膠凍的耐熱', k:'gellan'},
          {n:'κ：刺槐豆膠＝6：4', p:[6, 4, 0, 0], d:'滑、有彈性。專利的比例範圍是 8：2 到 4：6', k:'lowk'},
          {n:'κ：蒟蒻＝6：4', p:[6, 0, 4, 0], d:'更 Q、有咬勁'},
          {n:'只用 κ（對照）', p:[1, 0, 0, 0], d:'看 κ 本身的硬度和出水'},
        ]}/>
        <div className="duo" style={{marginTop:14}}>
          <div><b>鉀加多少？</b>常見的測試凝膠是 κ 0.5%＋氯化鉀 0.2%<Cite k="kpage"/>。可以先從 0.1–0.2% 試；配方已有檸檬酸鉀就減量。<Guess/></div>
          <div><b>硬度抓多少？</b>一件藥用果凍專利的三個例子，強度是 54、63、152 gf/cm²<Cite k="drug"/>，可以當「好吞」的參考。</div>
        </div>
        <div className="pnote" style={{fontSize:14}}>每組量四件事：殺菌前後的硬度、出水量、成品 pH、放 30 天的變化。</div>
      </Sect>

      <Sect id="p-jelly-func" title="機能原料會怎麼影響果凍？" sub="很多「凝不起來」，其實是原料造成的。">
        <div className="fx">{FX.map(([ic, n, eg, a, ak, b, bk]) => (
          <div key={n}><div className="fx-h"><span aria-hidden="true">{ic}</span><div><b>{n}</b><small>{eg}</small></div></div>
            <div className="fx-a"><i>會怎樣</i>{a}{ak ? <Cite k={ak}/> : <Guess/>}</div><div className="fx-b"><i>怎麼做</i>{b}{bk ? <Cite k={bk}/> : <Guess/>}</div></div>
        ))}</div>
        <GuessNote/>
      </Sect>

      <Sect id="p-jelly-make" title="製程順序">
        <Steps items={[
          ['🥄', '先乾拌', <>膠粉和部分糖拌勻，較不會結塊<Guess/></>],
          ['💧', '煮溶', <>倒進水裡攪散，煮到 90°C 以上，確認沒有顆粒<Guess/></>],
          ['🌡️', '關火降溫', <>降到約 80°C，還是液體、但不再滾燙<Guess/></>],
          ['🍊', '加果汁、酸、機能原料', <>最後才加<Cite k="fmc"/>，攪勻馬上充填</>],
          ['🔥', '封口殺菌', <>溫度和時間要依成品 pH 驗證，請殺菌負責人確認</>],
          ['🧊', '快速冷卻', <>縮短膠泡在酸和熱裡的時間<Guess/></>],
        ]}/>
      </Sect>

      <Sect id="p-jelly-fix" title="太軟、凝不起來？先留一杯不殺菌" sub="同一鍋，殺菌前先舀一杯放到全涼，再和殺菌後的比。">
        <div className="duo">
          <div style={{background:'#fdf0f0'}}><b>沒殺菌那杯會凝固</b>問題在殺菌：酸和熱把膠切短了。
            <ul><li>酸和果汁改成最後加</li><li>縮短高溫時間，殺完馬上冰水冷卻</li><li>用緩衝鹽把 pH 拉高一點，殺菌條件要重新確認</li><li>加 0.05% 高強度結蘭膠<Cite k="gellan"/></li></ul></div>
          <div style={{background:'#eef5fd'}}><b>沒殺菌那杯也不凝固</b>問題在煮膠或配方。
            <ul><li>膠有沒有煮溶？看有沒有透明顆粒</li><li>有沒有鉀？κ 沒有鉀會很軟<Cite k="fmc"/></li><li>κ 夠不夠？只加刺槐豆膠和蒟蒻不會凝</li><li>總膠量拉到 0.7% 以上再試<Guess/></li></ul></div>
        </div>
        <Tip c="#c62828" bg="#fdeeee">⚖️ 含蒟蒻的小型果凍有噎嗆警語規定。「機能」「保健」能不能寫在包裝上，請先查健康食品和標示廣告的規定。<GoBtn z={5}>看法規分頁 →</GoBtn></Tip>
      </Sect>
      <LitList id="p-jelly-lit"/>
    </LitCtx.Provider>
  );
}
PRODUCTS.push({ id:'jelly', icon:'🍊', name:'果汁／機能果凍', sub:'酸、熱、機能原料', c:C.kappa, el:<JellyPanel/>,
  jump:[['p-jelly-ans', '先看結論'], ['p-jelly-acid', '酸要最後加'], ['p-jelly-mix', '用哪組膠'], ['p-jelly-trial', '測試比例'], ['p-jelly-func', '機能原料'], ['p-jelly-make', '製程順序'], ['p-jelly-fix', '凝不起來'], ['p-jelly-lit', '資料來源']] });
