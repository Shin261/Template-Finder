// 每個函式是一張 16:9 投影片的構圖。座標採 1200×675，縮圖與預覽共用定義。
globalThis.TemplateFinderLayouts = (() => {
  const escape = value => String(value).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;'
  })[char]);
  const rect = (x,y,w,h,fill,rx=0) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${fill}"/>`;
  const circle = (x,y,r,fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
  const path = (d,fill,stroke='none',w=1) => `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}"/>`;
  const line = (x,y,a,b,color,w=1) => path(`M${x} ${y}L${a} ${b}`, 'none', color, w);
  const text = (x,y,value,size=26,fill='currentColor',weight=400,extra='') =>
    `<text x="${x}" y="${y}" font-size="${size}" fill="${fill}" font-weight="${weight}" ${extra}>${escape(value)}</text>`;
  const lines = (x,y,values,size=26,gap=38,fill='currentColor',weight=400) =>
    values.map((value,i) => text(x,y+i*gap,value,size,fill,weight)).join('');
  const label = (x,y,s,color='currentColor') => text(x,y,s,18,color,750,'letter-spacing="2.5"');
  const list = (values,fn) => values.map(fn).join('');
  const note = (x,y) => text(x,y,'示意資料｜用於展示圖表版型',20,'currentColor');
  const title = (x,y,s,size=58) => text(x,y,s,size,'currentColor',750);
  const steps = (values,x,y,width,color) => list(values,(v,i) => {
    const h=58, yy=y+i*h;
    return line(x,yy+18,x+width,yy+18,color)+label(x,yy,'0'+(i+1))+text(x+72,yy,v,26);
  });
  const section = (tag, heading) => label(68,66,tag)+title(68,144,heading);
  const palettes = {
    academic: ['#f7f5ef','#262622','serif'],
    tech: ['#081421','#ecf8ff','sans-serif'],
    scrap: ['#eddbc0','#372b20','serif'],
    geo: ['#f5f1e7','#181817','sans-serif'],
    editorial: ['#ede5d8','#30281f','serif'],
    play: ['#fff5de','#203354','sans-serif']
  };

  const serif = 'Georgia, Noto Serif CJK TC, serif';
  const sans = 'Arial, Noto Sans CJK TC, sans-serif';
  const rules = '#b8b3a6';
  const moss = '#68775b';

  // 論文編排：欄線建立閱讀順序，結論用留白收束。
  const academic = [
    () => line(66,110,1134,110,rules)+label(66,88,'READING STUDIES / RESEARCH PROPOSAL')
      +lines(65,267,['閱讀介面','如何引導注意力？'],79,102,'currentColor',700)
      +text(69,478,'以版面密度與導覽提示為例',29)+line(66,545,690,545,rules)+label(67,590,'研究問題  /  評量方法  /  原型比較')
      +rect(805,146,328,424,'#e4e2d6')+path('M805 356L1133 146V570H805Z','#a1a08e')
      +path('M805 483Q970 268 1133 251V570H805Z','#535e4d'),
    () => section('PROPOSAL / 02','研究路徑')+line(420,204,420,580,rules)
      +lines(68,264,['從提問到','可重現的評量'],39,58)
      +steps(['界定閱讀任務','設計三種介面','記錄定位與回找','整理偏好及限制'],486,256,620,rules),
    () => section('QUESTION / 03','版面密度會影響回找嗎？')
      +rect(69,209,518,355,'#eae7dc')+label(102,255,'PRIMARY QUESTION')+lines(102,328,['段落之間的留白，','會改變讀者回到','關鍵句的速度嗎？'],38,60)
      +label(641,249,'設計與控制變因')+steps(['相同文字與閱讀時間','只改變間距與導覽提示','記錄完成時間與主觀難度'],641,318,490,rules),
    () => label(68,65,'METHOD / 04')+title(68,141,'原型與任務',58)
      +list(['A｜密集版面示例','B｜留白版面示例'],(v,i)=>{
        const x=72+i*532;
        return rect(x,192,480,345,'#fffefa')+rect(x+34,224,199,24,moss)+list([1,2,3,4,5],(_,j)=>rect(x+34,280+j*(i?51:35),395-j*17,8,'#c5c6b9'))+text(x,582,v,25);
      }),
    () => section('MEASURE / 05','回找任務時間')
      +line(133,507,793,507,rules,2)+line(133,227,133,507,rules,2)
      +list([42,31,35],(v,i)=>rect(195+i*190,507-v*5,96,v*5,i===1?moss:'#c4c4b2')+text(210+i*190,492-v*5,v+' 秒',23)+text(166+i*190,552,['密集版','留白版','分欄版'][i],25))
      +line(825,227,825,538,rules)+label(868,270,'閱讀方式')+lines(868,325,['以較短時間','表示較快定位。','同時記錄錯誤。'],26,43)+note(69,626),
    () => label(69,88,'CONCLUSION / 06')+line(69,111,1130,111,rules)
      +lines(69,281,['先定義任務，','再評估版面。'],82,105,'currentColor',700)
      +line(74,490,1130,490,rules)+text(73,550,'下一步：完成原型、預試計時流程，再修訂評量標準。',27)
  ];

  const aqua='#6df3e6', violet='#baa5ff', blue='#142b46', grid='#28435b';
  const signal = (scale=1) => `<g transform="translate(670 114) scale(${scale})">${list([46,85,124,163],r=>`<circle cx="210" cy="210" r="${r}" fill="none" stroke="${grid}" stroke-width="2"/>`)}${line(22,210,398,210,grid)}${line(210,22,210,398,grid)}${path('M37 285L104 232L172 250L223 148L294 169L360 85','none',aqua,5)}${circle(223,148,10,violet)}${circle(360,85,10,aqua)}</g>`;
  const tech = [
    () => rect(0,0,1200,12,aqua)+label(70,90,'SIGNAL SYSTEMS / 01',aqua)+lines(68,274,['夜間訊號','監測系統'],85,109,'currentColor',760)
      +text(74,482,'邊緣感測與異常回報原型',30)+label(75,581,'SENSORS  /  STREAM  /  ALERTS',violet)+signal(),
    () => rect(0,0,391,675,'#112238')+label(65,84,'OPERATIONS / 02',aqua)+lines(64,248,['系統','導覽'],78,91,'currentColor',760)
      +list(['感測節點','資料路由','異常門檻','事件回報'],(s,i)=>rect(464,90+135*i,666,99,blue,14)+label(493,147+i*135,'0'+(i+1),aqua)+text(573,151+i*135,s,35)),
    () => section('ARCHITECTURE / 03','從節點到告警')
      +line(250,343,951,343,aqua,3)+list([['端點','讀取訊號'],['閘道','聚合封包'],['監控台','判定與回報']],([a,b],i)=>{
        const x=68+i*387;
        return rect(x,246,288,192,blue,17)+circle(x+42,286,9,i===1?violet:aqua)+text(x+31,345,a,44)+text(x+31,397,b,24);
      })+text(70,542,'緩衝區保留短期事件，方便比對相鄰讀值。',27),
    () => rect(0,0,1200,675,'#101f32')+label(69,81,'INTERFACE / 04',aqua)+title(67,159,'讀取警示介面',63)
      +rect(68,211,1065,379,'#081421',20)+rect(68,211,1065,52,blue,16)
      +circle(100,236,7,aqua)+label(124,242,'NODE A-03  /  EVENT LOG',aqua)
      +list([0,1,2,3],i=>line(108,300+i*54,719,300+i*54,grid))
      +path('M108 403L178 394L227 409L293 392L335 430L376 317L412 441L472 393L522 407L580 394L644 404L710 394','none',aqua,4)
      +line(108,349,719,349,violet,2)+circle(376,317,9,violet)+line(759,281,759,548,grid)
      +label(795,323,'例外事件')+text(793,391,'門檻超出',37)+text(793,452,'檢查節點 A-03',24)
      +label(108,543,'事件前後波形'),
    () => section('TELEMETRY / 05','模擬訊號趨勢')
      +list([0,1,2,3],i=>line(111,269+i*73,780,269+i*73,grid))
      +path('M116 451L225 420L332 449L443 340L551 364L659 264L775 302','none',aqua,5)
      +path('M116 480L225 464L332 465L443 426L551 439L659 392L775 401','none',violet,4)
      +list(['20:00','21:00','22:00','23:00'],(v,i)=>text(107+i*204,540,v,20))
      +rect(842,228,289,313,blue,18)+label(872,270,'CHANNELS',aqua)+line(873,329,916,329,aqua,5)+text(936,338,'感測振幅',25)+line(873,387,916,387,violet,5)+text(936,396,'背景基線',25)+note(70,619),
    () => label(70,84,'NEXT RELEASE / 06',aqua)+title(70,215,'讓例外可追溯',78)
      +path('M0 675V613L430 553L647 593L898 437L1200 405V675Z',blue)
      +line(73,316,1124,316,grid,3)+list(['定義可接受噪音','模擬斷線情境','檢查告警紀錄'],(v,i)=>circle(85+i*378,316,11,i===2?violet:aqua)+text(73+i*378,383,v,29))
  ];

  const tape = (x,y,r=0) => `<g transform="rotate(${r} ${x} ${y})">${rect(x,y,128,28,'#e5b76c')}${line(x+10,y+8,x+114,y+8,'#fae1a4',2)}</g>`;
  const paper = (x,y,w,h,fill='#fbf3e3',r=0) => `<g transform="rotate(${r} ${x+w/2} ${y+h/2})">${path(`M${x} ${y+8}l${w*.36} -8 ${w*.64} 9 -7 ${h-18} -${w*.35} 11 -${w*.65-7} -8Z`,fill)}</g>`;
  const wave = (x,y,scale,color) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 24q17 -41 34 0t34 0t34 0t34 0t34 0','none',color,4)}</g>`;
  const scrap = [
    () => path('M0 0H310L0 302Z','#b66950')+path('M1200 156V675H863Z','#84916b')
      +paper(178,91,850,474,'#fbf3e3',-3)+tape(511,71,6)+label(297,190,'CAMPUS FIELD NOTES  /  VOL. 01','#664837')
      +lines(296,315,['午後聲音','採集筆記'],79,92,'currentColor',750)+wave(329,485,2,'#a45744')
      +circle(903,426,65,'#d6b075')+text(868,437,'聆聽',28),
    () => paper(71,104,434,468,'#acb38e',-5)+tape(168,83,-10)+label(120,182,'FIELD INDEX / 02')+lines(119,306,['這次','聽什麼？'],67,82,'currentColor',750)
      +list(['集合與分組','標記聲音來源','交換田野筆記','回看環境線索'],(v,i)=>paper(550,117+i*115,555,86,i%2?'#fbf3e3':'#f0c98c',i%2?2:-2)+text(585,173+i*115,`0${i+1}  ${v}`,29)),
    () => label(74,67,'OBSERVATION / 03')+title(73,144,'把聽見的事寫下來')
      +paper(65,203,504,357,'#fbf3e3',-3)+paper(622,231,466,274,'#e6ac8c',4)+tape(228,187,8)
      +label(110,261,'觀察筆記')+lines(110,331,['在哪裡？','哪個聲音最先出現？','它有沒有重複？'],32,63)
      +label(679,288,'補充線索')+lines(678,349,['方向、距離、節奏。','先記錄，稍後再解釋。'],29,58),
    () => section('SKETCH MAP / 04','校園聲音地圖')
      +paper(61,188,1080,367,'#fbf3e3',-1)+path('M226 346C340 279 460 366 569 418S824 330 939 319','none','#9ba87e',14)
      +list([['樹蔭',226,346],['走廊',569,418],['樓梯',939,319]],([s,x,y],i)=>circle(x,y,39,['#c9876e','#e2b96f','#96a982'][i])+wave(x-22,y-11,.25,'#392b22')+text(x-40,y+77,s,27))
      +text(68,614,'三站各停留一分鐘，用箭頭標記移動方向。',26),
    () => section('TALLY / 05','聲音出現次數')
      +list([['腳步',8,'#85674c'],['鳥鳴',5,'#60714b'],['交談',6,'#ae644e']],([v,n,c],i)=>{
        const y=256+i*108;
        return text(75,y+13,v,31)+list(Array.from({length:n},(_,j)=>j),j=>circle(288+j*76,y,23,c))+text(988,y+12,n+' 次',27);
      })+note(69,621),
    () => paper(114,103,1006,463,'#fbf3e3',2)+tape(508,79,-7)+label(171,174,'REFLECTION / 06')
      +title(171,286,'同一條路，聽見不同校園',65)+line(173,329,1035,329,'#ba9b72')
      +lines(173,398,['保留時間、地點與感受。','下次換一個時段，看看聲音地圖如何改變。'],29,64)
  ];

  const red='#cf382a', navy='#1444a8', gold='#f7bd29';
  const geo = [
    () => rect(0,0,1200,20,'#171717')+path('M553 675L1200 93V675Z',navy)+circle(938,216,187,gold)
      +path('M784 675L1200 332V675Z',red)+label(62,91,'CORNER SIGNAL / IDENTITY PROPOSAL')
      +lines(57,278,['轉角','識別提案'],105,115,'currentColor',850)+text(64,543,'一套能在展場轉身的視覺語言',27),
    () => rect(0,0,370,675,navy)+text(53,180,'提案',78,'#fff',850)+text(53,280,'章節',78,'#fff',850)
      +circle(147,536,79,gold)+path('M210 640L335 436V640Z',red)
      +steps(['定位與觀眾','幾何識別規則','展場導視應用','原型驗收'],450,162,658,'#aaa398'),
    () => section('IDENTITY / 03','轉向、聚焦、抵達')
      +path('M61 505L270 232H393L184 505Z',red)+circle(593,367,134,gold)+rect(863,233,267,267,navy)
      +list(['01  方向','02  焦點','03  場域'],(v,i)=>label(70+i*389,575,v))
      +text(70,623,'三種基本形，各自對應一個辨識任務。',26),
    () => rect(0,0,630,675,'#191919')+path('M53 561L531 144L600 223L221 561Z',navy)
      +circle(235,321,114,gold)+path('M67 578L393 308L532 578Z',red)+rect(92,123,197,49,'#f5f1e7')
      +label(106,154,'HALL A / A01')+label(682,110,'APPLICATION / 04')+lines(678,245,['把轉角','變成路標'],74,101,'currentColor',850)
      +lines(685,476,['色塊決定遠距可見度。','文字與方向標記分開。'],27,50),
    () => section('SIGN TEST / 05','看見路標的距離')
      +list([['方向形',16,navy],['焦點形',12,red],['場域形',9,gold]],([v,n,c],i)=>{
        const y=239+i*104;
        return text(71,y+33,v,26)+rect(252,y,n*42,54,c)+text(272+n*42,y+35,n+' m',23);
      })+note(69,619),
    () => path('M652 675L1200 147V675Z',red)+circle(940,414,143,gold)+path('M974 675L1200 417V675Z',navy)
      +label(62,91,'DELIVERY / 06')+lines(62,257,['先能找到，','才有記憶。'],81,111,'currentColor',850)
      +lines(64,501,['製作三種材質原型','安排兩個距離的辨識測試'],29,48)
  ];

  // 同一張原創建築影像以不同裁切用於封面、全幅圖與三欄細部。
  const photo = (x,y,w,h,align='xMidYMid') =>
    `<image x="${x}" y="${y}" width="${w}" height="${h}" preserveAspectRatio="${align} slice" href="assets/library.webp"/>`;
  // 以來源像素指定三個細部，而非僅平移相同的大圖。
  const crop = (x,y,w,h,viewBox) =>
    `<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="${viewBox}" overflow="hidden" preserveAspectRatio="xMidYMid slice">`
    +photo(0,0,1536,1024)+'</svg>';
  const edition = (s) => label(62,58,'LIGHT STUDIES  /  ARCHITECTURAL EDITION')+label(1082,58,s)+line(62,79,1138,79,'#a89987');
  const editorial = [
    () => edition('01')+photo(510,110,628,500,'xMidYMid')+label(64,216,'建築攝影專題')
      +lines(60,335,['光的','停留'],102,111,'currentColor',690)+text(65,530,'一座圖書館的空間閱讀',28),
    () => edition('02')+photo(60,129,337,463,'xMinYMid')+title(453,217,'編輯目錄',67)
      +steps(['入口與明暗','樓梯與視線','材質切片','光影的節奏'],460,315,650,'#b5a590'),
    () => edition('03')+title(62,198,'視線在材質上停住',65)
      +photo(638,118,500,486,'xMaxYMid')+line(64,284,581,284,'#aa9a87')
      +lines(64,347,['粗糙的石面讓光線分散。','轉過樓梯時，陰影重新','界定了開口的深度。'],29,61)
      +label(64,574,'SURFACE / SHADOW / DEPTH'),
    () => edition('04')+list([['斜光','25 255 424 532'],['樓梯曲線','555 170 482 604'],['閱讀角','1055 420 433 543']],([v,a],i)=>crop(63+i*365,123,342,429,a)+text(63+i*365,600,'0'+(i+1)+'  '+v,25)),
    () => edition('05')+title(62,194,'不同視角的明暗比例',63)
      +list([['入口',68],['樓梯',45],['閱讀角',26]],([v,n],i)=>{
        const y=271+i*95;
        return text(65,y+32,v,27)+rect(271,y,704,45,'#635346')+rect(271,y,704*n/100,45,'#d1b38a')+text(999,y+31,n+'%',25);
      })+note(63,628),
    () => edition('06')+photo(64,117,481,496,'xMidYMid')+title(600,317,'留下一段空白',66)
      +line(602,369,1126,369,'#a89987')+lines(600,436,['讓景物有時間被看見。','也讓眼睛在下一張之前休息。'],28,55)
  ];

  const sky='#90cde9', lime='#a9dcb8', pink='#f7a59d', sun='#f4c957', ink='#203354';
  const buddy = (x,y,size,color) => `<g transform="translate(${x} ${y}) scale(${size})">${path('M4 66Q-3 20 40 15Q68 -6 93 20Q126 23 122 67Q124 106 70 113Q18 114 4 66Z',color)}${circle(49,55,5,ink)}${circle(83,55,5,ink)}${path('M51 74Q66 90 82 74','none',ink,3)}</g>`;
  const breeze = (x,y,scale=1) => `<g transform="translate(${x} ${y}) scale(${scale})">${path('M0 34H160Q198 34 201 10Q200 -13 175 -5M27 66H220Q248 64 248 87Q249 106 228 108M0 96H135','none','#5aa9d3',8)}</g>`;
  const play = [
    () => circle(994,106,59,sun)+path('M0 574Q241 503 483 584Q755 672 1200 510V675H0Z',lime)
      +label(66,85,'小小氣象課  /  DISCOVER WIND')+lines(63,277,['風從哪裡','來？'],94,113,ink,850)
      +text(69,498,'一起做一面能看見風的旗子。',32)+breeze(683,204,1.35)+buddy(774,327,2.05,sky),
    () => section('TODAY / 02','四個探索任務')
      +list([['觀察',pink],['猜想',sun],['製作',lime],['分享',sky]],([s,c],i)=>{
        const x=63+i*282, y=254+(i%2)*55;
        return rect(x,y,227,221,c,30)+text(x+25,y+92,i+1,73,ink,850)+text(x+26,y+169,s,36,ink,740);
      }),
    () => section('CONCEPT / 03','空氣也會移動')
      +rect(66,222,513,340,sky,43)+rect(623,222,513,340,pink,43)
      +breeze(159,291,.9)+circle(875,349,68,sun)
      +text(111,502,'移動的空氣，就是風。',33,ink,730)
      +text(669,496,'受熱不同的地方，',32,ink,730)+text(669,536,'空氣會流動。',32,ink,730),
    () => section('ACTIVITY / 04','做一面風的小旗')
      +path('M470 254L805 333L470 449Z',pink)+line(463,240,463,562,ink,11)+breeze(823,277,.7)
      +buddy(95,298,1.58,lime)+label(88,560,'一支吸管 ＋ 一張紙')+label(780,558,'到戶外看旗面轉向'),
    () => section('CLASS CHART / 05','哪個地方風較明顯？')
      +list([['走廊',3,sky],['操場',7,pink],['樹下',5,lime]],([s,n,c],i)=>{
        const y=242+i*101;
        return text(69,y+38,s,32,ink,760)+list(Array.from({length:n},(_,j)=>j),j=>rect(269+j*87,y,64,53,c,16))+text(928,y+38,n+' 組',26);
      })+note(67,623),
    () => circle(1050,175,117,sun)+path('M0 575Q450 463 760 562T1200 510V675H0Z',sky)
      +label(64,93,'SHARE / 06')+title(60,267,'你發現風了！',96)
      +rect(67,327,643,92,lime,45)+text(104,384,'哪裡看得到風吹過的線索？',33,ink,690)
      +buddy(844,352,1.9,pink)
  ];

  const additional = globalThis.AdditionalLayouts({
    rect, circle, path, line, text, lines, label, list, note, title, steps, section
  });
  Object.assign(palettes, additional.palettes);
  const definitions = { academic, tech, scrap, geo, editorial, play, ...additional.definitions };
  function render(template, index) {
    const [background, ink, family] = palettes[template.layout];
    const body = definitions[template.layout][index]();
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" role="img"
      aria-label="${escape(template.name)}｜${escape(TemplateFinderData.slides[index])}"
      font-family="${family === 'serif' ? serif : sans}" style="color:${ink}">
      ${rect(0,0,1200,675,background)}${body}</svg>`;
  }
  return { render, definitions };
})();
