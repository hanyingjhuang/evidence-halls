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
  budget: { credits: 78, label: '調閱與檢驗額度', topup: 12 },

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
    x_final:  { family: 'relapse', text: '原因已經確定了' },

    v_yes:     { family: 'compare', text: '到得了，而且確實在腫瘤裡作用——可是三個試驗各自卡在不同的地方：一個的細胞根本沒有在體內擴增，一個擴增了卻把腫瘤周圍變得更會壓制免疫，一個兩條路都走過而腦室那一條的全身毒性比較小' },
    v_no:      { family: 'compare', text: '從血管打進去的細胞到不了腦子裡的腫瘤' },
    v_bbb:     { family: 'compare', text: '到得了，可是進去之後就不作用了' },
    v_same:    { family: 'compare', text: '兩條路的效果一樣，所以走哪一條不重要' },
    v_better:  { family: 'compare', text: '從血管打一定比局部打好，因為全身都走得到' },

    l_other:   { family: 'limit',   text: '只能說值得再試。同一個團隊先前三位病人只用腔內給；另一個團隊在四位病童身上先從血管給、再從腦室給第二劑。方向是一致的，但沒有一個試驗隨機分配過兩條路' },
    l_proven:  { family: 'limit',   text: '已經有試驗隨機分配，證明腦室給比腔內給好' },
    l_unique:  { family: 'limit',   text: '只有這一位病人會這樣，別人身上重複不出來' },
    l_local:   { family: 'limit',   text: '局部給藥的經驗只有這一位病人，沒有別的可以比' },
    l_safe:    { family: 'limit',   text: '局部給藥在別的病人身上也完全沒有嚴重的不良事件' }
  },
  families: {
    route:   { truth: 'r_route', ask: '為什麼第一種給法不夠，第二種就夠了？',
               sole: '這是一位病人、兩種給法先後施打。三個對手各只有一次觀察能擋掉：局部有效要看腔內那一段、劑量要看累計量、其他治療要看腦室那一段。沒有第二個獨立的序列可以換一條路走。' },
    safety:  { truth: 's_mild',  ask: '把細胞打進腦子裡，安全嗎？' },
    relapse: { truth: 'x_down',  ask: '最後還是復發了——復發的是什麼？',
               sole: '復發只發生一次，所以位置、細胞還在不在、原因查到哪裡，各只有一份證據。' },
    compare: { truth: 'v_yes',   ask: '同樣的療法從血管打進去，細胞到得了腦子裡的腫瘤嗎？' },
    limit:   { truth: 'l_other', ask: '這一位病人身上看到的路徑差別，有多少推得到別人身上？' }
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
      note: '一開始手術拿下來的那一份。' },
    { id: 's_iv', name: '從血管給藥那個試驗的十位病人紀錄', what: 'records', cost: 2,
      note: '另一個標靶、另一個中心，單一劑量靜脈注射，沒有做清除淋巴球的化療。' },
    { id: 's_resect', name: '那十位裡七位輸注後切下來的腫瘤', what: 'cells', cost: 2,
      note: '輸注後第六天到第一百零四天，時間點各不相同；有配對的輸注前檢體。' },
    { id: 's_dipg', name: '四位腦幹與脊髓膠質瘤病童的紀錄', what: 'records', cost: 2,
      note: '先從血管給一劑，再從腦室給第二劑。' },
    { id: 's_dipgcsf', name: '那四位病童的腦脊髓液', what: 'cells', cost: 2,
      note: '兩條路各自給完之後都抽。' },
    { id: 's_her2', name: '十七位病人、三十次血管注射的紀錄', what: 'records', cost: 2,
      note: '又另一個標靶；所有病人輸注時的淋巴球數都正常。' },
    { id: 's_prior', name: '同一個團隊先前三位病人的紀錄', what: 'records', cost: 2,
      note: '同樣的標靶、同樣的腔內給法，只是細胞是另一種做法做的。' },
    { id: 's_prior2', name: '那三位病人的腫瘤切片', what: 'cells', cost: 2,
      note: '治療前、以及其中一位復發後的第三次開刀。' }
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
    { id: 'a_qc', name: '製程品管統計', needs: ['cells', 'records'], cost: 2,
      note: '做出來的細胞是哪一種、轉導效率多少、做多久。', blank: '這個方法要細胞檢體或製程紀錄。' },
    { id: 'a_qpcr', name: '組織與血液的受體基因定量', needs: ['cells', 'records'], cost: 3,
      note: '同一個時間點，腫瘤裡和血裡各有多少帶受體的細胞。', blank: '這個方法要組織或血液檢體。' },
    { id: 'a_ngs', name: '標靶表現的定序定量', needs: ['cells'], cost: 3,
      note: '輸注前後配對比較，標靶和它的野生型各算一次。', blank: '這個方法要組織檢體。' },
    { id: 'a_micro', name: '腫瘤周圍抑制分子染色', needs: ['cells'], cost: 3,
      note: '抑制性分子和調節性 T 細胞，輸注前後各一次。', blank: '這個方法要組織切片。' },
    { id: 'a_blood', name: '周邊血細胞動態追蹤', needs: ['records', 'cells'], cost: 2,
      note: '輸注後每一個時間點，血裡帶受體的細胞佔多少。', blank: '這要有血液檢體或追蹤紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一份檢體自己的結果。' },
    { id: 'c_route', name: '腔內給對腦室給', note: '同一位病人，前六次和後十次。' },
    { id: 'c_site', name: '打藥那一點對遠處病灶', note: '同一個時期，不同位置。' },
    { id: 'c_cycle', name: '依療程週期分開', note: '十六個週期各自看。' },
    { id: 'c_prepost', name: '注射前對注射後', note: '同一個週期的第 0 天和之後。' },
    { id: 'c_new', name: '原本的病灶對新長的病灶', note: '位置相不相連，要分開看。' },
    { id: 'c_tissue', name: '腦組織對周邊血', note: '同一個時間點，兩個地方各算一次。' },
    { id: 'c_trial', name: '依試驗分開', note: '不同的中心、不同的標靶、不同的給法。' },
    { id: 'c_route2', name: '血管給對腦室給', note: '同一批病人，第一劑和第二劑走不同的路。' }
  ],

  runs: [
    /* ── 兩條路 ── */
    { sample: 's_distant', assay: 'a_mri', arm: 'c_site',
      shows: '前六次打進腫瘤腔的期間：打藥那一點（第 1 顆）術後維持穩定超過 45 天，沒有惡化。同一時期，其他病灶繼續惡化：沒有切掉的第 4、5 顆長大，第 2、3 顆切除處旁邊新長出第 6、7 顆——作者特別指出這兩顆雖然緊鄰切除處，卻離注射的位置很遠。脊椎也出現新的轉移——一顆直徑 18 毫米，另外幾顆 4 毫米以下，病人開始腳麻。',
      rules: ['r_local'], supports: ['r_route'],
      src: 'A', where: 'Results — Clinical Response' },

    { sample: 's_sched', assay: 'a_chart', arm: 'c_route',
      shows: '腔內那六次的排程是第一次 2×10⁶，之後五次各 10×10⁶，累計 52×10⁶ 個帶受體的 T 細胞。腦室那一段的上限也是 10×10⁶，而遠處和脊椎病灶明顯縮小是在第三次腦室注射之後（第 133 天），也就是累計 30×10⁶——比腔內那一段打完的總量還少。',
      rules: ['r_dose'], supports: ['r_route'],
      src: 'A', where: 'Results — Safety and Adverse-Event Profile；Case Report' },

    { sample: 's_distant', assay: 'a_mri', arm: 'c_route',
      shows: '改從右側腦室給藥之後，前三次（第 133 天）所有顱內和脊椎病灶都明顯縮小；第五次之後（第 190 天）全部縮小 77% 到 100%。這十次期間沒有給任何其他治療，而且全身性的地塞米松在這段時間逐步減到停掉，病人回到正常生活和工作。',
      rules: ['r_other'], supports: ['r_route'],
      src: 'A', where: 'Results — Clinical Response' },

    { sample: 's_distant', assay: 'a_mri', arm: 'c_new',
      shows: '第十六個療程之後（第一次治療起算第 228 天）疾病復發，位置是四個全新的地方，和第 1 到 7 顆以及脊椎那些病灶都不相連。',
      rules: ['x_same'], supports: ['x_down'],
      src: 'A', where: 'Results — Clinical Response' },

    /* ── 打進腦子裡安不安全 ── */
    { sample: 's_chart', assay: 'a_chart', arm: 'c_route',
      shows: '十六次注射橫跨兩條路徑，最高劑量都是 10×10⁶，沒有出現任何第三級以上的毒性。',
      rules: ['s_severe'], supports: ['s_mild'],
      src: 'A', where: 'Results — Safety and Adverse-Event Profile' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_prepost',
      shows: '注射後 72 小時內出現的是第一或第二級的事件：頭痛、全身疲倦、肌肉痠痛，還有嗅覺先兆。',
      rules: ['s_none'], supports: ['s_mild'],
      src: 'A', where: 'Results — Safety and Adverse-Event Profile' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_cycle',
      shows: '地塞米松整段期間是每天 0 到 4 毫克。從第 108 天到第 284 天的腦室給藥期間，它被逐步減到完全停掉——腫瘤卻一直繼續消退。',
      rules: ['s_steroid'], supports: ['s_mild'],
      src: 'A', where: 'Results — Clinical Response；Discussion' },

    { sample: 's_csf', assay: 'a_cytokine', arm: 'c_prepost',
      shows: '每一次腦室注射之後，腦脊髓液裡的細胞激素都明顯上升；三十種裡有十一種發炎性細胞激素至少在一次注射後比基礎值高出十倍以上。作者寫明這些細胞激素的變化並沒有影響病人的神經功能或整體狀況。',
      rules: ['s_none'], supports: ['s_mild'],
      src: 'A', where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    /* ── 復發的是什麼 ── */
    { sample: 's_csf', assay: 'a_flow', arm: 'c_cycle',
      shows: '腦室給藥那幾個療程裡，每一個檢驗的時間點都驗得到帶受體的 T 細胞。它們在腦脊髓液裡至少留了七天——第九個療程注射前（第 0 天）還佔 CD3 細胞的 9.4%。不過作者也寫明，到後面幾個療程、以及在七天的療程之內，細胞的累積和擴增都是有限的。',
      rules: ['x_noT'], supports: ['x_down'],
      src: 'A', where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_csf', assay: 'a_count', arm: 'c_prepost',
      shows: '每一次腦室注射後的第一或第二天，腦脊髓液裡每立方毫米的免疫細胞總數比注射前平均增加 7.0 倍（標準差 3.6），然後在七天的療程裡降回去。這一管算的是免疫細胞總數，沒有分出哪些是打進去的、哪些是病人自己的。',
      rules: [], supports: [],
      why: '細胞總數上升說明注射確實引起了反應，可是它算的是所有免疫細胞。要證明打進去的細胞留在液體裡，得用流式把帶受體的那一群標出來。',
      src: 'A', where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_relapse', assay: 'a_ihc', arm: 'c_new',
      shows: '復發的原因作者寫的是「仍在調查中」，初步結果顯示標靶 IL13Rα2 的表現下降。這是初步結果，不是定論。',
      rules: ['x_final'], supports: ['x_down'],
      src: 'A', where: 'Results — Clinical Response' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_local', assay: 'a_mri', arm: 'c_none',
      shows: '打藥那一點的病灶在整段治療期間維持穩定。',
      rules: [], supports: [],
      why: '只看打藥那一點，看不出遠處發生了什麼。要分開兩條路的差別，就得把遠處的病灶一起調出來。' },

    { sample: 's_primary', assay: 'a_ihc', arm: 'c_none',
      shows: '最初那顆腫瘤的標靶 H 分數是 100：30% 的細胞完全不染色、30% 弱染、20% 中等、10% 強染。復發的那三顆（第 1、2、3 顆）平均是 88，標準差 20。',
      rules: [], supports: [],
      why: '這說明標靶的表現本來就不均勻——很重要，但它不回答兩條路的差別、安全性、或最後復發的是什麼。',
      src: 'A', where: 'Case Report；Results — Clinical Response' },

    { sample: 's_product', assay: 'a_qc', arm: 'c_none',
      shows: '十六次所需的量分兩批做。兩批的表現型相近，都以 CD4 陽性為主（74% 和 90%），轉導標記的表現分別是 64% 和 81%，用來換算劑量。',
      rules: [], supports: [],
      why: '製程資料說明細胞是怎麼做出來的，不說走哪一條路送進去會有什麼差別。',
      src: 'A', where: 'Results — Manufacture of Cell Products' },

    { sample: 's_csf', assay: 'a_flow', arm: 'c_none',
      shows: '第九個療程第 2 天的腦脊髓液裡，有內生的和帶受體的 CD3 陽性 T 細胞、成熟骨髓細胞族群、CD19 陽性 B 細胞，還有少量的顆粒性白血球。',
      rules: [], supports: [],
      why: '液體裡有哪些細胞，不分前後比就看不出注射改變了什麼。第三欄要填「注射前對注射後」。',
      src: 'A', where: 'Results — CAR T-Cell Persistence and CNS Inflammatory Response' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_none',
      shows: '病人 50 歲男性，右側顳葉膠質母細胞瘤，MGMT 啟動子未甲基化，IDH1 R132H 未突變。接受過標準的手術、放射治療和帝盟多，六個月後復發。',
      rules: [], supports: [],
      why: '這是病史，描述收了什麼樣的病人，不回答你那三個問題。',
      src: 'A', where: 'Case Report' },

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
      src: 'A', where: 'Case Report' },

    { sample: 's_csf', assay: 'a_cytokine', arm: 'c_none',
      shows: '腦脊髓液裡量得到三十種細胞激素的濃度。',
      rules: [], supports: [],
      why: '沒有注射前的基礎值，一組濃度說不出任何變化。' },

    /* ── 從血管打進去，到得了嗎 ── */
    { sample: 's_resect', assay: 'a_qpcr', arm: 'c_tissue',
      shows: '另一個中心、另一個標靶，單一劑量從靜脈給。七位病人在輸注後動了手術，所以同一個時間點的腫瘤和血可以直接比。最高的濃度出現在輸注後兩週內動刀的四位身上；其中兩位腫瘤組織裡的受體基因序列比周邊血高出三倍和一百倍，顯示細胞不只到得了，還在腫瘤活躍的區域裡原地增殖。另外用一種原位雜交的方法直接在切片上數帶受體的細胞，那四位身上全部看得到，而且是 CD8 陽性和陰性混在一起、很多帶著活化的樣子。',
      rules: ['v_no'], supports: ['v_yes'],
      src: 'B', where: 'Results — CART-EGFRvIII trafficking to the brain and effects on EGFR target expression' },

    { sample: 's_resect', assay: 'a_ngs', arm: 'c_prepost',
      shows: '同一個試驗，用同一套定序方法比較輸注前後配對的腫瘤檢體：七位裡有五位的標靶表現下降（p 等於零點零三），其中兩位完全驗不到。對照的是同一個基因的野生型擴增量，前後沒有統計上的變化（p 大於零點九九九）——所以掉下去的是標靶，不是整段基因。唯一沒有變化的那一位，血裡的擴增最差、腫瘤裡驗不到細胞、而且第一個月就惡化。作者也誠實寫下一個保留：標準的化學放射治療本身也會讓這個標靶的細胞減少，所以不能完全排除那個貢獻。',
      rules: ['v_bbb'], supports: ['v_yes'],
      src: 'B', where: 'Results — One indication of on-target effects is the decrease of antigen expression' },

    { sample: 's_dipgcsf', assay: 'a_cytokine', arm: 'c_route2',
      shows: '第三個試驗，四位腦幹和脊髓膠質瘤的病童，先從血管給一劑，再從腦室給第二劑。和血管那一劑相比，腦室給的全身毒性比較小，細胞激素釋放症候群也比較輕；而腦脊髓液裡促發炎的細胞激素反而上升得更高，壓制免疫的細胞族群則減少。',
      rules: ['v_same'], supports: ['v_yes'],
      src: 'C', where: 'Discussion — i.c.v. administrations were associated with less systemic toxicity' },

    { sample: 's_her2', assay: 'a_blood', arm: 'c_none',
      shows: '第四個試驗，十七位病人、三十次靜脈注射，所有病人輸注時的淋巴球數都正常，沒有做清除淋巴球的化療。細胞到得了，也留得住——一年之內還驗得到，七位在六週時仍為陽性。可是它們完全沒有擴增：十七位裡有十五位的最高濃度出現在輸注後三小時，之後就只往下走。多打幾劑也不改變這個命運。十六位可評估的病人裡一位部分反應、七位疾病穩定。',
      rules: ['v_better'], supports: ['v_yes'],
      src: 'D', where: 'Results — These results indicate that HER2-CAR VSTs did not expand after the infusion but could persist for 1 year at a low frequency' },

    { sample: 's_resect', assay: 'a_micro', arm: 'c_prepost',
      shows: '同樣是從血管給藥那個試驗，這一管看的是腫瘤周圍。和輸注前的配對檢體相比，輸注後的腫瘤明顯多出一批抑制性分子，尤其是色胺酸代謝酵素和調節性 T 細胞的標記，有些病人連免疫抑制性細胞激素和檢查點配體也上升。五對配對檢體裡有四對調節性 T 細胞佔 CD3 細胞的比例上升，三對的 CD8 細胞增殖標記上升；因為樣本數太小，兩者都沒有達到統計顯著。而且輸注後腫瘤裡的 T 細胞受體種類多了好幾千種，大部分不是製品裡原來那些——細胞打進去確實引來了一大批自己的 T 細胞，只是其中很多是壓制免疫的那一種。',
      rules: ['v_better'], supports: ['v_yes'],
      src: 'B', where: 'Results — In situ characterization of tumor-infiltrating T cells' },

    /* ── 推得到別人身上嗎 ── */
    { sample: 's_dipg', assay: 'a_chart', arm: 'c_trial',
      shows: '那四位病童的試驗設計調出來了：第一期劑量探索，先靜脈、再腦室，兩條路是同一批病人先後接受的，不是分成兩組隨機分配。論文自己寫這個臨床經驗還很早、人數還很少。',
      rules: ['l_proven'], supports: ['l_other'],
      src: 'C', where: 'Discussion — Although the clinical experience reported here is early and the number of participants treated to date is small' },

    { sample: 's_dipg', assay: 'a_mri', arm: 'c_route2',
      shows: '同一個試驗的結果：從血管給那一劑，四位裡三位在影像和臨床上都有好處；神經功能的改善特別值得注意，因為它說明這種瀰漫性生長的腫瘤主要是打亂而不是摧毀神經迴路。接著從腦室給的第二劑，三位接受的病人全部再得到影像上、臨床上、或兩者的額外好處。所以「換一條路會多拿到東西」這件事，在這一位病人之外重複出來了。',
      rules: ['l_unique'], supports: ['l_other'],
      src: 'C', where: 'Discussion — i.c.v. administration of a second dose of GD2-CAR T cells provided additional radiographic and/or clinical benefit in three of three patients treated' },

    { sample: 's_prior', assay: 'a_chart', arm: 'c_trial',
      shows: '同一個團隊、同一個標靶、同樣的腔內給法，先前已經做過一輪：收了十三位，十位做出合格的製品，三位真正接受治療，每位最多十二次腔內注射、累計到 10.6×10⁸ 個細胞。其中一位後來還在另一個單人試驗裡接受連續五天的腫瘤內注射。三位病人復發後的平均存活是十一個月，最好的接近十四個月。所以局部給藥的經驗不只這一位病人。',
      rules: ['l_local'], supports: ['l_other'],
      src: 'E', where: 'Results — Treatment Overview；Discussion' },

    { sample: 's_prior', assay: 'a_chart', arm: 'c_cycle',
      shows: '那三位病人依療程看，局部給藥並不是完全沒有嚴重事件。一位在 10⁸ 這個劑量出現兩次第三級頭痛，而且第三個療程第一天少打了一劑。另一位在第十二次也是最後一次注射的隔天出現第三級神經事件——步態拖行、舌頭偏移——需要住院，給了一劑 10 毫克靜脈地塞米松；四天後穩定，沒有再用。那一位的腫瘤標靶表現是三位裡最高的，不過他的腫瘤復發也在十四週後的第三次開刀確認，所以也可能有貢獻。',
      rules: ['l_safe'], supports: ['l_other'],
      src: 'E', where: 'Results — Safety of IL13-zetakine CAR T cell Administration' },

    { sample: 's_prior', assay: 'a_mri', arm: 'c_site',
      shows: '先前那三位病人裡，有一位用一種特殊的正子示蹤劑追蹤過打進去的細胞——因為那個載體裡帶著一段可以被示蹤劑抓到的酵素基因。結果在注射的位置看得到細胞，在靠近腦部中線一個復發的次級病灶也看得到。所以「打進一個點之後細胞會走到腦內的其他地方」這件事，在主線這位病人之外也觀察到了。',
      rules: ['l_unique'], supports: ['l_other'],
      src: 'E', where: 'Discussion — evidence, using 18F-FHBG PET, that CAR/HyTk T cells were detected at the site of injection, as well as at a recurrent secondary site' },

    { sample: 's_her2', assay: 'a_chart', arm: 'c_none',
      shows: '十七位病人那個試驗也是第一期劑量探索，而且全部走血管這一條路，沒有和局部給法分組比較。它的討論裡寫到：據他們所知，當時只有一個試驗、三位病人、把針對這個標靶的第一代受體細胞直接打進腫瘤裡的報告發表過。換句話說，整個領域當時連兩條路的對照試驗都還沒有。',
      rules: ['l_proven'], supports: ['l_other'],
      src: 'D', where: 'Discussion — To our knowledge, only 1 study in which 3 patients with glioblastoma received an intratumoral injection' },

    { sample: 's_prior2', assay: 'a_ihc', arm: 'c_new',
      shows: '那三位病人裡復發的那一位，復發的腫瘤標靶表現很低。同一篇把這件事寫成一個明確的障礙：腫瘤本來就不均勻，裡面藏著標靶缺乏的細胞，治療之後那些細胞有空間長起來。他們也指出這不是只有這個療法會遇到——針對另一個標靶的疫苗試驗也看到過抗原陰性的腫瘤復發。',
      rules: [], supports: ['x_down'],
      src: 'E', where: 'Discussion — tumor heterogeneity may contribute to relapse by providing pools of target-deficient tumor cells' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_iv', assay: 'a_blood', arm: 'c_none',
      shows: '從血管給藥那個試驗，十位病人全部驗得到細胞，高峰在第三到第十天，沒有做清除淋巴球的化療，而且淋巴球偏低的病人和不偏低的病人高峰沒有關聯。第十四天之後迅速下降，到第三十天全部驗不到。作者另外做了一個比較：同樣的訊號傳遞區段、同樣的病毒載體、同樣的製程，這個標靶的細胞擴增量比針對血液癌那個標靶的細胞少五十倍——他們認為抗原驅動的擴增比受體自己的背景訊號強得多。',
      rules: [], supports: [],
      why: '擴增的動力學很清楚，而且那個五十倍的比較很有意思。可是這一關問的是細胞到不到得了腦子裡的腫瘤、以及路徑的差別別人身上重不重複——血裡的曲線兩件都不回答。',
      src: 'B', where: 'Results — Peripheral blood engraftment and persistence of CART-EGFRvIII' },

    { sample: 's_iv', assay: 'a_mri', arm: 'c_none',
      shows: '從血管給藥那個試驗的影像判讀，論文寫得很坦白：在免疫治療之後，暫時的治療反應（例如發炎）和真正的惡化在片子上難以區分。有一位病人第二十八天影像變差、按標準算是疾病穩定，密切觀察後在第二個月進一步惡化，開刀取下來的組織卻顯示大量淋巴球和巨噬細胞浸潤、腫瘤存活度很低，病理判讀偏向治療效應而非真正惡化——可是她在輸注後約八個月死於這個疾病。另一位第二十八天就被判惡化、第三十四天再次切除，病理確認是惡化、沒有 T 細胞浸潤。大多數病人因為中途開刀，無惡化存活根本算不出來。',
      rules: [], supports: [],
      why: '這一張該讓你明白他們為什麼非得開刀取組織——在免疫治療之後，光看片子分不出發炎和惡化。重要，但它不分開這個房間的任何兩種講法。',
      src: 'B', where: 'Results — Imaging assessments after CART-EGFRvIII infusion' },

    { sample: 's_dipg', assay: 'a_chart', arm: 'c_prepost',
      shows: '那四位病童身上出現了一類新的毒性，論文給它取了名字：發生在腫瘤所在位置的神經發炎。它分兩種——一種是發炎造成組織腫脹或腦脊髓液循環阻塞，使顱內壓升高，需要立刻按神經重症的原則處理；另一種是發炎直接影響腦或脊髓的功能，通常是暫時的，多半表現為原有症狀加重，除非影響到呼吸驅動這類關鍵功能，否則保守處理就夠。同時，雖然那個標靶也長在正常神經組織上，而且針對它的抗體藥物會讓大多數兒童出現暫時的疼痛性神經病變，這四位病人沒有一位出現疼痛性神經病變或任何正常組織受損的跡象；其中一位的解剖組織確認腫瘤和未受影響的腦組織之間，標靶的量和 T 細胞的浸潤都差很多。',
      rules: [], supports: [],
      why: '一個全新的毒性類別，而且它發生在腫瘤所在的位置、不是正常組織——這對臨床非常要緊。可是它回答的是安全性的另一個面向，不是這個房間新開的兩個問題。',
      src: 'C', where: 'Discussion — which we have termed TIAN' },

    { sample: 's_her2', assay: 'a_chart', arm: 'c_trial',
      shows: '十七位病人那個試驗的存活數字：輸注後中位總存活十一點一個月，從診斷算起二十四點五個月。他們做了一整套單變項存活分析，年齡、性別、標靶染色的強度與分級、注射次數、輸注細胞的表現型，全部沒有關聯——只有一項跑出來：輸注前沒有接受過救援治療的病人，中位總存活二十七點二個月，接受過的只有六點七個月（p 等於零點零二）。',
      rules: [], supports: [],
      why: '那個零點零二很誘人，可是它是在一整套單變項分析裡唯一跑出來的一項，而「有沒有接受過救援治療」同時也標記著病人病得多重、病程走到哪裡。這一張真正的用處是提醒你小心這種事後才找出來的關聯。',
      src: 'D', where: 'Results — We performed an extensive univariate Cox proportional hazards regression analysis' },

    { sample: 's_prior2', assay: 'a_ihc', arm: 'c_none',
      shows: '先前那三位病人治療前的標靶表現，用染色和定量兩種方法都測過，三位高低不同：一位最低、一位中等、一位最高。而注射後腦部發炎的程度看起來跟著抗原的量走——最明顯的是表現最高的那兩位。',
      rules: [], supports: [],
      why: '抗原量和發炎強度對得上，這很說得通。可是同一段也寫，發炎也可能來自注射的載液或非專一性的細胞活性，而那三位病人的這兩件事是一樣的——所以它自己擋不掉任何一個對手。',
      src: 'E', where: 'Results — Treatment Overview；Safety of IL13-zetakine CAR T cell Administration' },

    { sample: 's_prior', assay: 'a_qc', arm: 'c_trial',
      shows: '先前那一輪的製程：用電穿孔送進基因，再用藥物篩選、加上抗體和餵養細胞擴增，每一位病人的最終製品要花三到四個月。所以那個試驗必須在剛診斷的時候就收人，才來得及在復發前做好。十三位裡有三位在製品完成前就惡化了。論文寫這個時間對復發的病人是個重要問題，而改用磁珠刺激的新製程已經可以把時間壓到兩週以內。',
      rules: [], supports: [],
      why: '製程要三四個月，而復發的病人等不了——這是這個療法真正的瓶頸之一。可是它不說路徑的差別，也不說別人身上重不重複。',
      src: 'E', where: 'Discussion — these methodologies were cumbersome and took over 3-4 months' }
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

    { id: 'mains', name: '幹管全線的壓力測試報告', at: [2.6, -6.0], is: 'chart',
      art: { kind: 'forest', rows: [['到得了腫瘤', 3.0, 1.2, 100.0], ['標靶掉下來', 0.03, 0.0, 0.05], ['周圍變壓制', 1.0, 0.6, 1.6]] },
      look: '一份厚厚的壓力測試報告，封面是另一個城市的名字。卓明發翻了兩頁就抬頭：「這是別人的管線，可是測的方法一樣——他們還挖開來看了。」',
      opens: { samples: ['s_iv', 's_resect'],
               assays: ['a_qpcr', 'a_ngs', 'a_micro'], arms: ['c_tissue'] } },

    { id: 'fourkids', name: '另外兩個城市的通水紀錄', at: [2.6, -2.6], is: 'card',
      art: { kind: 'rows', title: '兩種送水法', rows: [['先從幹管', '三之中三'], ['後從支線', '三之中三再加'], ['另一城', '完全沒壓力'] ] },
      look: '兩份薄薄的紀錄。一份是四個小社區，先走幹管再走支線，三家都說第二次更好；另一份是十七戶的大案子，水送到了、留了一年，壓力卻一直沒上來。',
      opens: { samples: ['s_dipg', 's_dipgcsf', 's_her2'],
               assays: ['a_blood'], arms: ['c_route2'] } },

    { id: 'oldfile', name: '所裡最舊的那本工程簿', at: [-2.6, -2.6], is: 'paper',
      art: { kind: 'funnel', steps: [['報名', 13], ['做出管材', 10], ['真正動工', 3]], mid: [['等太久', '有人先走了']], hidden: false },
      look: '一本更舊的工程簿，記的是同一個所、同一種做法的前一輪。十三件報名，十件做出管材，只有三件真正動了工。卓明發摸了摸封皮：「那時候一根管子要做三四個月。」',
      opens: { samples: ['s_prior', 's_prior2'], arms: ['c_trial'] } },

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
        ] },
      { id: 'compare', family: 'compare', label: '從血管打進去到得了嗎',
        options: [
          { id: 'A', text: '到得了，而且確實在腫瘤裡作用——可是三個試驗各自卡在不同的地方：一個的細胞根本沒有擴增，一個擴增了卻把腫瘤周圍變得更會壓制免疫，一個兩條路都走過而腦室那一條全身毒性比較小' },
          { id: 'B', text: '到不了腦子裡的腫瘤' },
          { id: 'C', text: '到得了，可是進去之後就不作用了' },
          { id: 'D', text: '兩條路效果一樣，所以走哪一條不重要' },
          { id: 'E', text: '從血管打一定比局部打好，因為全身都走得到' }
        ] },
      { id: 'limit', family: 'limit', label: '推得到別人身上嗎',
        options: [
          { id: 'A', text: '只能說值得再試。同一個團隊先前三位只用腔內給；另一個團隊四位病童先從血管給、再從腦室給第二劑。方向一致，但沒有一個試驗隨機分配過兩條路' },
          { id: 'B', text: '已經有試驗隨機分配，證明腦室給比較好' },
          { id: 'C', text: '只有這一位病人會這樣，別人身上重複不出來' },
          { id: 'D', text: '局部給藥的經驗只有這一位病人，沒有別的可以比' },
          { id: 'E', text: '局部給藥在別的病人身上也完全沒有嚴重的不良事件' }
        ] }
    ],
    reply: {
      route: '量沒變，路變了。而且他沒有同時改別的——這一點最重要。',
      safety: '會頭痛、會累，可是沒有倒下去。這個我可以跟我兒子討論。',
      relapse: '舊的那幾段沒再漏，漏的是沒埋過的地方。那是另一個工程，不是同一個問題又回來。',
      compare: '從幹管送也到得了，而且下游確實有水——可是三個案子各自卡在不同的地方。路通不等於水夠。',
      limit: '一戶的經驗不能當規範。我寫的報告上一定加一句：這還沒有做過對照試驗。'
    }
  },

  papers: [
    { key: 'A', short: 'Brown 2016', role: '主線：同一位病人身上先後走過兩條路，腔內給只守住打的那一點，腦室給連脊椎轉移都消掉',
      authors: 'Brown CE, Alizadeh D, Starr R, et al.',
      title: 'Regression of Glioblastoma after Chimeric Antigen Receptor T-Cell Therapy',
      journal: 'N Engl J Med', year: 2016, vol: '375', pages: '2561-2569', pmid: '28029927' },
    { key: 'B', short: "O'Rourke 2017", role: '從血管給一劑能不能到得了腦子裡的腫瘤：七位病人輸注後開刀取組織，細胞到了、標靶掉了，可是腫瘤周圍變得更會壓制免疫',
      authors: "O'Rourke DM, Nasrallah MP, Desai A, et al.",
      title: 'A single dose of peripherally infused EGFRvIII-directed CAR T cells mediates antigen loss and induces adaptive resistance in patients with recurrent glioblastoma',
      journal: 'Sci Transl Med', year: 2017, vol: '9', pages: 'eaaa0984', pmid: '28724573' },
    { key: 'C', short: 'Majzner 2022', role: '兩條路在另一批病人身上重做一次：四位病童先靜脈再腦室，腦室那一劑三位都再得到好處，而且全身毒性更小',
      authors: 'Majzner RG, Ramakrishna S, Yeom KW, et al.',
      title: 'GD2-CAR T cell therapy for H3K27M-mutated diffuse midline gliomas',
      journal: 'Nature', year: 2022, vol: '603', pages: '934-941', pmid: '35130560' },
    { key: 'D', short: 'Ahmed 2017', role: '從血管給的反例：十七位病人、三十次注射，細胞留了一年卻完全沒有擴增，十六位可評估的只有一位部分反應',
      authors: 'Ahmed N, Brawley V, Hegde M, et al.',
      title: 'HER2-Specific Chimeric Antigen Receptor-Modified Virus-Specific T Cells for Progressive Glioblastoma: A Phase 1 Dose-Escalation Trial',
      journal: 'JAMA Oncol', year: 2017, vol: '3', pages: '1094-1101', pmid: '28426845' },
    { key: 'E', short: 'Brown 2015', role: '同一個團隊、同一個標靶的前一輪：三位病人只用腔內給，局部也出現過第三級事件，而復發的那位腫瘤標靶表現最低',
      authors: 'Brown CE, Badie B, Barish ME, et al.',
      title: 'Bioactivity and Safety of IL13Ralpha2-Redirected Chimeric Antigen Receptor CD8+ T cells in Patients with Recurrent Glioblastoma',
      journal: 'Clin Cancer Res', year: 2015, vol: '21', pages: '4062-4072', pmid: '26059190' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文合起來讓主線那一位病人的限制變成可以查的東西：他只有一位、兩條路是先後給的，所以單看那一篇，學生只能背下作者寫的保留。加上另外四篇之後，那個保留變成一個可以驗證的問題——方向在另一批病人身上重複出來了（四位病童的腦室第二劑，三位都再得到好處），而局部給藥也不是只有這一位病人試過（同一個團隊先前三位，而且局部也出過第三級神經事件）。同時四篇一起說明一件更要緊的事：路通不等於水夠。從血管給一劑確實到得了腦子裡的腫瘤，組織裡的受體基因比血裡高出三倍到一百倍，標靶表現在七位裡五位掉下來；可是同一批檢體顯示腫瘤周圍變得更會壓制免疫，而另一個試驗的細胞根本沒有擴增，十五位裡十五位的高峰出現在輸注後三小時。卓明發與地下管線所是為教學而寫。'
};
