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
  budget: { credits: 44, label: '試劑與動物房額度', topup: 8 },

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
    u_chemo:     { family: 'use',  text: '跟一般化療差不多，沒有比較專一' }
  },
  families: {
    why: { truth: 'w_both',   ask: '為什麼只有缺了那個基因的細胞會死？' },
    how: { truth: 'h_gap',    ask: '擋掉那個酵素之後，細胞裡到底發生了什麼？' },
    use: { truth: 'u_window', ask: '這能拿來治病嗎？窗口在哪裡？' }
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
      note: '把細胞植進去會長出腫瘤，可以在活體裡給藥。' }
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
      note: '植入之後給藥，看長不長得出腫瘤。', blank: '這個方法要帶腫瘤的動物。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一株自己的結果。' },
    { id: 'c_geno', name: '依基因型分開', note: '兩份好的、一份好的、沒有好的，三群一起比。' },
    { id: 'c_weak', name: '對照活性很弱的同類化合物', note: '化學結構像，可是擋不住那個酵素。' },
    { id: 'c_time', name: '依暴露時間分開', note: '二十四小時一組、四十八小時一組。' },
    { id: 'c_chemo', name: '對照一般化療藥', note: '同一批細胞，換成常規的細胞毒藥物。' },
    { id: 'c_marker', name: '兩種焦點各染一次', note: '一種標傷害、一種標修復。' },
    { id: 'c_rescue', name: '對照補回基因的那一株', note: '缺的那一株和補回去的那一株。' }
  ],

  runs: [
    /* ── 為什麼只有一種細胞會死 ── */
    { sample: 's_es', assay: 'a_clono', arm: 'c_geno',
      shows: '三種基因型一起比。缺了好基因的細胞對這個抑制劑極度敏感：半數存活劑量一株是 35 奈莫耳、另一株是 15 奈莫耳，而兩份好基因的細胞要大約 2 微莫耳——相差 57 倍和 133 倍。關鍵的是中間那一群：只帶一個突變、還留著一份好基因的細胞，沒有表現出任何選擇性的敏感。',
      rules: ['w_toxic', 'w_het'], supports: ['w_both'],
      where: 'Results — 第三段；Figure 1c' },

    { sample: 's_si', assay: 'a_clono', arm: 'c_geno',
      shows: '不用藥，改用沉默載體把那個酵素的量直接壓低（墨點確認壓下去了）：缺了好基因的細胞群落形成明顯減少，兩份好基因的細胞受影響小得多（P 小於 0.05）。',
      rules: ['w_offtarget'], supports: ['w_both'],
      where: 'Results — 第二段；Figure 1a, 1b' },

    { sample: 's_weak', assay: 'a_clono', arm: 'c_weak',
      shows: '那一支化學結構相近、但擋不住那個酵素的化合物（對酵素的半數抑制濃度 730 奈莫耳，另兩支是 3.2 和 3.4 奈莫耳），對缺了好基因的細胞完全沒有選擇性的效果。',
      rules: ['w_offtarget'], supports: ['w_both'],
      where: 'Results — 第三段' },

    { sample: 's_cho', assay: 'a_clono', arm: 'c_rescue',
      shows: '換成倉鼠的卵巢細胞：缺了那個基因的那一株，比把基因補回去的那一株敏感一千倍以上。',
      rules: ['w_toxic', 'u_inherited'], supports: ['w_both'],
      where: 'Results — 第三段（補充圖 3a）' },

    /* ── 細胞裡發生了什麼 ── */
    { sample: 's_es', assay: 'a_foci', arm: 'c_marker',
      shows: '兩種焦點各染一次。標傷害的那一種：給藥之後兩種細胞都出現，而且「程度相同」——傷害的多少跟那兩個基因沒有關係。用沉默載體壓低酵素也一樣會出現，所以不是藥在搞怪。標修復的那一種：兩份好基因的細胞隨劑量增加而增加，缺了好基因的細胞不管給多少，一個都不出現。',
      rules: ['h_more', 'h_direct'], supports: ['h_gap'],
      where: 'Results — 第五、六段；Figure 2a, 2b' },

    { sample: 's_mitotic', assay: 'a_karyo', arm: 'c_geno',
      shows: '同樣的劑量下，缺了好基因的細胞出現大量明顯的異常：染色分體斷裂，還有三輻、四輻這類複雜的重排。兩份好基因的細胞在同一個劑量下很少看到。',
      rules: ['h_direct'], supports: ['h_gap'],
      where: 'Results — 第四段；Figure 1f' },

    { sample: 's_es', assay: 'a_death', arm: 'c_time',
      shows: '四十八小時之後，凋亡染色顯示凋亡的細胞明顯增加。',
      rules: ['h_arrest'], supports: ['h_gap'],
      where: 'Results — 第四段；Figure 1e' },

    { sample: 's_es', assay: 'a_clono', arm: 'c_time',
      shows: '把藥拿掉再看：這個效果來得快，而且不可逆。細胞沒有在移除藥物之後恢復生長。',
      rules: ['h_arrest'], supports: ['h_gap'],
      where: 'Results — 第三段（補充圖 2）' },

    /* ── 能不能拿來治病 ── */
    { sample: 's_mice', assay: 'a_xeno', arm: 'c_geno',
      shows: '把細胞植進無胸腺小鼠再給藥：缺了好基因的那一組，腫瘤形成被嚴重抑制（對比同基因型打空白對照的那一組，P 等於 0.03）。而且這個抑制是有選擇性的——植入兩份好基因細胞、同樣給藥的那一組，照樣長出腫瘤（兩組相比 P 等於 0.01）。另一次獨立實驗得到相近的結果。',
      rules: ['u_noanimal'], supports: ['u_window'],
      where: 'Results — 第七段；Figure 3' },

    { sample: 's_es', assay: 'a_clono', arm: 'c_chemo',
      shows: '同一批細胞換成常規的細胞毒化療藥：缺了好基因的細胞也比較敏感，但只有大約三倍。擋那個酵素是 57 倍和 133 倍。',
      rules: ['u_chemo'], supports: ['u_window'],
      where: 'Results — 第三段' },

    { sample: 's_breast', assay: 'a_clono', arm: 'c_geno',
      shows: '一株本身沒有遺傳突變的人類乳癌細胞：用干擾 RNA 把那個基因的訊息 RNA 壓下去，它就變得對這個抑制劑敏感。',
      rules: ['u_inherited'], supports: ['u_window'],
      where: 'Results — 第三段（補充圖 3b）' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_es', assay: 'a_cycle', arm: 'c_time',
      shows: '給藥二十四小時之後，大量細胞卡在四倍體的 DNA 含量，代表停在 G2 或 M 期。超過 85% 沒有被 M 期的標記染上，所以主要是停在 G2。',
      rules: [], supports: ['h_gap'],
      why: '這說清楚了細胞卡在哪一期，很有用——可是「卡住」和「死掉」是兩件事，而且它分不開傷害多少的問題。要分開那兩個，一個要看凋亡染色，一個要看傷害的焦點。',
      where: 'Results — 第四段；Figure 1d' },

    { sample: 's_si', assay: 'a_blot', arm: 'c_none',
      shows: '墨點確認沉默載體把那個酵素的蛋白量壓下去了，對照載體沒有。',
      rules: [], supports: [],
      why: '這是沉默實驗必須附的品管，證明你壓到了東西。它本身不回答任何一個問題。',
      where: 'Results — 第二段；Figure 1a' },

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
      why: '抹片是給染色體看的。凋亡染色要活細胞。' }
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
      opens: { samples: ['s_mitotic', 's_mice'], assays: ['a_cycle', 'a_death', 'a_xeno'] } }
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
        ] }
    ],
    reply: {
      why: '少一個不要緊，少兩個才要緊。我開店四十年就是這樣。',
      how: '洞沒有變多，是沒人補。那盒鈍針那天教會我這件事。',
      use: '隔壁那家還留著一個會補的，所以沒事。原來藥就是走這個縫。'
    }
  },

  paper: {
    authors: 'Farmer H, McCabe N, Lord CJ, et al.',
    title: 'Targeting the DNA repair defect in BRCA mutant cells as a therapeutic strategy',
    journal: 'Nature', year: 2005, vol: '434', pages: '917-921', pmid: '15829967',
    note: '這一關的每一個數字都出自這篇論文。湯麗雲與裁縫店是為教學寫的。'
  }
};
