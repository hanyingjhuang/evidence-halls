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
  budget: { credits: 66, label: '調閱與檢驗額度', topup: 11 },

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
    r_severe:   { family: 'rescue', text: '只有最重的病人才用得到，所以沒辦法比' },

    w_many:     { family: 'why',   text: '不是單一原因，而且幾件事互相牽連：腫瘤負擔決定了細胞要擴增到多少才夠，產品裡細胞的分化狀態決定它擴不擴得起來，少數人的癌細胞換掉了那個記號，另一些人的腫瘤反而是多做出煞車分子——而且大多數病例找不到共同的突變特徵' },
    w_persist:  { family: 'why',   text: '關鍵是細胞能不能長期留在體內' },
    w_dose:     { family: 'why',   text: '關鍵是打進去的細胞總數' },
    w_antigen:  { family: 'why',   text: '復發的人絕大多數都是因為癌細胞丟掉了那個記號' },

    e_two:      { family: 'early', text: '有，而且是兩個互補的訊號：第一週血裡腫瘤 DNA 掉的幅度，以及那一批產品裡耗竭型 T 細胞的比例。兩者都還需要前瞻驗證，而且同一批研究裡有看起來很漂亮的指標在獨立世代裡沒有重現' },
    e_no:       { family: 'early', text: '第一次影像檢查之前什麼都看不出來' },
    e_flow:     { family: 'early', text: '用流式細胞儀數血裡的 CAR 陽性細胞就夠了' },
    e_tcr:      { family: 'early', text: '第四週血裡 T 細胞受體重組的數量最準' }
  },
  families: {
    base:   { truth: 'b_hist',    ask: '這個百分比是拿什麼當基準比出來的？' },
    board:  { truth: 'o_treated', ask: '這個百分比的分母是哪一群人？' },
    rescue: { truth: 'r_no',      ask: '壓發炎的搶救藥，會不會把療效一起壓掉？' },
    why:    { truth: 'w_many',     ask: '那沒有好的六成，是為什麼沒有好？' },
    early:  { truth: 'e_two',      ask: '有沒有辦法在第一次影像檢查之前就知道成不成？' }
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
      note: '別人做過的、同一種病的數字。' },

    { id: 's_scholar', name: '那篇彙總研究的病人層級資料', what: 'records', cost: 3,
      note: '四個來源合起來：兩個隨機試驗的追蹤，加兩個醫院的觀察世代。' },
    { id: 's_product', name: '輸注袋沖洗下來的殘餘細胞', what: 'cells', cost: 4,
      note: '細胞打完之後把袋子沖一遍收下來的，二十四位病人各一份。' },
    { id: 's_apher', name: '採集當天的血球', what: 'cells', cost: 3,
      note: '還沒進製造流程之前，病人自己的 T 細胞。' },
    { id: 's_plasma', name: '治療前後連續採的血漿', what: 'cells', cost: 4,
      note: '淋巴清除前、輸注當天、第一週、第二週、第四週，各一管。' },
    { id: 's_tumor', name: '治療前與復發時的腫瘤穿刺檢體', what: 'cells', cost: 4,
      note: '少數病人兩個時間點都有。' },
    { id: 's_valid', name: '另一個獨立世代的紀錄與血漿', what: 'records', cost: 3,
      note: '同一家醫院、不同一批病人；兩個世代的存活中位數沒有差別。' }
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
      note: '把兩篇研究的數字並排。', blank: '這要有別人的資料。' },

    { id: 'a_source', name: '檢視資料來源與判定方式', needs: ['records'], cost: 2,
      note: '誰收的、誰判的、缺了多少、是誰把篩選條件套上去的。', blank: '這要有原始資料與方法說明。' },
    { id: 'a_sc', name: '單細胞轉錄體定序', needs: ['cells'], cost: 6,
      note: '一顆一顆看它們是什麼狀態的細胞。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_pheno', name: '分化表型流式分析', needs: ['cells'], cost: 3,
      note: '兩個表面分子分四群，看偏年輕還是偏終末分化。', blank: '這個方法要細胞。' },
    { id: 'a_dt', name: '產品倍增時間', needs: ['cells'], cost: 3,
      note: '製造期間那一批細胞多久長一倍。', blank: '這要有培養期間的計數。' },
    { id: 'a_ctdna', name: '血漿腫瘤 DNA 定量', needs: ['cells'], cost: 5,
      note: '用治療前驗到的突變當校準，追它們的比例怎麼變。', blank: '這個方法要血漿。' },
    { id: 'a_cfcar', name: '血漿裡 CAR 序列定量', needs: ['cells'], cost: 4,
      note: '直接抓那段病毒載體序列，連片段長度一起看。', blank: '這個方法要血漿。' },
    { id: 'a_cftcr', name: '血漿裡 T 細胞受體重組計數', needs: ['cells', 'records'], cost: 4,
      note: '不是改造過的那些 T 細胞，數它們有多少種。', blank: '這個方法要血漿。' },
    { id: 'a_geno', name: '腫瘤基因型與拷貝數', needs: ['cells'], cost: 5,
      note: '點突變、插入缺失、融合、全基因體拷貝數，一次做完。', blank: '這個方法要腫瘤或血漿的核酸。' },
    { id: 'a_infl', name: '全身發炎指標', needs: ['records'], cost: 2,
      note: '治療前的乳酸脫氫酶、鐵蛋白和幾個細胞激素。', blank: '這要有檢驗紀錄。' },
    { id: 'a_multi', name: '多變數模型與多重檢定校正', needs: ['records'], cost: 3,
      note: '把變數一起放進模型，再問校正之後還剩幾個。', blank: '這要有完整的變數表。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_denom', name: '換一個分母', note: '同一批有反應的人，除以不同的人數。' },
    { id: 'c_prespec', name: '對照事先寫定的門檻', note: '計畫書裡那個數字。' },
    { id: 'c_rescue', name: '依是否用過搶救藥分組', note: '用過的和沒用過的分開。' },
    { id: 'c_cross', name: '和另一篇研究並排', note: '不同病人、不同時間、不同地點。' },
    { id: 'c_response', name: '有反應對沒反應', note: '把結果不同的兩群分開看。' },

    { id: 'c_norm', name: '依腫瘤負擔標準化', note: '同一個數字，除以治療前的腫瘤大小。' },
    { id: 'c_valid', name: '在獨立世代重跑一次', note: '同一個分析，換一批病人。' },
    { id: 'c_time', name: '依採樣時間點分開', note: '治療前、第一週、第四週，各算一次。' },
    { id: 'c_icans', name: '依神經毒性分級分開', note: '第三級以上的和第二級以下的。' },
    { id: 'c_relapse', name: '治療前對復發', note: '同一位病人，兩個時間點。' }
  ],

  runs: [
    /* ── 基準線是什麼 ── */
    { sample: 's_protocol', assay: 'a_design', arm: 'c_prespec',
      shows: '計畫書寫的是單組設計：把反應率拿去和事先指定的 20% 歷史值比，用精確二項檢定。檢定力設計成至少 90%，足以分辨「真實反應率 40%」和「20% 或更低」，單尾顯著水準 0.025。',
      rules: ['b_rct', 'b_none'], supports: ['b_hist'],
      src: 'A', where: 'Methods — Statistical Analysis' },

    { sample: 's_enrolled', assay: 'a_count', arm: 'c_none',
      shows: '111 人收案。沒有抽籤，沒有第二組；每一個人都走同一條路。',
      rules: ['b_rct'], supports: ['b_hist'],
      src: 'A', where: 'Results — Patients' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_prespec',
      shows: '101 位接受輸注的人裡，82% 有客觀反應（95% 信賴區間 73 到 89），完全反應 54%。對照計畫書那個 20% 的門檻，P 小於 0.001。',
      rules: ['b_none'], supports: ['b_hist'],
      src: 'A', where: 'Results — Primary Analysis' },

    { sample: 's_lit', assay: 'a_cross', arm: 'c_cross',
      shows: '另一篇彙總既有療法的研究報告客觀反應率 26%、完全反應率 7%。那是另一批病人、另一個時間、另一套收案條件——並排看得出差距很大，但那不是同期隨機分配出來的比較。',
      rules: ['b_scholar'], supports: [],
      src: 'A', where: 'Discussion（與既有療法的跨研究比較）' },

    /* ── 分母是誰 ── */
    { sample: 's_enrolled', assay: 'a_count', arm: 'c_denom',
      shows: '111 人收案；110 人（99%）成功做出細胞；101 人（91%）真的接受輸注。療效和安全性報告的是「修正後意向治療族群」，定義是所有已經接受輸注的人。',
      rules: ['o_all', 'o_label'], supports: ['o_treated'],
      src: 'A', where: 'Results — Patients；Methods — Statistical Analysis' },

    { sample: 's_missed', assay: 'a_count', arm: 'c_none',
      shows: '沒接受輸注的 10 人：1 人細胞沒做成、4 人出現不良事件、1 人死於疾病惡化、2 人在前置化療前已無可測量病灶；另外 2 人在前置化療後、輸注前出事，1 人敗血症，1 人死於多重因素。這些理由沒有一個是隨機的。',
      rules: ['o_label'], supports: ['o_treated'],
      src: 'A', where: 'Results — Patients（未接受治療的原因）' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_denom',
      shows: '把分母換掉：論文沒有報全收案族群的反應率。用它自己的 82% 和 101 位回推，有反應的大約 83 位；83 除以 111 位收案者約是 75%。兩個分母差了七個百分點。這一行是這間房間自己算的，不是論文的數字。',
      rules: ['o_same', 'o_all'], supports: ['o_treated'],
      src: 'A', where: '由論文的 82%／101 人回推（論文未報此值）' },

    /* ── 搶救藥會不會把療效壓掉 ── */
    { sample: 's_rescue', assay: 'a_rate', arm: 'c_rescue',
      shows: '43% 的人用過 tocilizumab，27% 用過類固醇。依是否用過分組，反應率看不出差別。',
      rules: ['r_yes', 'r_unknown'], supports: ['r_no'],
      src: 'A', where: 'Results — Primary Analysis（搶救用藥與反應）' },

    { sample: 's_rescue', assay: 'a_ongoing', arm: 'c_rescue',
      shows: '換一個終點再看一次：持續反應率在用過和沒用過搶救藥的人之間，同樣看不出差別。',
      rules: ['r_yes', 'r_unknown'], supports: ['r_no'],
      src: 'A', where: 'Results — Updated Analysis（持續反應與搶救用藥）' },

    { sample: 's_rescue', assay: 'a_ae', arm: 'c_none',
      shows: '細胞激素釋放症候群發生在 93% 的人身上，但第三級以上只有 13%。用過 tocilizumab 的卻有 43%——搶救藥並不是只給最重的那一小群。',
      rules: ['r_severe'], supports: ['r_no'],
      src: 'A', where: 'Results — Primary Analysis（分級與用藥比例）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_treated', assay: 'a_rate', arm: 'c_none',
      shows: '82% 有客觀反應，54% 完全反應。',
      rules: [], supports: [],
      why: '一個百分比自己站著，說不出分母是誰，也說不出在跟什麼比。這一張分不開任何一種講法。',
      src: 'A', where: 'Results — Primary Analysis' },

    { sample: 's_treated', assay: 'a_ongoing', arm: 'c_none',
      shows: '追蹤中位 15.4 個月時，42% 的人仍維持反應，40% 仍維持完全反應；18 個月存活率 52%。',
      rules: [], supports: [],
      why: '這說的是反應撐多久，不回答分母或基準線的問題。',
      src: 'A', where: 'Results — Updated Analysis' },

    { sample: 's_treated', assay: 'a_count', arm: 'c_none',
      shows: '從採血到細胞送達治療院所，中位 17 天。',
      rules: [], supports: [],
      why: '製造速度是另一件事。它不改變分母，也不是比較基準。',
      src: 'A', where: 'Results — Patients' },

    { sample: 's_blood', assay: 'a_kinetics', arm: 'c_response',
      shows: '有反應的人，輸注後 28 天內的曲線下面積是沒有反應的人的 5.4 倍（P 小於 0.001）。',
      rules: [], supports: [],
      why: '擴增和反應有關，這很重要——但它不回答「分母是誰」或「拿什麼比」。',
      src: 'A', where: 'Results — Biomarkers' },

    { sample: 's_blood', assay: 'a_kinetics', arm: 'c_none',
      shows: 'CAR 陽性細胞在輸注後 14 天內達到高峰，多數病人到第 180 天仍驗得到；3 位在 24 個月仍維持完全緩解的病人，血裡還驗得到。',
      rules: [], supports: [],
      why: '細胞留得久是好事，但這一張和你要答的三件事都對不上。',
      src: 'A', where: 'Results — Biomarkers' },

    { sample: 's_treated', assay: 'a_ae', arm: 'c_none',
      shows: '所有接受輸注的人都出現不良事件，95% 是第三級以上；最常見的第三級以上事件是嗜中性白血球低下 78%、貧血 43%、血小板低下 38%。神經學事件 64%，其中 28% 是第三級以上。',
      rules: [], supports: [],
      why: '安全性不是你這三個問題的答案。要回答搶救藥那一題，第三欄得填「依是否用過搶救藥分組」。',
      src: 'A', where: 'Results — Primary Analysis（安全性）' },

    { sample: 's_lit', assay: 'a_cross', arm: 'c_none',
      shows: '既有療法的彙總數字：客觀反應率 26%，完全反應率 7%。',
      rules: [], supports: [],
      why: '別人的數字自己擺著，不構成比較。要比，第三欄就得說明你是怎麼並排的。',
      src: 'A', where: 'Discussion（與既有療法的跨研究比較）' },

    { sample: 's_protocol', assay: 'a_design', arm: 'c_none',
      shows: '主要終點是客觀反應率，由研究者依國際工作小組淋巴瘤反應標準判定。',
      rules: [], supports: [],
      why: '知道終點怎麼定，還是不知道它跟什麼比、分母是誰。',
      src: 'A', where: 'Methods — End Points and Assessments' },

    { sample: 's_missed', assay: 'a_rate', arm: 'c_none',
      shows: '沒有接受輸注的人沒有療效資料可以算。',
      rules: [], supports: [],
      why: '這正是問題所在，不是答案：他們沒有數字，所以把他們放進分母會壓低比率，排除他們會抬高比率。要分開這兩種算法，第三欄得填「換一個分母」。' },

    /* ── 那個基準線是怎麼來的 ── */
    { sample: 's_scholar', assay: 'a_source', arm: 'c_cross',
      shows: '那個百分之二十六的來源不是一個試驗，是四個來源拼起來的：兩個第三期隨機試驗的追蹤資料，加兩家機構的觀察世代。八百六十一位病人的病歷被整理出來，依「難治」的定義篩成六百三十六位。篩選條件是由出資藥廠的人員程式化地套上去的，遇到不明確的病例再回去問各機構的作者。反應的判定在隨機試驗是各中心自己依當時的標準判，在觀察世代是主治醫師判，沒有中央判讀。體能狀態這一欄，其中一個世代有將近一半的病人是缺的。',
      rules: ['b_none'], supports: ['b_hist'],
      src: 'B', where: 'Methods — Study design / Patient selection' },

    { sample: 's_scholar', assay: 'a_rate', arm: 'c_denom',
      shows: '同一群病人，換一個分母就換一個數字——而這次是同一篇論文自己做出來的對照。那兩個隨機試驗原始發表時的反應率，一邊是百分之四十五點一和百分之四十四點一，另一邊是百分之六十三點五和百分之六十二點八。把其中「難治」的那一群單獨抽出來重算，變成百分之二十六和百分之三十一。病人沒有換，療法沒有換，換的是誰被算進去。',
      rules: ['b_rct', 'o_same'], supports: ['b_hist'],
      src: 'B', where: 'Results — Notably, the response rates in the DLBCL refractory groups from this analysis were lower' },

    { sample: 's_scholar', assay: 'a_cross', arm: 'c_cross',
      shows: '四個來源的組成差很多：其中一家醫院有九成的病人是對第二線以後才變成難治的，另外兩個來源大約一半，第四個來源不到三分之一。合併之前他們用一個異質性統計量檢定，門檻事先設在 p 大於零點一；檢定沒有達到門檻，所以資料被合併了。合併之後的總結果是：下一線治療的客觀反應率百分之二十六、完全反應率百分之七，存活中位數六點三個月，兩年還活著的佔兩成。',
      rules: ['b_none'], supports: ['b_hist'],
      src: 'B', where: 'Results — Demographic and baseline characteristics / Abstract' },

    /* ── 那沒有好的六成 ── */
    { sample: 's_blood', assay: 'a_kinetics', arm: 'c_norm',
      shows: '把血裡的細胞高峰除以治療前的腫瘤大小，答案才出來。持續反應的人這個比值顯著高於沒有反應的人（p 等於零點零零五）和「先有反應後來復發」的人（p 等於零點零一）。而三個月之後血裡的細胞量非常低甚至量不到，和持續反應完全沒有關係。作者的結論是：對這個帶 CD28 共刺激區的產品，重要的是早期擴增有沒有跟上腫瘤負擔，不是細胞留多久。',
      rules: ['w_persist'], supports: ['w_many'],
      src: 'C', where: 'Results — High TB was associated with lower probability of durable response' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_norm',
      shows: '輸進去的 CD8 T 細胞總數，和反應或細胞高峰都沒有統計上的關係。可是把同一個數字除以腫瘤負擔，關係就很強了：最低的那一組持續反應率百分之十六，最高的那一組百分之五十八。而且只有在腫瘤負擔高的病人身上，持續反應的人輸進去的 CD8 細胞才顯著多於後來復發的人。偏年輕表型那一群細胞的數量也是一樣——要除以腫瘤負擔，和持續反應的關係才出現。',
      rules: ['w_dose'], supports: ['w_many'],
      src: 'C', where: 'Results — Product T-cell fitness and dose of CD8 and CCR7+CD45RA+ T cells were associated with response' },

    { sample: 's_apher', assay: 'a_dt', arm: 'c_response',
      shows: '製造期間那一批細胞的倍增時間，有反應的人中位數是一點六天，沒有反應的是二點一天（p 等於零點零零六七）。倍增時間和細胞在體內擴增多少相關，而且和產品的分化表型高度相關：倍增慢的產品裡終末分化的細胞比例高（R 等於零點四三四一，p 小於零點零零零一），偏年輕表型的比例低（R 等於負零點三八三七，p 等於零點零零零四）。往上追，採集那天病人自己 T 細胞的表型就決定了產品的表型，而治療前的腫瘤負擔和鐵蛋白又和產品的分化表型顯著相關。',
      rules: ['w_dose'], supports: ['w_many'],
      src: 'C', where: 'Results — Product T-cell fitness and dose of CD8 and CCR7+CD45RA+ T cells were associated with response' },

    { sample: 's_treated', assay: 'a_infl', arm: 'c_response',
      shows: '治療前的腫瘤負擔和全身發炎同步：乳酸脫氫酶、鐵蛋白、兩個細胞激素都隨腫瘤負擔上升。治療前的鐵蛋白和乳酸脫氫酶（但不是那個介白素）和「標準化到腫瘤負擔之後的細胞擴增」顯著相關，不過幅度不大（p 小於零點零一，相關係數絕對值不到零點三）。治療前的乳酸脫氫酶和那個介白素升高，和持續反應率下降有關；只有那個介白素和客觀反應率下降有關。',
      rules: [], supports: ['w_many'],
      src: 'C', where: 'Results — Proinflammatory and myeloid activation markers correlated with impaired in vivo CAR T-cell expansion' },

    { sample: 's_tumor', assay: 'a_geno', arm: 'c_relapse',
      shows: '一百三十八位病人的腫瘤與血漿基因型。和治療前的突變有關的風險，排出來是六個基因，風險比從一點七到三點四。可是做多重檢定校正之後只剩三個的 q 值低於零點一。復發時新冒出來的改變裡，確實有那個記號的基因——一位病人治療後血裡腫瘤 DNA 一度完全驗不到，復發時冒出一個把那個基因截斷的突變，而它的比例和腫瘤 DNA 的回升同步，同時 CAR 細胞又重新擴增了一次。可是作者寫得很清楚：在淋巴瘤裡，靠突變丟掉那個記號是相對少見的抗藥機制。另一條路是腫瘤多做煞車分子——第九號染色體短臂上那一段（裡面有兩個檢查點配體的基因）在復發時明顯被正選擇。',
      rules: ['w_antigen'], supports: ['w_many'],
      src: 'E', where: 'Results — Baseline and emergent genomic alterations associated with CAR19 resistance' },

    { sample: 's_tumor', assay: 'a_sc', arm: 'c_relapse',
      shows: '復發時腫瘤裡 CAR 細胞多的那些人，和 CAR 細胞少或驗不到的那些人，腫瘤微環境完全不一樣：前者的發炎反應、干擾素γ反應、耗竭型 CD8 的特徵和一個生長因子的訊號都顯著升高，調節型 T 細胞也變多。而復發腫瘤裡那個記號的蛋白量，和血漿裡 CAR 序列的量呈顯著負相關（相關係數負零點六六，p 等於零點零二八）。作者的解讀是：留著的 CAR 細胞會反過來編輯腫瘤，而「CAR 細胞還在卻沒用」和「CAR 細胞根本不在」是兩種不同的失敗。',
      rules: ['w_persist'], supports: ['w_many'],
      src: 'E', where: 'Results — Reciprocal interactions between tumor and CAR T cells influence CAR19 expansion and tumor microenvironment' },

    /* ── 第一次影像之前 ── */
    { sample: 's_plasma', assay: 'a_ctdna', arm: 'c_time',
      shows: '治療前驗到的突變當校準，追它們在血漿裡的比例。二十二位有檢體的病人裡，十七位治療當天有三個以上的突變可以追。治療當天的比例本身、和可追的突變個數，都和後來的反應沒有關係。可是第一週掉的幅度有關係：十七位裡十六位在第一週掉了，而掉的幅度和三個月影像仍然完全反應顯著相關（p 等於零點零零八）。用「掉五倍」切開：掉超過五倍的八位裡六位（百分之七十五）三個月仍然完全反應；掉不到五倍的八位裡，沒有一位（百分之零）。',
      rules: ['e_no'], supports: ['e_two'],
      src: 'D', where: 'Results — A CD8 T-cell exhaustion signature associated with failure to achieve an early molecular response' },

    { sample: 's_product', assay: 'a_sc', arm: 'c_response',
      shows: '二十四位病人的輸注袋殘餘細胞，十三萬多顆一顆一顆定序。三個月影像完全反應的病人，產品裡帶記憶特徵的 CD8 細胞比例約為部分反應或惡化者的三倍；反過來，部分反應或惡化者的產品裡耗竭型 CD8 和 CD4 明顯多。而用第一週的分子反應分組，差別更銳利：兩個抑制性受體同時陽性的 CD8 細胞，在「掉不到五倍」的病人產品裡佔百分之三十六點八，在「掉超過五倍」的佔百分之二十二點七。這個耗竭特徵是多株的——每一個 T 細胞株系裡的比例都升高，不是幾個擴增過頭的株系撐出來的。',
      rules: ['e_no'], supports: ['e_two'],
      src: 'D', where: 'Results — Cell signatures associated with clinical response' },

    { sample: 's_plasma', assay: 'a_cfcar', arm: 'c_response',
      shows: '直接抓血漿裡那段病毒載體序列。它和流式細胞儀數出來的血中 CAR 細胞顯著相關（相關係數零點六九，p 小於零點零零一），第一週和第四週都還相關。可是這個量在「最後維持反應」和「最後失敗」的病人之間沒有差別。片段長度解釋了為什麼：血漿裡的 CAR 序列片段比正常人類游離 DNA 短，短到和腫瘤來源的片段一樣；長片段（超過三百一十個鹼基對）和流式數出來的循環細胞相關，短片段完全不相關。而片段隨時間顯著變短，第四週到底之後就穩定。也就是說流式只看得到血裡那一部分，組織裡的看不到。',
      rules: ['e_flow'], supports: ['e_two'],
      src: 'E', where: 'Results — Profiling of cfCAR19 captures expansion dynamics and bio-distribution' },

    { sample: 's_valid', assay: 'a_cftcr', arm: 'c_valid',
      shows: '血漿裡沒有被改造過的 T 細胞受體重組數量，和 CAR 序列量在第一週高度相關（相關係數零點六九，p 小於零點零零一），第四週就弱了（零點三三，p 等於零點零一一）。第四週重組數量高的人，持續反應的比例顯著較好（六十四點零對三十一點四，p 等於零點零零四）。然後他們把同一個分析搬到獨立世代——沒有重現。',
      rules: ['e_tcr'], supports: ['e_two'],
      src: 'E', where: 'Results — however, this result did not replicate in the validation cohort' },

    { sample: 's_valid', assay: 'a_multi', arm: 'c_valid',
      shows: '把所有變數一起放進模型挑，最後只留下兩個，而且剛好一個來自腫瘤、一個來自細胞：第四週的血漿腫瘤 DNA（風險比二點二，p 小於零點零零一）和第一週的血漿 CAR 序列量（風險比零點六，p 等於零點零一七）。這兩個變數組成的分數在發現世代訓練（風險比二點七，p 小於零點零零一），在獨立世代驗證有效（無事件存活風險比二點七，總存活風險比五點四，都是 p 小於零點零零一）。值得注意的是：模型挑中的是血漿裡的 CAR 序列，不是流式細胞儀數出來的細胞。',
      rules: ['e_flow', 'e_no'], supports: ['e_two'],
      src: 'E', where: 'Results — A multivariable model incorporating distinct molecular features predicts outcomes' },

    { sample: 's_product', assay: 'a_sc', arm: 'c_icans',
      shows: '依神經毒性分級把產品分開看。第三級以上和第二級以下，在主要的 CD4 或 CD8 族群裡找不到基因表現的差異。可是有一小群細胞（兩百五十四顆）明顯集中在重度神經毒性那一群人的產品裡：它們大多測不到 CAR 表現、測不到 T 細胞受體重組，T 細胞的標記也幾乎沒有，反而大量表現髓系的基因和兩個發炎細胞激素。把這群細胞的特徵拿去比對純化過的各種血球，分數最高的是典型單核球——可是它們不表現單核球的兩個標準表面標記，所以作者寫下：不能確定地把它們歸到單核球這一系。擴到四十位病人驗證：重度神經毒性的十八位裡十一位（百分之六十一）驗到這群細胞，輕度的二十二位裡只有兩位（百分之九），費雪精確檢定 p 等於零點零零零七。',
      rules: [], supports: [],
      why: '這一張很重要，可是它回答的是神經毒性，不是這一關的任何一個問題。順手留著給范站長參考就好。',
      src: 'D', where: 'Results — Cells with a monocyte-like transcriptional signature are associated with high-grade ICANS' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_treated', assay: 'a_infl', arm: 'c_norm',
      shows: '腫瘤裡髓系和發炎相關的基因表現量，和腫瘤負擔完全不相關：四個指標的相關係數分別是零點零三六、零點一三、負零點零二和零點零四，p 值從零點四五到零點九一。',
      rules: [], supports: [],
      why: '這是一個漂亮的陰性結果：血裡的發炎跟著腫瘤大小走，腫瘤組織裡的發炎卻不跟著走——兩者不是同一件事。可是它不排除這一關的任何一個對手，只是把「發炎從哪裡來」這個問題打開。',
      src: 'C', where: 'Results — However, tumor expression of myeloid- and inflammation-associated biomarkers did not correlate to TB' },

    { sample: 's_treated', assay: 'a_multi', arm: 'c_response',
      shows: '那一篇生物標記分析自己把統計寫清楚了：p 值小於零點零五算顯著，沒有做多重檢定校正。另外他們把三個「單變數分析本來就沒有關係」的變數——疾病分期、轉導效率、輸進去的細胞總數——當成內部對照放進多變數模型。還有兩個不一致：產品倍增時間和客觀反應有關、和持續反應無關；CD4 對 CD8 的比例和細胞高峰無關、卻和持續反應有關。',
      rules: [], supports: [],
      why: '這一張是讀那篇論文時最該先看的一頁，可是它本身不排除任何一個對手。它決定的是你該把前面那些 p 值看得多重。',
      src: 'C', where: 'Methods — Statistical analyses' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_none',
      shows: '單細胞資料裡，表現那段改造序列的細胞和測不到它的細胞，基因表現幾乎沒有差別，所以那篇論文乾脆沒有把兩者分開分析。另外每一份檢體都是當天新鮮處理的，各自是一個批次，所以批次效應沒有辦法正式評估。',
      rules: [], supports: [],
      why: '兩件事都是誠實的技術限制，而且第一件還有解釋——製造期間的刺激可能蓋掉了那個受體自己的訊號。它們不回答這一關的問題，但會改變你信前面幾張到什麼程度。',
      src: 'D', where: 'Results — Gene expression signatures of CAR T-cell infusion products determined by scRNA-seq and CapID+' },

    { sample: 's_tumor', assay: 'a_geno', arm: 'c_cross',
      shows: '把一百一十五位沒治療過的病人和這一百三十八位放在一起比：突變個數差不多（平均一百七十四對一百二十九，p 等於零點三六）。細胞起源和分子亞型的分布確實不一樣，而且方向和預期相反——預後較差的那些亞型反而集中在沒治療過的那一群。作者的解釋是：這很可能是試驗收案的選擇偏差，病情最猛的病人進不了臨床試驗。而在這一百三十八位裡，細胞起源和分子亞型都和治療結果沒有關係。',
      rules: [], supports: [],
      why: '這一張把「是不是某一種亞型的人才會失敗」這個很自然的猜想關掉了，可是它關掉的是一個這一關沒有列出來的對手。真正值得記住的是後半句：收進試驗的人，本來就不是外面所有的病人。',
      src: 'E', where: 'Results — Genomic characteristics of relapsed/refractory versus treatment-naive LBCL' },

    { sample: 's_tumor', assay: 'a_geno', arm: 'c_none',
      shows: '復發時被放大的染色體區段裡，也包含一個 B 細胞身分相關基因所在的位置——而同一篇論文前面才說這個基因的突變和較差的結果有關。作者自己指出這個矛盾，並判斷它很可能只是搭便車：那一段放大是整條染色體短臂層級的，裡面同時有那兩個檢查點配體的基因。他們也寫明，血漿裡的等位基因頻率太低，沒辦法把最小放大區間定出來。',
      rules: [], supports: [],
      why: '這一張是一個很好的訓練：同一篇論文裡兩個方向相反的訊號，作者沒有藏，而且給了一個可以被推翻的解釋。它不排除任何對手，只提醒你一段放大裡的每一個基因不會都有意義。',
      src: 'E', where: 'Results — While this seems in contrast with our findings regarding the potential role of PAX5 mutations' },

    { sample: 's_product', assay: 'a_dt', arm: 'c_icans',
      shows: '重度神經毒性那一群病人的產品裡，CAR 陽性細胞的比例顯著較低。由於劑量是依轉導效率換算到固定的 CAR 陽性細胞數，這暗示每公斤打進去的細胞總數比較高——作者緊接著寫：這需要驗證。',
      rules: [], supports: [],
      why: '這是一個從劑量算法反推出來的推論，作者自己標了「需要驗證」。它和這一關的問題無關，而且它最大的價值是提醒你：固定一個數字的同時，另一個數字就浮動了。',
      src: 'D', where: 'Results — patients with ICANS gr3-4 had a significantly lower frequency of CAR+ cells within their infusion products' },

    { sample: 's_product', assay: 'a_ctdna', arm: 'c_icans',
      shows: '重度細胞激素釋放症候群的只有四位，沒有的有二十位。耗竭型 CD8 呈負相關、耗竭型 CD4 呈正相關。',
      rules: [], supports: [],
      why: '四個人。而且作者自己寫：這個症候群本來就會用類固醇和阻斷藥去壓，那些治療可能已經把結果弄混了。這一張連它自己要說的事都撐不起來。',
      src: 'D', where: 'Results — the number of patients with high-grade CRS was small' },

    { sample: 's_apher', assay: 'a_ctdna', arm: 'c_none',
      shows: '採集當天的血球不是血漿，驗不出腫瘤 DNA。',
      rules: [], supports: [],
      why: '血漿裡才有游離的腫瘤 DNA。採集當天的血球要看的是表型。' },

    { sample: 's_valid', assay: 'a_count', arm: 'c_none',
      shows: '獨立世代七十三位，其中四十三位（百分之五十八）後來惡化；發現世代六十五位，三十六位（百分之五十五）惡化。兩個世代的無事件存活中位數六點一八對五點九五個月（p 等於零點六四），總存活一個還沒到達中位數、一個是二十三點二個月（p 等於零點五五）。',
      rules: [], supports: [],
      why: '這一張確認兩個世代可以互相驗證，而那是做驗證之前就該確認的事。它本身不排除任何對手。',
      src: 'E', where: 'Results — Profiling of distinct lymphoid cfDNA compartments during CAR19 therapy' }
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
      opens: { samples: ['s_rescue', 's_blood'], assays: ['a_rate', 'a_ongoing', 'a_ae', 'a_kinetics'] } },

    { id: 'fourbooks', name: '疊在一起的四本別家帳冊', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '那個基準值是四本帳拼的', rows: [['兩本是隨機試驗的追蹤', '一半以上'], ['兩本是醫院自己的紀錄', '沒有中央判讀'], ['誰把篩選條件套上去', '出資的那一方'] ] },
      look: '四本不同格式的帳冊疊在一起，最上面那本貼了一張便條。江宥庭說：「那個百分之二十六不是一個試驗做出來的，是四本帳拼起來的。拼得好不好，要自己翻。」',
      opens: { samples: ['s_scholar'], assays: ['a_source', 'a_multi'] } },

    { id: 'washbag', name: '沖洗過的輸注袋', at: [2.6, -2.6], is: 'cloth',
      art: { kind: 'scatter', xlab: '產品裡耗竭型細胞的比例', ylab: '第一週腫瘤 DNA 掉的幅度', note: '兩端分得很開' },
      look: '一個空的輸注袋掛在架上，底部還留著一點液體。杜宜蓁說：「打完之後我們把袋子沖一遍，那些剩下的細胞和打進去的是同一批。有人拿去一顆一顆定序過。」',
      opens: { samples: ['s_product', 's_apher'], assays: ['a_sc', 'a_pheno', 'a_dt'], arms: ['c_icans'] } },

    { id: 'tubes', name: '一排按日期排好的血漿管', at: [-2.6, -2.6], is: 'card',
      art: { kind: 'curve', title: '同一位病人，腫瘤 DNA 與 CAR 序列', pts: [[0, 0.95], [1, 0.3], [2, 0.08], [4, 0.02], [8, 0.4]], open: true, xlab: '輸注後週數' },
      look: '一排血漿管按日期排好，標籤上寫著淋巴清除前、輸注日、第一週、第二週、第四週。江宥庭說：「同一管血裡有兩種東西：腫瘤留下的 DNA，和那批細胞留下的 DNA。一起看才看得出誰在追誰。」',
      opens: { samples: ['s_plasma', 's_tumor', 's_valid'],
               assays: ['a_ctdna', 'a_cfcar', 'a_cftcr', 'a_geno', 'a_infl'],
               arms: ['c_norm', 'c_valid', 'c_time', 'c_relapse'] } }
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
        ] },
      { id: 'why', family: 'why', label: '那沒有好的六成',
        options: [
          { id: 'A', text: '幾件事互相牽連：腫瘤負擔決定要擴增到多少才夠，產品裡細胞的分化狀態決定它擴不擴得起來，少數人的癌細胞換掉記號、另一些人的腫瘤多做煞車分子——而且大多數找不到共同的突變特徵' },
          { id: 'B', text: '關鍵是細胞能不能長期留在體內' },
          { id: 'C', text: '關鍵是打進去的細胞總數' },
          { id: 'D', text: '復發的人絕大多數都是癌細胞丟掉了那個記號' }
        ] },
      { id: 'early', family: 'early', label: '第一次影像之前',
        options: [
          { id: 'A', text: '有兩個互補的訊號：第一週血裡腫瘤 DNA 掉的幅度，和產品裡耗竭型細胞的比例；兩者都還要前瞻驗證，而且有看起來漂亮的指標在獨立世代沒有重現' },
          { id: 'B', text: '第一次影像之前什麼都看不出來' },
          { id: 'C', text: '用流式細胞儀數血裡的 CAR 陽性細胞就夠了' },
          { id: 'D', text: '第四週血裡 T 細胞受體重組的數量最準' }
        ] }
    ],
    reply: {
      base: '所以是跟一個先訂好的目標比，不是跟隔壁那班車比。這我懂——目標要先訂。',
      board: '八成二是上車的人裡面的八成二。那沒上車的那十個，我得另外記一筆。',
      rescue: '那就是說，真的燒起來的時候可以救，救了不會把前面做的白費。這句話對我姊姊最重要。',
      why: '所以沒上車的那十個是一回事，上了車沒到站的那六成又是另一回事——而且不是同一個原因。你把幾個原因都寫上去了，沒有只挑一個好記的。',
      early: '第一週就看得出一點苗頭，可是你也寫了那個在別一批病人身上沒有重現。我數了三十年的車，最怕的就是只準過一次的那種徵兆。'
    }
  },

  papers: [
    { key: 'A', short: 'Neelapu 2017', role: '主線：那個八成二出自這個單組第二期試驗——分母、搶救用藥、擴增',
      authors: 'Neelapu SS, Locke FL, Bartlett NL, et al.',
      title: 'Axicabtagene Ciloleucel CAR T-Cell Therapy in Refractory Large B-Cell Lymphoma',
      journal: 'N Engl J Med', year: 2017, vol: '377', pages: '2531-2544', pmid: '29226797' },
    { key: 'B', short: 'Crump 2017', role: '那個基準值是怎麼拼出來的：四個來源、出資方套篩選條件、沒有中央判讀',
      authors: 'Crump M, Neelapu SS, Farooq U, et al.',
      title: 'Outcomes in refractory diffuse large B-cell lymphoma: results from the international SCHOLAR-1 study',
      journal: 'Blood', year: 2017, vol: '130', pages: '1800-1808', pmid: '28774879' },
    { key: 'C', short: 'Locke 2020', role: '同一批病人的生物標記分析：腫瘤負擔、全身發炎、產品的分化狀態',
      authors: 'Locke FL, Rossi JM, Neelapu SS, et al.',
      title: 'Tumor burden, inflammation, and product attributes determine outcomes of axicabtagene ciloleucel in large B-cell lymphoma',
      journal: 'Blood Adv', year: 2020, vol: '4', pages: '4898-4911', pmid: '33035333' },
    { key: 'D', short: 'Deng 2020', role: '把輸注袋沖下來一顆一顆定序：耗竭型細胞、第七天的分子反應、那一小群髓系樣細胞',
      authors: 'Deng Q, Han G, Puebla-Osorio N, et al.',
      title: 'Characteristics of anti-CD19 CAR T cell infusion products associated with efficacy and toxicity in patients with large B cell lymphomas',
      journal: 'Nat Med', year: 2020, vol: '26', pages: '1878-1887', pmid: '33020644' },
    { key: 'E', short: 'Sworder 2023', role: '同一管血同時追腫瘤與細胞：抗藥基因、檢查點放大、以及一個沒有重現的指標',
      authors: 'Sworder BJ, Kurtz DM, Alig SK, et al.',
      title: 'Determinants of resistance to engineered T cell therapies targeting CD19 in large B cell lymphomas',
      journal: 'Cancer Cell', year: 2023, vol: '41', pages: '210-225', pmid: '36584673' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落，只有標明「回推」的那一行是房間自己算的。五篇論文串起來的其實是一個分母的故事：單組試驗沒有同期對照，所以基準值來自一篇把四個來源拼起來的彙總研究；而後面三篇在問同一件事的另一半——沒有好的那六成是為什麼。那三篇裡有兩個誠實的失敗值得學生看見：一個顯著的指標在同一篇論文自己的獨立世代裡沒有重現，以及一段染色體放大裡同時有兩個方向相反的訊號，作者沒有藏。范站長與客運站是為教學而寫。'
};
