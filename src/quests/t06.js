/* T06　兩張相同的入場券
   兩個人拿著同一場、同一區、同一排的票。一個進去了，一個沒有。票沒有問題。

   科學依據：Leidner R 等人，胰臟癌的新抗原 T 細胞受體基因治療（N Engl J Med
   2022;386:2112-2119，PMID 35648703）。全文已讀。每一個帶數字的結果都註明論文
   的哪一段。戲院的收票員是為教學而寫。

   這一關接在 T05 後面。T05 用的那兩個受體，在這裡被裝到另一位病人的 T 細胞上；
   報告裡還有第二位病人，用的是同樣那兩個受體，結果完全相反。入場券一樣，所以
   差別不在票上。

   最重要的一課是那位失敗的病人：作者把常見的逃脫機制全查了一遍——HLA 沒掉、
   標靶沒掉、抗原處理途徑沒有突變、干擾素訊號途徑沒有突變、PD-L1 是陰性——結果
   什麼都沒找到。從 T05 走過來的學生會直接填「HLA 掉了」，而這一關要他們自己把
   那條路走到底，然後寫下「還不知道」。 */

export default {
  id: 't06', hall: 4, door: 0,
  title: '兩張相同的入場券',
  subtitle: '同一張票，兩個結果',
  client: {
    name: '龔秀卿', is: '老戲院的收票員，先生正在等這個治療',
    asks: '我收了三十年的票。有人拿一樣的票進不去，我第一個會去看驗票機，不會說票是假的。醫生說有兩位病人用一樣的東西，一個好了一個沒有——那差在哪裡？'
  },
  room: { shell: 'study', light: 'dusk', dress: 'archive' },
  budget: { credits: 36, label: '調閱與檢驗額度', topup: 8 },

  hypotheses: {
    c_pre:     { family: 'credit', text: '歸給前置化療和高劑量介白素-2；工程化 T 細胞本身沒有觀察到毒性' },
    c_tcell:   { family: 'credit', text: '歸給那些工程化的 T 細胞' },
    c_crs:     { family: 'credit', text: '這就是細胞激素釋放症候群' },
    c_none:    { family: 'credit', text: '這位病人沒有出現什麼不良反應' },

    p_make:    { family: 'same',   text: '差在製造條件和前置用藥，不在輸進去的細胞多寡' },
    p_dose:    { family: 'same',   text: '差在細胞數量，失敗那位打得比較少' },
    p_tcr:     { family: 'same',   text: '差在用的受體不一樣' },
    p_hla:     { family: 'same',   text: '差在兩個人的 HLA 型別不一樣' },

    f_open:    { family: 'fail',   text: '常見的逃脫機制查過一輪都沒有找到，原因仍然不明' },
    f_hla:     { family: 'fail',   text: '腫瘤把 HLA 丟掉了' },
    f_antigen: { family: 'fail',   text: '腫瘤把標靶丟掉了' },
    f_noT:     { family: 'fail',   text: 'T 細胞沒有在體內留下來' }
  },
  families: {
    credit: { truth: 'c_pre',  ask: '這位病人身上的不良反應，該歸給哪一個環節？' },
    same:   { truth: 'p_make', ask: '兩位病人用一樣的受體，結果差在哪裡？',
              sole: '三種錯的講法各被一個結果擋掉：兩邊的細胞數擋「打得比較少」，報告明說兩位用的是同樣那兩個受體，擋掉「受體不一樣」和「HLA 型別不一樣」。這是兩份單一病人的紀錄，每一點就只量過一次。' },
    fail:   { truth: 'f_open', ask: '失敗那位病人，腫瘤是怎麼撐過去的？',
              sole: '定序擋掉「HLA 掉了」和「標靶掉了」，血裡的細胞比例擋掉「細胞沒留下來」。作者自己說還在查，所以這一題的證據鏈就只有這麼長。' }
  },

  samples: [
    { id: 's_product', name: '第一位病人的輸注製品', what: 'cells', cost: 2,
      note: '打進去那一袋的留樣。' },
    { id: 's_blood', name: '第一位病人的周邊血', what: 'cells', cost: 2,
      note: '輸注前、第一個月、第三個月、第六個月。' },
    { id: 's_chart', name: '第一位病人的病歷與用藥紀錄', what: 'records', cost: 1,
      note: '前置用藥、介白素-2 的劑次、每一個副作用和它的時間。' },
    { id: 's_images', name: '第一位病人的逐次影像', what: 'records', cost: 1,
      note: '治療前、第 85 天、第 176 天。' },
    { id: 's_other', name: '第二位病人的完整紀錄', what: 'records', cost: 2,
      note: '同一個團隊、同樣那兩個受體、不一樣的製造條件。' },
    { id: 's_otherlesion', name: '第二位病人惡化病灶的檢體', what: 'cells', cost: 2,
      note: '惡化之後取下來的那一份。' },
    { id: 's_serum', name: '第一位病人的血清', what: 'cells', cost: 2,
      note: '輸注前到出院，逐日留樣。' }
  ],

  assays: [
    { id: 'a_flow', name: '流式細胞分型', needs: ['cells'], cost: 3,
      note: '細胞是哪一種、裝了哪一個受體、佔多少。', blank: '這個方法要細胞檢體。' },
    { id: 'a_react', name: '體外反應測定', needs: ['cells'], cost: 3,
      note: '餵它突變型或野生型，看它認不認。', blank: '這個方法要細胞檢體。' },
    { id: 'a_cytokine', name: '血清細胞激素定量', needs: ['cells'], cost: 3,
      note: '哪幾種、什麼時候衝高。', blank: '這個方法要血清檢體。' },
    { id: 'a_ngs', name: '次世代定序與抗藥機制分析', needs: ['cells'], cost: 3,
      note: 'HLA、標靶、抗原處理途徑、干擾素訊號，一次查完。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_ihc', name: '免疫組織化學染色', needs: ['cells'], cost: 2,
      note: '看切片上某個分子有沒有表現。', blank: '這個方法要組織切片。' },
    { id: 'a_chart', name: '病歷回顧與不良事件歸因', needs: ['records'], cost: 2,
      note: '什麼時候發生、跟著哪一個處置來。', blank: '這要有病歷紀錄。' },
    { id: 'a_ct', name: '影像反應評估', needs: ['records'], cost: 2,
      note: '病灶總和縮小多少。', blank: '這要有影像紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一份檢體自己的結果。' },
    { id: 'c_two', name: '兩位病人相比', note: '同樣的受體，不同的製造與前置用藥。' },
    { id: 'c_time', name: '依時間點分開', note: '輸注前、輸注後各個時間。' },
    { id: 'c_peptide', name: '突變型對野生型', note: '只差一個胺基酸。' },
    { id: 'c_step', name: '依處置環節分開', note: '化療、介白素-2、細胞，各自什麼時候給的。' },
    { id: 'c_tcr', name: '依受體分開', note: '九肽型和十肽型分開數。' },
    { id: 'c_make', name: '依製造條件分開', note: '兩邊的製品是怎麼做出來的。' }
  ],

  runs: [
    /* ── 不良反應該歸給誰 ── */
    { sample: 's_chart', assay: 'a_chart', arm: 'c_step',
      shows: '出現的是短暫、而且本來就預期得到的反應：環磷醯胺帶來噁心和骨髓抑制，高劑量介白素-2 帶來低血壓、轉胺酶上升、寒顫、發燒和疲倦。工程化 T 細胞本身沒有觀察到毒性。',
      rules: ['c_tcell', 'c_none'], supports: ['c_pre'],
      where: 'Results — Neoantigen TCR Gene Therapy' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_time',
      shows: '原本計畫六劑介白素-2，第六劑沒給——因為低血壓需要用升壓劑（phenylephrine 最高每分鐘 65 微克）。嗜中性白血球在第 21 天恢復，血小板在第 28 天恢復。',
      rules: ['c_none'], supports: ['c_pre'],
      where: 'Results — Neoantigen TCR Gene Therapy' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_two',
      shows: '第一位病人在輸注前五天先打了一劑 tocilizumab，目的就是預防細胞激素釋放症候群，後來沒有發生。第二位病人的前置處置裡沒有 tocilizumab，出現了第三級細胞激素釋放症候群和第二級免疫效應細胞相關神經毒性。同樣那兩個受體，差的是前面那一劑。',
      rules: ['c_crs', 'c_tcell'], supports: ['c_pre'],
      where: 'Results — Neoantigen TCR Gene Therapy；Discussion（另一位病人）' },

    /* ── 一樣的受體，差在哪 ── */
    { sample: 's_other', assay: 'a_chart', arm: 'c_make',
      shows: '第一位打了 16.2×10⁹ 個 T 細胞，其中約 91.5% 帶著針對 KRAS G12D 的受體，而且兩種受體都有（九肽型約 29%、十肽型約 71%）。第二位打了 29.6×10⁹ 個，其中 67.7% 帶受體，而且只表現其中一種。打得多的那位是失敗的那位。',
      rules: ['p_dose'], supports: ['p_make'],
      where: 'Results — Neoantigen TCR Gene Therapy；Discussion（另一位病人）' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_none',
      shows: '報告明說：第二位病人用的，就是這篇文章描述的那兩個受 HLA-C*08:02 限制、針對 KRAS G12D 的受體。兩位病人都必須帶那個 HLA 型別，這個療法才可能有用。不一樣的是體外培養條件，以及前置處置裡有沒有 tocilizumab。',
      rules: ['p_tcr', 'p_hla'], supports: ['p_make'],
      where: 'Discussion（另一位病人的製造條件）' },

    { sample: 's_product', assay: 'a_flow', arm: 'c_none',
      shows: '第一位病人的製品裡，85% 是 CD8 陽性、15% 是 CD4 陽性；培養時用的介白素-2、7、21 和轉化生長因子 β 讓這些細胞長成接近組織駐留記憶型的樣子，帶著 CD103、CD69 和 CD49a。',
      rules: [], supports: ['p_make'],
      where: 'Results — Generation of the Infusion Product；Discussion' },

    /* ── 失敗那位的腫瘤是怎麼撐過去的 ── */
    { sample: 's_otherlesion', assay: 'a_ngs', arm: 'c_none',
      shows: '把惡化的病灶拿去定序，常見的抗藥機制一個都沒找到：HLA 沒有缺失、標靶沒有缺失、抗原處理與呈現途徑沒有突變、干擾素 γ 訊號途徑也沒有突變。',
      rules: ['f_hla', 'f_antigen'], supports: ['f_open'],
      where: 'Discussion（另一位病人的抗藥機制分析）' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_time',
      shows: '第二位病人儘管疾病持續惡化，血裡的 T 細胞比例一直很高。他在接受治療後六個月死亡。',
      rules: ['f_noT'], supports: ['f_open'],
      where: 'Discussion（另一位病人的臨床經過）' },

    { sample: 's_otherlesion', assay: 'a_ihc', arm: 'c_none',
      shows: '惡化病灶裡絕大多數的腫瘤細胞和免疫細胞，PD-L1 染色都是陰性。',
      rules: [], supports: ['f_open'],
      where: 'Discussion（另一位病人的 PD-L1 染色）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_images', assay: 'a_ct', arm: 'c_time',
      shows: '第一位病人治療後一個月，肺部病灶縮小，整體部分反應 62%；到第六個月是 72%，而且還在持續。',
      rules: [], supports: [],
      why: '這說明第一位有效，不說明兩位差在哪、也不說明第二位為什麼失敗。',
      where: 'Results — Clinical Evaluation' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_time',
      shows: '第一位病人輸進去的細胞，在第一個月約佔全部 T 細胞的 13%，第三個月 3.3%，第六個月 2.4%。',
      rules: [], supports: [],
      why: '一個人的細胞留了多久，分不開你手上任何一組講法。要比，第三欄得填「兩位病人相比」。',
      where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_tcr',
      shows: '第六個月時，留下來的細胞裡九肽型佔 34%、十肽型佔 66%，和輸注時的比例差不多。',
      rules: [], supports: [],
      why: '兩種受體一樣撐得住，這很有意思，但它不回答這三個問題。',
      where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_serum', assay: 'a_cytokine', arm: 'c_time',
      shows: '干擾素 γ、腫瘤壞死因子、GM-CSF 和 CCL4 在輸注前都很低，輸注後第一天衝到最高。第 11 天出院時干擾素 γ 仍比基礎值高。',
      rules: [], supports: [],
      why: '細胞激素上升代表細胞活化了。它不說這些症狀該歸給誰——要歸因，得把每一個處置的時間排出來。',
      where: 'Results — Analysis of Serum Cytokine Levels' },

    { sample: 's_product', assay: 'a_react', arm: 'c_peptide',
      shows: '製品只對突變型的 KRAS G12D 起反應，分泌大量干擾素 γ 和腫瘤壞死因子；餵野生型沒有反應。',
      rules: [], supports: [],
      why: '製品的專一性沒有問題——這正是為什麼答案不在票上。這一張分不開任何一種講法。',
      where: 'Results — Neoantigen TCR Gene Therapy；Figure 1B' },

    { sample: 's_blood', assay: 'a_react', arm: 'c_peptide',
      shows: '第三個月時血裡還留著的那些細胞，餵突變型胜肽仍然會做出干擾素 γ 和腫瘤壞死因子。',
      rules: [], supports: [],
      why: '這說的是第一位病人的細胞還能工作，不說第二位的腫瘤靠什麼撐過去。',
      where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_none',
      shows: '病人 71 歲，胰頭腺癌，先前做過 FOLFIRINOX、Whipple 手術、輔助化學放射治療，之後又接受過一次腫瘤浸潤淋巴球治療但六個月內惡化。腫瘤 PD-L1 比例分數小於 1%，微衛星穩定，腫瘤突變負荷每百萬鹼基 8.9 個。',
      rules: [], supports: [],
      why: '這是病史和基準線，描述收了什麼樣的病人，不回答你那三個問題。',
      where: 'Case Report' },

    { sample: 's_otherlesion', assay: 'a_flow', arm: 'c_none',
      shows: '惡化病灶的檢體量不足以做流式分型。',
      rules: [], supports: [],
      why: '這個檢體回答得了定序和染色的問題，回答不了流式的問題。換個方法再送一張。' },

    { sample: 's_product', assay: 'a_ngs', arm: 'c_none',
      shows: '對輸注製品定序只會驗到病人自己的基因，加上送進去的那段受體序列。',
      rules: [], supports: [],
      why: '抗藥機制要在腫瘤身上查，不是在製品上查。' },

    { sample: 's_images', assay: 'a_ct', arm: 'c_two',
      shows: '第二位病人一個月後的影像顯示肺部病灶輕微縮小、肝臟病灶穩定，之後轉為惡化。',
      rules: [], supports: [],
      why: '影像告訴你他失敗了，不告訴你腫瘤是靠什麼撐過去的。那要靠惡化病灶的檢體。',
      where: 'Discussion（另一位病人的影像）' }
  ],

  items: [
    { id: 'tickets', name: '兩張並排的票根', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'badge', ring: '#c9a35c', gone: false },
      look: '玻璃壓克力下面壓著兩張票根，同一場、同一區、同一排。龔秀卿說她留著這兩張是為了提醒自己：「票一樣的時候，問題一定在別的地方。」',
      opens: { samples: ['s_other'], assays: ['a_chart'] } },

    { id: 'gate', name: '驗票機的維修紀錄', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '驗票機', rows: [['票沒問題', '還是進不去'], ['機器', '要調'], ['兩台', '設定不同'] ] },
      look: '維修簿上寫著兩台驗票機的設定不一樣，所以同樣的票在一台過、在另一台不過。龔秀卿在旁邊補了一句：「後來我們統一設定，就沒事了。」',
      opens: { samples: ['s_product'], assays: ['a_flow'] } },

    { id: 'premed', name: '入場前的廣播稿', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'rows', title: '入場前', rows: [['先廣播', '秩序好'], ['沒廣播', '擠成一團'], ['同一群人', '兩種結果'] ] },
      look: '兩張廣播稿，一張有唸、一張漏了。龔秀卿說有唸的那場人潮很順，漏掉的那場擠成一團。「同一群人，差在前面那三十秒。」',
      opens: { samples: ['s_chart', 's_serum'], assays: ['a_cytokine'] } },

    { id: 'logbook', name: '散場後的查核表', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'rows', title: '查了一輪', rows: [['票', '沒問題'], ['機器', '沒問題'], ['那是什麼', '還沒查到'] ] },
      look: '查核表上每一項都打了勾，最後一行空著。龔秀卿說那場到現在還沒查出原因：「每一樣都正常，可是人就是沒進去。我把它留著沒結案。」',
      opens: { samples: ['s_otherlesion'], assays: ['a_ngs', 'a_ihc'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '血中比例', pts: [[0, 0.02], [30, 0.85], [90, 0.22], [176, 0.16]], open: false, xlab: '天' },
      look: '螢幕上停著一條下降的曲線，後段拉得很平。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_blood', 's_images'], assays: ['a_react', 'a_ct'] } }
  ],

  cast: [
    { id: 'client', name: '龔秀卿', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '票一樣的時候，問題一定在別的地方。我收了三十年的票，這句話我很確定。',
        mid: '你慢慢查。查不出來你就告訴我查不出來——我那張查核表也還空著一行。',
        done: '所以第二個人的那一行，到現在還是空的。那就寫空的，不要亂填。'
      },
      asks: [
        { id: 'q_same', cost: 0, q: '您為什麼留著那兩張票根？',
          a: '提醒我自己。那天我差點說客人的票是假的，後來才發現是我們兩台機器設定不一樣。' },
        { id: 'q_radio', cost: 0, q: '那個廣播稿差在哪裡？',
          a: '有唸的那場人潮很順，漏掉的那場擠成一團。同一群人，差在前面那三十秒。' },
        { id: 'q_open', cost: 1, q: '那張查核表為什麼不結案？', needs: 'logbook',
          a: '因為每一樣都正常，我還是不知道為什麼。寫「不明」不好看，可是寫一個我沒查到的原因更糟。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這位病人的不良反應該歸給誰、兩位病人差在哪、還有失敗那位的腫瘤靠什麼撐過去。',
        mid: '最後那一題，你可能查到最後只能寫「還不知道」。那也是答案，前提是你真的查過。',
        done: '這三行，站得住——包括那個「還不知道」。'
      },
      asks: [
        { id: 'q_attr', cost: 1, q: '不良反應怎麼歸因？',
          a: '把每一個處置的時間排出來，看症狀跟著哪一個來。化療、介白素-2、細胞，三個時間不一樣。',
          opens: { samples: ['s_chart'], assays: ['a_chart'] } },
        { id: 'q_escape', cost: 1, q: '腫瘤逃脫有哪些常見機制？',
          a: 'HLA 缺失、標靶缺失、抗原處理途徑壞掉、干擾素訊號途徑壞掉。一次定序可以一起查。查完沒有，就是沒有。',
          opens: { samples: ['s_otherlesion'], assays: ['a_ngs'] } },
        { id: 'q_t05', cost: 1, q: '上一個案子是 HLA 掉了，這裡也是嗎？',
          a: '不要假設。上一個案子查出來是 HLA 掉了，這一個你得自己查。同樣的機制不會每次都成立。',
          opens: { assays: ['a_ngs'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '侯承佑', role: '細胞製備技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照做，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個病人的數字自己站著，分不開兩個人差在哪。' },
        { id: 'q_make', cost: 1, q: '製造條件會差到哪裡去？',
          a: '培養時餵什麼細胞激素，會決定長出來的細胞是哪一種狀態。同樣的受體裝在不一樣的細胞上，結果可以差很多。',
          opens: { samples: ['s_product'], assays: ['a_flow'] } },
        { id: 'q_neg', cost: 1, q: '查完什麼都沒找到，這能寫嗎？',
          a: '能，而且要寫清楚你查了哪些、每一個的結果。寫「不明」跟沒查過是兩回事——差別就在那張清單。',
          opens: { assays: ['a_ihc'] } }
      ] }
  ],

  board: {
    title: '給龔秀卿的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'credit', family: 'credit', label: '不良反應歸給哪一個環節',
        options: [
          { id: 'A', text: '前置化療和高劑量介白素-2；細胞本身沒有觀察到毒性' },
          { id: 'B', text: '那些工程化的 T 細胞' },
          { id: 'C', text: '這就是細胞激素釋放症候群' },
          { id: 'D', text: '這位病人沒有什麼不良反應' }
        ] },
      { id: 'same', family: 'same', label: '兩位病人差在哪',
        options: [
          { id: 'A', text: '製造條件和前置用藥；不是細胞打得多或少' },
          { id: 'B', text: '細胞數量，失敗那位打得比較少' },
          { id: 'C', text: '用的受體不一樣' },
          { id: 'D', text: 'HLA 型別不一樣' }
        ] },
      { id: 'fail', family: 'fail', label: '失敗那位的腫瘤靠什麼撐過去',
        options: [
          { id: 'A', text: '常見機制查過一輪都沒找到，原因仍然不明' },
          { id: 'B', text: '腫瘤把 HLA 丟掉了' },
          { id: 'C', text: '腫瘤把標靶丟掉了' },
          { id: 'D', text: 'T 細胞沒有留下來' }
        ] }
    ],
    reply: {
      credit: '所以難過的那幾天是前面的藥，不是細胞。這對我先生來說差很多。',
      same: '兩台驗票機設定不一樣。票是一樣的——我當年就該先查機器。',
      fail: '查了一輪什麼都沒找到，就寫沒找到。我那張查核表也是這樣空著，我不會亂填一行。'
    }
  },

  paper: {
    authors: 'Leidner R, Sanjuan Silva N, Huang H, et al.',
    title: 'Neoantigen T-Cell Receptor Gene Therapy in Pancreatic Cancer',
    journal: 'N Engl J Med', year: 2022, vol: '386', pages: '2112-2119', pmid: '35648703',
    note: '這一關的數字出自這篇報告，包含它在討論裡描述的第二位病人。龔秀卿與戲院是為教學寫的。'
  }
};
