/* T07　上下兩層的地圖
   捷運有兩張圖：一張畫街道，一張畫地下的管線。同一個城市，兩層走法不一樣。

   科學依據：Brown CE 等人，嵌合抗原受體 T 細胞治療後膠質母細胞瘤的消退
   （N Engl J Med 2016;375:2561-2569，PMID 28029927）。全文已讀。每一個帶數字
   的結果都註明論文的哪一段。地下管線所的老師傅是為教學而寫。

   這一關的核心是「路徑」。同樣的最高劑量 10×10⁶ 個細胞，打進切除後的腫瘤腔，
   只守住了打的那一點；改從腦室打進腦脊髓液，連脊椎的轉移都消掉了。

   正確答案裡必須帶著作者自己提出的保留：這是一位病人，兩種給法是先後施打、
   沒有隨機分配，而且這位病人是腦膜擴散，本身就可能讓腦脊髓液這條路特別有效。
   所以 A 選項是最長的那一個——學生要學會選那個帶著限制的答案。 */

export default {
  id: 't07', hall: 4, door: 1,
  title: '上下兩層的地圖',
  subtitle: '同樣的量，走哪一條路送進去？',
  client: {
    name: '卓明發', is: '地下管線所的退休工程師，兒子是這位病人的主治醫師',
    asks: '我埋了三十年的管線。同一噸水，從巷口的水龍頭放，只能澆到那一戶；從幹管送，整條街都有。我兒子說有個病人也是這樣——我想知道他是怎麼確定的。'
  },
  room: { shell: 'ward', light: 'morning', dress: 'station' },
  budget: { credits: 36, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    r_route:  { family: 'route',   text: '同樣的劑量，改走腦脊髓液才控制住遠處病灶——但這是一位病人、兩種給法先後施打，而且腦膜擴散本身可能讓這條路特別有效' },
    r_dose:   { family: 'route',   text: '差在劑量，後面那一段打得比較多' },
    r_local:  { family: 'route',   text: '局部給進腫瘤腔本來就完全沒有用' },
    r_other:  { family: 'route',   text: '是同時給的其他治療起的作用' },

    s_mild:   { family: 'safety',  text: '十六次注射都沒有第三級以上的毒性；有頭痛、疲倦、肌痛和嗅覺先兆，都是第一或第二級' },
    s_severe: { family: 'safety',  text: '出現了嚴重的毒性' },
    s_none:   { family: 'safety',  text: '完全沒有任何反應' },
    s_steroid:{ family: 'safety',  text: '是靠一直給類固醇壓下來的' },

    x_down:   { family: 'relapse', text: '復發的是四個全新的位置，初步結果顯示標靶表現下降；確切原因還在查' },
    x_same:   { family: 'relapse', text: '原來那些病灶又長回來了' },
    x_noT:    { family: 'relapse', text: '細胞沒有留在腦脊髓液裡' },
    x_final:  { family: 'relapse', text: '原因已經確定了' }
  },
  families: {
    route:   { truth: 'r_route', ask: '為什麼第一種給法不夠，第二種就夠了？',
               sole: '這是一位病人、兩種給法先後施打。三個對手各只有一次觀察能擋掉：局部有效要看腔內那一段、劑量要看累計量、其他治療要看腦室那一段。沒有第二個獨立的序列可以換一條路走。' },
    safety:  { truth: 's_mild',  ask: '把細胞打進腦子裡，安全嗎？' },
    relapse: { truth: 'x_down',  ask: '最後還是復發了——復發的是什麼？',
               sole: '復發只發生一次，所以位置、細胞還在不在、原因查到哪裡，各只有一份證據。' }
  },

  samples: [
    { id: 's_local', name: '打藥那一點的影像與病理', what: 'records', cost: 1,
      note: '切掉最大那顆之後留下的腔，導管就裝在那裡。' },
    { id: 's_distant', name: '遠處與脊椎病灶的影像', what: 'records', cost: 1,
      note: '沒有切掉的那兩顆、後來新長的那兩顆，還有脊椎那幾顆。' },
    { id: 's_csf', name: '腦脊髓液', what: 'cells', cost: 2,
      note: '每一個療程注射前後都抽。' },
    { id: 's_chart', name: '病歷與用藥紀錄', what: 'records', cost: 1,
      note: '每一次注射的時間、症狀、還有類固醇的劑量。' },
    { id: 's_sched', name: '給藥劑量與排程紀錄', what: 'records', cost: 1,
      note: '十六次，每一次打多少、從哪裡打。' },
    { id: 's_product', name: '兩批細胞製品', what: 'cells', cost: 2,
      note: '十六次要用的量做了兩批。' },
    { id: 's_relapse', name: '復發病灶的切片', what: 'cells', cost: 2,
      note: '第十六個療程之後新長出來的那四個位置。' },
    { id: 's_primary', name: '最初那顆腫瘤的切片', what: 'cells', cost: 2,
      note: '一開始手術拿下來的那一份。' }
  ],

  assays: [
    { id: 'a_mri', name: '磁振造影與正子掃描', needs: ['records'], cost: 2,
      note: '每一顆病灶各自多大、在哪裡。', blank: '這要有影像紀錄。' },
    { id: 'a_chart', name: '病歷回顧與不良事件歸因', needs: ['records'], cost: 2,
      note: '什麼時候發生、跟著哪一個處置來。', blank: '這要有病歷紀錄。' },
    { id: 'a_flow', name: '腦脊髓液流式分析', needs: ['cells'], cost: 3,
      note: '液體裡有哪些細胞、帶受體的佔多少。', blank: '這個方法要細胞檢體。' },
    { id: 'a_count', name: '細胞總數計數', needs: ['cells'], cost: 2,
      note: '每立方毫米有多少個免疫細胞。', blank: '這個方法要液體檢體。' },
    { id: 'a_cytokine', name: '腦脊髓液細胞激素定量', needs: ['cells'], cost: 3,
      note: '三十種一起量，比對注射前的基礎值。', blank: '這個方法要液體檢體。' },
    { id: 'a_ihc', name: '免疫組織化學染色', needs: ['cells'], cost: 2,
      note: '切片上標靶的表現強度，算成 H 分數。', blank: '這個方法要組織切片。' },
    { id: 'a_qc', name: '製程品管統計', needs: ['cells'], cost: 2,
      note: '做出來的細胞是哪一種、轉導效率多少。', blank: '這個方法要細胞檢體。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一份檢體自己的結果。' },
    { id: 'c_route', name: '腔內給對腦室給', note: '同一位病人，前六次和後十次。' },
    { id: 'c_site', name: '打藥那一點對遠處病灶', note: '同一個時期，不同位置。' },
    { id: 'c_cycle', name: '依療程週期分開', note: '十六個週期各自看。' },
    { id: 'c_prepost', name: '注射前對注射後', note: '同一個週期的第 0 天和之後。' },
    { id: 'c_new', name: '原本的病灶對新長的病灶', note: '位置相不相連，要分開看。' }
  ],

  runs: [
    /* ── 兩條路 ── */
    { sample: 's_distant', assay: 'a_mri', arm: 'c_site',
      shows: '前六次打進腫瘤腔的期間：打藥那一點（第 1 顆）術後維持穩定超過 45 天，沒有惡化。同一時期，其他病灶繼續惡化：沒有切掉的第 4、5 顆長大，第 2、3 顆切除處旁邊新長出第 6、7 顆——作者特別指出這兩顆雖然緊鄰切除處，卻離注射的位置很遠。脊椎也出現新的轉移——一顆直徑 18 毫米，另外幾顆 4 毫米以下，病人開始腳麻。',
      rules: ['r_local'], supports: ['r_route'],
      where: 'Results — Clinical Response' },

    { sample: 's_sched', assay: 'a_chart', arm: 'c_route',
      shows: '腔內那六次的排程是第一次 2×10⁶，之後五次各 10×10⁶，累計 52×10⁶ 個帶受體的 T 細胞。腦室那一段的上限也是 10×10⁶，而遠處和脊椎病灶明顯縮小是在第三次腦室注射之後（第 133 天），也就是累計 30×10⁶——比腔內那一段打完的總量還少。',
      rules: ['r_dose'], supports: ['r_route'],
      where: 'Results — Safety and Adverse-Event Profile；Case Report' },

    { sample: 's_distant', assay: 'a_mri', arm: 'c_route',
      shows: '改從右側腦室給藥之後，前三次（第 133 天）所有顱內和脊椎病灶都明顯縮小；第五次之後（第 190 天）全部縮小 77% 到 100%。這十次期間沒有給任何其他治療，而且全身性的地塞米松在這段時間逐步減到停掉，病人回到正常生活和工作。',
      rules: ['r_other'], supports: ['r_route'],
      where: 'Results — Clinical Response' },

    { sample: 's_distant', assay: 'a_mri', arm: 'c_new',
      shows: '第十六個療程之後（第一次治療起算第 228 天）疾病復發，位置是四個全新的地方，和第 1 到 7 顆以及脊椎那些病灶都不相連。',
      rules: ['x_same'], supports: ['x_down'],
      where: 'Results — Clinical Response' },

    /* ── 打進腦子裡安不安全 ── */
    { sample: 's_chart', assay: 'a_chart', arm: 'c_route',
      shows: '十六次注射橫跨兩條路徑，最高劑量都是 10×10⁶，沒有出現任何第三級以上的毒性。',
      rules: ['s_severe'], supports: ['s_mild'],
      where: 'Results — Safety and Adverse-Event Profile' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_prepost',
      shows: '注射後 72 小時內出現的是第一或第二級的事件：頭痛、全身疲倦、肌肉痠痛，還有嗅覺先兆。',
      rules: ['s_none'], supports: ['s_mild'],
      where: 'Results — Safety and Adverse-Event Profile' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_cycle',
      shows: '地塞米松整段期間是每天 0 到 4 毫克。從第 108 天到第 284 天的腦室給藥期間，它被逐步減到完全停掉——腫瘤卻一直繼續消退。',
      rules: ['s_steroid'], supports: ['s_mild'],
      where: 'Results — Clinical Response；Discussion' },

    { sample: 's_csf', assay: 'a_cytokine', arm: 'c_prepost',
      shows: '每一次腦室注射之後，腦脊髓液裡的細胞激素都明顯上升；三十種裡有十一種發炎性細胞激素至少在一次注射後比基礎值高出十倍以上。作者寫明這些細胞激素的變化並沒有影響病人的神經功能或整體狀況。',
      rules: ['s_none'], supports: ['s_mild'],
      where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    /* ── 復發的是什麼 ── */
    { sample: 's_csf', assay: 'a_flow', arm: 'c_cycle',
      shows: '腦室給藥那幾個療程裡，每一個檢驗的時間點都驗得到帶受體的 T 細胞。它們在腦脊髓液裡至少留了七天——第九個療程注射前（第 0 天）還佔 CD3 細胞的 9.4%。不過作者也寫明，到後面幾個療程、以及在七天的療程之內，細胞的累積和擴增都是有限的。',
      rules: ['x_noT'], supports: ['x_down'],
      where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_csf', assay: 'a_count', arm: 'c_prepost',
      shows: '每一次腦室注射後的第一或第二天，腦脊髓液裡每立方毫米的免疫細胞總數比注射前平均增加 7.0 倍（標準差 3.6），然後在七天的療程裡降回去。這一管算的是免疫細胞總數，沒有分出哪些是打進去的、哪些是病人自己的。',
      rules: [], supports: [],
      why: '細胞總數上升說明注射確實引起了反應，可是它算的是所有免疫細胞。要證明打進去的細胞留在液體裡，得用流式把帶受體的那一群標出來。',
      where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_relapse', assay: 'a_ihc', arm: 'c_new',
      shows: '復發的原因作者寫的是「仍在調查中」，初步結果顯示標靶 IL13Rα2 的表現下降。這是初步結果，不是定論。',
      rules: ['x_final'], supports: ['x_down'],
      where: 'Results — Clinical Response' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_local', assay: 'a_mri', arm: 'c_none',
      shows: '打藥那一點的病灶在整段治療期間維持穩定。',
      rules: [], supports: [],
      why: '只看打藥那一點，看不出遠處發生了什麼。要分開兩條路的差別，就得把遠處的病灶一起調出來。' },

    { sample: 's_primary', assay: 'a_ihc', arm: 'c_none',
      shows: '最初那顆腫瘤的標靶 H 分數是 100：30% 的細胞完全不染色、30% 弱染、20% 中等、10% 強染。復發的那三顆（第 1、2、3 顆）平均是 88，標準差 20。',
      rules: [], supports: [],
      why: '這說明標靶的表現本來就不均勻——很重要，但它不回答兩條路的差別、安全性、或最後復發的是什麼。',
      where: 'Case Report；Results — Clinical Response' },

    { sample: 's_product', assay: 'a_qc', arm: 'c_none',
      shows: '十六次所需的量分兩批做。兩批的表現型相近，都以 CD4 陽性為主（74% 和 90%），轉導標記的表現分別是 64% 和 81%，用來換算劑量。',
      rules: [], supports: [],
      why: '製程資料說明細胞是怎麼做出來的，不說走哪一條路送進去會有什麼差別。',
      where: 'Results — Manufacture of Cell Products' },

    { sample: 's_csf', assay: 'a_flow', arm: 'c_none',
      shows: '第九個療程第 2 天的腦脊髓液裡，有內生的和帶受體的 CD3 陽性 T 細胞、成熟骨髓細胞族群、CD19 陽性 B 細胞，還有少量的顆粒性白血球。',
      rules: [], supports: [],
      why: '液體裡有哪些細胞，不分前後比就看不出注射改變了什麼。第三欄要填「注射前對注射後」。',
      where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_none',
      shows: '病人 50 歲男性，右側顳葉膠質母細胞瘤，MGMT 啟動子未甲基化，IDH1 R132H 未突變。接受過標準的手術、放射治療和帝盟多，六個月後復發。',
      rules: [], supports: [],
      why: '這是病史，描述收了什麼樣的病人，不回答你那三個問題。',
      where: 'Case Report' },

    { sample: 's_distant', assay: 'a_mri', arm: 'c_cycle',
      shows: '每一個療程的影像都調得出來。',
      rules: [], supports: [],
      why: '一週一週看，看不出兩條路的差別。要比那個，第三欄得填「腔內給對腦室給」。' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_none',
      shows: '復發病灶的切片做不了腦脊髓液的流式分析。',
      rules: [], supports: [],
      why: '這份檢體回答得了染色的問題。流式要抽液體。' },

    { sample: 's_sched', assay: 'a_chart', arm: 'c_none',
      shows: '一共十六個療程，前六次腔內、後十次腦室，第五和第六次腦室注射之間停了六週。',
      rules: [], supports: [],
      why: '排程本身不比較。要讓它說話，第三欄得填「腔內給對腦室給」。',
      where: 'Case Report' },

    { sample: 's_csf', assay: 'a_cytokine', arm: 'c_none',
      shows: '腦脊髓液裡量得到三十種細胞激素的濃度。',
      rules: [], supports: [],
      why: '沒有注射前的基礎值，一組濃度說不出任何變化。' }
  ],

  items: [
    { id: 'maps', name: '兩張疊在一起的地圖', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '同一個城市', rows: [['上面那張', '街道'], ['下面那張', '幹管'], ['同一噸水', '兩種走法'] ] },
      look: '描圖紙疊在街道圖上，底下那張畫的是地下幹管。卓明發說新人只看上面那張，「可是水不是沿著馬路走的」。',
      opens: { samples: ['s_distant', 's_local'], assays: ['a_mri'] } },

    { id: 'tap', name: '巷口的水龍頭', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '放水紀錄', rows: [['那一戶', '夠了'], ['隔三條街', '沒水'], ['水量', '一樣'] ] },
      look: '紀錄簿上寫著某天從巷口放了一整天的水。那一戶夠用，隔三條街的人還是打電話來抱怨。卓明發圈起「水量一樣」四個字。',
      opens: { samples: ['s_sched'], assays: ['a_chart'] } },

    { id: 'valve', name: '幹管的閘閥紀錄', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'curve', title: '幹管送水', pts: [[0, 0.1], [3, 0.75], [5, 0.95], [10, 1]], open: false, xlab: '次' },
      look: '閘閥開了之後，整條街的水壓一格一格爬上來。卓明發說那次他沒有加壓，只是換了一條路：「量沒變，到得了的地方變多了。」',
      opens: { samples: ['s_csf'], assays: ['a_flow', 'a_count', 'a_cytokine'] } },

    { id: 'newpipe', name: '新開挖處的照片', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'badge', ring: '#2f6a8a', gone: true },
      look: '照片上是四個新的開挖點，都離舊管線很遠。卓明發說舊的那幾段修好就沒再漏過，「漏的是我們沒埋過的地方」。',
      opens: { samples: ['s_relapse', 's_primary'], assays: ['a_ihc'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'cyto', dense: true, tag: 'CSF', axes: ['帶受體的細胞'] },
      look: '螢幕上停著一張流式圖，兩群細胞分得很開。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_chart', 's_product'], assays: ['a_qc'] } }
  ],

  cast: [
    { id: 'client', name: '卓明發', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '同一噸水，從巷口放和從幹管送，到得了的地方差很多。我想知道這個病人是怎麼確定的。',
        mid: '你查。我只要知道一件事：他有沒有把水量也一起換掉。',
        done: '量沒變，路變了。這就對了——這是我這行最基本的一課。'
      },
      asks: [
        { id: 'q_water', cost: 0, q: '那次從巷口放水發生什麼事？',
          a: '那一戶夠用，隔三條街的照樣沒水。水量一樣的，差別在路。' },
        { id: 'q_press', cost: 0, q: '您後來是加壓嗎？',
          a: '沒有。我只換了一條路。要是我同時加壓又換路，我就說不清是哪一個有效了。' },
        { id: 'q_new', cost: 1, q: '那四個新的開挖點呢？', needs: 'newpipe',
          a: '舊的那幾段修好就沒再漏。漏的是我們沒埋過的地方——那是另一個問題，不是同一個問題又回來。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：為什麼第一種給法不夠、打進腦子裡安不安全、還有最後復發的是什麼。',
        mid: '這一關只有一位病人，而且兩種給法是先後打的，不是分兩組隨機。你的答案要帶著這個限制。',
        done: '這三行，站得住——而且限制也寫進去了。'
      },
      asks: [
        { id: 'q_dose', cost: 1, q: '換路的時候有沒有同時換劑量？',
          a: '這是你第一個要查的。要是劑量也變了，你就分不出是路還是量。去看排程紀錄。',
          opens: { samples: ['s_sched'], assays: ['a_chart'] } },
        { id: 'q_lepto', cost: 1, q: '這個結果可以推到別的病人嗎？',
          a: '要很小心。作者自己指出，這位病人是腦膜擴散，腫瘤本來就泡在腦脊髓液裡——這可能讓這條路特別有效。這個保留要寫在答案裡，不是寫在註腳。' },
        { id: 'q_steroid', cost: 1, q: '類固醇會不會是真正有效的那個？',
          a: '去看它的劑量曲線。如果腫瘤是在類固醇減量的時候繼續消，那就不是類固醇的功勞。',
          opens: { samples: ['s_chart'], assays: ['a_chart'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '梁子恆', role: '神經腫瘤研究助理', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照做，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。只看打藥那一點，你永遠不會知道遠處發生了什麼。' },
        { id: 'q_csf', cost: 1, q: '腦脊髓液要怎麼取樣才有用？',
          a: '每個療程注射前後各抽一次。只有注射後那一管，你說不出它是被注射改變的還是本來就這樣。',
          opens: { samples: ['s_csf'], assays: ['a_count'] } },
        { id: 'q_h', cost: 1, q: 'H 分數是什麼？',
          a: '把強染、中等、弱染的細胞比例各乘三、二、一再加起來，範圍 0 到 300。它會告訴你標靶表現有多不均勻。',
          opens: { assays: ['a_ihc'] } }
      ] }
  ],

  board: {
    title: '給卓明發的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'route', family: 'route', label: '為什麼換一條路就夠了',
        options: [
          { id: 'A', text: '同樣的劑量，改走腦脊髓液才控制住遠處病灶——但只有一位病人、兩種給法先後施打，腦膜擴散本身也可能讓這條路特別有效' },
          { id: 'B', text: '差在劑量，後面打得比較多' },
          { id: 'C', text: '局部給進腫瘤腔完全沒有用' },
          { id: 'D', text: '是同時給的其他治療起的作用' }
        ] },
      { id: 'safety', family: 'safety', label: '安全性',
        options: [
          { id: 'A', text: '十六次都沒有第三級以上毒性；有頭痛、疲倦、肌痛、嗅覺先兆，都是輕度' },
          { id: 'B', text: '出現了嚴重毒性' },
          { id: 'C', text: '完全沒有任何反應' },
          { id: 'D', text: '是靠一直給類固醇壓下來的' }
        ] },
      { id: 'relapse', family: 'relapse', label: '最後復發的是什麼',
        options: [
          { id: 'A', text: '四個全新的位置；初步結果顯示標靶表現下降，原因還在查' },
          { id: 'B', text: '原來那些病灶又長回來了' },
          { id: 'C', text: '細胞沒有留在腦脊髓液裡' },
          { id: 'D', text: '原因已經確定了' }
        ] }
    ],
    reply: {
      route: '量沒變，路變了。而且他沒有同時改別的——這一點最重要。',
      safety: '會頭痛、會累，可是沒有倒下去。這個我可以跟我兒子討論。',
      relapse: '舊的那幾段沒再漏，漏的是沒埋過的地方。那是另一個工程，不是同一個問題又回來。'
    }
  },

  paper: {
    authors: 'Brown CE, Alizadeh D, Starr R, et al.',
    title: 'Regression of Glioblastoma after Chimeric Antigen Receptor T-Cell Therapy',
    journal: 'N Engl J Med', year: 2016, vol: '375', pages: '2561-2569', pmid: '28029927',
    note: '這一關的每一個數字都出自這篇單一病人的報告。卓明發與管線所是為教學寫的。'
  }
};
