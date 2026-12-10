/* T04　只剩完賽者的照片
   路跑協會的牆上只掛完賽者。沒跑完的人去了哪裡，照片不會說。

   科學依據：Rohaan MW 等人，腫瘤浸潤淋巴球治療對 ipilimumab 的第三期隨機試驗
   （N Engl J Med 2022;387:2113-2125，PMID 36477031）。全文已讀。每一個帶數字的
   結果都附上原文句子。何明森和那面照片牆是為教學而寫。

   這一關問的是「誰被算進去了」。兩個陷阱：把中位數看成有差別（總存活的區間跨過
   1），以及把「第三級以上」當成「嚴重」（在這個試驗裡，兩者的方向相反）。 */

export default {
  id: 't04', hall: 2, door: 3,
  title: '只剩完賽者的照片',
  subtitle: '沒跑完的人，算在哪裡？',
  client: {
    name: '何明森', is: '路跑協會的紀錄員，黑色素瘤治療中',
    asks: '我掛了二十年的完賽照。現在輪到我自己要選治療，人家給我一個成功率——我想知道那個數字裡，有沒有算進沒跑完的人。'
  },
  room: { shell: 'clinic', light: 'dusk', dress: 'archive' },
  budget: { credits: 58, label: '調閱與檢驗額度', topup: 10 },

  hypotheses: {
    s_itt:     { family: 'select',  text: '要從分配那一刻起算，因為走不到治療的人不是隨機掉的' },
    s_pp:      { family: 'select',  text: '只算真的接受到治療的人才公平' },
    s_same:    { family: 'select',  text: '兩種算法算的是同一群人' },
    s_drop:    { family: 'select',  text: '掉的人太少，可以忽略不計' },

    c_pfs:     { family: 'compare', text: '腫瘤控制得比較久，反應率也高一倍以上' },
    c_os:      { family: 'compare', text: '活得比較久，總存活也明顯延長' },
    c_nodiff:  { family: 'compare', text: '兩組其實沒有差別' },
    c_qol:     { family: 'compare', text: '好處主要在生活品質，腫瘤本身沒有差' },

    t_all:     { family: 'cost',    text: '接受這個療法的人全部出現第三級以上事件，主因是前置化療的骨髓抑制' },
    t_mild:    { family: 'cost',    text: '副作用比對照組輕' },
    t_serious: { family: 'cost',    text: '被判定為「嚴重」的事件也比對照組多' },
    t_death:   { family: 'cost',    text: '這個療法直接造成了死亡' },

    h_no:      { family: 'harder',  text: '不會。前面三個依序做的試驗看起來是越重越好，完全緩解率從一成二、兩成升到四成，可是真的隨機分配之後，兩組的完全緩解率一模一樣都是兩成四，存活曲線疊在一起——而加重的那一組多出一個另一組完全沒有的晚發併發症' },
    h_yes:     { family: 'harder',  text: '會更好：依序做的試驗已經顯示完全緩解率從一成二升到四成' },
    h_safe:    { family: 'harder',  text: '不會更好，而且副作用也沒有多' },
    h_cells:   { family: 'harder',  text: '那些試驗真正的差別是打進去的細胞數不同，不是前置處理的輕重' },

    p_some:    { family: 'predict', text: '有一部分，而且關鍵是「某一個 CD8 亞群有多少顆」，不是比例、也不是細胞總數：三個獨立的世代都看到這件事。至於細胞在培養皿裡認不認得病人自己的腫瘤，完全預測不了' },
    p_invitro: { family: 'predict', text: '看那些細胞在培養皿裡認不認得病人自己的腫瘤最準' },
    p_none:    { family: 'predict', text: '打之前什麼都看不出來' },
    p_pheno:   { family: 'predict', text: '看產品裡各種細胞亞群的比例就夠了' }
  },
  families: {
    select:  { truth: 's_itt',  ask: '一個治療的成功率，應該從哪一刻開始算人？' },
    compare: { truth: 'c_pfs',  ask: '這個療法到底比對照好在哪裡？' },
    cost:    { truth: 't_all',  ask: '代價是什麼？' },
    harder:  { truth: 'h_no',   ask: '把前置處理加重，結果會不會更好？' },
    predict: { truth: 'p_some', ask: '打之前有沒有辦法知道誰會好？' }
  },

  samples: [
    { id: 's_random', name: '隨機分配名冊', what: 'records', cost: 1,
      note: '抽籤那一刻的 168 個人，兩組各半。' },
    { id: 's_til', name: '細胞治療組的治療紀錄', what: 'records', cost: 1,
      note: '分到細胞治療那一組的人後來怎麼了。' },
    { id: 's_ipi', name: '對照組的治療紀錄', what: 'records', cost: 1,
      note: '分到既有藥物那一組的人後來怎麼了。' },
    { id: 's_make', name: '細胞製造紀錄', what: 'records', cost: 1,
      note: '從切下腫瘤到養出細胞，中間每一步。' },
    { id: 's_follow', name: '追蹤與存活紀錄', what: 'records', cost: 1,
      note: '惡化、死亡、後續治療，逐月登錄。' },
    { id: 's_qol', name: '生活品質問卷', what: 'records', cost: 1,
      note: '病人自己填的，十五題。' },

    { id: 's_seq', name: '三個依序做的早期試驗紀錄', what: 'records', cost: 2,
      note: '同一個中心，九十三個人，前置處理一次比一次重。' },
    { id: 's_rand2', name: '另一個隨機試驗的分配名冊', what: 'records', cost: 2,
      note: '一百零一個人，抽籤決定前置處理要不要加重。' },
    { id: 's_multi', name: '多中心登記試驗的紀錄', what: 'records', cost: 2,
      note: '二十六個中心，細胞改成集中製造。' },
    { id: 's_bag', name: '輸注袋裡留下來的細胞', what: 'cells', cost: 3,
      note: '每一位病人打之前都留了一管，冷凍著。' },
    { id: 's_tumor2', name: '病人自己的新鮮腫瘤細胞', what: 'cells', cost: 3,
      note: '切下來的那一塊，一部分沒有拿去養細胞。' }
  ],

  assays: [
    { id: 'a_count', name: '清點人數與去向', needs: ['records'], cost: 1,
      note: '誰進來、誰走掉、為什麼走。', blank: '這要有一份名冊。' },
    { id: 'a_pfs', name: '無惡化存活分析', needs: ['records'], cost: 2,
      note: '腫瘤控制了多久。', blank: '這要有追蹤紀錄。' },
    { id: 'a_os', name: '總存活分析', needs: ['records'], cost: 2,
      note: '活了多久。', blank: '這要有追蹤紀錄。' },
    { id: 'a_response', name: '客觀反應率', needs: ['records'], cost: 2,
      note: '腫瘤縮小的人有多少。', blank: '這要有影像追蹤紀錄。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有安全性紀錄。' },
    { id: 'a_neutro', name: '骨髓抑制專項', needs: ['records'], cost: 2,
      note: '白血球掉到什麼程度、掉多久。', blank: '這要有血液追蹤紀錄。' },
    { id: 'a_qol', name: '生活品質評分', needs: ['records'], cost: 2,
      note: '病人自己怎麼說。', blank: '這要有問卷資料。' },
    { id: 'a_logistics', name: '療程與住院統計', needs: ['records'], cost: 1,
      note: '打了多少、住了多久。', blank: '這要有治療紀錄。' },

    { id: 'a_consort', name: '收案流程與去向清單', needs: ['records'], cost: 2,
      note: '從第一次評估到真的打進去，每一步少了幾個人、為什麼。', blank: '這要有完整的收案紀錄。' },
    { id: 'a_telo', name: '端粒長度', needs: ['cells'], cost: 4,
      note: '用定量流式螢光雜交量染色體末端還剩多長。', blank: '這個方法要細胞。' },
    { id: 'a_subset', name: '細胞亞群的數量與比例', needs: ['cells', 'records'], cost: 3,
      note: '同時算絕對數量和百分比——這兩個不是同一件事。', blank: '這要有細胞或產品紀錄。' },
    { id: 'a_recog', name: '體外腫瘤辨識試驗', needs: ['cells'], cost: 4,
      note: '把細胞和病人自己的腫瘤放一起過夜，量干擾素。', blank: '這個方法要活的腫瘤細胞和淋巴球。' },
    { id: 'a_clono', name: '株系追蹤與一個月存留率', needs: ['records', 'cells'], cost: 3,
      note: '比對打進去的株系和一個月後血裡的株系。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_homeo', name: '恆定細胞激素濃度', needs: ['records'], cost: 2,
      note: '前置處理後血裡那兩個會上升的細胞激素。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_tma', name: '晚發微血管病變專項', needs: ['records'], cost: 2,
      note: '治療後幾個月才出現的那一種，要翻長期追蹤才看得到。', blank: '這要有長期追蹤紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_arm', name: '兩組相比', note: '細胞治療組對既有藥物組。' },
    { id: 'c_analysis', name: '意向治療對符合計畫', note: '換一種算人的方式，看同一件事。' },
    { id: 'c_serious', name: '依「嚴重」的定義分開', note: '第三級以上，和被判為嚴重，是兩回事。' },
    { id: 'c_cause', name: '依死因歸因分開', note: '誰判定的、判定成什麼。' },

    { id: 'c_seq', name: '依序做的三組並列', note: '三個先後做的試驗排在一起。' },
    { id: 'c_random', name: '隨機分出來的兩組', note: '抽籤決定前置處理輕重的那兩組。' },
    { id: 'c_resp', name: '有反應對沒反應', note: '事後把結果不同的兩群分開。' },
    { id: 'c_fresh', name: '新鮮對冷凍', note: '細胞有沒有先冷凍再解凍。' },
    { id: 'c_source', name: '依取檢體的部位', note: '皮下、淋巴結、內臟，三種來源分開。' }
  ],

  runs: [
    /* ── 從哪一刻開始算人 ── */
    { sample: 's_random', assay: 'a_count', arm: 'c_arm',
      shows: '168 人隨機分配，兩組各 84 人。細胞治療組 80 人真的接受了輸注，4 人沒有：1 人自己決定不打、1 人對先前治療出現延遲反應、1 人細胞沒有長出來、1 人病情急速惡化。對照組 82 人至少打了一劑。',
      rules: ['s_drop'], supports: ['s_itt'],
      src: 'A', where: 'Results — Patients（治療的接受情形）' },

    { sample: 's_ipi', assay: 'a_count', arm: 'c_none',
      shows: '對照組提前停藥的 42 人裡，26 人（62%）是因為不良事件才停的。',
      rules: [], supports: [],
      why: '提前停藥的人並沒有離開分析；意向治療分析照樣算他們。這一張說的是另一件事。',
      src: 'A', where: 'Results — Patients（對照組的給藥）' },

    { sample: 's_random', assay: 'a_count', arm: 'c_analysis',
      shows: '試驗事先就寫好：療效分析納入所有被隨機分配的人；安全性分析才只算真的接受到治療的人。兩種名單，各自回答不同的問題。',
      rules: ['s_pp'], supports: ['s_itt'],
      src: 'A', where: 'Methods — Statistical Analysis' },

    { sample: 's_follow', assay: 'a_pfs', arm: 'c_analysis',
      shows: '另外有一個事先指定的符合計畫分析，用地標法：只納入真的接受到試驗治療、而且在隨機分配後五週內沒有急速惡化的人。它在這個試驗裡結論方向和意向治療分析一致，但它算的是被篩過的一群人。',
      rules: ['s_same'], supports: ['s_itt'],
      src: 'A', where: 'Methods — Statistical Analysis（符合計畫分析）' },

    /* ── 好在哪裡 ── */
    { sample: 's_follow', assay: 'a_pfs', arm: 'c_arm',
      shows: '意向治療分析：中位無惡化存活 7.2 個月對 3.1 個月，風險比 0.50（95% 信賴區間 0.35 到 0.72），P 小於 0.001。六個月時仍未惡化的比例是 52.7% 對 21.4%。',
      rules: ['c_nodiff', 'c_qol'], supports: ['c_pfs'],
      src: 'A', where: 'Results — Progression-free Survival' },

    { sample: 's_follow', assay: 'a_response', arm: 'c_arm',
      shows: '客觀反應率 49% 對 21%；完全反應 20% 對 7%。',
      rules: ['c_nodiff', 'c_qol'], supports: ['c_pfs'],
      src: 'A', where: 'Results — Response' },

    { sample: 's_follow', assay: 'a_os', arm: 'c_arm',
      shows: '中位總存活 25.8 個月對 18.9 個月，風險比 0.83，95% 信賴區間 0.54 到 1.27。兩年存活 54.3% 對 44.1%。',
      rules: ['c_os'], supports: [],
      src: 'A', where: 'Results — Overall Survival' },

    /* ── 代價 ── */
    { sample: 's_til', assay: 'a_ae', arm: 'c_arm',
      shows: '第三級以上、與治療相關的不良事件：細胞治療組全部的人都有，對照組 57%。細胞治療組這些事件主要來自前置的清除淋巴球化療。',
      rules: ['t_mild'], supports: ['t_all'],
      src: 'A', where: 'Results — Safety（第三級以上）' },

    { sample: 's_til', assay: 'a_neutro', arm: 'c_none',
      shows: '細胞治療組所有人都出現第三或第四級的嗜中性白血球低下，中位持續 7 天（2 到 58 天）。另外 30% 出現與介白素-2 相關的血管滲漏症候群。',
      rules: [], supports: ['t_all'],
      why: '這一欄只有細胞治療組。要說「比對照輕」或「比對照重」，第三欄就不能空著。',
      src: 'A', where: 'Results — Safety（骨髓抑制）' },

    { sample: 's_til', assay: 'a_ae', arm: 'c_serious',
      shows: '換一個定義看：被判定為「嚴重」的治療相關事件，細胞治療組 15%，對照組 27%。方向和第三級以上那一欄相反。',
      rules: ['t_serious'], supports: [],
      src: 'A', where: 'Results — Safety（嚴重不良事件）' },

    { sample: 's_til', assay: 'a_ae', arm: 'c_cause',
      shows: '細胞治療組有 1 人在治療後第 22 天因動脈血栓栓塞死亡；研究者判定與治療無關。第三級以上的新事件 99% 發生在住院期間，8 人（10%）需要短期進加護病房穩定。',
      rules: ['t_death'], supports: [],
      src: 'A', where: 'Results — Safety（處置與死亡）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_random', assay: 'a_count', arm: 'c_none',
      shows: '一共 168 人被隨機分配。',
      rules: [], supports: [],
      why: '一個總人數不說掉了誰、為什麼掉，也不說兩組差在哪。',
      src: 'A', where: 'Results — Patients（隨機分配）' },

    { sample: 's_follow', assay: 'a_pfs', arm: 'c_none',
      shows: '細胞治療組的中位無惡化存活是 7.2 個月。',
      rules: [], supports: [],
      why: '只有一組的數字，旁邊沒有另一組，這個數字自己站著什麼都不能證明。',
      src: 'A', where: 'Results — Progression-free Survival' },

    { sample: 's_follow', assay: 'a_os', arm: 'c_none',
      shows: '細胞治療組的中位總存活是 25.8 個月。',
      rules: [], supports: [],
      why: '同樣是一組的數字。要比較，第三欄就不能空著。',
      src: 'A', where: 'Results — Overall Survival' },

    { sample: 's_til', assay: 'a_logistics', arm: 'c_none',
      shows: '接受輸注的人中位打進 40.9×10⁹ 個細胞（4.9 到 110.4），高劑量介白素-2 中位 4 劑（0 到 10），住院中位 17 天（12 到 38）。',
      rules: [], supports: [],
      why: '這說的是「怎麼給」，不是「給了有沒有用」，也不是「代價是什麼」。',
      src: 'A', where: 'Results — Patients（細胞劑量與住院）' },

    { sample: 's_random', assay: 'a_logistics', arm: 'c_none',
      shows: '168 人裡有 149 人（89%）是先前全身治療後惡化才進來的，其中 105 人（62%）用過第一線抗 PD-1。',
      rules: [], supports: [],
      why: '這描述的是收了什麼樣的人，不回答你要答的三件事。',
      src: 'A', where: 'Results — Patients（先前治療）' },

    { sample: 's_qol', assay: 'a_qol', arm: 'c_arm',
      shows: '細胞治療組在整體生活品質、身體功能和情緒功能的平均分數高於對照組，疲倦、疼痛和失眠的症狀負擔較低；不過噁心嘔吐的負擔比對照組高。',
      rules: [], supports: [],
      why: '生活品質比較好，和「腫瘤有沒有被控制住」是兩件事。它不能用來撐任何一個關於療效的講法。' },

    { sample: 's_make', assay: 'a_count', arm: 'c_none',
      shows: '細胞是從切下來的轉移病灶養出來的，兩個中心用同一套標準作業流程。',
      rules: [], supports: [],
      why: '製造流程說明這個療法怎麼做出來，不說它有沒有效、代價多大。' },

    { sample: 's_ipi', assay: 'a_logistics', arm: 'c_none',
      shows: '對照組中位打了 3 劑（1 到 4 劑）。',
      rules: [], supports: [],
      why: '一組的給藥次數，分不開任何一種講法。',
      src: 'A', where: 'Results — Patients（對照組的給藥）' },

    /* ── 加重前置處理 ── */
    { sample: 's_rand2', assay: 'a_response', arm: 'c_random',
      shows: '這個問題後來被真的隨機試過。一百零一個人抽籤分成兩組：一組只做原本的化療，一組加上全身照射一千二百戈雷。完全緩解率兩組一模一樣，都是兩成四（五十一人中十二位對五十人中十二位）。總存活中位數三十六點六對三十八點二個月，風險比一點一一（信賴區間零點六五到一點九一，p 等於零點七一）。無惡化存活中位數七點五對九點六個月，風險比一點零二（零點六四到一點六五，p 等於零點九三），兩條曲線分不開。資料安全監測委員會在兩年後就因為兩組療效沒有差別而停止收案。',
      rules: ['h_yes'], supports: ['h_no'],
      src: 'C', where: 'Results — Antitumor Activity' },

    { sample: 's_rand2', assay: 'a_tma', arm: 'c_random',
      shows: '加重的那一組多出一個另一組完全沒有的併發症：晚發的血栓性微血管病變，四十八位接受治療的人裡有十三位（兩成七），確診的中位時間是治療後六點四個月（四點八到十一點七個月）。另一組零位。還有一位達到完全緩解的病人因為它的併發症過世——輸血相關的溶血性貧血，接著是免疫抑制治療造成的敗血症，治療後十五個月死亡，而解剖時身上找不到黑色素瘤。加重的那一組住院中位二十二天對十八天，進加護病房十二人對四人；第二次回診（中位九十六天）時的體重變化是減少百分之九點七對百分之一點四（p 小於零點零零一）。',
      rules: ['h_safe'], supports: ['h_no'],
      src: 'C', where: 'Toxicity — Unique to the addition of TBI was the late onset of thrombotic microangiopathy' },

    { sample: 's_rand2', assay: 'a_subset', arm: 'c_random',
      shows: '那個隨機試驗明確報告：兩組在打進去的細胞數、細胞的表型、以及介白素-2 的劑量上都沒有顯著差別。換句話說，兩組唯一不同的就是前置處理。而把兩組合起來分析時，輸進去的 CD8 細胞數量和反應的關係反而很強。',
      rules: ['h_cells'], supports: ['h_no'],
      src: 'C', where: 'Results — There were no significant differences in the number of cells administered' },

    { sample: 's_seq', assay: 'a_tma', arm: 'c_seq',
      shows: '更早那三個依序做的試驗裡，這個併發症其實已經露過臉：接受最高照射劑量的二十五人中有五位出現微血管病變腎病變，肌酸酐升到一點五到二點五。那五位全部都是完全緩解的病人。腎功能之後沒有再惡化，他們生活正常。同一批人裡另有一位死於治療——四十九歲男性，接受低劑量照射，輸注後第四天因敗血症過世，感染源是治療前就存在而未被發現的腸繫膜膿瘍。',
      rules: ['h_safe'], supports: ['h_no'],
      src: 'B', where: 'Results — Five patients who received 12 Gy TBI, all of whom experienced a complete regression' },

    { sample: 's_seq', assay: 'a_subset', arm: 'c_seq',
      shows: '那三個依序做的試驗，前置處理一次比一次重：只做化療、加兩戈雷、加十二戈雷。客觀反應率是四成九、五成二、七成二；完全緩解率是一成二、兩成、四成。三組之間的客觀反應率沒有顯著差別（p 等於零點零八），但完全緩解率隨照射劑量上升（p 等於零點零零七）。三組在打進去的細胞數上沒有顯著差別。作者自己在同一段寫下兩句話：結果是描述性的，沒有做多重比較校正；而這三組是先後收進來的，彼此比較要很小心。',
      rules: ['h_cells'], supports: [],
      src: 'B', where: 'Results — There was no significant difference in overall response rate among the cohorts' },

    /* ── 打之前看得出來嗎 ── */
    { sample: 's_tumor2', assay: 'a_recog', arm: 'c_resp',
      shows: '把養出來的細胞和病人自己的新鮮腫瘤放一起過夜，看會不會分泌干擾素。那個隨機試驗做了這件事，答案是：認得出來並不預測反應，推定由 CD8 媒介的辨識（可以被第一型組織相容性抗體阻斷的那種）也不預測。有反應和沒反應的病人，有反應性的培養孔比例也沒有差別。作者自己加了一句保留：拿去當靶的腫瘤品質和存活率差異很大，可能干擾了判讀。',
      rules: ['p_invitro'], supports: ['p_some'],
      src: 'C', where: 'Results — The ability of TIL to recognize autologous fresh tumor in vitro was not predictive of response' },

    { sample: 's_bag', assay: 'a_telo', arm: 'c_resp',
      shows: '那九十三個人的輸注袋細胞，有三件事和反應強烈相關：染色體末端的平均長度（完全緩解六點七、部分緩解六點四、沒有反應五點一千個鹼基對）、輸進去的 CD8 且帶 CD27 的細胞數量（二點零、一點五、零點八，單位十的十次方），以及那些細胞一個月後還留在血液循環裡的比例（三成、兩成八、一成零五）。三個都是 p 小於零點零零一。而作者緊接著寫：有反應和沒反應的人在這三個指標上重疊得相當多，所以沒有一個能絕對預測。',
      rules: ['p_none'], supports: ['p_some'],
      src: 'B', where: 'Results — objective responders differed significantly from non-responders in receiving TIL with longer average telomeres' },

    { sample: 's_bag', assay: 'a_subset', arm: 'c_resp',
      shows: '那個隨機試驗在另一批病人身上重現了同一件事裡最關鍵的部分：輸進去的 CD8 細胞數量中位數，完全緩解者七九點七、部分緩解六一點二、沒有反應三九點四（單位十的九次方），完全緩解對其餘 p 等於零點零一四，有反應對沒反應 p 等於零點零零零七。總 T 細胞數也有關係（p 等於零點零零五九）。至於記憶亞群：最年輕的那一群和兩群終末分化的細胞都有關係（p 分別是零點零一三、零點零零二、零點零零二），中央記憶那一群沒有。',
      rules: ['p_none'], supports: ['p_some'],
      src: 'C', where: 'Table 5 — Treatment Characteristics by Response' },

    { sample: 's_multi', assay: 'a_subset', arm: 'c_resp',
      shows: '然後到了多中心的登記試驗——六十六位病人、二十六個中心、集中製造——他們把產品的各種表型指標全部拿去對反應：細胞系別、記憶亞群、年輕程度、活化或耗竭、歸巢能力，一個都沒有和反應相關。而且腫瘤縮小出現在整個細胞劑量範圍上，不集中在高劑量那一端。',
      rules: ['p_pheno'], supports: ['p_some'],
      src: 'D', where: 'Results — Exploratory analyses of product-specific characteristics' },

    { sample: 's_bag', assay: 'a_clono', arm: 'c_resp',
      shows: '第五篇用三十四個表面分子把輸注產品一顆一顆掃過，再用機器學習去找哪些分子分得開結果，跑出來只有兩個。照這兩個分子把 CD8 細胞分成四群之後，有一群在完全緩解者的產品裡多了四倍（校正後 p 等於零點零二六四）。獨立驗證的三十八份產品（十七位完全緩解、二十一位沒有反應）用流式重做：那一群的比例高出兩點五倍（p 等於零點零零九六）。而最關鍵的一句話是：這三十八份產品裡，打進去的 T 細胞總數在兩群病人之間沒有顯著差別，可是那一群細胞的顆數差了四倍（p 等於零點零零三一）。把全部五十四位病人按產品裡那一群細胞的顆數分開，無惡化存活的風險比零點二五五（信賴區間零點一二六到零點五一九），黑色素瘤專一存活零點二一七（零點一零一到零點四六三），都是 p 小於零點零零零一，而且隨顆數分三等分呈劑量關係。',
      rules: ['p_pheno'], supports: ['p_some'],
      src: 'E', where: 'Results — While the total number of infused T cells did not differ significantly between CR and NR I.P.' },

    { sample: 's_tumor2', assay: 'a_subset', arm: 'c_resp',
      shows: '這一篇把那個領域自己的矛盾攤開來解。先前兩批研究結論相反：一批說會自我更新的那種幹細胞樣細胞不帶 CD39 也不帶 TIM3，另一批說真正認得腫瘤的新抗原專一細胞幾乎全部帶 CD39，不帶 CD39 的只是旁觀者。這一篇從十一位病人的產品定出二十六個新抗原，用四聚體把認得腫瘤的細胞抓出來看：合起來算，它們確實大多處在終末分化那一端（平均六成二點七）——後一批研究是對的。可是按治療結果分開之後：認得腫瘤而且還沒分化的那一群，在完全緩解者的產品裡平均佔九點二四趴，在沒有反應者的產品裡只佔一點零二趴（p 等於一點二乘十的負四次方）；而帶 CD39 的認得腫瘤的細胞，在完全緩解者身上反而顯著較少（p 等於零點零零零一）。所以不帶 CD39 的不是旁觀者，有反應的人身上另外留著一小群。',
      rules: ['p_invitro'], supports: ['p_some'],
      src: 'E', where: 'Results — Stratification of the data by ACT response status' },

    { sample: 's_bag', assay: 'a_recog', arm: 'c_resp',
      shows: '他們還做了一個不只是相關性的實驗：把那兩群細胞分開，各自用平板上的抗體刺激四十八小時。沒分化那一群會自我更新，同時長出中間型和終末分化的細胞；終末分化那一群刺激之後幾乎還是停在原地（六份產品，p 小於零點零零一）。轉錄體也一致：沒分化那一群表現七個靜止期幹細胞基因，而那個關鍵轉錄因子的蛋白量高出五倍（p 等於零點零零零二）。另外把這兩組基因特徵拿去重算另一份免疫檢查點治療的資料（六千零一顆 CD8 細胞）：治療前，後來有反應的病灶裡沒分化的特徵分數較高（p 等於一點九乘十的負十次方），後來惡化的病灶裡終末分化的分數較高。',
      rules: [], supports: ['p_some'],
      src: 'E', where: 'Results — Upon T cell receptor (TCR) stimulation, DN TILs underwent self-renewal' },

    { sample: 's_bag', assay: 'a_subset', arm: 'c_seq',
      shows: '同一份資料把「比例」和「數量」分開看，結論完全不同。CD8 細胞佔的百分比在三個反應組之間沒有顯著差別（p 等於零點五九和零點一四），CD4 的百分比也沒有（零點三零和零點一五）。有關係的是帶 CD27 的 CD8 細胞的絕對數量。',
      rules: ['p_pheno'], supports: ['p_some'],
      src: 'B', where: 'Table 2 — Patient and Treatment Characteristics' },

    /* ── 算人這件事的其他證據 ── */
    { sample: 's_seq', assay: 'a_consort', arm: 'c_none',
      shows: '那個中心把篩選的每一關都寫出來了。首先，病人必須有一個切得下來的病灶——他們估計大約只有八成五的病人符合。切下來之後，能養到至少五百萬顆活細胞的，依處理方式不同是七成五到八成五。而真的驗出有專一抗腫瘤活性的細胞，只在所有被切除的病人裡佔六成七。',
      rules: ['s_drop'], supports: ['s_itt'],
      src: 'B', where: 'Results — It should be emphasized that the patients in this trial were a select group' },

    { sample: 's_rand2', assay: 'a_consort', arm: 'c_random',
      shows: '那個隨機試驗的流程圖：試驗期間一共有兩百零三位病人為各種計畫接受了黑色素瘤切除；指定給這個試驗的八十二次切除裡，七十二位（八成八）真的被隨機分配。沒進去的人分別是：三位細胞沒有長出來、一位對先前治療出現延遲反應、兩位術後撤回同意、四位病情急速惡化。另外有二十九位原本不是為這個試驗切的，後來惡化時才收進來隨機分配。最後一百零一位被隨機分配的人全部納入反應與存活分析，包括兩位因為病情惡化而中止治療的人。',
      rules: ['s_pp'], supports: ['s_itt'],
      src: 'C', where: 'Results — Patient Characteristics and Treatment' },

    { sample: 's_seq', assay: 'a_os', arm: 'c_seq',
      shows: '那三個依序做的試驗，追蹤時間本來就不一樣長：只做化療那一組的潛在追蹤中位數是八十九點八個月，加兩戈雷的是五十八點五個月，加十二戈雷的是四十一點五個月（全體六十二點零個月，範圍三十五點一到一百一十八點六）。最後那一組被看的時間不到第一組的一半。',
      rules: ['s_same'], supports: ['s_itt'],
      src: 'B', where: 'Clinical Trial Design — Data in this report are updated as of August 1, 2010' },

    { sample: 's_multi', assay: 'a_consort', arm: 'c_none',
      shows: '多中心那個試驗：七十八位病人接受了腫瘤切除，最後六十六位構成分析族群。細胞在九成六的病人身上做得出來。沒進分析的十二位裡，三位沒有拿到細胞或拿到的量不足，九位因為其他原因沒有接受治療——總計一成二的收案病人沒有被治療。另外計畫的樣本數是六十位，實際變成六十六位，論文寫的理由是「收案太快」。',
      rules: ['s_drop'], supports: ['s_itt'],
      src: 'D', where: 'Results — Patients and Treatment / Statistical Analysis' },

    { sample: 's_multi', assay: 'a_ae', arm: 'c_none',
      shows: '多中心那個試驗的第三、四級事件：血小板低下八成二、貧血五成六、發燒性白血球低下五成五、嗜中性白血球低下三成九、低血磷三成五、白血球低下三成五、淋巴球低下三成二——和前置化療加介白素-2 的已知毒性一致。這些事件的發生率隨時間迅速下降，六個月之後沒有再出現和細胞產品相關的嚴重事件，先前免疫治療的副作用也沒有復發。',
      rules: ['t_mild'], supports: ['t_all'],
      src: 'D', where: 'Results — Safety' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_seq', assay: 'a_logistics', arm: 'c_resp',
      shows: '有反應的病人打的介白素-2 劑數比沒有反應的人少（七點二對八點八，p 等於零點零零三）。作者在同一句話裡給了解釋：有反應的人體內轉移進去的細胞活性高，副作用也大，所以劑量被迫減少。',
      rules: [], supports: [],
      why: '這一張最危險：照字面讀會得到「少打一點比較好」，而因果方向是反的——是有效才打得少，不是打得少才有效。作者自己把解釋寫在旁邊了。',
      src: 'B', where: 'Results — patients experiencing an objective response received fewer IL-2 doses than non-responders' },

    { sample: 's_seq', assay: 'a_response', arm: 'c_resp',
      shows: '九十三人裡二十位（兩成二）完全緩解，其中十九位持續超過三年（三十七到八十二個月）。更有意思的是：十位原本只是部分緩解的病人，後來在沒有任何進一步治療的情況下轉成持續的完全緩解。三年與五年存活率：完全緩解者百分之百與九成三，部分緩解者三成一與兩成一，沒有反應者百分之七與百分之五。',
      rules: [], supports: [],
      why: '它改變了「某一個時間點的反應」代表什麼意思——有人會自己慢慢變好。這很重要，可是它不分開這個房間的任何兩種講法。',
      src: 'B', where: 'Results — Ten of the partial responders have now converted to complete durable regressions' },

    { sample: 's_seq', assay: 'a_subset', arm: 'c_resp',
      shows: '同一批人身上，這些都沒有和反應相關：性別、年齡、組織相容性抗原型別、轉移分期、乳酸脫氫酶、打進去的細胞總數，以及腫瘤帶不帶兩個常見的驅動突變。而作者在統計方法那一段先寫了一句很少見的話：由於每一組比較一開始就探索了十二個參數，p 值小於零點零一才算可能有意義，零點零一到零點零五之間只能算強烈趨勢。',
      rules: [], supports: [],
      why: '這一張決定你該用多重的力氣去信前面那幾個 p 值，而那是一件該在看結果之前就讀的事。可是它本身不排除任何一個對手。',
      src: 'B', where: 'Statistical Analysis — In view of the number of parameters initially explored' },

    { sample: 's_seq', assay: 'a_os', arm: 'c_resp',
      shows: '九十三人的五年存活率是兩成九，而且不論先前接受過什麼治療都差不多——唯一可能的例外是十一位先前用過抗 CTLA-4 之後惡化的病人，他們的五年存活率是四成四。那十一位裡有五位完全緩解、兩位部分緩解。',
      rules: [], supports: [],
      why: '十一個人，而且作者自己用的詞是「可能的例外」。這個數字值得追，不是可以拿來填說明單的結果。',
      src: 'B', where: 'Results — The five year survival of 29% for all 93 patients was similar regardless of prior treatment' },

    { sample: 's_rand2', assay: 'a_os', arm: 'c_resp',
      shows: '那個隨機試驗追了惡化之後的治療：十六位病人後來至少接受過一次含抗 PD-1 的治療，而他們的中位存活不論有沒有反應都比接受局部治療或其他全身治療的人長（p 分別是零點零一三和零點零二九，未校正）。作者自己接著寫：這可能只是反映了他們的體能狀態比較好。',
      rules: [], supports: [],
      why: '這一張是這個房間的問題在終點線之後又出現一次：誰拿到下一個治療，本來就不是隨機決定的。認出這件事很重要，可是它不分開你要分的任何兩種講法。',
      src: 'C', where: 'Results — Sixteen patients (10 in the NMA arm) pursued at least one treatment that contained an anti–PD-1 agent' },

    { sample: 's_rand2', assay: 'a_count', arm: 'c_fresh',
      shows: '有十五位病人直接進入治療、沒有先把細胞冷凍起來。這樣並沒有帶來任何優勢：十五位裡七位有反應（四成七），對照先冷凍的八十四位裡四十七位（五成六），p 等於零點五八。',
      rules: [], supports: [],
      why: '一個很實際的後勤問題被回答了，而那不是你的問題。',
      src: 'C', where: 'Results — For 15 patients, we moved directly to treatment phase without cryopreservation' },

    { sample: 's_rand2', assay: 'a_count', arm: 'c_source',
      shows: '細胞從哪裡取也沒有差別：皮下病灶三十一位、淋巴結三十三位、內臟三十五位，三種來源都做得出持續的完全緩解（p 等於零點四七和零點三一）。',
      rules: [], supports: [],
      why: '同樣是後勤問題。知道「哪裡取都行」會讓這個療法更可行，但它不回答這個房間的五個問題。',
      src: 'C', where: 'Results — Furthermore, there were no differences when evaluating the characteristics of the source of TIL' },

    { sample: 's_rand2', assay: 'a_pfs', arm: 'c_random',
      shows: '惡化的樣子兩組一樣：另外惡化的六十六位病人裡，每一組各有十九位長出新的轉移部位，各有十四位是在原有的病灶上惡化。',
      rules: [], supports: [],
      why: '兩組的樣子完全一樣，所以這一張不分開任何東西。一個真正的陰性結果，而且是個乾淨的陰性結果。',
      src: 'C', where: 'Results — There were no differences in the pattern of progression' },

    { sample: 's_rand2', assay: 'a_homeo', arm: 'c_random',
      shows: '加重前置處理的理由本來就來自動物實驗：清除淋巴球會讓兩個恆定細胞激素上升，而小鼠身上的抗腫瘤效果和清除的程度成正比。這個試驗量了——兩組在輸注前的濃度相近，只有其中一個在加照射那一組有上升的趨勢，沒有達到顯著。而輸注前這兩個細胞激素的濃度和反應都沒有相關（p 從零點零七到零點九八）。',
      rules: [], supports: [],
      why: '整個「加重會更好」的想法所依賴的那個機制被量了，而它沒有隨著加重而改變。這一張很美，可是它不排除任何一個對手——真正擋掉那個講法的是隨機分配的結果。',
      src: 'C', where: 'Results — Lymphodepletion is known to increase serum levels of the homeostatic cytokines' },

    { sample: 's_multi', assay: 'a_response', arm: 'c_none',
      shows: '多中心那個試驗：客觀反應率三成六（信賴區間兩成五到四成九），疾病控制率八成（六成九到八成九），兩位完全反應、二十二位部分反應。追蹤中位十八點七個月時反應持續時間的中位數還沒有到達，一年仍維持反應的比例是六成九。總存活中位十七點四個月。反應和年齡、先前是否用過抗 CTLA-4、驅動突變狀態、免疫檢查點配體表現、體能狀態、腫瘤負擔、有沒有肝或腦病灶、先前抗 PD-1 的時間點，全部都沒有關係。',
      rules: [], supports: [],
      why: '這是一個單組試驗的數字，旁邊沒有對照組；而反應是由各中心的主持醫師自己判定的（先前一次分析顯示和獨立判讀的一致率是八成九點四）。這些數字很有用，但它們不分開這個房間的任何兩種講法。',
      src: 'D', where: 'Results — Efficacy' },

    { sample: 's_multi', assay: 'a_ae', arm: 'c_cause',
      shows: '多中心那個試驗有兩位病人死於治療期間的不良事件：一位是腹腔內腫瘤出血，被記為「可能與細胞治療相關」；另一位是急性呼吸衰竭，由主持醫師判定為「與細胞治療無關」。',
      rules: [], supports: [],
      why: '兩個判定都是由主持醫師自己下的，而「可能相關」不是一個可以填進說明單的答案。再加上這是單組試驗，沒有對照組可以比——所以這一張連歸因這件事都定不下來。',
      src: 'D', where: 'Results — Fatal TEAEs occurred in two patients' },

    { sample: 's_rand2', assay: 'a_ae', arm: 'c_random',
      shows: '那個隨機試驗的第三、四級事件，兩組的方向並不一致：發燒性白血球低下在加重那一組較多（三十六對二十五），可是菌血症反而在沒加重那一組較多（十三對五）。進加護病房十二對四，插管兩位對零位。另外有三位病人在治療超過十二個月之後死亡，都不歸因於治療或黑色素瘤惡化。',
      rules: [], supports: [],
      why: '同一張安全性表格裡兩個指標指向相反的方向——這正是這個房間第三行要處理的事，可是這張表來自另一個試驗的另一個問題，撐不起主線那三行裡的任何一行。',
      src: 'C', where: 'Table 3 — Treatment-Related Toxicities and Clinical Course' },

    { sample: 's_rand2', assay: 'a_subset', arm: 'c_resp',
      shows: '那個隨機試驗把兩組合起來找和反應有關的因素，報了幾個：帶某一型組織相容性抗原的病人完全緩解率較高（四十三位中十五位，三成五，對五十八位中九位，一成六，p 等於零點零三）、年齡（p 等於零點零二四）、乳酸脫氫酶（零點零四）和嗜中性對淋巴球比值（零點零零四）。論文在表下註明：所有 p 值都未校正。而乳酸脫氫酶和那個比值雖然中位數有差，範圍重疊得很厲害。',
      rules: [], supports: [],
      why: '一張二十幾個比較的表格，p 值沒有校正，而作者自己指出範圍重疊。這些是值得追的線索，不是可以寫進說明單的結論。',
      src: 'C', where: 'Characteristics of Response — All P values are uncorrected' }
  ],

  items: [
    { id: 'wall', name: '完賽照片牆', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '歷屆完賽', rows: [['二十年', '一面牆'], ['掛上去的', '都跑完了'], ['沒跑完的', '——']] },
      look: '一整面牆的完賽照，每張都在笑。何明森說他掛了二十年，從來沒人問過沒跑完的人去哪了。「他們也報了名啊。」',
      opens: { samples: ['s_random'], assays: ['a_count'] } },

    { id: 'entry', name: '歷年報名名冊', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '報名與完賽', rows: [['報名', '168'], ['起跑', '162'], ['上牆', '只有完賽']] },
      look: '報名人數比完賽人數多。中間那幾個人，名冊上只有一行退賽註記，沒有寫為什麼。何明森用紅筆在旁邊補了幾句：腳抽筋、心跳太快、前一天發燒。',
      opens: { samples: ['s_til', 's_ipi'], assays: ['a_logistics'] } },

    { id: 'board', name: '賽事成績板', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'curve', title: '完賽時間分布', pts: [[0, 1], [1, 0.82], [2, 0.63], [3, 0.52], [4, 0.46]], open: true, xlab: '小時' },
      look: '成績板上只有兩個數字：最快和中位。何明森說，有一年中位進步了二十分鐘，後來才發現那年天氣太熱，慢的人根本沒上場。',
      opens: { samples: ['s_follow'], assays: ['a_pfs', 'a_os', 'a_response'] } },

    { id: 'form', name: '退賽與送醫紀錄', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'rows', title: '賽事醫療', rows: [['送醫', '有'], ['嚴重', '另一欄'], ['判定', '誰寫的']] },
      look: '醫療組的紀錄分兩欄：一欄寫狀況多嚴重，一欄寫有沒有被判定為「嚴重事件」。何明森說這兩欄常常對不起來，他一直想問為什麼。',
      opens: { assays: ['a_ae', 'a_neutro'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'forest', rows: [['無惡化存活', 0.50, 0.35, 0.72], ['總存活', 0.83, 0.54, 1.27]] },
      look: '螢幕上停著一張森林圖，每一條線都帶著一段區間。鍵盤旁邊壓著一張空白申請單：資料、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_make', 's_qol'], assays: ['a_qol'] } },

    { id: 'threeyears', name: '三屆賽事的成績合訂本', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '一次比一次嚴格', rows: [['第一屆', '完賽一成二'], ['第二屆', '兩成'], ['第三屆', '四成'] ] },
      look: '三本成績冊訂在一起，一屆比一屆的門檻嚴。何明森翻著說：「看起來是越嚴越好，對不對？可是這三屆根本不是同一批人報名的。」',
      opens: { samples: ['s_seq', 's_rand2'],
               assays: ['a_consort', 'a_tma', 'a_homeo'],
               arms: ['c_seq', 'c_random'] } },

    { id: 'coldbox', name: '留下來的一排冷凍管', at: [2.6, -2.6], is: 'cloth',
      art: { kind: 'forest', rows: [['端粒長度', 6.7, 6.4, 5.1], ['CD8 數量', 2.0, 1.5, 0.8], ['一個月存留', 30.2, 28.0, 10.5]] },
      look: '每一位病人打之前都留了一管細胞，冷凍著。柯雅文說：「打進去的東西還留著一份，所以『打之前看得出來嗎』這個問題，事後還回答得了。」',
      opens: { samples: ['s_bag', 's_tumor2'],
               assays: ['a_telo', 'a_subset', 'a_recog', 'a_clono'],
               arms: ['c_resp'] } },

    { id: 'logbook', name: '集中製造的交寄簿', at: [-2.6, -2.6], is: 'card',
      art: { kind: 'funnel', steps: [['切除', 78], ['做出細胞', 75], ['真的打進去', 66]], mid: [['沒被治療的', '一成二']], hidden: false },
      look: '二十六個中心把切下來的腫瘤寄到同一個工廠，簿子上每一列都是一位病人。最後一欄常常是空的：有人等不到細胞做好。',
      opens: { samples: ['s_multi'], arms: ['c_fresh', 'c_source'] } }
  ],

  cast: [
    { id: 'client', name: '何明森', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '我管了二十年紀錄。現在輪到我自己要選，我才發現我從來沒問過那面牆漏了誰。',
        mid: '你慢慢查。我只要你告訴我，那個數字算的是哪一群人。',
        done: '懂了。我回去要把退賽那一欄也補上。'
      },
      asks: [
        { id: 'q_wall', cost: 0, q: '那面牆上為什麼只有完賽的人？',
          a: '因為照片是終點拍的。沒跑到終點的人，相機拍不到他們。' },
        { id: 'q_weather', cost: 0, q: '您說那年中位進步二十分鐘？',
          a: '太熱，慢的人乾脆不上場。那年成績好看得不得了，其實是人不見了。' },
        { id: 'q_two', cost: 1, q: '醫療組那兩欄為什麼對不起來？', needs: 'form',
          a: '一欄是現場判的輕重，一欄是事後照規定填的分類。同一件事，兩個欄位會寫出不同的話。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：從哪一刻算人、好在哪裡、代價多大。先想清楚你這一張要分開的是哪兩種講法。',
        mid: '中位數看起來有差，不一定真的有差。你要去看那一段區間。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_itt', cost: 1, q: '算人要從哪一刻開始？',
          a: '抽籤那一刻。抽完才掉的人，常常是因為病重或做不出來——那不是隨機掉的。',
          opens: { samples: ['s_random'], assays: ['a_count'] } },
        { id: 'q_ci', cost: 1, q: '兩個中位數差了快七個月，這樣夠嗎？',
          a: '不夠。你要看風險比旁邊那一段區間有沒有跨過 1。跨過去，就代表這份資料分不出方向。',
          opens: { assays: ['a_os', 'a_pfs'] } },
        { id: 'q_grade', cost: 1, q: '「第三級以上」和「嚴重」是同一件事嗎？',
          a: '不是。兩個欄位用不同規則填，在這個試驗裡它們的方向還相反。你自己兩邊都查一次。',
          opens: { assays: ['a_ae'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '柯雅文', role: '試驗資料管理師', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一組的中位數自己站著，證明不了任何事。' },
        { id: 'q_pp', cost: 1, q: '符合計畫分析是怎麼組成的？',
          a: '把沒接受到治療、或太早就惡化的人排除掉。排除的理由寫在計畫書裡——你要先看那一段，再看它的結果。',
          opens: { samples: ['s_follow'] } },
        { id: 'q_qol', cost: 1, q: '生活品質的資料能用來撐療效嗎？',
          a: '不能。那是另一個問題的答案。你可以引用它，但不要拿它來回答腫瘤有沒有被控制住。',
          opens: { samples: ['s_qol'], assays: ['a_qol'] } }
      ] }
  ],

  board: {
    title: '給何明森的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'select', family: 'select', label: '成功率要從哪一刻算人',
        options: [
          { id: 'A', text: '從抽籤那一刻算，因為走不到治療的人不是隨機掉的' },
          { id: 'B', text: '只算真的接受到治療的人才公平' },
          { id: 'C', text: '兩種算法算的是同一群人' },
          { id: 'D', text: '掉的人太少，忽略就好' }
        ] },
      { id: 'compare', family: 'compare', label: '好在哪裡',
        options: [
          { id: 'A', text: '腫瘤控制得比較久，有反應的人也多了一倍以上' },
          { id: 'B', text: '活得比較久' },
          { id: 'C', text: '其實沒有差別' },
          { id: 'D', text: '好處主要在生活品質，腫瘤沒差' }
        ] },
      { id: 'cost', family: 'cost', label: '代價',
        options: [
          { id: 'A', text: '每個人都會出現重度事件，主要來自前置化療' },
          { id: 'B', text: '副作用比對照組輕' },
          { id: 'C', text: '被判為「嚴重」的事件也比對照組多' },
          { id: 'D', text: '這個療法直接造成了死亡' }
        ] },
      { id: 'harder', family: 'harder', label: '把前置處理加重',
        options: [
          { id: 'A', text: '不會更好：依序做的試驗看起來越重越好，可是真的抽籤分配之後兩組的完全緩解率一樣，存活曲線疊在一起——而加重那一組多出一個另一組沒有的晚發併發症' },
          { id: 'B', text: '會更好，依序做的試驗已經顯示完全緩解率一路升上去' },
          { id: 'C', text: '不會更好，而且副作用也沒有多' },
          { id: 'D', text: '那些試驗真正的差別是打進去的細胞數，不是前置處理' }
        ] },
      { id: 'predict', family: 'predict', label: '打之前看得出來嗎',
        options: [
          { id: 'A', text: '有一部分，關鍵是「某一個 CD8 亞群有多少顆」——不是比例，也不是細胞總數。三個世代都看到。而培養皿裡認不認得自己的腫瘤，完全預測不了' },
          { id: 'B', text: '看細胞在培養皿裡認不認得病人自己的腫瘤最準' },
          { id: 'C', text: '打之前什麼都看不出來' },
          { id: 'D', text: '看產品裡各種細胞亞群的比例就夠了' }
        ] }
    ],
    reply: {
      select: '從報名那一刻算。那我那面牆，確實少掛了幾個人。',
      compare: '所以是跑得比較遠，不是一定活得比較久。這兩句話我以前會混在一起講。',
      cost: '每個人都會重病一場，但那一場是算得出來、也守得住的。這我可以決定。',
      harder: '所以那三屆一屆比一屆好看，是因為人換了，不是因為門檻變嚴。後來真的抽籤抽出來，一樣。這個我懂——我那年的中位數就是這樣來的。',
      predict: '數量有關，比例沒關——這兩個我以前會當成同一件事。而培養皿裡看得出來的，進了身體反而不算。'
    }
  },

  papers: [
    { key: 'A', short: 'Rohaan 2022', role: '主線：唯一拿這個療法和既有藥物隨機比的第三期試驗——分母、療效、代價',
      authors: 'Rohaan MW, Borch TH, van den Berg JH, et al.',
      title: 'Tumor-Infiltrating Lymphocyte Therapy or Ipilimumab in Advanced Melanoma',
      journal: 'N Engl J Med', year: 2022, vol: '387', pages: '2113-2125', pmid: '36477031' },
    { key: 'B', short: 'Rosenberg 2011', role: '三個依序做的早期試驗：篩選層層遞減、三個預測因子、以及看起來越重越好的那個趨勢',
      authors: 'Rosenberg SA, Yang JC, Sherry RM, et al.',
      title: 'Durable complete responses in heavily pretreated patients with metastatic melanoma using T-cell transfer immunotherapy',
      journal: 'Clin Cancer Res', year: 2011, vol: '17', pages: '4550-4557', pmid: '21498393' },
    { key: 'C', short: 'Goff 2016', role: '把那個趨勢真的拿去隨機分配：完全緩解率一樣，而加重的那一組多出一個晚發併發症',
      authors: 'Goff SL, Dudley ME, Citrin DE, et al.',
      title: 'Randomized, Prospective Evaluation Comparing Intensity of Lymphodepletion Before Adoptive Transfer of Tumor-Infiltrating Lymphocytes for Patients With Metastatic Melanoma',
      journal: 'J Clin Oncol', year: 2016, vol: '34', pages: '2389-2397', pmid: '27217459' },
    { key: 'D', short: 'Sarnaik 2021', role: '多中心集中製造的登記試驗：產品的表型指標一個都預測不了反應',
      authors: 'Sarnaik AA, Hamid O, Khushalani NI, et al.',
      title: 'Lifileucel, a Tumor-Infiltrating Lymphocyte Therapy, in Metastatic Melanoma',
      journal: 'J Clin Oncol', year: 2021, vol: '39', pages: '2656-2666', pmid: '33979178' },
    { key: 'E', short: 'Krishna 2020', role: '把那個領域自己的矛盾解開：認得腫瘤的細胞多半是終末分化的，可是有反應的人身上另外留著一小群沒分化的',
      authors: 'Krishna S, Lowery FJ, Copeland A, et al.',
      title: 'Stem-like CD8 T cells mediate response of adoptive cell immunotherapy against human cancer',
      journal: 'Science', year: 2020, vol: '370', pages: '1328-1334', pmid: '33303615' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文裡最值得學生看見的是第二篇和第三篇的關係：同一個中心先做了三個依序進行的試驗，完全緩解率隨著前置處理加重從一成二升到兩成、再升到四成，而作者自己在那一段就寫下「這三組是先後收進來的，彼此比較要很小心」。五年後他們把同一個問題拿去隨機分配，兩組的完全緩解率一模一樣都是兩成四——而加重的那一組多出一個另一組完全沒有的晚發併發症。這就是這面照片牆的事：先後掛上去的照片，拍的不是同一批人。何明森和那面牆是為教學而寫。'
};
