/* T02　沒有上車的乘客
   客運站的站長每天數上車的人。有一天有人問他：那沒上車的呢？

   科學依據：Neelapu SS 等人，axicabtagene ciloleucel 治療難治大型 B 細胞淋巴瘤
   的第二期試驗 ZUMA-1（N Engl J Med 2017;377:2531-2544，PMID 29226797）。全文
   已讀。每一個帶數字的結果都註明論文的哪一段；唯一一個論文沒有報、由這一關自己
   回推的數字，單子上寫明是回推的。站長與客運站是為教學而寫。

   這一關問分母和基準線。三個陷阱：把單組試驗讀成隨機對照試驗；把「意向治療」
   這個標籤當成真的從收案起算（這個試驗用的是修正後的版本，只算真的接受輸注的
   人）；以及以為搶救用的免疫抑制劑一定會把療效壓掉。 */

export default {
  id: 't02', hall: 2, door: 1,
  title: '沒有上車的乘客',
  subtitle: '那個百分比，分母是誰？',
  client: {
    name: '范站長', is: '客運站站長，姊姊正在考慮這個治療',
    asks: '我數了三十年的乘客。人家給我姊姊一個八成二，我想知道那個八成二是從幾個人裡面算出來的，還有拿什麼跟它比。'
  },
  room: { shell: 'study', light: 'afternoon', dress: 'station' },
  budget: { credits: 24, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    b_hist:     { family: 'base',   text: '和事先寫定的 20% 歷史值比；這個試驗沒有同期對照組' },
    b_rct:      { family: 'base',   text: '和隨機分出來的對照組比' },
    b_none:     { family: 'base',   text: '沒有任何比較基準，就只是報一個數字' },
    b_scholar:  { family: 'base',   text: '和另一篇研究的 26% 直接比就行' },

    o_treated:  { family: 'board',  text: '分母是 101 位真的接受輸注的人，收案的 111 人裡有 10 人不在裡面' },
    o_all:      { family: 'board',  text: '分母是全部 111 位收案者' },
    o_same:     { family: 'board',  text: '兩種分母算出來一樣，不用分' },
    o_label:    { family: 'board',  text: '論文寫了「意向治療」，所以一定是從收案那一刻起算' },

    r_no:       { family: 'rescue', text: '看不出影響；用過和沒用過的人，反應率和持續反應率都一樣' },
    r_yes:      { family: 'rescue', text: '會把療效壓掉，因為那是免疫抑制劑' },
    r_unknown:  { family: 'rescue', text: '這份資料裡完全看不出來' },
    r_severe:   { family: 'rescue', text: '只有最重的病人才用得到，所以沒辦法比' }
  },
  families: {
    base:   { truth: 'b_hist',    ask: '這個百分比是拿什麼當基準比出來的？' },
    board:  { truth: 'o_treated', ask: '這個百分比的分母是哪一群人？' },
    rescue: { truth: 'r_no',      ask: '壓發炎的搶救藥，會不會把療效一起壓掉？' }
  },

  samples: [
    { id: 's_enrolled', name: '收案名冊', what: 'records', cost: 1,
      note: '一共收了多少人，一個都不漏。' },
    { id: 's_treated', name: '接受輸注者的紀錄', what: 'records', cost: 1,
      note: '真的打進去的那些人。' },
    { id: 's_missed', name: '沒有接受輸注的人的紀錄', what: 'records', cost: 2,
      note: '收了案，最後沒打的那幾位，和原因。' },
    { id: 's_protocol', name: '試驗計畫書與統計計畫', what: 'records', cost: 1,
      note: '事先就寫定的那一份。' },
    { id: 's_rescue', name: '搶救用藥紀錄', what: 'records', cost: 2,
      note: '誰用了 tocilizumab、誰用了類固醇。' },
    { id: 's_blood', name: '輸注後的周邊血', what: 'cells', cost: 2,
      note: '逐次追蹤血裡的 CAR 陽性細胞。' },
    { id: 's_lit', name: '既有療法的文獻彙總', what: 'records', cost: 1,
      note: '別人做過的、同一種病的數字。' }
  ],

  assays: [
    { id: 'a_count', name: '清點人數與去向', needs: ['records'], cost: 1,
      note: '誰進來、誰沒走到最後、為什麼。', blank: '這要有一份名冊。' },
    { id: 'a_rate', name: '反應率', needs: ['records'], cost: 2,
      note: '有反應的人佔多少。', blank: '這要有療效紀錄。' },
    { id: 'a_ongoing', name: '持續反應率', needs: ['records'], cost: 2,
      note: '到資料截止時還維持著的有多少。', blank: '這要有追蹤紀錄。' },
    { id: 'a_design', name: '讀設計與統計方法', needs: ['records'], cost: 1,
      note: '這個試驗事先打算怎麼判定成功。', blank: '這要有計畫書。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有安全性紀錄。' },
    { id: 'a_kinetics', name: '體內擴增分析', needs: ['cells'], cost: 3,
      note: '細胞在血裡長到多少。', blank: '這個方法要細胞檢體。' },
    { id: 'a_cross', name: '跨研究比較', needs: ['records'], cost: 2,
      note: '把兩篇研究的數字並排。', blank: '這要有別人的資料。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_denom', name: '換一個分母', note: '同一批有反應的人，除以不同的人數。' },
    { id: 'c_prespec', name: '對照事先寫定的門檻', note: '計畫書裡那個數字。' },
    { id: 'c_rescue', name: '依是否用過搶救藥分組', note: '用過的和沒用過的分開。' },
    { id: 'c_cross', name: '和另一篇研究並排', note: '不同病人、不同時間、不同地點。' },
    { id: 'c_response', name: '有反應對沒反應', note: '把結果不同的兩群分開看。' }
  ],

  runs: [
    /* ── 基準線是什麼 ── */
    { sample: 's_protocol', assay: 'a_design', arm: 'c_prespec',
      shows: '計畫書寫的是單組設計：把反應率拿去和事先指定的 20% 歷史值比，用精確二項檢定。檢定力設計成至少 90%，足以分辨「真實反應率 40%」和「20% 或更低」，單尾顯著水準 0.025。',
      rules: ['b_rct', 'b_none'], supports: ['b_hist'],
      where: 'Methods — Statistical Analysis' },

    { sample: 's_enrolled', assay: 'a_count', arm: 'c_none',
      shows: '111 人收案。沒有抽籤，沒有第二組；每一個人都走同一條路。',
      rules: ['b_rct'], supports: ['b_hist'],
      where: 'Results — Patients' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_prespec',
      shows: '101 位接受輸注的人裡，82% 有客觀反應（95% 信賴區間 73 到 89），完全反應 54%。對照計畫書那個 20% 的門檻，P 小於 0.001。',
      rules: ['b_none'], supports: ['b_hist'],
      where: 'Results — Primary Analysis' },

    { sample: 's_lit', assay: 'a_cross', arm: 'c_cross',
      shows: '另一篇彙總既有療法的研究報告客觀反應率 26%、完全反應率 7%。那是另一批病人、另一個時間、另一套收案條件——並排看得出差距很大，但那不是同期隨機分配出來的比較。',
      rules: ['b_scholar'], supports: [],
      where: 'Discussion（與既有療法的跨研究比較）' },

    /* ── 分母是誰 ── */
    { sample: 's_enrolled', assay: 'a_count', arm: 'c_denom',
      shows: '111 人收案；110 人（99%）成功做出細胞；101 人（91%）真的接受輸注。療效和安全性報告的是「修正後意向治療族群」，定義是所有已經接受輸注的人。',
      rules: ['o_all', 'o_label'], supports: ['o_treated'],
      where: 'Results — Patients；Methods — Statistical Analysis' },

    { sample: 's_missed', assay: 'a_count', arm: 'c_none',
      shows: '沒接受輸注的 10 人：1 人細胞沒做成、4 人出現不良事件、1 人死於疾病惡化、2 人在前置化療前已無可測量病灶；另外 2 人在前置化療後、輸注前出事，1 人敗血症，1 人死於多重因素。這些理由沒有一個是隨機的。',
      rules: ['o_label'], supports: ['o_treated'],
      where: 'Results — Patients（未接受治療的原因）' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_denom',
      shows: '把分母換掉：論文沒有報全收案族群的反應率。用它自己的 82% 和 101 位回推，有反應的大約 83 位；83 除以 111 位收案者約是 75%。兩個分母差了七個百分點。這一行是這間房間自己算的，不是論文的數字。',
      rules: ['o_same', 'o_all'], supports: ['o_treated'],
      where: '由論文的 82%／101 人回推（論文未報此值）' },

    /* ── 搶救藥會不會把療效壓掉 ── */
    { sample: 's_rescue', assay: 'a_rate', arm: 'c_rescue',
      shows: '43% 的人用過 tocilizumab，27% 用過類固醇。依是否用過分組，反應率看不出差別。',
      rules: ['r_yes', 'r_unknown'], supports: ['r_no'],
      where: 'Results — Primary Analysis（搶救用藥與反應）' },

    { sample: 's_rescue', assay: 'a_ongoing', arm: 'c_rescue',
      shows: '換一個終點再看一次：持續反應率在用過和沒用過搶救藥的人之間，同樣看不出差別。',
      rules: ['r_yes', 'r_unknown'], supports: ['r_no'],
      where: 'Results — Updated Analysis（持續反應與搶救用藥）' },

    { sample: 's_rescue', assay: 'a_ae', arm: 'c_none',
      shows: '細胞激素釋放症候群發生在 93% 的人身上，但第三級以上只有 13%。用過 tocilizumab 的卻有 43%——搶救藥並不是只給最重的那一小群。',
      rules: ['r_severe'], supports: ['r_no'],
      where: 'Results — Primary Analysis（分級與用藥比例）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_treated', assay: 'a_rate', arm: 'c_none',
      shows: '82% 有客觀反應，54% 完全反應。',
      rules: [], supports: [],
      why: '一個百分比自己站著，說不出分母是誰，也說不出在跟什麼比。這一張分不開任何一種講法。',
      where: 'Results — Primary Analysis' },

    { sample: 's_treated', assay: 'a_ongoing', arm: 'c_none',
      shows: '追蹤中位 15.4 個月時，42% 的人仍維持反應，40% 仍維持完全反應；18 個月存活率 52%。',
      rules: [], supports: [],
      why: '這說的是反應撐多久，不回答分母或基準線的問題。',
      where: 'Results — Updated Analysis' },

    { sample: 's_treated', assay: 'a_count', arm: 'c_none',
      shows: '從採血到細胞送達治療院所，中位 17 天。',
      rules: [], supports: [],
      why: '製造速度是另一件事。它不改變分母，也不是比較基準。',
      where: 'Results — Patients' },

    { sample: 's_blood', assay: 'a_kinetics', arm: 'c_response',
      shows: '有反應的人，輸注後 28 天內的曲線下面積是沒有反應的人的 5.4 倍（P 小於 0.001）。',
      rules: [], supports: [],
      why: '擴增和反應有關，這很重要——但它不回答「分母是誰」或「拿什麼比」。',
      where: 'Results — Biomarkers' },

    { sample: 's_blood', assay: 'a_kinetics', arm: 'c_none',
      shows: 'CAR 陽性細胞在輸注後 14 天內達到高峰，多數病人到第 180 天仍驗得到；3 位在 24 個月仍維持完全緩解的病人，血裡還驗得到。',
      rules: [], supports: [],
      why: '細胞留得久是好事，但這一張和你要答的三件事都對不上。',
      where: 'Results — Biomarkers' },

    { sample: 's_treated', assay: 'a_ae', arm: 'c_none',
      shows: '所有接受輸注的人都出現不良事件，95% 是第三級以上；最常見的第三級以上事件是嗜中性白血球低下 78%、貧血 43%、血小板低下 38%。神經學事件 64%，其中 28% 是第三級以上。',
      rules: [], supports: [],
      why: '安全性不是你這三個問題的答案。要回答搶救藥那一題，第三欄得填「依是否用過搶救藥分組」。',
      where: 'Results — Primary Analysis（安全性）' },

    { sample: 's_lit', assay: 'a_cross', arm: 'c_none',
      shows: '既有療法的彙總數字：客觀反應率 26%，完全反應率 7%。',
      rules: [], supports: [],
      why: '別人的數字自己擺著，不構成比較。要比，第三欄就得說明你是怎麼並排的。',
      where: 'Discussion（與既有療法的跨研究比較）' },

    { sample: 's_protocol', assay: 'a_design', arm: 'c_none',
      shows: '主要終點是客觀反應率，由研究者依國際工作小組淋巴瘤反應標準判定。',
      rules: [], supports: [],
      why: '知道終點怎麼定，還是不知道它跟什麼比、分母是誰。',
      where: 'Methods — End Points and Assessments' },

    { sample: 's_missed', assay: 'a_rate', arm: 'c_none',
      shows: '沒有接受輸注的人沒有療效資料可以算。',
      rules: [], supports: [],
      why: '這正是問題所在，不是答案：他們沒有數字，所以把他們放進分母會壓低比率，排除他們會抬高比率。要分開這兩種算法，第三欄得填「換一個分母」。' }
  ],

  items: [
    { id: 'board', name: '發車紀錄板', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '今日發車', rows: [['售票', '111'], ['上車', '101'], ['準點率', '算上車的'] ] },
      look: '板子上三行：賣了幾張票、上了幾個人、準點率。范站長說準點率一直都很漂亮，因為「沒上車的人不會抱怨誤點」。',
      opens: { samples: ['s_enrolled', 's_treated'], assays: ['a_count'] } },

    { id: 'stubs', name: '一疊退票存根', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '退票事由', rows: [['臨時生病', '有'], ['車沒來', '有'], ['沒寫', '幾張'] ] },
      look: '存根上有退票事由，字跡潦草。范站長說他後來規定一定要寫原因，因為「同樣少一個人，生病跟車沒來，是兩回事」。',
      opens: { samples: ['s_missed'], assays: ['a_rate'] } },

    { id: 'target', name: '去年的營運目標書', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'bracket', cap: '去年底先訂下的門檻', fine: '成績出來以後不能再改' },
      look: '目標書是去年底就寫好的，上面有一個事先定下的數字。范站長說這樣比較公平：「目標要先訂，不能等成績出來再訂。」',
      opens: { samples: ['s_protocol'], assays: ['a_design'] } },

    { id: 'other', name: '別家客運的年報', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'rows', title: '別家的數字', rows: [['路線', '不同'], ['乘客', '不同'], ['那還能比嗎', '？'] ] },
      look: '另一家客運的年報，數字漂亮很多。范站長翻了兩頁就放下：「他們跑的是直達，我跑的是站站停。這樣比，不老實。」',
      opens: { samples: ['s_lit'], assays: ['a_cross'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'funnel', steps: [['收案', 111], ['做出細胞', 110], ['接受輸注', 101]], mid: [['沒上車的', '10 人']], hidden: true },
      look: '螢幕上停著一張漏斗圖，從上到下每一層都少掉幾個人。鍵盤旁邊壓著一張空白申請單：資料、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_rescue', 's_blood'], assays: ['a_rate', 'a_ongoing', 'a_ae', 'a_kinetics'] } }
  ],

  cast: [
    { id: 'client', name: '范站長', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '我數了三十年的人。數字我信，可是我一定要先知道那是從幾個人裡面數出來的。',
        mid: '你慢慢查。我只要那兩件事：分母，還有拿什麼比。',
        done: '懂了。八成二是上車的人裡面的八成二。這句話我可以跟我姊姊講。'
      },
      asks: [
        { id: 'q_punctual', cost: 0, q: '您說準點率一直很漂亮？',
          a: '因為那是算上車的人。沒上車的人不會抱怨誤點——他們連車都沒搭到。' },
        { id: 'q_reason', cost: 0, q: '您為什麼規定退票一定要寫原因？',
          a: '同樣少一個人，臨時生病跟車子沒來，是兩回事。前面那個是人的狀況，後面那個是我的問題。' },
        { id: 'q_other', cost: 1, q: '別家的數字為什麼不能比？', needs: 'other',
          a: '他們跑直達，我跑站站停。硬要比，是在騙自己。要比就要說清楚差在哪。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這個百分比的分母是誰、它在跟什麼比、還有搶救藥會不會把療效壓掉。',
        mid: '想清楚你這一張要分開的是哪兩種講法。分不開的就先不要送。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_single', cost: 1, q: '這個試驗有對照組嗎？',
          a: '沒有。它是單組設計，拿事先寫定的歷史值當門檻。你要去計畫書裡看那個數字是多少、什麼時候定的。',
          opens: { samples: ['s_protocol'], assays: ['a_design'] } },
        { id: 'q_mitt', cost: 1, q: '「修正後意向治療」是什麼意思？',
          a: '意向治療本來是從分配那一刻起算。加了「修正後」，通常就是又排除了一些人——你要去看它排除了誰。',
          opens: { samples: ['s_missed'], assays: ['a_count'] } },
        { id: 'q_steroid', cost: 1, q: '壓發炎的藥會不會把 CAR-T 壓掉？',
          a: '這是真的該擔心的事，所以要去看資料，不要靠直覺。反應率和持續反應率各看一次，兩個終點都看。',
          opens: { samples: ['s_rescue'], assays: ['a_ongoing'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '杜宜蓁', role: '試驗資料管理師', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個百分比自己站著，什麼都證明不了。' },
        { id: 'q_denom', cost: 1, q: '分母可以自己換嗎？',
          a: '可以，但要寫清楚是你換的。論文沒報的數字，你算出來就要標明是回推的，不能寫成人家的結果。',
          opens: { samples: ['s_enrolled'] } },
        { id: 'q_cross', cost: 1, q: '跨研究比較能做嗎？',
          a: '能並排，不能當成同期對照。不同病人、不同年代、不同收案條件，差多少都有可能是這些造成的。',
          opens: { samples: ['s_lit'], assays: ['a_cross'] } }
      ] }
  ],

  board: {
    title: '給范站長的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'base', family: 'base', label: '這個百分比在跟什麼比',
        options: [
          { id: 'A', text: '和事先寫定的歷史值比；這個試驗沒有同期對照組' },
          { id: 'B', text: '和隨機分出來的對照組比' },
          { id: 'C', text: '沒有任何比較基準' },
          { id: 'D', text: '和另一篇研究的數字直接比就行' }
        ] },
      { id: 'board', family: 'board', label: '分母是哪一群人',
        options: [
          { id: 'A', text: '真的接受輸注的那些人；收案的人裡有一部分不在分母裡' },
          { id: 'B', text: '全部收案的人' },
          { id: 'C', text: '兩種分母算出來一樣' },
          { id: 'D', text: '論文寫了意向治療，所以是從收案起算' }
        ] },
      { id: 'rescue', family: 'rescue', label: '搶救藥與療效',
        options: [
          { id: 'A', text: '看不出影響；兩個終點分組看都一樣' },
          { id: 'B', text: '會把療效壓掉' },
          { id: 'C', text: '這份資料看不出來' },
          { id: 'D', text: '只有最重的病人才用，沒辦法比' }
        ] }
    ],
    reply: {
      base: '所以是跟一個先訂好的目標比，不是跟隔壁那班車比。這我懂——目標要先訂。',
      board: '八成二是上車的人裡面的八成二。那沒上車的那十個，我得另外記一筆。',
      rescue: '那就是說，真的燒起來的時候可以救，救了不會把前面做的白費。這句話對我姊姊最重要。'
    }
  },

  paper: {
    authors: 'Neelapu SS, Locke FL, Bartlett NL, et al.',
    title: 'Axicabtagene Ciloleucel CAR T-Cell Therapy in Refractory Large B-Cell Lymphoma',
    journal: 'N Engl J Med', year: 2017, vol: '377', pages: '2531-2544', pmid: '29226797',
    note: '這一關的數字出自這個第二期試驗，只有標明「回推」的那一行是房間自己算的。范站長與客運站是為教學寫的。'
  }
};
