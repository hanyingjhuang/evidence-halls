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
  budget: { credits: 44, label: '試劑與動物房額度', topup: 8 },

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
    h_settled: { family: 'how',  text: '這條路已經完全釐清了' }
  },
  families: {
    why:  { truth: 'w_back',  ask: '同一個突變，為什麼一種癌症有效、另一種幾乎沒反應？' },
    plan: { truth: 't_combo', ask: '那要怎麼擋？' },
    how:  { truth: 'h_mek',   ask: '這個回饋是經過哪裡傳的？' }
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
      note: '每週量兩次，算腫瘤體積。', blank: '這個方法要帶腫瘤的動物。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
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
      where: 'Results — 第二段；Figure 2b' },

    { sample: 's_panel', assay: 'a_blot', arm: 'c_tissue',
      shows: '一整排全都帶同一個突變的細胞株量受器表現量：黑色素瘤的 EGFR 很低；十株大腸癌裡有八株高得多，但其中兩株（COLO-741 和 OXCO-1）低到和黑色素瘤一樣；三株甲狀腺癌都有相當的表現量。',
      rules: ['w_notmut'], supports: ['w_back'],
      where: 'Results — 第四段；Figure 3a' },

    { sample: 's_panel', assay: 'a_short', arm: 'c_level',
      shows: '把那兩株受器很低的大腸癌細胞拿來試同樣的藥、同樣的濃度範圍：它們幾乎和黑色素瘤 A375 一樣敏感，短期和長期測定都是。受器高的甲狀腺癌細胞則要合用才有反應。',
      rules: ['w_dose', 'w_pump'], supports: ['w_back'],
      where: 'Results — 第四段；Figure 3b, 3c' },

    { sample: 's_ectopic', assay: 'a_colony', arm: 'c_mono',
      shows: '把受器硬裝進本來幾乎沒有的黑色素瘤細胞裡：它們對 BRAF 抑制劑變成抗藥的。不過合用 EGFR 抑制劑之後，照樣有反應。',
      rules: ['w_notmut'], supports: ['w_back'],
      where: 'Results — 第四段；Figure 3d, 3e' },

    /* ── 怎麼擋 ── */
    { sample: 's_crc', assay: 'a_colony', arm: 'c_mono',
      shows: '三株大腸癌細胞，單用 BRAF 抑制劑、單用抗體藥、或單用小分子 EGFR 抑制劑，都沒有明顯反應。把 BRAF 抑制劑和任一種 EGFR 抑制劑合用，十八天後看到強烈的協同。',
      rules: ['t_egfr', 't_braf'], supports: ['t_combo'],
      where: 'Results — 第三段；Figure 2a' },

    { sample: 's_crc', assay: 'a_parp', arm: 'c_mono',
      shows: '凋亡指標：兩株大腸癌細胞裡，BRAF 抑制劑單用或 EGFR 抑制劑單用，都沒有造成指標蛋白被切開。兩個藥合用則出現明顯的切開，代表細胞凋亡被誘發了。',
      rules: ['t_stop'], supports: ['t_combo'],
      where: 'Results — 第六段；Figure 4a, 4b' },

    { sample: 's_mice', assay: 'a_xeno', arm: 'c_mono',
      shows: '小鼠身上的人類大腸癌腫瘤長到 200 到 250 立方毫米才隨機分組，每組六隻。單用 BRAF 抑制劑或單用抗體藥，只有輕微的生長抑制；兩個合用則明顯壓住了兩種腫瘤的生長。',
      rules: ['t_egfr', 't_braf'], supports: ['t_combo'],
      where: 'Results — 第六段；Figure 4c, 4d' },

    /* ── 回饋經過哪裡 ── */
    { sample: 's_crc', assay: 'a_blot', arm: 'c_target',
      shows: '不擋 BRAF，改擋它下游的 MEK：三株細胞的 p-EGFR 上升的幅度和擋 BRAF 一樣。',
      rules: ['h_direct'], supports: ['h_mek'],
      where: 'Results — 第三段；Figure 2c' },

    { sample: 's_mekdd', assay: 'a_blot', arm: 'c_mono',
      shows: '讓 MEK 一直開著（表現活化型 MEK）：BRAF 抑制劑再也打不開 EGFR 了。',
      rules: ['h_direct'], supports: ['h_mek'],
      where: 'Results — 第三段；Figure 2d' },

    { sample: 's_serum', assay: 'a_blot', arm: 'c_serum',
      shows: '把血清裡的生長因子抽掉，其他條件不動：這個回饋活化就不發生了。它要有細胞外的配體。',
      rules: ['h_noligand'], supports: ['h_mek'],
      where: 'Results — 第二段（補充圖 2B）' },

    { sample: 's_crc', assay: 'a_blot', arm: 'c_none',
      shows: '沉默 CDC25C 這個磷酸酶，p-EGFR 就上升；而給了 BRAF 抑制劑，CDC25C 的 T48 磷酸化被壓下去。作者把模型寫到這裡就停：怎麼從 MEK 走到 Y1068 的磷酸化「還不清楚」，而且他們明說不能排除相關的 CDC25A、CDC25B 或其他磷酸酶也有份。',
      rules: ['h_settled'], supports: ['h_mek'],
      where: 'Results — 第三段；Figure 2e, 2f' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_lib', assay: 'a_screen', arm: 'c_mono',
      shows: '把涵蓋 518 個激酶的沉默載體庫打進大腸癌細胞，一組不給藥養 10 天、一組給藥養 18 天，再定序數每一個載體剩多少。庫裡 3388 個載體只有極少數通過門檻（至少被定序到 300 次、且被藥處理耗竭五倍以上），22 個候選裡有三個互不重疊的載體指向同一個基因：EGFR。',
      rules: [], supports: ['w_back'],
      why: '這是整篇論文的起點，它告訴你該往哪裡看——可是「少了它藥就有效」不等於「擋掉 BRAF 會把它打開」。要分開你手上的講法，得去量那個受器的磷酸化。',
      where: 'Results — 第二段；Figure 1c, 1d' },

    { sample: 's_crc', assay: 'a_short', arm: 'c_tissue',
      shows: '大腸癌細胞對 BRAF 抑制劑的敏感度明顯比黑色素瘤差，短期和長期測定都和臨床上看到的一致。',
      rules: [], supports: [],
      why: '這是題目本身，不是答案。它把現象確認了一次，但不分開任何一種解釋。',
      where: 'Results — 第一段；Figure 1a, 1b' },

    { sample: 's_crc', assay: 'a_colony', arm: 'c_none',
      shows: '三株大腸癌細胞在培養皿裡長得出群落。',
      rules: [], supports: [],
      why: '沒有給藥、也沒有對照，一盤長好的細胞說不出任何事。第三欄要填「單用對合用」。' },

    { sample: 's_mel', assay: 'a_blot', arm: 'c_mono',
      shows: '黑色素瘤細胞給了 BRAF 抑制劑：下游訊號被關掉，EGFR 的磷酸化沒有明顯上升。',
      rules: [], supports: ['w_back'],
      why: '這和回饋的模型一致——它們受器本來就少。可是單看沒有回饋的那一邊，你分不出是因為受器少，還是因為組織不同；要分開，得把受器硬裝進去，或者去找受器很低的大腸癌細胞。',
      where: 'Results — 第四段' },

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
      why: '動物實驗一次只做一兩株。要比一整排，就在培養皿裡比。' }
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
        ] }
    ],
    reply: {
      why: '備援線平常不響，用得多的那一條才接得走電話。我值班二十八年就是這樣排故障的。',
      plan: '兩條一起拔。只拔一條，電話還是會通。',
      how: '追到那裡就寫到那裡。我最怕新人把「大概是」寫成「就是」。'
    }
  },

  paper: {
    authors: 'Prahallad A, Sun C, Huang S, et al.',
    title: 'Unresponsiveness of colon cancer to BRAF(V600E) inhibition through feedback activation of EGFR',
    journal: 'Nature', year: 2012, vol: '483', pages: '100-103', pmid: '22281684',
    note: '這一關的每一個數字都出自這篇論文。龔秀枝與總機室是為教學寫的。'
  }
};
