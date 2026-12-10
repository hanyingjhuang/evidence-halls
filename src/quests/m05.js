/* M05　兩種補法的裁縫店
   老裁縫說，小破洞用針縫，大裂口得打補釘。少了針，小洞會拖成大裂口；要是那家
   店又沒有人會打補釘，那件衣服就完了。隔壁那家還留著一個會打補釘的，所以沒事。

   科學依據：Farmer H 等人，把 BRCA 突變細胞的修復缺陷當成治療標的
   （Nature 2005;434:917-921，PMID 15829967）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。裁縫店和老裁縫是為教學而寫。

   這一關要教的是「合成致死」，而最重要的那一格不是細胞死掉，是帶一份好基因的
   細胞「完全沒事」。那一格就是治療窗口：正常組織留著一份，腫瘤裡那一份沒了。
   學生很容易選「帶一個突變就會被殺」——那會害死很多人，而論文的數據直接否掉它。 */

export default {
  id: 'm05', hall: 1, door: 4,
  title: '兩種補法的裁縫店',
  subtitle: '拿掉一種補法，為什麼只有一家撐不住？',
  client: {
    name: '湯麗雲', is: '開了四十年的老裁縫，姪子在做新藥開發',
    asks: '小破洞用針縫，大裂口打補釘。我這行都知道。我姪子說有種藥只殺某一種癌細胞、正常的不碰——我想知道它是不是也靠這個道理。'
  },
  room: { shell: 'lab', light: 'afternoon', dress: 'market' },
  budget: { credits: 54, label: '試劑與動物房額度', topup: 9 },

  hypotheses: {
    w_both:      { family: 'why',  text: '兩種補法缺一不可：擋掉第一種，小缺口會拖成只有第二種補得了的大斷裂，而這些細胞的第二種本來就壞了。留著一份好基因的細胞完全不受影響' },
    w_toxic:     { family: 'why',  text: '這個藥本身就有毒，什麼細胞都殺' },
    w_het:       { family: 'why',  text: '只要帶一個突變就會被殺' },
    w_offtarget: { family: 'why',  text: '藥是靠別的作用殺細胞的，不是靠擋那個酵素' },

    h_gap:       { family: 'how',  text: '傷害本身兩種細胞一樣多，差別在補不補得起來：補不起來的出現染色分體斷裂和複雜重排，停在 G2，然後走向凋亡' },
    h_direct:    { family: 'how',  text: '這個藥直接把 DNA 打斷' },
    h_more:      { family: 'how',  text: '缺了那兩個基因的細胞，受到的傷害本來就比較多' },
    h_arrest:    { family: 'how',  text: '只是停住不長，沒有真的死掉' },

    u_window:    { family: 'use',  text: '治療窗口來自那一份留著的好基因；而且決定成敗的是重組修復有沒有缺陷，不是有沒有遺傳到那個突變' },
    u_noanimal:  { family: 'use',  text: '只在培養皿裡成立，活體裡沒試過' },
    u_inherited: { family: 'use',  text: '只能用在帶遺傳突變的人身上' },
    u_chemo:     { family: 'use',  text: '跟一般化療差不多，沒有比較專一' },

    n_revert:    { family: 'undo', text: '腫瘤在那個壞掉的基因上再長一個突變，把讀框接回來——蛋白缺了一段，可是關鍵區域都保住了。兩組人在同一期各自做出同一個答案；而且在藥裡選出來的抗藥選殖只有一半是靠這個，另一半什麼機制都查不到' },
    n_efflux:    { family: 'undo', text: '細胞把藥代謝掉或排出去了' },
    n_other:     { family: 'undo', text: '抗藥的細胞全部都是靠把那個基因修回來' },
    n_cross:     { family: 'undo', text: '一旦繞過去，所有的藥都會跟著失效' }
  },
  families: {
    why: { truth: 'w_both',   ask: '為什麼只有缺了那個基因的細胞會死？' },
    how: { truth: 'h_gap',    ask: '擋掉那個酵素之後，細胞裡到底發生了什麼？' },
    use: { truth: 'u_window', ask: '這能拿來治病嗎？窗口在哪裡？' },
    undo: { truth: 'n_revert', ask: '這條路後來是怎麼被繞過去的？' }
  },

  samples: [
    { id: 's_es', name: '一整組基因型配對的胚幹細胞', what: 'cells', cost: 3,
      note: '同一個來源，兩份好的、一份好的、沒有好的，各一株；兩個基因都有這樣一組。' },
    { id: 's_cho', name: '倉鼠卵巢細胞', what: 'cells', cost: 2,
      note: '一株缺了那個基因，另一株把它補回去，其他完全一樣。' },
    { id: 's_breast', name: '人類乳癌細胞株', what: 'cells', cost: 2,
      note: '本身沒有遺傳突變；可以用干擾 RNA 把那個基因壓下去。' },
    { id: 's_si', name: '酵素基因的沉默載體', what: 'cells', cost: 2,
      note: '不用藥，直接把那個酵素的量壓低。' },
    { id: 's_weak', name: '結構相近但活性很弱的那一支化合物', what: 'cells', cost: 2,
      note: '化學上同一系列，可是擋不住那個酵素。' },
    { id: 's_mitotic', name: '分裂中期的染色體抹片', what: 'cells', cost: 2,
      note: '給藥二十四小時之後固定下來的。' },
    { id: 's_mice', name: '帶腫瘤的無胸腺小鼠', what: 'cells', cost: 4,
      note: '把細胞植進去會長出腫瘤，可以在活體裡給藥。' },

    { id: 's_hr', name: '另外兩個重組基因壞掉的細胞株', what: 'cells', cost: 3,
      note: '缺的不是那兩個有名的基因，是重組路徑上另外兩個；各有一株把它補回去的。' },
    { id: 's_ssb', name: '單股缺口修不好的細胞株', what: 'cells', cost: 2,
      note: '缺的是負責接小缺口的那個蛋白，沒有加任何藥。' },
    { id: 's_pir', name: '在抑制劑裡慢慢養出來的抗藥選殖', what: 'cells', cost: 4,
      note: '同一株缺陷細胞養出十二個獨立選殖，有的是濃度一路拉上去、有的是固定低濃度長期給。' },
    { id: 's_cispl', name: '在鉑類藥裡選出來的抗藥選殖', what: 'cells', cost: 4,
      note: '另一組人從一千兩百萬個細胞裡選出十四個選殖。' },
    { id: 's_hcc', name: '一位病人治療後取下的抗藥細胞株', what: 'cells', cost: 3,
      note: '同一位病人的淋巴球細胞株也留著，可以當體質對照。' },
    { id: 's_recur', name: '五位病人復發的腫瘤組織', what: 'cells', cost: 4,
      note: '都帶同一個基因的遺傳突變，先前都用過鉑類藥；三位臨床上對藥無反應、兩位還有反應。' },
    { id: 's_trial2', name: '一個第二期試驗的病人紀錄', what: 'records', cost: 3,
      note: '五十四位帶遺傳突變的晚期乳癌病人，分成高劑量和低劑量兩個先後收案的世代。' }
  ],

  assays: [
    { id: 'a_clono', name: '群落形成存活測定', needs: ['cells'], cost: 3,
      note: '連續給藥十到十四天，數還長得出幾個群落。', blank: '這個方法要細胞。' },
    { id: 'a_blot', name: '蛋白西方墨點', needs: ['cells'], cost: 2,
      note: '確認那個酵素的量真的被壓下去了。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_cycle', name: '細胞週期流式分析', needs: ['cells'], cost: 3,
      note: 'DNA 含量分布，看細胞卡在哪一期。', blank: '這個方法要細胞。' },
    { id: 'a_death', name: '凋亡染色流式分析', needs: ['cells'], cost: 3,
      note: '早期和晚期凋亡分開算。', blank: '這個方法要細胞。' },
    { id: 'a_karyo', name: '染色體檢查', needs: ['cells'], cost: 3,
      note: '一條一條看有沒有斷裂和重排。', blank: '這個方法要分裂中期的抹片。' },
    { id: 'a_foci', name: '細胞核螢光焦點染色', needs: ['cells'], cost: 3,
      note: '傷害的焦點和修復的焦點，各染一次。', blank: '這個方法要細胞。' },
    { id: 'a_xeno', name: '動物腫瘤形成追蹤', needs: ['cells'], cost: 4,
      note: '植入之後給藥，看長不長得出腫瘤。', blank: '這個方法要帶腫瘤的動物。' },

    { id: 'a_seq2', name: '那個基因的全長定序', needs: ['cells'], cost: 4,
      note: 'cDNA 和基因體 DNA 都定，才看得出缺的是哪一段。', blank: '這個方法要細胞的核酸。' },
    { id: 'a_ipwb', name: '兩端抗體的免疫沉澱', needs: ['cells'], cost: 3,
      note: '一支認蛋白前段、一支認後段，兩支一起拉才知道中間少了什麼。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_report', name: '重組修復報告基因測定', needs: ['cells'], cost: 3,
      note: '在固定位置打一個斷裂，數有多少細胞靠重組把報告基因接通。', blank: '這個方法要可轉染的細胞。' },
    { id: 'a_resp2', name: '治療反應判定', needs: ['records'], cost: 2,
      note: '依標準判定反應，再依基因型和荷爾蒙受體狀態分層算。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_pfs', name: '無惡化存活分析', needs: ['records'], cost: 3,
      note: '畫存活曲線，算中位數和信賴區間。', blank: '這個方法要臨床紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一株自己的結果。' },
    { id: 'c_geno', name: '依基因型分開', note: '兩份好的、一份好的、沒有好的，三群一起比。' },
    { id: 'c_weak', name: '對照活性很弱的同類化合物', note: '化學結構像，可是擋不住那個酵素。' },
    { id: 'c_time', name: '依暴露時間分開', note: '二十四小時一組、四十八小時一組。' },
    { id: 'c_chemo', name: '對照一般化療藥', note: '同一批細胞，換成常規的細胞毒藥物。' },
    { id: 'c_marker', name: '兩種焦點各染一次', note: '一種標傷害、一種標修復。' },
    { id: 'c_rescue', name: '對照補回基因的那一株', note: '缺的那一株和補回去的那一株。' },

    { id: 'c_parent', name: '對照沒有選過的親代', note: '抗藥選殖之外，把原來那株敏感的也做一次。' },
    { id: 'c_both', name: '兩端抗體各拉一次', note: '認前段的和認後段的分開做，再比大小。' },
    { id: 'c_const', name: '對照同一位病人的體質 DNA', note: '腫瘤之外，把淋巴球那一份也定序。' },
    { id: 'c_arms', name: '依劑量世代分開', note: '高劑量和低劑量兩個世代各算一次。' },
    { id: 'c_strat', name: '依基因型與受體狀態分層', note: '兩個基因分開、三陰性與非三陰性分開。' },
    { id: 'c_twoway', name: '兩種補回方式各做一次', note: '整條人類染色體送回去，或用表現載體，兩種分開比。' },
    { id: 'c_p53', name: '依另一個抑癌基因的狀態分開', note: '那個基因是野生型的一株和突變的一株，各做一次。' },
    { id: 'c_iso', name: '兩個同源酵素分開壓低', note: '第一型、第二型、兩型一起，各一組。' }
  ],

  runs: [
    /* ── 為什麼只有一種細胞會死 ── */
    { sample: 's_es', assay: 'a_clono', arm: 'c_geno',
      shows: '三種基因型一起比。缺了好基因的細胞對這個抑制劑極度敏感：半數存活劑量一株是 35 奈莫耳、另一株是 15 奈莫耳，而兩份好基因的細胞要大約 2 微莫耳——相差 57 倍和 133 倍。關鍵的是中間那一群：只帶一個突變、還留著一份好基因的細胞，沒有表現出任何選擇性的敏感。',
      rules: ['w_toxic', 'w_het'], supports: ['w_both'],
      src: 'A', where: 'Results — 第三段；Figure 1c' },

    { sample: 's_si', assay: 'a_clono', arm: 'c_geno',
      shows: '不用藥，改用沉默載體把那個酵素的量直接壓低（墨點確認壓下去了）：缺了好基因的細胞群落形成明顯減少，兩份好基因的細胞受影響小得多（P 小於 0.05）。',
      rules: ['w_offtarget'], supports: ['w_both'],
      src: 'A', where: 'Results — 第二段；Figure 1a, 1b' },

    { sample: 's_weak', assay: 'a_clono', arm: 'c_weak',
      shows: '那一支化學結構相近、但擋不住那個酵素的化合物（對酵素的半數抑制濃度 730 奈莫耳，另兩支是 3.2 和 3.4 奈莫耳），對缺了好基因的細胞完全沒有選擇性的效果。',
      rules: ['w_offtarget'], supports: ['w_both'],
      src: 'A', where: 'Results — 第三段' },

    { sample: 's_cho', assay: 'a_clono', arm: 'c_rescue',
      shows: '換成倉鼠的卵巢細胞：缺了那個基因的那一株，比把基因補回去的那一株敏感一千倍以上。',
      rules: ['w_toxic', 'u_inherited'], supports: ['w_both'],
      src: 'A', where: 'Results — 第三段（補充圖 3a）' },

    /* ── 細胞裡發生了什麼 ── */
    { sample: 's_es', assay: 'a_foci', arm: 'c_marker',
      shows: '兩種焦點各染一次。標傷害的那一種：給藥之後兩種細胞都出現，而且「程度相同」——傷害的多少跟那兩個基因沒有關係。用沉默載體壓低酵素也一樣會出現，所以不是藥在搞怪。標修復的那一種：兩份好基因的細胞隨劑量增加而增加，缺了好基因的細胞不管給多少，一個都不出現。',
      rules: ['h_more', 'h_direct'], supports: ['h_gap'],
      src: 'A', where: 'Results — 第五、六段；Figure 2a, 2b' },

    { sample: 's_mitotic', assay: 'a_karyo', arm: 'c_geno',
      shows: '同樣的劑量下，缺了好基因的細胞出現大量明顯的異常：染色分體斷裂，還有三輻、四輻這類複雜的重排。兩份好基因的細胞在同一個劑量下很少看到。',
      rules: ['h_direct'], supports: ['h_gap'],
      src: 'A', where: 'Results — 第四段；Figure 1f' },

    { sample: 's_es', assay: 'a_death', arm: 'c_time',
      shows: '四十八小時之後，凋亡染色顯示凋亡的細胞明顯增加。',
      rules: ['h_arrest'], supports: ['h_gap'],
      src: 'A', where: 'Results — 第四段；Figure 1e' },

    { sample: 's_es', assay: 'a_clono', arm: 'c_time',
      shows: '把藥拿掉再看：這個效果來得快，而且不可逆。細胞沒有在移除藥物之後恢復生長。',
      rules: ['h_arrest'], supports: ['h_gap'],
      src: 'A', where: 'Results — 第三段（補充圖 2）' },

    /* ── 能不能拿來治病 ── */
    { sample: 's_mice', assay: 'a_xeno', arm: 'c_geno',
      shows: '把細胞植進無胸腺小鼠再給藥：缺了好基因的那一組，腫瘤形成被嚴重抑制（對比同基因型打空白對照的那一組，P 等於 0.03）。而且這個抑制是有選擇性的——植入兩份好基因細胞、同樣給藥的那一組，照樣長出腫瘤（兩組相比 P 等於 0.01）。另一次獨立實驗得到相近的結果。',
      rules: ['u_noanimal'], supports: ['u_window'],
      src: 'A', where: 'Results — 第七段；Figure 3' },

    { sample: 's_es', assay: 'a_clono', arm: 'c_chemo',
      shows: '同一批細胞換成常規的細胞毒化療藥：缺了好基因的細胞也比較敏感，但只有大約三倍。擋那個酵素是 57 倍和 133 倍。',
      rules: ['u_chemo'], supports: ['u_window'],
      src: 'A', where: 'Results — 第三段' },

    { sample: 's_breast', assay: 'a_clono', arm: 'c_geno',
      shows: '一株本身沒有遺傳突變的人類乳癌細胞：用干擾 RNA 把那個基因的訊息 RNA 壓下去，它就變得對這個抑制劑敏感。',
      rules: ['u_inherited'], supports: ['u_window'],
      src: 'A', where: 'Results — 第三段（補充圖 3b）' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_es', assay: 'a_cycle', arm: 'c_time',
      shows: '給藥二十四小時之後，大量細胞卡在四倍體的 DNA 含量，代表停在 G2 或 M 期。超過 85% 沒有被 M 期的標記染上，所以主要是停在 G2。',
      rules: [], supports: ['h_gap'],
      why: '這說清楚了細胞卡在哪一期，很有用——可是「卡住」和「死掉」是兩件事，而且它分不開傷害多少的問題。要分開那兩個，一個要看凋亡染色，一個要看傷害的焦點。',
      src: 'A', where: 'Results — 第四段；Figure 1d' },

    { sample: 's_si', assay: 'a_blot', arm: 'c_none',
      shows: '墨點確認沉默載體把那個酵素的蛋白量壓下去了，對照載體沒有。',
      rules: [], supports: [],
      why: '這是沉默實驗必須附的品管，證明你壓到了東西。它本身不回答任何一個問題。',
      src: 'A', where: 'Results — 第二段；Figure 1a' },

    { sample: 's_es', assay: 'a_clono', arm: 'c_none',
      shows: '一株胚幹細胞在藥裡長得出群落。',
      rules: [], supports: [],
      why: '沒有把三種基因型擺在一起，一條存活曲線說不出選擇性。第三欄要填「依基因型分開」。' },

    { sample: 's_es', assay: 'a_foci', arm: 'c_none',
      shows: '細胞核裡染得出螢光焦點。',
      rules: [], supports: [],
      why: '傷害的焦點和修復的焦點是兩種不同的染色，混在一起看什麼都說不出來。第三欄要填「兩種焦點各染一次」。' },

    { sample: 's_breast', assay: 'a_karyo', arm: 'c_none',
      shows: '這一株的染色體本來就有大量異常，背景太雜，看不出藥造成了什麼。',
      rules: [], supports: [],
      why: '染色體要在基因型乾淨、配對過的細胞上看。癌細胞株本身的核型已經亂了。' },

    { sample: 's_weak', assay: 'a_foci', arm: 'c_marker',
      shows: '那一支弱活性的化合物幾乎不引起傷害的焦點。',
      rules: [], supports: [],
      why: '這和它擋不住酵素一致，不過它分不開你手上任何一組講法——那一支的用處是當化學對照，放在存活測定裡。' },

    { sample: 's_mice', assay: 'a_karyo', arm: 'c_none',
      shows: '動物身上的腫瘤取下來做核型，分裂中期的細胞太少。',
      rules: [], supports: [],
      why: '染色體在培養的細胞上看得清楚得多。動物實驗回答的是活體裡有沒有效。' },

    { sample: 's_cho', assay: 'a_cycle', arm: 'c_none',
      shows: '這一株的細胞週期分布量得出來。',
      rules: [], supports: [],
      why: '沒有對照的那一株，一張分布圖說不出差別。第三欄要填「對照補回基因的那一株」。' },

    { sample: 's_mitotic', assay: 'a_death', arm: 'c_none',
      shows: '固定過的抹片做不了活細胞的凋亡染色。',
      rules: [], supports: [],
      why: '抹片是給染色體看的。凋亡染色要活細胞。' },

    /* ── 另一組人，同一期的另一篇 ── */
    { sample: 's_hr', assay: 'a_clono', arm: 'c_rescue',
      shows: '第二組人從另一個方向問同一件事。他們先不碰那兩個有名的基因，而是拿重組路徑上另外兩個基因壞掉的細胞株，用四種結構各不相同的抑制劑各做一次劑量梯度：兩株都對四種都敏感，而把壞掉的那個基因補回去，敏感度就消失了。',
      rules: ['w_offtarget'], supports: ['w_both'],
      src: 'B', where: 'Main — To test our hypothesis, we treated the irs1 and irs1SF cell lines' },

    { sample: 's_cho', assay: 'a_clono', arm: 'c_twoway',
      shows: '第二組人接著做那個有名的基因。兩支效價高的專一抑制劑在很低的濃度就對缺陷株有強烈毒性，而野生型親代和用兩種不同方式（整條人類染色體、或表現載體）補回去的兩株都不受影響。他們另外確認：不管缺不缺那個基因，兩支藥對酵素活性的抑制程度是一樣的——所以殺傷不是來自細胞對藥的反應不同。',
      rules: ['w_offtarget', 'w_toxic'], supports: ['w_both'],
      src: 'B', where: 'Main — BRCA2-deficient cells are hypersensitive to inhibitors of PARP' },

    { sample: 's_breast', assay: 'a_clono', arm: 'c_p53',
      shows: '第二組人換到人的乳癌細胞。兩株細胞本身都沒有遺傳突變，一株的另一個關鍵抑癌基因是野生型、另一株是突變的。用一組干擾 RNA 把那個重組基因壓下去之後，抑制劑才顯著降低存活率；沒壓下去的不受影響。兩株的結果一樣，所以這件事和那個抑癌基因的狀態無關。',
      rules: ['w_het'], supports: ['w_both'],
      src: 'B', where: 'Main — BRCA2 defects are associated with familial breast cancer' },

    { sample: 's_si', assay: 'a_clono', arm: 'c_iso',
      shows: '第二組人用基因沉默取代藥物，而且一次分開兩個同源的酵素。同時壓低重組基因和第一型酵素的細胞，群落存活率顯著下降；只壓低第二型酵素沒有效果，而在已經壓低第一型的細胞上再壓第二型也沒有額外毒性。他們自己也指出一個不一致：共同壓低只讓群落形成效率掉了四成，而用藥時缺陷細胞幾乎全死。他們提出兩個可能——干擾 RNA 壓不乾淨那個含量很高的蛋白，或者「抑制活性但蛋白還黏在 DNA 上」比「蛋白不在」更糟。',
      rules: ['w_offtarget'], supports: ['w_both'],
      src: 'B', where: 'Main — There are two DNA damage-activated PARPs present in the nucleus' },

    { sample: 's_ssb', assay: 'a_foci', arm: 'c_marker',
      shows: '第二組人的模型預測：如果小缺口修不好是整件事的源頭，那麼修不好小缺口的細胞應該自發地出現更多傷害焦點，也因此觸發更多修復焦點。他們拿一株那個接合蛋白壞掉的細胞去看，兩種焦點的自發量都顯著升高。這也解釋了為什麼這兩種細胞的姊妹染色分體交換率本來就偏高。',
      rules: ['h_direct', 'h_more'], supports: ['h_gap'],
      src: 'B', where: 'Main — If this model is correct, we predict that cells deficient in other SSB repair proteins' },

    /* ── 給人吃：窗口有多寬 ── */
    { sample: 's_trial2', assay: 'a_resp2', arm: 'c_arms',
      shows: '第三組人做了第二期試驗，六個國家十六個中心，五十四位帶遺傳突變的晚期乳癌病人，兩個世代先後收案而不是隨機分組。高劑量那一組二十七位裡十一位確認客觀反應（百分之四十一，信賴區間二十五到五十九），其中一位完全緩解；低劑量那一組二十七位裡六位（百分之二十二，十一到四十一），沒有完全緩解。疾病穩定兩組都是十二位（百分之四十四）。腫瘤大小變化的中位數，高劑量是減少三成，低劑量只減少百分之七。這些病人都已經接受過中位數三線化療。',
      rules: ['u_noanimal', 'u_chemo'], supports: ['u_window'],
      src: 'C', where: 'Results — The confirmed ORR was higher in cohort 1 than in cohort 2' },

    { sample: 's_trial2', assay: 'a_resp2', arm: 'c_strat',
      shows: '第三組人依基因型和受體狀態分層。高劑量世代：帶第一個基因突變的十八位有九位反應（五成），帶第二個基因突變的九位有兩位（兩成二）。低劑量世代反過來：第一個基因十六位有三位（一成九），第二個基因十一位有三位（兩成七）。三陰性與非三陰性也都看到反應。',
      rules: ['u_inherited'], supports: [],
      why: '兩個世代的基因型方向剛好相反，而每一格只有九到十八個人。這一張看起來像是「哪一個基因比較有效」的答案，其實是小數目在晃。論文自己寫了：這個研究的規模不足以精確估計治療效果。',
      src: 'C', where: 'Results — In the exploratory analyses, objective responses were noted' },

    { sample: 's_trial2', assay: 'a_pfs', arm: 'c_arms',
      shows: '第三組人的存活資料。反應持續時間中位數兩組都在一百四十天上下；臨床獲益率高劑量百分之五十二、低劑量百分之二十六；無惡化存活中位數高劑量五點七個月（四點六到七點四）、低劑量三點八個月（一點九到五點五）。副作用以輕度為主，八成一的病人有相關不良事件，而歸因於試驗藥的三或四級事件佔兩成四，沒有五級事件。高劑量那一組沒有人因不良事件停藥。',
      rules: ['u_chemo'], supports: ['u_window'],
      src: 'C', where: 'Results — Median duration of objective response was 144 days' },

    /* ── 第四與第五組人：讀框被接回來了 ── */
    { sample: 's_pir', assay: 'a_clono', arm: 'c_parent',
      shows: '第四組人用兩種方式從同一株缺陷細胞養出十二個獨立的抗藥選殖——一種是濃度從一奈莫耳一路拉到五十微莫耳，一種是固定在一百奈莫耳長期給。抗藥程度是一千三百七十倍：親代半數存活劑量五點七五奈莫耳，抗藥選殖是七點三五微莫耳。這些選殖對一種交聯劑也抗，可是對一種作用在微管的藥完全不抗。',
      rules: ['n_cross'], supports: ['n_revert'],
      src: 'D', where: 'Main — PIR clones were developed either by a continuous stepwise exposure' },

    { sample: 's_pir', assay: 'a_foci', arm: 'c_marker',
      shows: '第四組人問抗藥是不是因為藥進不去。加藥之後，親代和抗藥選殖的傷害焦點增加的程度完全一樣——所以不是代謝掉或排出去。差別在下一步：親代本來做不出修復焦點，而十二個選殖裡有十一個已經做得出來了，不管是加藥還是照射都一樣。另外用一種交聯劑誘發染色體異常，親代很多、抗藥選殖明顯減少。',
      rules: ['n_efflux', 'h_more'], supports: ['n_revert'],
      src: 'D', where: 'Main — The extent of stalled and collapsed replication forks and DSBs' },

    { sample: 's_pir', assay: 'a_ipwb', arm: 'c_both',
      shows: '第四組人用兩支抗體分別認蛋白的前段和後段。親代那個截短的蛋白只有前段。十二個選殖裡十一個做出一個大小和截短蛋白差不多、可是前後段都認得到的蛋白——中間少了一段。第十二個選殖做出的蛋白幾乎是全長，前後段也都在。這些新蛋白都能進入細胞核，也都還能和那個重組酵素結合。',
      rules: [], supports: ['n_revert'],
      src: 'D', where: 'Main — we investigated whether PIR clones expressed wild-type BRCA2' },

    { sample: 's_pir', assay: 'a_seq2', arm: 'c_parent',
      shows: '第四組人把 cDNA 和基因體 DNA 都定序。十二個選殖全部還帶著原來那個移碼突變，而十一個另外帶著最長到五萬八千個鹼基對的缺失，每一個缺失都剛好把原來那個突變刪掉、把讀框接回來，而且保住了五個重複模組、C 端的核定位序列和結合那個酵素的區域。少掉的是另外三個重複模組和大部分的結合域。第十二個選殖是一個四百五十八個鹼基對的缺失包住原來的突變，做出少一百五十三個胺基酸的近全長蛋白。把這些接回來的基因裝回缺陷細胞，抗藥和修復缺陷都被救回來了。',
      rules: ['n_efflux'], supports: ['n_revert'],
      src: 'D', where: 'Main — Sequencing of complementary DNA and genomic DNA from PIR1-12' },

    { sample: 's_cispl', assay: 'a_seq2', arm: 'c_parent',
      shows: '第五組人同一期用鉑類藥做同一件事：從一千兩百萬個細胞裡選出十四個抗藥選殖。十四個裡有七個的蛋白恢復到接近全長，而這七個在那個外顯子上都另外帶了一個改變——小缺失、插入、缺失加插入、或包住原突變的框內缺失，一共五種不同的次級突變，每一種都把原來的移碼抵銷掉。每一個選殖裡，原來的突變序列和「原突變加上次級突變」的序列同時存在，說明次級突變只發生在重複的兩份裡的一份上。',
      rules: [], supports: ['n_revert'],
      src: 'E', where: 'Main — After selection in cisplatin, we obtained 14 cisplatin-resistant Capan-1 clones' },

    { sample: 's_cispl', assay: 'a_foci', arm: 'c_parent',
      shows: '第五組人把另外七個選殖也查了。那七個抗藥選殖的蛋白仍然測不到，而且在那個基因上沒有任何額外的突變；照射之後的修復焦點，大多數仍然做不出來。更關鍵的是藥物測試：親代和這七個沒有次級突變的選殖，對那個酵素抑制劑都還是敏感的；只有帶次級突變的那七個才抗——雖然他們自己註明，抗藥選殖和親代之間的敏感度差距相對小。',
      rules: ['n_other', 'n_cross'], supports: ['n_revert'],
      src: 'E', where: 'Main — None of the seven cisplatin-resistant clones lacking BRCA2 protein expression' },

    { sample: 's_hcc', assay: 'a_seq2', arm: 'c_const',
      shows: '第五組人另外篩了十二株人類乳癌細胞株，找到一株蛋白有異常。同一位病人的淋巴球細胞株是一個野生型加一個移碼突變；而癌細胞那一份沒有野生型，卻有一個兩千一百三十五個鹼基對的缺失包住原突變和那個外顯子與內含子的交界。這個缺失啟動了外顯子裡兩個隱性的剪接供給位，產生兩個框內缺失的轉錄本，蛋白各少八百八十一和七百三十個胺基酸——可是兩者都保住了單股 DNA 結合域和 C 端的核定位序列，而原來那個截短蛋白兩者都沒有。這一株對鉑類藥有抗性，而用干擾 RNA 把這兩個新蛋白壓掉，抗性就消失了。',
      rules: ['n_efflux'], supports: ['n_revert'],
      src: 'E', where: 'Main — From breast-cancer cell line HCC1428' },

    { sample: 's_recur', assay: 'a_seq2', arm: 'c_const',
      shows: '第五組人最後去看病人。五位帶同一個基因遺傳突變、復發前用過鉑類藥的卵巢癌病人，三位臨床上對藥無反應、兩位還有反應。無反應的其中一位，顯微切割下來的復發腫瘤在兩個單核苷酸多型性上都是半合子——也就是那個基因確實失去了另一份——可是同一份組織裡同時驗到突變序列和野生型序列，說明腫瘤靠基因回復拿回了野生型。作者自己寫下的話是：需要更大規模的臨床研究才能確定這種次級突變在人體腫瘤裡的盛行率和臨床意義。',
      rules: ['n_efflux'], supports: ['n_revert'],
      src: 'E', where: 'Main — Finally, we analysed tissues of five patients with BRCA2 mutations' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_pir', assay: 'a_seq2', arm: 'c_none',
      shows: '第四組人注意到一件事：幾乎每一個缺失的兩端，都帶著一小段彼此相同的序列。在那個重組蛋白壞掉的細胞裡，接合斷裂的工作會落到另外兩條路徑上，而那兩條路徑正是靠對齊短的同源序列、把中間整段刪掉來接的。',
      rules: [], supports: [],
      why: '這一張很漂亮也很重要：讓這些細胞抗藥的那個缺失，很可能正是它們修復缺陷自己造成的。可是它回答的是「缺失怎麼來的」，不是這一關問的四件事。',
      src: 'D', where: 'Main — In the absence of functional BRCA2, single-strand annealing and non-homologous end joining compensate' },

    { sample: 's_pir', assay: 'a_report', arm: 'c_rescue',
      shows: '第五組人用報告基因直接量重組修復。在一株缺陷的倉鼠細胞裡固定位置打一個斷裂：裝野生型基因的細胞，靠重組接通報告基因的比例大約是空載或原突變的五倍；而裝任何一個次級突變構築的，也都把這個比例拉回來。',
      rules: [], supports: [],
      why: '這是把「蛋白看起來接回來了」變成「功能真的回來了」的那一步，所以它是前面那幾張的地基。可是它本身只是確認機制，沒有排除任何一個對手——每一個對手都同意功能回來了會抗藥。',
      src: 'E', where: 'Main — we analysed the homologous-recombination-based DNA double-strand-break repair function' },

    { sample: 's_cispl', assay: 'a_ipwb', arm: 'c_none',
      shows: '第五組人也做了拷貝數。那株缺陷細胞至少有兩份這個基因，表示帶突變的那條染色體被複製過。第四組人這邊，親代和第十二個選殖是三份，而前六個選殖是五份。',
      rules: [], supports: [],
      why: '多出來的份數是次級突變能發生的前提——要有兩份，才可能一份保持原狀、另一份被改回來。可是份數本身不造成抗藥，兩組人的份數也不一樣。',
      src: 'E', where: 'Main — Fluorescence in situ hybridization (FISH) revealed that Capan-1 harbours at least two copies' },

    { sample: 's_trial2', assay: 'a_resp2', arm: 'c_none',
      shows: '第三組人記下一件沒有嚴格判定的觀察：十四位病人裡有十二位在晚期用過鉑類藥，其中七位對那個藥有反應。作者註明這些反應是從病歷紀錄判讀的，沒有依標準嚴格判定。而這十四位裡，只有一位後來對試驗藥有反應。',
      rules: [], supports: [],
      why: '「對鉑類藥有反應的人會不會對這個藥有反應」是一個很自然的猜想，而這一張看起來否定了它。可是分母只有十四、判定方式又不嚴格，所以它什麼都還不能說。要回答這個問題，得在設計時就把它寫成終點。',
      src: 'C', where: 'Results — 12 of 14 patients had been given a platinum salt for advanced disease' },

    { sample: 's_trial2', assay: 'a_pfs', arm: 'c_none',
      shows: '第三組人在試驗中途做了兩次期中分析，兩次都達到事先設定的顯著水準，方向偏向高劑量（十月 p 等於零點零零八、十二月 p 等於零點零零三）。於是低劑量世代的病人被提供調高劑量的選擇，二十三位調高了，其中十一位在調高之前就已經惡化、是在試驗計畫之外用的高劑量。統計上，調高劑量的病人沒有在那個時點被設限，以免引入與結果相關的設限。',
      rules: [], supports: [],
      why: '這一張是試驗方法學上最誠實也最棘手的一頁：兩個世代不是隨機分的、又中途改了劑量，所以兩條存活曲線之間的差距不能當成劑量效應的估計。它不回答這一關的問題，但它決定了前面那些數字能說多重。',
      src: 'C', where: 'Methods — Interim analysis' },

    { sample: 's_hr', assay: 'a_report', arm: 'c_none',
      shows: '那兩株重組基因壞掉的細胞轉染得進去，報告基因測定跑得出來，接通的比例很低。',
      rules: [], supports: [],
      why: '這證實了它們的重組真的壞了，而那是一開始就知道的事。這兩株的用處是問「是不是只有那兩個有名的基因才算」。' },

    { sample: 's_recur', assay: 'a_clono', arm: 'c_none',
      shows: '復發腫瘤的組織是固定過的檢體，長不出群落，存活測定做不了。',
      rules: [], supports: [],
      why: '病人組織的用處是定序，看讀框有沒有被接回來。活細胞的實驗要在細胞株上做。' },

    { sample: 's_ssb', assay: 'a_clono', arm: 'c_none',
      shows: '這一株的群落形成效率量得出來，不加藥時比野生型略低。',
      rules: [], supports: [],
      why: '沒有加藥、也沒有和缺重組的細胞比，一個數字說不出任何機制。這一株的用處是看自發的焦點。' }
  ],

  items: [
    { id: 'two', name: '牆上的兩種補法範例', at: [-5.6, -6.0], is: 'cloth',
      art: { kind: 'rows', title: '兩種補法', rows: [['小破洞', '用針縫'], ['大裂口', '打補釘'], ['兩種都沒', '就完了'] ] },
      look: '兩塊布樣釘在牆上。一塊是細密的縫線，一塊是方正的補釘。湯麗雲說學徒第一年只學縫，「補釘要第三年才教，因為那是救命的」。',
      opens: { samples: ['s_es'], assays: ['a_clono'] } },

    { id: 'oneleft', name: '隔壁那家的招牌', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'badge', ring: '#b8894a', gone: false },
      look: '一塊舊招牌。湯麗雲說那家的老師傅走了，剩下一個會打補釘的學徒，「生意照做，一點事都沒有」。她停了一下：「少一個不要緊，少兩個才要緊。」',
      opens: { arms: ['c_geno'] } },

    { id: 'needle', name: '一盒磨損的針', at: [-6.8, -2.6], is: 'paper',
      art: { kind: 'rows', title: '那一盒針', rows: [['換成假的', '縫不動'], ['洞還在那', '越拖越大'], ['最後', '撐不住'] ] },
      look: '盒子裡混進幾支看起來一樣、但針尖是鈍的。湯麗雲說有一回學徒拿錯了，「布上的洞一個都沒縫上，隔天就裂開一大條」。',
      opens: { samples: ['s_si', 's_weak'], assays: ['a_blot'] } },

    { id: 'ledger', name: '修補紀錄本', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'funnel',
             steps: [['收進來', 1], ['縫得起來', 0.74], ['要打補釘', 0.26], ['兩種都不行', 0.04]],
             mid: [['送修', '100 件'], ['報廢', '4 件']], hidden: false },
      look: '一本記了四十年的本子。湯麗雲翻到一頁：收進來一百件，真正報廢的只有四件，「都是裂到底、又沒人會補的那種」。',
      opens: { samples: ['s_cho', 's_breast'], assays: ['a_karyo', 'a_foci'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'bracket', cap: '兩份好　一份好　都沒有', fine: '中間那一格才是治療窗口' },
      look: '螢幕上停著三條存活曲線，中間那一條幾乎和最上面那一條重疊。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_mitotic', 's_mice'], assays: ['a_cycle', 'a_death', 'a_xeno'] } },

    { id: 'twoshops', name: '隔街另一家裁縫店的帳', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '同一個月，兩家各自算出同一件事', rows: [['這一家問的', '別的縫線也算嗎'], ['那一家問的', '同一條縫線'], ['兩家的答案', '一樣'] ] },
      look: '一本別家的帳搭在自己的帳上，兩本的字跡完全不同。湯麗雲說：「同一個月，兩家互不相識，算出同一件事。這比一家算兩次有力得多。」',
      opens: { samples: ['s_hr', 's_ssb'], assays: ['a_report'], arms: ['c_parent', 'c_twoway', 'c_p53', 'c_iso'] } },

    { id: 'orderbook', name: '一本接單與回覆的紀錄', at: [2.6, -2.6], is: 'chart',
      art: { kind: 'forest', rows: [['高劑量那一批', 0.41, 0.25, 0.59], ['低劑量那一批', 0.22, 0.11, 0.41], ['穩住沒變壞的', 0.44, 0.28, 0.63] ] },
      look: '一本接單紀錄，兩批客人分開記，每一筆都標了結果。湯麗雲翻著說：「兩批不是同時收的，中間還改過一次做法。數字要這樣看才不會騙自己。」',
      opens: { samples: ['s_trial2'], assays: ['a_resp2', 'a_pfs'], arms: ['c_arms', 'c_strat'] } },

    { id: 'patched', name: '被人自己改過的那幾件衣服', at: [-2.6, -6.0], is: 'cloth',
      art: { kind: 'funnel',
             steps: [['選出來的', 1], ['縫線接回來的', 0.5], ['查不出原因的', 0.5], ['換另一種針還是壞', 0.0]],
             mid: [['接回來的那一半', '抗'], ['另一半', '還是怕原來那支針'] ], hidden: true },
      look: '幾件退回來的衣服掛成一排。湯麗雲翻開其中一件的內裡：「這一件自己把線頭接回去了——縫得很醜，少了一截，可是接上了。另外那一半我看不出來它們做了什麼。」',
      opens: { samples: ['s_pir', 's_cispl', 's_hcc', 's_recur'], assays: ['a_seq2', 'a_ipwb'], arms: ['c_both', 'c_const'] } }
  ],

  cast: [
    { id: 'client', name: '湯麗雲', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '小洞用針縫，大裂口打補釘。少一種還撐得住，少兩種就完了。那個藥是不是這個道理？',
        mid: '你查。我最想知道的是：只少一個的那一家，會不會被拖下去。',
        done: '只少一個的沒事，兩種都沒有的才撐不住。那這個藥就用得。'
      },
      asks: [
        { id: 'q_two', cost: 0, q: '為什麼補釘要第三年才教？',
          a: '因為那是救命的。小洞你縫錯了還能拆掉重縫，大裂口補壞了那件衣服就沒了。' },
        { id: 'q_next', cost: 0, q: '隔壁那家後來怎麼了？',
          a: '老師傅走了，剩一個會打補釘的學徒。生意照做，一點事都沒有。少一個不要緊，少兩個才要緊。' },
        { id: 'q_dull', cost: 1, q: '那盒鈍針是怎麼回事？', needs: 'needle',
          a: '學徒拿錯了。那天布上的洞一個都沒縫上，隔天就裂開一大條——洞沒有變多，是沒人補。' }
      ] },

    { id: 'mentor', name: '鄔家寧', role: 'DNA 修復研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：為什麼只有一種細胞會死、細胞裡到底發生了什麼、還有這能不能拿來治病。',
        mid: '第一題有一個答案會害死人：「帶一個突變就會被殺」。數據直接否掉它——你要自己把那一群跑出來。',
        done: '這三行站得住。而且你沒有把中間那一群寫錯。'
      },
      asks: [
        { id: 'q_het', cost: 1, q: '為什麼一定要把只帶一個突變的那一群跑出來？',
          a: '因為那就是治療窗口。正常組織留著一份好的，腫瘤裡那一份沒了。如果一份也會被殺，這個藥根本不能給人。',
          opens: { samples: ['s_es'], arms: ['c_geno'] } },
        { id: 'q_target', cost: 1, q: '怎麼確定是靠擋那個酵素，不是別的作用？',
          a: '兩條路都走得通：用沉默載體把酵素直接壓低，或者拿一支結構像、但擋不住酵素的化合物當對照。兩個都指向同一件事，就很難是別的作用。',
          opens: { samples: ['s_si', 's_weak'], arms: ['c_weak'] } },
        { id: 'q_damage', cost: 1, q: '是傷害變多，還是補不起來？',
          a: '這兩個要分開，而且分得開：去染傷害的焦點。如果兩種細胞的傷害一樣多，那差別就只能在修復那一步。',
          opens: { assays: ['a_foci'], arms: ['c_marker'] } },
        { id: 'q_inherit', cost: 1, q: '一定要是遺傳來的突變嗎？',
          a: '去把一株沒有遺傳突變的癌細胞裡那個基因壓下來，看它會不會變敏感。這一題的答案決定這個藥能給多少人。',
          opens: { samples: ['s_breast'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '祁文瑞', role: '細胞實驗技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。三種基因型一起跑，選擇性才看得出來。' },
        { id: 'q_dead', cost: 1, q: '卡住和死掉怎麼分？',
          a: '週期分析告訴你卡在哪一期，凋亡染色才告訴你死不死。要是還想更確定，把藥拿掉看它恢不恢復。',
          opens: { assays: ['a_cycle', 'a_death'], arms: ['c_time'] } },
        { id: 'q_karyo', cost: 1, q: '染色體要用哪一種檢體？',
          a: '基因型配對過的細胞，固定在分裂中期。癌細胞株的核型本來就亂了，看不出藥做了什麼。',
          opens: { samples: ['s_mitotic'], assays: ['a_karyo'] } }
      ] }
  ],

  board: {
    title: '給湯麗雲的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'why', family: 'why', label: '為什麼只有一種細胞會死',
        options: [
          { id: 'A', text: '兩種補法缺一不可；而只少一種、還留著一份好的，完全不受影響' },
          { id: 'B', text: '這個藥本身有毒，什麼細胞都殺' },
          { id: 'C', text: '帶一個突變就會被殺' },
          { id: 'D', text: '是靠別的作用殺細胞的，不是靠擋那個酵素' }
        ] },
      { id: 'how', family: 'how', label: '細胞裡發生了什麼',
        options: [
          { id: 'A', text: '傷害兩種細胞一樣多，差別在補不補得起來；補不起來的出現斷裂與重排，停在 G2，然後凋亡' },
          { id: 'B', text: '這個藥直接把 DNA 打斷' },
          { id: 'C', text: '缺了基因的細胞受到的傷害本來就比較多' },
          { id: 'D', text: '只是停住不長，沒有真的死' }
        ] },
      { id: 'use', family: 'use', label: '能不能拿來治病',
        options: [
          { id: 'A', text: '能；窗口來自留著的那一份好基因，而決定成敗的是修復有沒有缺陷，不是有沒有遺傳到' },
          { id: 'B', text: '只在培養皿裡成立，活體沒試過' },
          { id: 'C', text: '只能用在帶遺傳突變的人身上' },
          { id: 'D', text: '跟一般化療差不多，沒有比較專一' }
        ] },
      { id: 'undo', family: 'undo', label: '這條路後來怎麼被繞過去的',
        options: [
          { id: 'A', text: '腫瘤在那個壞掉的基因上再長一個突變，把讀框接回來——蛋白缺一段，可是關鍵區域都在。兩組人在同一期各自得到同一個答案；而且選出來的抗藥選殖只有一半是靠這個，另一半什麼都查不出來' },
          { id: 'B', text: '細胞把藥代謝掉或排出去了' },
          { id: 'C', text: '抗藥的細胞全部都是靠把那個基因修回來' },
          { id: 'D', text: '一旦繞過去，所有的藥都會跟著失效' }
        ] }
    ],
    reply: {
      why: '少一個不要緊，少兩個才要緊。我開店四十年就是這樣。',
      how: '洞沒有變多，是沒人補。那盒鈍針那天教會我這件事。',
      use: '隔壁那家還留著一個會補的，所以沒事。原來藥就是走這個縫。',
      undo: '它自己把線頭接回去了，縫得很醜，可是接上了。而你沒有把另外那一半也算進來——我看不出那一半做了什麼，你也老實寫看不出來。這才是帳。'
    }
  },

  papers: [
    { key: 'A', short: 'Farmer 2005', role: '主線：基因型配對的胚幹細胞、傷害與修復焦點、染色體斷裂，以及治療窗口',
      authors: 'Farmer H, McCabe N, Lord CJ, et al.',
      title: 'Targeting the DNA repair defect in BRCA mutant cells as a therapeutic strategy',
      journal: 'Nature', year: 2005, vol: '434', pages: '917-921', pmid: '15829967' },
    { key: 'B', short: 'Bryant 2005', role: '同一期的另一篇，另一組人：從重組路徑其他基因切入，並分開兩個同源酵素',
      authors: 'Bryant HE, Schultz N, Thomas HD, et al.',
      title: 'Specific killing of BRCA2-deficient tumours with inhibitors of poly(ADP-ribose) polymerase',
      journal: 'Nature', year: 2005, vol: '434', pages: '913-917', pmid: '15829966' },
    { key: 'C', short: 'Tutt 2010', role: '給人吃：五十四位病人、兩個先後收案的劑量世代，以及這個設計自己承認的限制',
      authors: 'Tutt A, Robson M, Garber JE, et al.',
      title: 'Oral poly(ADP-ribose) polymerase inhibitor olaparib in patients with BRCA1 or BRCA2 mutations and advanced breast cancer: a proof-of-concept trial',
      journal: 'Lancet', year: 2010, vol: '376', pages: '235-244', pmid: '20609467' },
    { key: 'D', short: 'Edwards 2008', role: '抗藥：十二個選殖裡十一個把讀框接回來，而缺失兩端帶著短的同源序列',
      authors: 'Edwards SL, Brough R, Lord CJ, et al.',
      title: 'Resistance to therapy caused by intragenic deletion in BRCA2',
      journal: 'Nature', year: 2008, vol: '451', pages: '1111-1115', pmid: '18264088' },
    { key: 'E', short: 'Sakai 2008', role: '同一期的另一篇，另一組人：十四個選殖裡只有七個靠這個機制，另外七個查不出原因；還有一位病人的腫瘤真的回復了',
      authors: 'Sakai W, Swisher EM, Karlan BY, et al.',
      title: 'Secondary mutations as a mechanism of cisplatin resistance in BRCA2-mutated cancers',
      journal: 'Nature', year: 2008, vol: '451', pages: '1116-1120', pmid: '18264087' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文裡有兩對是同一期背對背刊出的：發現被兩組人同時做出來，繞過去的機制也被兩組人同時做出來。兩對裡的第二篇都讓答案變得不那麼乾淨——抗藥選殖只有一半是靠把讀框接回來，另一半至今沒有人說得出機制。湯麗雲與裁縫店是為教學而寫。'
};
