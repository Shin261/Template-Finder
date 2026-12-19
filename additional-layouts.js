// 各陣列依序定義封面、目錄、內容、圖像、資料與結論。只共用繪圖元件。
globalThis.AdditionalLayouts = ({rect,circle,path,line,text,lines,label,list,note,title,steps,section}) => {
  const blue='#1979a3', teal='#168b80', red='#cf352f', green='#597650', orange='#bc532d';
  const dark='#202630', paper='#f8f5ec', gold='#e9ac49', rule='#a5aeb1', purple='#75549d';
  const row = (values, fn) => list(values, fn);
  const leader = (x,y,name,value,color) => text(x,y,name,26)+text(x,y+73,value,58,color,800);
  const bars = (names, values, color, unit, x=80, y=492, step=180) =>
    row(values,(v,i)=>rect(x+step*i,y-v*3,80,v*3,color)+text(x+step*i,y-v*3-15,v+unit,23)+text(x+step*i,y+43,names[i],24));
  const grid = (x,y,w,h,columns,rows,color) =>
    row(Array.from({length:columns+1}),(_,i)=>line(x+i*w/columns,y,x+i*w/columns,y+h,color))
    +row(Array.from({length:rows+1}),(_,i)=>line(x,y+i*h/rows,x+w,y+i*h/rows,color));
  const count = (n,fn) => row(Array.from({length:n}),(_,i)=>fn(i));
  const pill = (x,y,w,s,color) => rect(x,y,w,55,color,27)+text(x+19,y+36,s,24,'#fff',650);
  const leaf = (x,y,color) => `<g transform="translate(${x} ${y})">${path('M0 90Q12 10 120 0Q109 90 0 90Z',color)}${line(4,88,100,18,'#e7e9d2',2)}</g>`;
  const lamp = (x,y) => `<g transform="translate(${x} ${y})">${path('M32 330H298M164 328L88 211L241 76','none','#b6b7b0',19)}${path('M212 64L319 109L337 146L187 87Z','#f9cf85')}${circle(89,211,16,'#e0dbcf')}</g>`;
  const border = (x,y,w,h,color) => line(x,y,x+w,y,color)+line(x+w,y,x+w,y+h,color)+line(x+w,y+h,x,y+h,color)+line(x,y+h,x,y,color);

  const science = [
    () => rect(0,0,1200,22,blue)+section('PLANT LAB  /  PROTOCOL','植物的光反應')+lines(72,283,['不同光照條件下，','幼苗會如何改變？'],43,62)+path('M706 675L856 0H1200V675Z','#d1eaf0')+leaf(853,216,teal)+leaf(938,330,blue),
    () => section('01 / STUDY PLAN','先定義變因')+row([['研究問題','比較光照長度'],['控制','一致土壤與水分'],['觀測','每日記錄葉片']],([a,b],i)=>rect(70,214+i*117,315,83,'#d1eaf0',10)+text(102,265+i*117,a,32)+text(430,267+i*117,b,31)),
    () => section('02 / PROTOCOL','四步實驗流程')+line(118,331,1058,331,blue,4)+row(['選苗','分組','記錄','比對'],(v,i)=>circle(130+i*300,331,47,blue)+text(118+i*300,344,i+1,35,'#fff')+text(85+i*300,451,v,37))+text(70,560,'每天固定時段觀測，降低時間差造成的偏差。',27),
    () => section('03 / OBSERVATION','葉片觀測示意')+rect(68,201,635,365,'#d1eaf0',16)+leaf(240,301,teal)+leaf(354,244,blue)+line(256,491,479,285,green,8)+line(427,320,754,263,blue,2)+text(778,275,'辨識葉尖',30)+line(291,447,755,443,blue,2)+text(778,453,'量測葉長',30),
    () => section('04 / EXAMPLE','兩種光照條件')+bars(['短光照','長光照'],[28,46],blue,' mm',126,501,251)+line(721,220,721,530,rule)+lines(784,316,['以葉長記錄變化','另外保留逐日紀錄'],29,65)+note(73,620),
    () => rect(0,0,295,675,blue)+text(76,421,'06',120,'#fff',800)+title(353,207,'先做小規模預試',64)+steps(['校正量測起點','確認觀測頻率','記錄未發芽樣本'],359,332,748,rule)
  ];

  const consult = [
    () => path('M663 675L927 0H1200V675Z','#173f72')+path('M841 675L1108 0H1200V675Z','#4f84a8')+section('DISTRICT SERVICE / STRATEGY','街區服務策略')+lines(69,329,['先在一個生活圈','建立可複製的服務'],53,74)+label(68,584,'STRATEGY  /  OPERATIONS  /  KPI'),
    () => rect(65,63,410,550,'#173f72')+text(113,244,'提案摘要',61,'#fff',740)+lines(115,354,['市場範圍','策略選項','推動順序'],31,63,'#fff')+steps(['界定服務缺口','量化可達範圍','選擇兩個測試點','檢視成本與回訪'],548,174,566,rule),
    () => section('ASSESSMENT','優先順序矩陣')+grid(148,216,596,364,2,2,blue)+text(178,271,'改善既有據點',30)+text(466,271,'優先投入',30,blue,800)+text(178,474,'暫緩',30)+text(466,474,'小規模測試',30)+lines(817,293,['橫軸：可行性','縱軸：服務影響','先看右上區。'],25,56),
    () => section('SERVICE DESIGN','服務接觸點')+row(['查詢','預約','取件','回訪'],(v,i)=>path(`M${65+i*276} 273h232l35 81-35 81h-232l35-81z`,i%2?'#4f84a8':'#173f72')+text(136+i*276,372,v,34,'#fff',750)),
    () => section('PILOT KPI','試點檢核看板')+leader(74,243,'回訪率','42%',blue)+leader(470,243,'等待','11 分',blue)+leader(840,243,'完成件數','68',blue)+line(70,361,1130,361,rule)+text(70,430,'每週檢查等待時間與回訪，及早調整排程。',30)+note(69,621),
    () => rect(0,0,1200,245,'#173f72')+text(72,156,'先試點，再擴張',75,'#fff',800)+row(['前兩週｜觀察','下一月｜調整','達標後｜擴點'],(v,i)=>rect(70+i*371,323,323,146,'#dce9ef')+text(90+i*371,411,v,28))
  ];

  // 數據版把固定側欄當作導覽，其餘畫布依分析尺度切換。
  const dashboard = (nav,heading,body) => rect(0,0,201,675,'#173746')+label(30,67,'READING OPS','#fff')
    +row(['總覽','轉換','留存','監測','行動'],(s,i)=>text(31,160+i*76,s,24,i===nav?'#8df3d5':'#fff',i===nav?800:400))
    +title(252,132,heading,55)+body;
  const data = [
    () => dashboard(0,'閱讀服務看板',leader(249,269,'到訪','1.2k',teal)+leader(548,269,'借閱','385',teal)+leader(843,269,'回訪','37%',teal)+line(252,403,1129,403,rule)+text(252,467,'借閱流程與回訪趨勢｜示意資料',32)),
    () => dashboard(0,'報告導覽',row(['導入與使用情境','分段轉換漏斗','每週回訪監測','改善後再量測'],(s,i)=>rect(252+i%2*451,205+Math.floor(i/2)*176,410,142,'#d9edeb')+text(275+i%2*451,286+Math.floor(i/2)*176,s,29))),
    () => dashboard(1,'從瀏覽到借閱',row([['到訪',760],['閱讀詳情',574],['開始借閱',427],['完成借閱',282]],([s,w],i)=>rect(689-w/2,216+i*84,w,58,teal,6)+text(689-w/2+17,254+i*84,s,23,'#fff'))+note(252,609)),
    () => dashboard(2,'讀者旅程示意',row([['首次',318,290],['再訪',806,290],['收藏',553,490]],([s,x,y])=>circle(x,y,60,'#b9ded7')+text(x-27,y+9,s,26))+path('M378 290H739M776 344L603 457M504 453L354 340','none',teal,4)),
    () => dashboard(3,'每週回訪率',grid(297,229,779,283,6,3,'#bbd3d2')+path('M297 461L427 432L557 449L687 363L817 346L947 293L1076 311','none',teal,7)+row(['50%','40%','30%','20%'],(v,i)=>text(253,233+i*94,v,17))+text(293,551,'第 1 週',24)+text(980,551,'第 7 週',24)+note(252,614)),
    () => dashboard(4,'先降低借閱摩擦',steps(['找出退出最多的步驟','縮短閱讀詳情到借閱的路徑','下一週對照轉換與回訪'],255,261,861,rule))
  ];

  const nature = [
    () => circle(914,336,265,'#dce3c6')+leaf(794,230,green)+leaf(921,336,'#83975c')+label(67,94,'FIELD STUDY / BALCONY')+lines(66,270,['陽台','微棲地'],106,121,'currentColor',700)+text(75,540,'在家門口觀察生物多樣性',31),
    () => section('OBSERVE','從一盆植物開始')+leaf(107,281,green)+leaf(196,366,'#83975c')+steps(['盤點陽台的光線','挑選適地植物','留下可停靠的空間','每週記錄變化'],475,236,618,rule),
    () => section('HABITAT','三種環境線索')+row([['光', '早晨直射'],['水','盆底排水'],['遮蔽','鄰近牆面']],([s,d],i)=>circle(225+i*369,344,108,['#dbe5c7','#e8dfbc','#d2dfd4'][i])+text(199+i*369,365,s,55,green,750)+text(160+i*369,518,d,31)),
    () => section('FIELD MAP','陽台橫截面')+path('M80 510H1120V535H80Z',green)+row([0,1,2],i=>rect(190+i*365,420,144,90,'#b09366',11)+leaf(205+i*365,319,green))+line(70,238,1010,238,'#cea856',4)+text(70,222,'午後日照方向',26),
    () => section('COUNTS','一週觀察紀錄')+bars(['週一','週三','週五'],[17,28,39],green,' 分',126,498,215)+circle(947,363,136,'#dce3c6')+text(873,372,'三次',52,green,750)+text(880,425,'觀察時段',24)+note(68,620),
    () => path('M720 675Q783 268 1200 178V675Z','#dce3c6')+leaf(909,341,green)+leaf(1014,438,'#83975c')+title(64,267,'留一角給自然',79)+lines(69,371,['這週只做一個改變。','下週回到同一個位置觀察。'],32,62)
  ];

  const swiss = [
    () => grid(64,58,1072,559,8,6,'#d2ccc6')+rect(870,58,266,280,red)+label(65,92,'WALKABLE CITY / GRID 11')+lines(71,290,['城市步行','網格'],104,120,'currentColor',900)+text(71,558,'從街口到街口的路徑紀錄',28),
    () => rect(64,54,134,559,red)+text(84,236,'02',79,'#fff',800)+title(254,139,'閱讀順序')+steps(['設定起點','記錄交叉口','疊合步行路線','回看瓶頸'],256,260,805,rule),
    () => grid(65,196,1070,356,4,2,'#aeb0b0')+section('SYSTEM','四個街廓，兩個入口')+rect(333,197,266,178,red)+rect(868,375,266,177,dark)+text(355,294,'入口 A',35,'#fff')+text(896,474,'入口 B',35,'#fff')+text(66,605,'每個街廓用相同單位，可以直接比較距離。',29),
    () => section('ROUTE','把路徑疊回網格')+grid(65,194,809,405,8,4,'#c4beba')+path('M65 500H267V297H570V399H772V194','none',red,15)+circle(65,500,14,dark)+circle(772,194,14,dark)+lines(922,313,['起點','轉向','終點'],33,91),
    () => section('MINUTES','街口通行時間')+line(168,456,1085,456,dark,4)+row([11,19,27,34],(v,i)=>line(169+i*304,452,169+i*304,452-v*5,rule,3)+circle(169+i*304,452-v*5,15,red)+text(143+i*304,419-v*5,v+' 分',23))+note(65,620),
    () => rect(0,0,1200,675,dark)+rect(65,65,147,147,red)+text(65,393,'把轉彎的位置留下。',86,'#fff',850)+text(68,490,'下一輪優先驗證有兩個入口的街廓。',29,'#fff')
  ];

  const dish = (x,y,r) => circle(x,y,r,'#e6b67a')+circle(x,y,r*.79,'#8c463b')+circle(x,y,r*.61,'#f4dca5')
    +count(7,i=>circle(x+Math.cos(i*.9)*r*.41,y+Math.sin(i*.9)*r*.4,r*.13,i%2?'#809064':'#bd543e'));
  const vintage = [
    () => border(38,38,1124,598,'#704535')+line(63,142,1137,142,orange)+label(64,101,'NIGHT TABLE / VOL. 12')+title(61,302,'深夜食堂編輯部',83)+text(65,393,'一份關於下班後飲食的街區小誌',31)+dish(938,439,170)+text(67,560,'人物・店面・街口',29),
    () => line(70,85,1130,85,orange)+title(64,194,'本期目錄',70)+dish(219,393,136)+steps(['夜班下班的路線','常點的熱食','在店裡坐多久','下一期的採訪問題'],451,280,640,'#b89474'),
    () => section('FEATURE STORY','一張桌子的夜班故事')+text(75,326,'「坐下來，才算下班。」',53,orange,700)+line(76,375,1120,375,orange)+lines(76,441,['敘事示例：從店門觀察暖色燈，','記下人們停留及交談的位置。'],29,52)+lines(764,441,['採訪提問','什麼讓你願意等一碗湯？'],26,52),
    () => rect(0,0,448,675,'#7c4737')+text(63,155,'場景圖鑑',55,'#fff',750)+lines(65,262,['碗盤和餐具，','留下使用的痕跡。'],27,46,'#fff')+dish(817,335,245)+label(570,604,'01  /  原創菜品插畫'),
    () => section('READER POLL','三種夜間用餐偏好')+path('M104 323H1096V404H104Z','#dbc5a4')+rect(104,323,467,81,orange)+rect(571,323,317,81,'#7c4737')+row(['熱湯 47%','便飯 32%','其他 21%'],(v,i)=>text([105,566,886][i],462,v,27))+note(70,619),
    () => border(66,66,1068,543,'#a87553')+label(103,126,'NEXT ISSUE / 06')+title(101,283,'下一期：桌邊的聲音',76)+lines(107,390,['從一份品項記錄開始，','下一次加入店內外的聲景。'],31,61)+dish(951,467,105)
  ];

  const drop = (x,y,color) => `<g transform="translate(${x} ${y})">${path('M0 -80C-20 -27 -62 15 -62 44a62 62 0 0 0 124 0C62 15 20 -27 0 -80Z',color)}</g>`;
  const japan = [
    () => line(924,90,924,598,'#959b8f')+lines(984,177,['雨','後','觀','察'],70,98,'currentColor',650)+drop(436,328,'#aebcb4')+circle(436,326,166,'none')+label(75,562,'AMENOKO / FIELD OBSERVATION')+text(72,610,'雨停之後，重新認識一條街。',25),
    () => title(432,202,'觀察順序',70)+line(117,314,1099,314,'#919a8e')+row(['水窪','葉面','屋簷'],(v,i)=>circle(206+i*399,314,14,green)+text(158+i*399,386,v,31)),
    () => lines(98,234,['先站定。','再看水往哪裡走。'],73,112,'currentColor',700)+drop(952,292,'#aebcb4')+text(103,529,'保留地面坡度、材質與排水口的關係。',26),
    () => section('SURFACE STUDY','一滴雨的路徑')+path('M75 490Q347 408 608 481T1117 454','none',green,5)+drop(252,353,'#aebcb4')+drop(630,357,'#aebcb4')+circle(969,465,35,green)+label(169,567,'葉面')+label(575,567,'地面')+label(927,567,'排水'),
    () => title(74,157,'表面乾燥所需時間',62)+row([['石板',8],['木面',14],['土壤',22]],([v,n],i)=>circle(194+i*400,365,Math.sqrt(n)*23,'#b9c4ae')+text(153+i*400,375,n+' 分',26)+text(155+i*400,539,v,25))+note(70,615),
    () => drop(600,198,'#b0bbaa')+text(600,425,'雨停以後，還有線索。',64,'currentColor',650,'text-anchor="middle"')+text(600,496,'把同一段路用不同天氣重走一遍。',26,'currentColor',400,'text-anchor="middle"')
  ];

  const pack = (x,y,w,h,color) => rect(x,y,w,h,color,14)+rect(x+17,y+18,w-34,26,'#fff2dc',8)+text(x+19,y+h-32,'DAILY',23,'#fff',800);
  const brand = [
    () => rect(0,426,1200,249,'#dbc5ef')+label(67,73,'DAILY SUPPLY / BRAND SYSTEM')+lines(64,270,['日常','補給'],106,106,'currentColor',850)+pack(711,124,178,366,purple)+pack(913,212,125,278,'#945246'),
    () => title(66,156,'推出前先回答三件事',66)+row(['誰在使用？','在哪裡使用？','如何被記住？'],(v,i)=>circle(242+i*355,363,140,['#dbc5ef','#f4d6b6','#cebde0'][i])+text(152+i*355,377,v,26,dark,800)),
    () => rect(0,0,435,675,'#dbc5ef')+lines(73,232,['每天可用，','用完可補。'],57,92,'currentColor',820)+title(483,168,'品牌定位',62)+steps(['通勤者：容易辨認','辦公桌：可整齊收納','再購：標示補充組'],487,288,638,rule),
    () => section('PACKAGING','瓶身辨識與補充包')+pack(162,215,175,332,purple)+pack(486,270,235,277,'#945246')+line(758,374,1071,374,purple,3)+text(787,352,'同一條資訊帶',29)+text(785,417,'品名、容量、補充方式',22),
    () => section('TEST','辨識測試完成率')+leader(105,280,'第一版','54%',purple)+leader(621,280,'第二版','73%',purple)+rect(106,414,471,47,'#b697cc')+rect(106,483,636,47,purple)+note(70,622),
    () => rect(0,0,1200,279,'#dbc5ef')+title(66,178,'讓補充成為習慣',78)+row(['印刷原型','貨架辨識','補充操作'],(v,i)=>pill(69+i*362,393,295,v,purple))
  ];

  const mono = [
    () => rect(0,0,677,675,'#111')+text(63,302,'版面',116,'#fff',820)+text(63,437,'與節奏',116,'#fff',820)+path('M677 675L1200 0V675Z','#d6d6d6')+label(776,598,'FORM AND RHYTHM'),
    () => label(66,76,'INDEX / 02')+row(['黑與白','欄位與邊界','停頓與重讀'],(v,i)=>line(65,140+i*161,1138,140+i*161,'#555',2)+text(71,222+i*161,'0'+(i+1),63,'#333',750)+text(331,219+i*161,v,52)),
    () => rect(530,0,670,675,'#111')+lines(63,216,['留白','是一種','指令。'],85,104,'#111',820)+text(600,253,'密度高',57,'#fff',800)+lines(607,356,['先認出主題，再找支持證據。','單獨保留頁尾做停頓。'],30,62,'#fff'),
    () => section('COMPOSITION','三種欄寬示範')+row([0,1,2],i=>border(65+i*376,208,322,339,'#111')+count(4,j=>rect(84+i*376,251+j*67,240-i*55+j*9,12,i===2?'#111':'#555'))),
    () => section('RHYTHM','閱讀停頓位置')+row([40,90,60,105,71,45],(v,i)=>line(126+i*180,485,126+i*180,485-v*2,'#222',3)+circle(126+i*180,485-v*2,13,'#111')+text(106+i*180,458-v*2,v,23)+text(104+i*180,529,'行 '+(i+1),22))+note(70,622),
    () => rect(0,0,1200,675,'#111')+line(82,111,1119,111,'#fff',2)+text(81,376,'在下一頁之前停一下。',84,'#fff',760)+text(83,485,'試將同一段內容重排為一欄與兩欄。',28,'#fff')
  ];

  const strip = (x,y,parts,filled,w=528) => count(parts,i=>rect(x+i*w/parts,y,w/parts-5,77,i<filled?'#39747e':'#cfdee0',5));
  const edu = [
    () => rect(0,0,1200,101,'#39747e')+label(68,63,'MATH STUDIO / 5TH GRADE','#fff')+title(68,253,'分數的大小',100)+text(74,354,'用同一個整體來比較',37)+strip(639,172,4,2,464)+strip(639,295,8,4,464)+text(643,502,'畫一畫，再說出你的理由。',28),
    () => section('LEARNING TARGETS','今天能做到什麼？')+row(['看分母','畫分數條','說明等值'],(v,i)=>rect(69+i*370,236,319,251,['#d5e5e2','#f3d6a4','#d8d5eb'][i],17)+text(91+i*370,331,'0'+(i+1),60,'#39747e',800)+text(94+i*370,419,v,35)),
    () => section('EXPLAIN','一半等於四個八分之一')+strip(92,215,2,1)+text(696,265,'1 / 2',45)+strip(92,360,8,4)+text(696,413,'4 / 8',45)+text(94,556,'同樣長的整體，塗色部分同樣長。',31),
    () => section('TRY IT','折紙比一比')+path('M91 223H426V552H91Z','#f0d5a9')+line(258,223,258,552,'#8d6656',3)+path('M490 223H824V552H490Z','#d7e9e6')+grid(490,223,334,329,2,2,'#39747e')+lines(863,321,['先對折，','換方向再折。'],29,58),
    () => section('CLASS CHECK','哪個比較方法最常用？')+bars(['畫圖','通分','估算'],[13,9,5],'#39747e',' 人',109,496,240)+text(848,326,'請同桌說明',30)+text(848,389,'為什麼仍需要相同整體。',22)+note(68,621),
    () => rect(0,0,1200,675,'#39747e')+text(65,163,'離場題',80,'#fff',800)+text(68,305,'紙條不同長，還能直接比嗎？',53,'#fff',720)+rect(70,404,823,114,'#f3d6a4',14)+text(101,471,'用圖或一句話說明你的答案。',36,dark,700)
  ];

  const psych = [
    () => rect(0,0,1200,675,'#302c49')+label(69,78,'COGNITION LAB / TASK SWITCHING','#dfc9fc')+lines(65,235,['切換任務','有代價嗎？'],88,103,'#fff',750)
      +circle(864,280,118,'#aa88c4')+circle(1002,407,109,'#d0b9df')+line(867,290,1007,413,'#fff',5)+text(72,511,'以反應時間探討規則切換',32,'#fff'),
    () => section('EXPERIMENT DESIGN','實驗提要')+line(81,276,1107,276,purple,3)+row(['假設','刺激','反應','分析'],(v,i)=>circle(109+i*315,276,18,purple)+text(73+i*315,368,v,37)+text(76+i*315,430,['是否變慢','形狀或顏色','按鍵作答','條件差分'][i],26)),
    () => section('CONDITIONS','固定規則與切換規則')+rect(72,212,494,352,'#ded6eb',15)+rect(622,212,506,352,'#ece4d8',15)+text(104,311,'重複試次',47)+text(658,311,'切換試次',47)+lines(106,411,['連續兩次判斷形狀','保留同一作答規則'],28,58)+lines(659,411,['先判斷形狀','下一題改判斷顏色'],28,58),
    () => label(70,68,'STIMULUS')+title(68,154,'單一試次示意')+row(['提示','刺激','反應'],(v,i)=>border(69+i*370,217,324,295,'#8f7ca6')+text(98+i*370,274,v,29))+text(106,407,'形狀',44,purple)+circle(606,382,51,purple)+text(876,410,'按 J',50,purple),
    () => section('REACTION TIME','反應時間分布示例')+grid(176,225,914,270,1,3,'#d5cadd')+row(['700 ms','600','500','400'],(v,i)=>text(92,231+i*90,v,21))+row([['重複',373,[450,510,559,477]],['切換',744,[499,601,661,555]]],([n,x,vals])=>row(vals,(v,i)=>circle(x+i*55,495-(v-400)*.9,13,purple))+text(x+19,545,n,25))+note(70,625),
    () => rect(805,0,395,675,'#ded6eb')+title(67,210,'先確認量測可靠',73)+steps(['預註冊排除標準','控制按鍵與題目順序','同時觀察正確率'],73,348,665,rule)+text(863,289,'RT',115,purple,800)+text(870,366,'反應時間',31,purple)
  ];

  const product = [
    () => path('M825 220L1200 115V650L647 480Z','#453e31')+lamp(774,215)+label(68,80,'FOLD / TASK LIGHT','#efbf77')+lines(65,248,['折線','工作燈'],105,114,'#fff',800)+text(71,530,'為狹小桌面保留更多空間。',30,'#fff'),
    () => section('LAUNCH OVERVIEW','發表順序')+row(['桌面問題','折臂結構','使用示範','規格驗證'],(v,i)=>line(127+i*280,244,127+i*280,463,'#a68c65',2)+text(139+i*280,304,'0'+(i+1),52,gold,800)+text(135+i*280,403,v,29)),
    () => section('USAGE','桌面空間如何保留？')+border(69,215,1064,358,'#756c60')+rect(104,255,339,278,'#403c35')+rect(491,255,604,278,'#313734')+text(133,342,'集中底座',38,'#fff')+text(519,342,'拉遠照明範圍',38,'#fff')+lines(133,440,['線材靠近牆面','留出手部空間'],25,46,'#fff')+path('M813 479L950 304L1070 479Z','#a48654'),
    () => section('DETAIL VIEW','三個可調部位')+lamp(402,185)+line(507,386,167,384,gold,2)+text(71,366,'關節',28)+line(698,294,1055,255,gold,2)+text(937,241,'燈罩',28)+line(685,515,1002,542,gold,2)+text(946,585,'底座',28),
    () => section('SPEC TEST','照度示例與測距')+row([['近距',760],['中距',545],['遠距',390]],([v,n],i)=>text(72,263+i*97,v,27)+rect(255,229+i*97,n*.84,48,'#a48654')+text(270+n*.84,262+i*97,n+' lx',24))+note(70,619),
    () => lamp(760,201)+label(68,93,'AVAILABILITY / VALIDATION',gold)+title(68,239,'下一步：桌面試用',72)+lines(70,382,['測三個照明距離。','觀察手部是否會擋光。'],31,63,'#fff')
  ];

  const startup = [
    () => path('M687 0H1200V675H826L634 459Z','#174d48')+label(68,89,'FIX TOGETHER / STARTUP PITCH')+title(65,272,'共用修理站',104)+text(69,426,'把修理工具帶回日常街區',34)+circle(966,323,146,'#8ed8aa')+path('M910 379L1021 268M921 269L1023 375','none','#174d48',22),
    () => section('PITCH ROADMAP','從問題到試點')+row(['痛點','服務','市場','營運'],(v,i)=>rect(75+i*267,226+i*54,238,132,'#d2e9d9',14)+text(95+i*267,309+i*54,v,34)),
    () => rect(0,0,1200,244,'#174d48')+text(67,160,'少量修理，為何放棄？',72,'#fff',800)+row([['工具不齊','一次採購不划算'],['不知道怎麼修','缺少示範'],['送修成本高','簡單工作也得排隊']],([a,b],i)=>text(69+i*376,354,a,33,teal,800)+text(70+i*376,411,b,25)),
    () => section('SERVICE LOOP','借用、修理、歸還')+path('M319 265H845L997 472H177Z','none',teal,5)+row([['預約',320,266],['現場',844,266],['歸還',597,470]],([v,x,y])=>circle(x,y,72,'#d3ebda')+text(x-44,y+12,v,38,teal,750)),
    () => section('PILOT CAPACITY','每週可提供的服務時段')+row([['平日',18],['週末',25],['工作坊',8]],([v,n],i)=>text(69,274+i*97,v,29)+count(n,j=>rect(250+j*28,242+i*97,20,43,i===2?'#8b6939':teal,3))+text(995,274+i*97,n+' 組',23))+note(71,623),
    () => rect(0,0,1200,675,'#174d48')+text(69,200,'和一個社區開始',82,'#fff',820)+row(['募集兩個據點','招募志工輪值','六週後評估'],(v,i)=>rect(68+i*376,331,341,108,'#d2e9d9',16)+text(86+i*376,397,v,29))
  ];

  const form = (x,y,color,accent) => rect(x,y,280,293,color,5)+path(`M${x+18} ${y+264} Q${x+94} ${y+3} ${x+253} ${y+31} L${x+253} ${y+264}Z`,accent);
  const portfolio = [
    () => form(727,168,'#cbb68f','#77533e')+border(705,145,322,338,'#957451')+label(67,85,'SELECTED WORK / MATERIAL DESIGN')+lines(63,273,['觸感','索引'],102,114,'currentColor',670)+text(68,538,'三個兼顧紙張、裝幀與閱讀的練習。',29),
    () => title(67,144,'作品索引',69)+row([['01','紙張折線'],['02','內頁留白'],['03','封面材料']],([n,v],i)=>line(70,222+i*123,1130,222+i*123,'#a7896b')+text(72,295+i*123,n,50,'#77533e',750)+text(282,290+i*123,v,39)+circle(1067,279+i*123,19,['#9c7857','#b7a585','#785848'][i])),
    () => section('PROJECT CONCEPT','讓材質先說話')+rect(65,202,498,390,'#dfceb4')+lines(94,342,['薄紙提供轉折。','厚紙保留邊界。'],46,89)+title(631,290,'裝幀策略',48)+lines(636,378,['紙張分成三種觸感級別。','讓翻頁動作參與分類。'],25,52),
    () => label(67,70,'DETAIL STUDIES')+row([['折線','#cbb68f','#77533e'],['紙邊','#ddd3ae','#777d57'],['封面','#bb967b','#623e38']],([v,a,b],i)=>rect(69+i*375,191,280,293,a,5)
      +(i===0 ? path('M93 464L194 223L320 464Z',b)
        : i===1 ? count(5,j=>line(464,240+j*42,697-j*11,240+j*42,b,6))
          : circle(957,330,93,b))
      +text(69+i*375,537,v,30)),
    () => section('MATERIAL TEST','紙張重量與翻折')+grid(67,212,1056,321,3,4,'#bcaa8b')+row([['樣本','紙重','折疊次數'],['薄紙','90 g/m²','3'],['霧面紙','120 g/m²','5'],['封面卡','210 g/m²','2']],(r,i)=>row(r,(v,j)=>text(94+j*352,262+i*80,v,26)))+note(68,621),
    () => border(60,57,1080,556,'#a7896b')+label(93,128,'PORTFOLIO / REFLECTION')+title(92,295,'設計始於一次觸摸',80)+lines(94,417,['後續：選定三種可取得的紙材，','用相同內容重新做出小樣。'],29,64)
  ];

  return {
    definitions: { science, consult, data, nature, swiss, vintage, japan, brand, mono, edu, psych, product, startup, portfolio },
    palettes: {
      science:['#f3fbfc','#123e4e','sans-serif'], consult:['#f4f8fb','#173754','sans-serif'],
      data:['#eef7f6','#184550','sans-serif'], nature:['#f3eedc','#354b39','serif'],
      swiss:['#f3f0eb','#181819','sans-serif'], vintage:['#f4e1bd','#562d21','serif'],
      japan:['#f6f3eb','#373d32','serif'], brand:['#faf0e5','#302344','sans-serif'],
      mono:['#fafafa','#111','sans-serif'], edu:['#f6f2e7','#273c45','sans-serif'],
      psych:['#f5f0f8','#352944','sans-serif'], product:['#252523','#fff','sans-serif'],
      startup:['#edf5e9','#173f39','sans-serif'], portfolio:[paper,'#513e2e','serif']
    }
  };
};
