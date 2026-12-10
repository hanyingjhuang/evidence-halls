/* M01　總機室自己接通的線
   老總機說，拔掉一條線，有時候另一條會自己響起來。那不是故障，那是設計。

   科學依據：Prahallad A 等人，大腸癌對 BRAF(V600E) 抑制沒有反應，原因是 EGFR 被
   回饋活化（Nature 2012;483:100-103，PMID 22281684）。全文已讀。每一個帶數字的
   結果都註明論文的哪一段。總機室和總機是為教學而寫。

   這一關的一課是「回饋」。同一個突變，黑色素瘤對那個藥反應很好，大腸癌幾乎沒反應。
   直覺的答案是劑量不夠或細胞把藥排掉了——可是藥確實打中了標的，下游的訊號都關掉了。
   真正的原因是：關掉那個標的，細胞上另一個受器會自己打開。

   第二課藏在第三個問題裡。論文把回饋追到 MEK，再追到一個磷酸酶，然後自己寫明
   「還不清楚」。學生要學會在「追到這裡」和「已經查清楚」之間選對的那一個。 */

export default {
  id: 'm01', hall: 1, door: 0,
  title: '總機室自己接通的線',
  subtitle: '拔掉一條線，為什麼另一條會自己響？',
  client: {
    name: '龔秀枝', is: '電信局退休的總機，女兒在腫瘤科當藥師',
    asks: '我做了二十八年總機。拔掉一條線，有時候另一條會自己響——那是備援，不是故障。我女兒說有種藥在一種癌症上很有效、在另一種上幾乎沒用，我想知道那裡有沒有一條備援線。'
  },
  room: { shell: 'study', light: 'evening', dress: 'archive' },
  budget: { credits: 64, label: '試劑、病理與臨床資料額度', topup: 10 },

  hypotheses: {
    w_back:    { family: 'why',  text: '擋掉 BRAF 之後 EGFR 會被回饋活化；大腸癌細胞的 EGFR 多、黑色素瘤少，所以只有大腸癌繞得過去' },
    w_dose:    { family: 'why',  text: '藥量不夠，加大劑量就會有效' },
    w_notmut:  { family: 'why',  text: '大腸癌帶的其實不是同一個突變' },
    w_pump:    { family: 'why',  text: '大腸癌細胞把藥排出去了，藥根本沒進到細胞裡' },

    t_combo:   { family: 'plan', text: '兩個一起擋才有效：各自單用都沒反應，合用才出現強烈協同，而且會誘發細胞凋亡' },
    t_egfr:    { family: 'plan', text: '單用 EGFR 抑制劑就夠了' },
    t_braf:    { family: 'plan', text: '單用 BRAF 抑制劑，時間拉長一點就會有效' },
    t_stop:    { family: 'plan', text: '合用只是把生長壓住，並沒有殺死細胞' },

    h_mek:     { family: 'how',  text: '回饋經過 BRAF 下游的 MEK 傳遞，而且要有細胞外的生長因子才發生；最後一步追到一個磷酸酶，論文寫明還不清楚' },
    h_direct:  { family: 'how',  text: 'BRAF 直接作用在 EGFR 上' },
    h_noligand:{ family: 'how',  text: '這個回饋不需要細胞外的生長因子，是細胞自己關起門來做的' },
    h_settled: { family: 'how',  text: '這條路已經完全釐清了' },

    a_new:    { family: 'after', text: '是治療壓力下新長出來的：抗藥變異幾乎只出現在合併治療組，對照組幾乎沒有；而且多半是次株、好幾條同時冒出來。原本那個標的突變本身並沒有消失' },
    a_target: { family: 'after', text: '原本那個標的突變消失了，藥才失效' },
    a_pre:    { family: 'after', text: '抗藥的細胞本來就在，治療只是把它們篩出來，和治療本身無關' },
    a_one:    { family: 'after', text: '抗藥只有單一一條路，擋掉那一條就解決了' }
  },
  families: {
    why:  { truth: 'w_back',  ask: '同一個突變，為什麼一種癌症有效、另一種幾乎沒反應？' },
    plan: { truth: 't_combo', ask: '那要怎麼擋？' },
    how:  { truth: 'h_mek',   ask: '這個回饋是經過哪裡傳的？' },
    after:{ truth: 'a_new',   ask: '合併療法用下去之後，抗藥是怎麼來的？' }
  },

  samples: [
    { id: 's_crc', name: '大腸癌細胞株', what: 'cells', cost: 2,
      note: '帶同一個 BRAF 突變的三株：WiDr、VACO432、KM20。' },
    { id: 's_mel', name: '黑色素瘤細胞株', what: 'cells', cost: 2,
      note: '帶同一個突變的 A375 和 SK-MEL-28。' },
    { id: 's_panel', name: '一整排帶同一個突變的細胞株', what: 'cells', cost: 3,
      note: '黑色素瘤、大腸癌、甲狀腺癌各幾株，全都帶同一個突變。' },
    { id: 's_lib', name: '激酶基因沉默載體庫', what: 'cells', cost: 3,
      note: '涵蓋人類全部 518 個激酶，另加 17 個相關基因。' },
    { id: 's_ectopic', name: '硬裝上受器的黑色素瘤細胞', what: 'cells', cost: 3,
      note: '把 EGFR 用載體裝進本來幾乎沒有的黑色素瘤細胞裡。' },
    { id: 's_mekdd', name: '帶活化型 MEK 的細胞', what: 'cells', cost: 3,
      note: '讓 MEK 一直開著，看回饋還發不發生。' },
    { id: 's_human', name: '人的腫瘤組織切片', what: 'banked', cost: 3,
      note: '帶同一個突變的大腸癌和黑色素瘤各一批，可以染受器。' },
    { id: 's_mono', name: '單用那個藥的第二期試驗紀錄', what: 'records', cost: 3,
      note: '二十一位帶同一個突變的大腸癌病人，附藥物動力學和配對的分子分析。' },
    { id: 's_trial', name: '第三期隨機試驗的紀錄', what: 'records', cost: 4,
      note: '三組隨機分配，附治療前與結束時配對的血中腫瘤 DNA。' },
    { id: 's_pdx', name: '從有反應的病人腫瘤種出來的小鼠', what: 'cells', cost: 4,
      note: '這一位病人的腫瘤縮過，所以這個模型可以養到抗藥再長起來。' },
    { id: 's_melpt', name: '黑色素瘤那一邊的第三期試驗紀錄', what: 'records', cost: 3,
      note: '同一個突變、同一個藥、同樣的劑量，換成另一種癌症的病人。' },
    { id: 's_serum', name: '去掉生長因子的培養', what: 'cells', cost: 2,
      note: '血清裡的生長因子抽掉，其他條件不動。' },
    { id: 's_mice', name: '帶人類腫瘤的小鼠', what: 'cells', cost: 4,
      note: '免疫缺陷小鼠，皮下長出大腸癌腫瘤，每組六隻。' }
  ],

  assays: [
    { id: 'a_short', name: '短期生長抑制測定', needs: ['cells'], cost: 2,
      note: '藥濃度一路拉上去，72 小時後看存活率。', blank: '這個方法要細胞。' },
    { id: 'a_colony', name: '長期群落形成測定', needs: ['cells'], cost: 3,
      note: '養兩三個星期，看還長不長得出群落。', blank: '這個方法要細胞。' },
    { id: 'a_blot', name: '磷酸化蛋白西方墨點', needs: ['cells'], cost: 3,
      note: '哪一個環節被關掉、哪一個反而被打開。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_screen', name: '基因沉默篩選加深度定序', needs: ['cells'], cost: 5,
      note: '一次篩掉幾百個基因，看少了哪一個會讓藥變有效。', blank: '這個方法要載體庫。' },
    { id: 'a_parp', name: '細胞凋亡指標偵測', needs: ['cells'], cost: 2,
      note: '看凋亡的指標蛋白有沒有被切開。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_xeno', name: '小鼠腫瘤體積追蹤', needs: ['cells'], cost: 4,
      note: '每週量兩次，算腫瘤體積。', blank: '這個方法要帶腫瘤的動物。' },
    { id: 'a_ihc', name: '受器磷酸化免疫染色', needs: ['banked'], cost: 3,
      note: '在人的腫瘤切片上染那個受器被活化了多少。', blank: '這個方法要組織切片。' },
    { id: 'a_seq', name: '腫瘤突變定序', needs: ['banked'], cost: 3,
      note: '把各種腫瘤的那一段基因定序，看帶的是不是同一個變化。', blank: '這個方法要組織切片。' },
    { id: 'a_resp', name: '腫瘤反應與存活評估', needs: ['records'], cost: 3,
      note: '算反應率、無惡化存活和整體存活。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_pk', name: '藥物動力學比對', needs: ['records'], cost: 3,
      note: '量血中藥物濃度，和另一種癌症同期收的病人比。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_ctdna', name: '血中腫瘤 DNA 定序', needs: ['records'], cost: 4,
      note: '治療前後各定一次，看哪些變異是新冒出來的。', blank: '這個方法要配對的臨床檢體。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_vs', name: '大腸癌對黑色素瘤的病人', note: '兩種癌症的病人並排比，這是整個案子的起點。' },
    { id: 'c_arm', name: '依治療組別分開', note: '合併治療的兩組和對照組各算一次。' },
    { id: 'c_eot', name: '治療前對結束時配對', note: '同一個病人，開始和結束各抽一次血。' },
    { id: 'c_time', name: '零到四十八小時逐時取樣', note: '給藥之後每隔幾小時抽一次，看訊號什麼時候回來。' },
    { id: 'c_tissue', name: '依組織來源分開', note: '黑色素瘤、大腸癌、甲狀腺癌各自看。' },
    { id: 'c_mono', name: '單用對合用', note: '各自單獨給，再給合併的那一組。' },
    { id: 'c_target', name: '換成下游的抑制劑', note: '不擋 BRAF，改擋它下游的 MEK。' },
    { id: 'c_level', name: '依受器表現量分開', note: '受器多的和受器少的分成兩群。' },
    { id: 'c_serum', name: '有生長因子對沒有', note: '血清抽掉，其他不動。' }
  ],

  runs: [
    /* ── 為什麼一種有效、一種沒反應 ── */
    { sample: 's_crc', assay: 'a_blot', arm: 'c_mono',
      shows: '三株大腸癌細胞給了 BRAF 抑制劑之後，EGFR 的 Y1068 磷酸化明顯上升，也就是受器被打開了。同一批細胞裡，藥確實打中了標的：下游的 p-MEK 和 p-ERK 都被壓下去。但平行那一條路的 p-AKT 反而被活化。加上 EGFR 抑制劑，上升的那一段就消失，而且合用之後 AKT、MEK、ERK 的抑制比單用完整得多。',
      rules: ['w_dose', 'w_pump'], supports: ['w_back'],
      src: 'A', where: 'Results — 第二段；Figure 2b' },

    { sample: 's_panel', assay: 'a_blot', arm: 'c_tissue',
      shows: '一整排全都帶同一個突變的細胞株量受器表現量：黑色素瘤的 EGFR 很低；十株大腸癌裡有八株高得多，但其中兩株（COLO-741 和 OXCO-1）低到和黑色素瘤一樣；三株甲狀腺癌都有相當的表現量。',
      rules: ['w_notmut'], supports: ['w_back'],
      src: 'A', where: 'Results — 第四段；Figure 3a' },

    { sample: 's_panel', assay: 'a_short', arm: 'c_level',
      shows: '把那兩株受器很低的大腸癌細胞拿來試同樣的藥、同樣的濃度範圍：它們幾乎和黑色素瘤 A375 一樣敏感，短期和長期測定都是。受器高的甲狀腺癌細胞則要合用才有反應。',
      rules: ['w_dose', 'w_pump'], supports: ['w_back'],
      src: 'A', where: 'Results — 第四段；Figure 3b, 3c' },

    { sample: 's_ectopic', assay: 'a_colony', arm: 'c_mono',
      shows: '把受器硬裝進本來幾乎沒有的黑色素瘤細胞裡：它們對 BRAF 抑制劑變成抗藥的。不過合用 EGFR 抑制劑之後，照樣有反應。',
      rules: ['w_notmut'], supports: ['w_back'],
      src: 'A', where: 'Results — 第四段；Figure 3d, 3e' },

    /* ── 怎麼擋 ── */
    { sample: 's_crc', assay: 'a_colony', arm: 'c_mono',
      shows: '三株大腸癌細胞，單用 BRAF 抑制劑、單用抗體藥、或單用小分子 EGFR 抑制劑，都沒有明顯反應。把 BRAF 抑制劑和任一種 EGFR 抑制劑合用，十八天後看到強烈的協同。',
      rules: ['t_egfr', 't_braf'], supports: ['t_combo'],
      src: 'A', where: 'Results — 第三段；Figure 2a' },

    { sample: 's_crc', assay: 'a_parp', arm: 'c_mono',
      shows: '凋亡指標：兩株大腸癌細胞裡，BRAF 抑制劑單用或 EGFR 抑制劑單用，都沒有造成指標蛋白被切開。兩個藥合用則出現明顯的切開，代表細胞凋亡被誘發了。',
      rules: ['t_stop'], supports: ['t_combo'],
      src: 'A', where: 'Results — 第六段；Figure 4a, 4b' },

    { sample: 's_mice', assay: 'a_xeno', arm: 'c_mono',
      shows: '小鼠身上的人類大腸癌腫瘤長到 200 到 250 立方毫米才隨機分組，每組六隻。單用 BRAF 抑制劑或單用抗體藥，只有輕微的生長抑制；兩個合用則明顯壓住了兩種腫瘤的生長。',
      rules: ['t_egfr', 't_braf'], supports: ['t_combo'],
      src: 'A', where: 'Results — 第六段；Figure 4c, 4d' },

    /* ── 回饋經過哪裡 ── */
    { sample: 's_crc', assay: 'a_blot', arm: 'c_target',
      shows: '不擋 BRAF，改擋它下游的 MEK：三株細胞的 p-EGFR 上升的幅度和擋 BRAF 一樣。',
      rules: ['h_direct'], supports: ['h_mek'],
      src: 'A', where: 'Results — 第三段；Figure 2c' },

    { sample: 's_mekdd', assay: 'a_blot', arm: 'c_mono',
      shows: '讓 MEK 一直開著（表現活化型 MEK）：BRAF 抑制劑再也打不開 EGFR 了。',
      rules: ['h_direct'], supports: ['h_mek'],
      src: 'A', where: 'Results — 第三段；Figure 2d' },

    { sample: 's_serum', assay: 'a_blot', arm: 'c_serum',
      shows: '把血清裡的生長因子抽掉，其他條件不動：這個回饋活化就不發生了。它要有細胞外的配體。',
      rules: ['h_noligand'], supports: ['h_mek'],
      src: 'A', where: 'Results — 第二段（補充圖 2B）' },

    { sample: 's_crc', assay: 'a_blot', arm: 'c_none',
      shows: '沉默 CDC25C 這個磷酸酶，p-EGFR 就上升；而給了 BRAF 抑制劑，CDC25C 的 T48 磷酸化被壓下去。作者把模型寫到這裡就停：怎麼從 MEK 走到 Y1068 的磷酸化「還不清楚」，而且他們明說不能排除相關的 CDC25A、CDC25B 或其他磷酸酶也有份。',
      rules: ['h_settled'], supports: ['h_mek'],
      src: 'A', where: 'Results — 第三段；Figure 2e, 2f' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_lib', assay: 'a_screen', arm: 'c_mono',
      shows: '把涵蓋 518 個激酶的沉默載體庫打進大腸癌細胞，一組不給藥養 10 天、一組給藥養 18 天，再定序數每一個載體剩多少。庫裡 3388 個載體只有極少數通過門檻（至少被定序到 300 次、且被藥處理耗竭五倍以上），22 個候選裡有三個互不重疊的載體指向同一個基因：EGFR。',
      rules: [], supports: ['w_back'],
      why: '這是整篇論文的起點，它告訴你該往哪裡看——可是「少了它藥就有效」不等於「擋掉 BRAF 會把它打開」。要分開你手上的講法，得去量那個受器的磷酸化。',
      src: 'A', where: 'Results — 第二段；Figure 1c, 1d' },

    { sample: 's_crc', assay: 'a_short', arm: 'c_tissue',
      shows: '大腸癌細胞對 BRAF 抑制劑的敏感度明顯比黑色素瘤差，短期和長期測定都和臨床上看到的一致。',
      rules: [], supports: [],
      why: '這是題目本身，不是答案。它把現象確認了一次，但不分開任何一種解釋。',
      src: 'A', where: 'Results — 第一段；Figure 1a, 1b' },

    { sample: 's_crc', assay: 'a_colony', arm: 'c_none',
      shows: '三株大腸癌細胞在培養皿裡長得出群落。',
      rules: [], supports: [],
      why: '沒有給藥、也沒有對照，一盤長好的細胞說不出任何事。第三欄要填「單用對合用」。' },

    { sample: 's_mel', assay: 'a_blot', arm: 'c_mono',
      shows: '黑色素瘤細胞給了 BRAF 抑制劑：下游訊號被關掉，EGFR 的磷酸化沒有明顯上升。',
      rules: [], supports: ['w_back'],
      why: '這和回饋的模型一致——它們受器本來就少。可是單看沒有回饋的那一邊，你分不出是因為受器少，還是因為組織不同；要分開，得把受器硬裝進去，或者去找受器很低的大腸癌細胞。',
      src: 'A', where: 'Results — 第四段' },

    { sample: 's_lib', assay: 'a_blot', arm: 'c_none',
      shows: '載體庫本身不是細胞裂解液，做不出墨點。',
      rules: [], supports: [],
      why: '載體庫是用來做篩選的。要量磷酸化，得先把它打進細胞、養起來。' },

    { sample: 's_mice', assay: 'a_blot', arm: 'c_none',
      shows: '腫瘤組織取下來可以做墨點，不過這一批動物的檢體是留著量體積用的。',
      rules: [], supports: [],
      why: '動物實驗回答的是「在活體裡有沒有效」。要看訊號怎麼走，培養皿裡乾淨得多。' },

    { sample: 's_ectopic', assay: 'a_parp', arm: 'c_none',
      shows: '這些細胞的凋亡指標驗得出來。',
      rules: [], supports: [],
      why: '不比單用和合用，凋亡指標本身只是一個數字。第三欄要填「單用對合用」。' },

    { sample: 's_serum', assay: 'a_short', arm: 'c_serum',
      shows: '抽掉生長因子之後細胞長得很慢，存活率測定的差異讀不出意義。',
      rules: [], supports: [],
      why: '沒有生長因子，對照組自己就不長了。這個條件適合看訊號，不適合看生長。' },

    { sample: 's_panel', assay: 'a_xeno', arm: 'c_none',
      shows: '一整排細胞株沒有辦法同時種到動物身上。',
      rules: [], supports: [],
      why: '動物實驗一次只做一兩株。要比一整排，就在培養皿裡比。' },

    /* ── 第二組人馬同時做出同一個結論（B） ── */
    { sample: 's_human', assay: 'a_ihc', arm: 'c_vs',
      shows: '在人的腫瘤切片上染那個受器被活化的程度。帶同一個突變的大腸癌，每一片都染得到；和同樣帶那個突變的黑色素瘤並排比，大腸癌顯著高。分級之後，十例大腸癌裡有六成落在高的那一格，十一例黑色素瘤裡只有不到兩成，p 小於 0.05。',
      rules: [], supports: ['w_back'],
      src: 'B', where: 'Results — 最後一段；Figure 4D' },

    { sample: 's_panel', assay: 'a_blot', arm: 'c_vs',
      shows: '把帶同一個 V600 突變的大腸癌株和黑色素瘤株一起上受器磷酸化陣列。黑色素瘤那邊，所有受器的磷酸化都很低，給藥前給藥後都一樣低。大腸癌那邊，EGFR、HER2、MET、IGF1R 的基礎磷酸化都很高。只有 EGFR 在每一株大腸癌裡同時是總量高、磷酸化也高。接著分別去擋：擋 IGF1R 或擋 MET，下游訊號照樣回來；擋 EGFR 才壓得住。',
      rules: ['w_notmut'], supports: ['w_back'],
      src: 'B', where: 'Results — 第四、第五段；Figure 2B, Figure 2C, Figure 3A' },

    { sample: 's_crc', assay: 'a_blot', arm: 'c_time',
      shows: '零到四十八小時逐時取樣。下游訊號先被壓下去，三到六小時就開始回來，二十四小時回到起始值的四分之一到一半。可是那個受器自己的磷酸化，從頭到尾都沒有上升——這一篇量到的是平的，前一篇量到的是上升的，兩篇只在「訊號是由那個受器帶過去的」這一點上一致。同時間，一個回饋抑制蛋白的量隨著訊號回來而下降。作者自己寫明：那個抑制蛋白到底是不是這一步，還需要進一步研究。',
      rules: ['h_direct', 'h_settled'], supports: ['h_mek'],
      src: 'B', where: 'Results — 第六段；Discussion — 第二段；Figure 3C, Figure S9' },

    { sample: 's_mice', assay: 'a_xeno', arm: 'c_level',
      shows: '另一組人馬、另一種受器抑制劑，重做一次動物實驗。兩種藥各自單用，一株只有輕微抑制，另一株完全沒有顯著抑制。合用之後大多數腫瘤縮小，小鼠耐受良好，而且腫瘤裡的下游訊號和增生指標都比單用壓得更低。',
      rules: ['t_egfr', 't_braf'], supports: ['t_combo'],
      src: 'B', where: 'Results — 第九段；Figure 4A, Figure 4B, Figure 4C' },

    /* ── 那個藥單用在病人身上（C） ── */
    { sample: 's_mono', assay: 'a_resp', arm: 'c_none',
      shows: '二十一位帶那個突變的大腸癌病人，單用那個藥。一位確認部分反應，也就是 5%（95% 信賴區間 1% 到 24%），維持二十一週；另外七位最少穩定八週；第一次電腦斷層時有十位腫瘤有些縮小。無惡化存活中位數 2.1 個月，整體存活中位數 7.7 個月。拉長時間並沒有讓反應出現。',
      rules: ['t_braf'], supports: [],
      src: 'C', where: 'Results — Antitumor Activity 那一節；Figure 2' },

    { sample: 's_mono', assay: 'a_pk', arm: 'c_vs',
      shows: '把血中藥物濃度和同期收進來的黑色素瘤病人並排比，沒有統計上的差別：第一劑之後最高濃度 5.5 ± 2.3 μg/mL。劑量、劑量強度、不良反應樣貌也都相當。另外，換成一種不是藥物外排蛋白受質的同類藥，在大腸癌病人身上同樣只有一位有反應。藥進得去，而且進得一樣多。',
      rules: ['w_dose', 'w_pump'], supports: [],
      src: 'C', where: 'Results — Safety 那一節；Discussion — 第一段' },

    { sample: 's_mono', assay: 'a_ctdna', arm: 'c_none',
      shows: '用高靈敏度方法回頭看治療前的檢體：十六例裡有九例（56%）帶得到低比例的 KRAS 或 NRAS 變異，中位數只佔 0.21% 的讀序——臨床常規定序的偵測下限是 10%，所以完全看不到。另一批十九例獨立驗證，十三例（68%）帶得到，中位數 0.31%。但這些低比例的變異和病人有沒有反應沒有關係。',
      rules: ['a_one'], supports: [],
      src: 'C', where: 'Results — Correlative Biomarkers 那一節；Figure 3A' },

    { sample: 's_mono', assay: 'a_resp', arm: 'c_level',
      shows: '把治療前的檢體逐項比對：PI3K 路活化或 PTEN 完全失去染色（十四例裡四例）、受器表現量、甲基化分群、微衛星狀態、拷貝數變異段數——沒有任何一項和影像上的反應相關。能想到的解釋都查過了，沒有一項成立。',
      rules: [], supports: [],
      why: '這一整排都是治療前就量得到的東西，而它們全都和反應無關。能想到的解釋查完了還是沒有，這份結果只告訴你答案不在這裡，不告訴你答案在哪裡。',
      src: 'C', where: 'Results — Correlative Biomarkers 那一節；Figure A4' },

    { sample: 's_pdx', assay: 'a_xeno', arm: 'c_eot',
      shows: '取一個對那個藥有反應的病人腫瘤種到小鼠身上，給藥給到腫瘤再長起來。先縮小，八週內長回來。把兩顆抗藥腫瘤定序：原本那個 V600E 還在，而且一樣多；新的是 KRAS G12D 或 G12R，佔到四成以上的讀序，治療前這些細胞只佔 0.07% 到 0.08%。',
      rules: ['a_target'], supports: [],
      src: 'C', where: 'Results — Correlative Biomarkers 那一節；Figure 3B' },

    /* ── 合併療法進了第三期（D） ── */
    { sample: 's_trial', assay: 'a_resp', arm: 'c_arm',
      shows: '六百六十五位帶那個突變、已經治療過的大腸癌病人，隨機分成三組：上游加受器兩擋、上游加受器再加中間那一步三擋、對照組是受器抗體加化療。兩個合併組的整體存活都顯著勝過對照組，這個結果就是那個處方在美國和歐盟獲准的依據。',
      rules: ['t_braf', 't_egfr'], supports: ['t_combo'],
      src: 'D', where: 'Discussion — 第一段；Figure 1a' },

    { sample: 's_trial', assay: 'a_ctdna', arm: 'c_arm',
      shows: '只看治療前在那幾個基因上乾乾淨淨的病人，到治療結束時帶到其中任何一個變異的比例：兩個合併組分別是 58.3% 和 61.8%，對照組只有 6.8%。同時帶到兩個以上的，兩個合併組是 34.8% 和 41.1%，對照組是零。同一群病人、同樣的追蹤、同樣的方法，差別只在有沒有給那個合併治療。',
      rules: ['a_pre'], supports: ['a_new'],
      src: 'D', where: 'Results — Acquired resistance alterations 那一節；Supplementary Table 7' },

    { sample: 's_trial', assay: 'a_ctdna', arm: 'c_eot',
      shows: '配對比治療前和治療結束：原本那個 V600E 在每一組都還在，而且以維持為主，並沒有消失。新冒出來的變異以次株為主，不是主幹（結束時的變異比例對上同一管裡最高的那個比例，多半在 0.3 以下，p 小於 0.0001）。合併組新變異的累積速率約是對照組的 1.7 倍和 1.5 倍，而且一組和氧化壓力有關的突變指紋只出現在治療結束的檢體，治療前完全看不到。',
      rules: ['a_target', 'a_pre'], supports: ['a_new'],
      src: 'D', where: 'Results — Characterization of acquired resistance alterations 那一節；Figure 5a, Figure 6a, Figure 6b' },

    { sample: 's_trial', assay: 'a_ctdna', arm: 'c_none',
      shows: '把新冒出來的變異列成清單，不是一條路，是好幾條同時來：KRAS 在兩個合併組分別是 42.5% 和 45.0%，NRAS 是 25.5% 和 37.3%，中間那一步的基因在只擋兩處的那一組是 16.1%、在連中間那一步也擋掉的那一組只有 3.7%（p = 0.0028），另一個受器的基因放大在兩組都接近五分之一。帶到那個受器放大的病人存活較短（風險比 2.43，95% 信賴區間 1.62 到 3.65）。',
      rules: ['a_one'], supports: ['a_new'],
      src: 'D', where: 'Results — Acquired resistance alterations 那一節；Figure 5a, Figure 5b' },

    { sample: 's_trial', assay: 'a_resp', arm: 'c_none',
      shows: '一份事先寫好的生物標記掃描。存活上的好處在每一個分子亞型都看得到，微衛星狀態和突變負荷分組也都看得到，常見的共突變基因一個一個分開看也都看得到。只有一個抑癌基因的野生型分出了差別（風險比 0.37 對 0.76，交互作用 p = 0.0276）。這些都是治療前的資料，沒有一項告訴你抗藥是怎麼長出來的。',
      rules: [], supports: [],
      why: '治療前的分型做得再細，也回答不了治療之後長出什麼。要看抗藥是怎麼來的，得比治療前和治療結束，或者比有沒有給這個治療。',
      src: 'D', where: 'Results — Associations of CRC subtypes and biomarkers with OS benefit 那一節；Figure 3' },

    /* ── 另一邊那種癌症的對照（E），以及這個突變最早的描述（F） ── */
    { sample: 's_melpt', assay: 'a_resp', arm: 'c_vs',
      shows: '同一個突變、同一個藥、同樣的劑量，換成黑色素瘤病人的第三期隨機試驗：確認反應率 48%，對照的化療組 5%，兩項存活指標都顯著勝出。把它擺在大腸癌那邊的 5% 旁邊——劑量一樣，藥一樣，吸收一樣，差的是癌症本身。',
      rules: ['w_dose', 'w_pump'], supports: ['w_back'],
      src: 'E', where: 'Results — Response Rate 與 Survival 那兩節；Figure 1, Figure 2' },

    { sample: 's_human', assay: 'a_seq', arm: 'c_tissue',
      shows: '把那一段基因在各種腫瘤裡定序。黑色素瘤裡三分之二帶得到，大腸癌帶得到但比例低得多，所有找到的變化裡有八成是同一個胺基酸的同一個置換。兩種癌症帶的確實是同一個變化。',
      rules: ['w_notmut'], supports: [],
      src: 'F', where: 'Results 全文與 Table 1' },

    { sample: 's_human', assay: 'a_ihc', arm: 'c_none',
      shows: '只染一批切片，不設比較的對象。那個受器在每一片上都是活化的。',
      rules: [], supports: [],
      why: '沒有另一種癌症擺在旁邊，「每一片都有」說不出是高還是低。同樣的染色換成並排比，才答得出問題。',
      src: 'B', where: 'Results — 最後一段；Figure 4D' }
  ],

  items: [
    { id: 'board', name: '舊式總機接線板', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '接線板', rows: [['拔掉這一條', '那一條會響'], ['那不是故障', '那是備援'], ['你得先知道', '它在那裡'] ] },
      look: '一整面插孔和紅布線。龔秀枝指著其中一排說，那是備援線——主線斷了，電話會自己繞過去，「客人完全不會知道」。',
      opens: { samples: ['s_crc'], assays: ['a_blot'] } },

    { id: 'logbook', name: '值班紀錄簿', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '那一晚', rows: [['主線', '斷了'], ['通話量', '沒掉'], ['查了三天', '才找到'] ] },
      look: '紀錄簿上有一晚的字跡特別重：主線斷了，通話量卻一點都沒掉。她查了三天才找到那條自己接通的線。',
      opens: { samples: ['s_mekdd', 's_serum'] } },

    { id: 'tally', name: '各線路的使用量統計', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'forest', rows: [['受器多的', 0.82, 0.62, 0.95], ['受器少的', 0.14, 0.05, 0.3], ['黑色素瘤', 0.1, 0.03, 0.24] ] },
      look: '一張手繪的長條圖，不同線路的使用量差得很遠。龔秀枝說她排故障就靠這張：「用得多的那一條，才有可能接走你的電話。」',
      opens: { samples: ['s_panel', 's_mel'], assays: ['a_short', 'a_colony'] } },

    { id: 'directory', name: '一本很厚的線路總冊', at: [-6.8, 1.0], is: 'card',
      art: { kind: 'scatter', xlab: '被定序到的次數', ylab: '藥處理後剩下的比例', note: '三個指向同一個基因' },
      look: '厚得像電話簿，每一條線路都有編號。龔秀枝說新人最愛翻這本，「可是總冊只告訴你有哪些線，不告訴你今晚哪一條在響」。',
      opens: { samples: ['s_lib'], assays: ['a_screen'] } },

    { id: 'ward', name: '腫瘤科護理站的交班板', at: [-2.6, 1.0], is: 'cloth',
      art: { kind: 'rows', title: '交班板', rows: [['二十一位', '同一個突變'], ['一位有反應', '其餘沒有'], ['藥量', '和另一種癌症一樣'] ] },
      look: '龔秀枝的女兒值班的那一面板子。上頭貼著一張試驗收案的簡表，旁邊有人用鉛筆寫了「濃度跟黑色素瘤那組一樣，為什麼？」',
      opens: { samples: ['s_mono', 's_melpt'], assays: ['a_resp', 'a_pk'] } },

    { id: 'tray', name: '病理科的切片匣與定序報告', at: [2.6, 1.0], is: 'card',
      art: { kind: 'rows', title: '切片匣', rows: [['大腸癌一批', '黑色素瘤一批'], ['同一個突變', '受器活化程度不同'], ['要並排', '才看得出來'] ] },
      look: '兩排編號的玻片，中間夾著一疊定序報告。病理醫師說，單看一批永遠只會得到「每一片都有」這種答案。',
      opens: { samples: ['s_human'], assays: ['a_ihc', 'a_seq'] } },

    { id: 'trial', name: '第三期試驗的收案夾與配對血樣清單', at: [7.0, 2.8], is: 'paper',
      art: { kind: 'rows', title: '收案夾', rows: [['六百六十五位', '隨機三組'], ['治療前一管', '結束時一管'], ['對照組', '也要抽'] ] },
      look: '一個厚資料夾，夾著三組的隨機分配表，和一份治療前與治療結束配對血樣的清單。最後一頁有人用紅筆圈住「對照組也要抽」。',
      opens: { samples: ['s_trial', 's_pdx'], assays: ['a_ctdna'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'bracket', cap: '單用　對　合用', fine: '第三欄決定這張單子有不有用' },
      look: '螢幕上停著一張墨點圖，其中一條帶子特別深。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_ectopic', 's_mice'], assays: ['a_parp', 'a_xeno'] } }
  ],

  cast: [
    { id: 'client', name: '龔秀枝', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '拔掉一條線，另一條自己響。我做了二十八年，知道那是備援。那個藥那裡有沒有備援線？',
        mid: '你查。我只想知道那條線在哪裡、怎麼也把它拔掉。',
        done: '有備援線，而且要兩條一起拔。這個我太懂了。'
      },
      asks: [
        { id: 'q_night', cost: 0, q: '那一晚是怎麼回事？',
          a: '主線斷了，通話量一點都沒掉。我查了三天才找到那條自己接通的線——它平常根本不響。' },
        { id: 'q_which', cost: 0, q: '您怎麼知道哪一條會接走？',
          a: '看使用量。平常用得多的那一條，才有本事接走你的電話。沒在用的線不會。' },
        { id: 'q_book', cost: 1, q: '那本總冊有用嗎？', needs: 'directory',
          a: '有用，可是它只告訴你有哪些線。今晚哪一條在響，你得自己去聽。' }
      ] },

    { id: 'mentor', name: '藍詠慈', role: '訊息傳遞研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：為什麼一種有效一種沒反應、要怎麼擋、還有這個回饋經過哪裡傳。',
        mid: '最容易走錯的是第一題。直覺會說劑量不夠——先去確認藥到底有沒有打中標的。',
        done: '這三行，站得住。而且第三行你沒有寫過頭。'
      },
      asks: [
        { id: 'q_dose', cost: 1, q: '怎麼確定不是劑量不夠？',
          a: '去量下游。如果藥真的沒打中，下游應該還開著；如果下游關了細胞還是在長，那就不是劑量的問題。',
          opens: { samples: ['s_crc'], assays: ['a_blot'] } },
        { id: 'q_same', cost: 1, q: '怎麼確定兩種癌症帶的是同一個突變？',
          a: '那一整排細胞株是照突變挑進來的，全都帶同一個。所以差別不在突變，在別的地方——去量受器的表現量。',
          opens: { samples: ['s_panel'] } },
        { id: 'q_causal', cost: 1, q: '受器多就一定是原因嗎？',
          a: '相關不等於原因。要往前推一步：把受器硬裝進本來沒有的細胞，看它會不會變成抗藥。',
          opens: { samples: ['s_ectopic'] } },
        { id: 'q_where', cost: 1, q: '回饋是從哪一段傳出去的？',
          a: '換個標的試試。擋掉下游的 MEK，如果受器照樣被打開，那就不是上游那個酵素直接去碰它的。',
          opens: { arms: ['c_target'] } },
        { id: 'q_open', cost: 1, q: '這條路算查清楚了嗎？',
          a: '不算。作者追到一個磷酸酶就停了，而且自己寫明最後一步還不清楚、也不能排除別的磷酸酶。你的答案要照他們寫的那樣寫。' },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '湯博鈞', role: '細胞實驗技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。單用和合用一起跑，差別才看得出來。' },
        { id: 'q_mono', cost: 1, q: '合用的組要怎麼設？',
          a: '兩個藥各自單獨一組、合併一組，再加一組什麼都不給。少了任何一組，協同這兩個字你就說不出口。',
          opens: { arms: ['c_mono'] } },
        { id: 'q_apop', cost: 1, q: '壓住生長和殺死細胞怎麼分？',
          a: '看凋亡的指標蛋白有沒有被切開。長不出來可能只是停在那裡，被切開才是真的死了。',
          opens: { assays: ['a_parp'] } },
        { id: 'q_serum', cost: 1, q: '血清要不要抽掉？',
          a: '要看你問什麼。想知道回饋需不需要細胞外的配體，就抽掉；想看生長，別抽——對照組自己就不長了。',
          opens: { samples: ['s_serum'], arms: ['c_serum'] } }
      ] }
  ],

  board: {
    title: '給龔秀枝的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'why', family: 'why', label: '為什麼一種有效、一種沒反應',
        options: [
          { id: 'A', text: '擋掉上游之後受器會被回饋打開；受器多的那一種才繞得過去' },
          { id: 'B', text: '藥量不夠，加大就會有效' },
          { id: 'C', text: '兩種癌症帶的其實不是同一個突變' },
          { id: 'D', text: '細胞把藥排出去了，藥沒進到細胞裡' }
        ] },
      { id: 'plan', family: 'plan', label: '要怎麼擋',
        options: [
          { id: 'A', text: '兩個一起擋；各自單用都沒反應，合用才有協同，而且會誘發凋亡' },
          { id: 'B', text: '單擋受器就夠了' },
          { id: 'C', text: '單擋上游，時間拉長就會有效' },
          { id: 'D', text: '合用只是把生長壓住，沒有殺死細胞' }
        ] },
      { id: 'how', family: 'how', label: '回饋經過哪裡傳',
        options: [
          { id: 'A', text: '經過下游的 MEK，而且需要細胞外的生長因子；最後一步論文寫明還不清楚' },
          { id: 'B', text: '上游那個酵素直接作用在受器上' },
          { id: 'C', text: '不需要細胞外的生長因子，細胞自己關起門來做' },
          { id: 'D', text: '這條路已經完全釐清了' }
        ] },
      { id: 'after', family: 'after', label: '合併療法用下去之後，抗藥是怎麼來的',
        options: [
          { id: 'A', text: '治療壓力下新長出來的，而且是好幾條次株同時冒；原本那個標的突變沒有消失' },
          { id: 'B', text: '原本那個標的突變消失了，藥才失效' },
          { id: 'C', text: '抗藥細胞本來就在，治療只是把它們篩出來，和治療本身無關' },
          { id: 'D', text: '抗藥只有單一一條路，擋掉那一條就解決了' }
        ] }
    ],
    reply: {
      why: '備援線平常不響，用得多的那一條才接得走電話。我值班二十八年就是這樣排故障的。',
      plan: '兩條一起拔。只拔一條，電話還是會通。',
      how: '追到那裡就寫到那裡。我最怕新人把「大概是」寫成「就是」。',
      after: '備援線不是本來就接好的，是故障之後才一條一條接上去的。而且從來不會只接一條。'
    }
  },

  papers: [
    { key: 'A', short: 'Prahallad 2012', role: '案子的主軸：擋掉上游之後受器被回饋活化',
      authors: 'Prahallad A, Sun C, Huang S, et al.',
      title: 'Unresponsiveness of colon cancer to BRAF(V600E) inhibition through feedback activation of EGFR',
      journal: 'Nature', year: 2012, vol: '483', pages: '100-103', pmid: '22281684' },
    { key: 'B', short: 'Corcoran 2012', role: '另一組人馬同時獨立做出同一個結論，而且在一個細節上和主軸量到不一樣的東西',
      authors: 'Corcoran RB, Ebi H, Turke AB, et al.',
      title: 'EGFR-mediated re-activation of MAPK signaling contributes to insensitivity of BRAF mutant colorectal cancers to RAF inhibition with vemurafenib',
      journal: 'Cancer Discov', year: 2012, vol: '2', pages: '227-235', pmid: '22448344' },
    { key: 'C', short: 'Kopetz 2015', role: '那個藥單用在二十一位病人身上的結果，附藥物動力學與配對的分子分析',
      authors: 'Kopetz S, Desai J, Chan E, et al.',
      title: 'Phase II pilot study of vemurafenib in patients with metastatic BRAF-mutated colorectal cancer',
      journal: 'J Clin Oncol', year: 2015, vol: '33', pages: '4032-4038', pmid: '26460303' },
    { key: 'D', short: 'Kopetz 2024', role: '合併療法第三期試驗的分子分析：抗藥是怎麼長出來的',
      authors: 'Kopetz S, Murphy DA, Pu J, et al.',
      title: 'Molecular profiling of BRAF-V600E-mutant metastatic colorectal cancer in the phase 3 BEACON CRC trial',
      journal: 'Nat Med', year: 2024, vol: '30', pages: '3261-3271', pmid: '39313594' },
    { key: 'E', short: 'Chapman 2011', role: '同一個藥、同一個突變，換成黑色素瘤病人的第三期試驗——整個案子的對照',
      authors: 'Chapman PB, Hauschild A, Robert C, et al.',
      title: 'Improved survival with vemurafenib in melanoma with BRAF V600E mutation',
      journal: 'N Engl J Med', year: 2011, vol: '364', pages: '2507-2516', pmid: '21639808' },
    { key: 'F', short: 'Davies 2002', role: '這個突變最早的描述，說明兩種癌症帶的是同一個變化',
      authors: 'Davies H, Bignell GR, Cox C, et al.',
      title: 'Mutations of the BRAF gene in human cancer',
      journal: 'Nature', year: 2002, vol: '417', pages: '949-954', pmid: '12068308' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。龔秀枝與總機室是為教學寫的。'
};
