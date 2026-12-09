/* M08　手術前的空白日曆
   驗貨員說，貨進了保稅倉到放行，中間那幾天日曆上是空的。那幾天你可以開箱看裡面；
   放行之後，你只剩一疊單據。

   科學依據：Mellinghoff IK 等人，vorasidenib 與 ivosidenib 用於帶 IDH1 突變的低度
   膠質瘤：一項隨機、手術前後期第一期試驗（Nat Med 2023;29:615-622，PMID 36823302）。
   全文已讀。每一個帶數字的結果都註明論文的哪一段。保稅倉和驗貨員是為教學而寫。

   這一關要教的是「開箱的那幾天」。病人本來就要開刀，所以手術前那 28 天給藥，
   刀下來的組織就能直接回答一個血液檢查永遠答不了的問題：藥到得了腦子裡嗎、
   有沒有真的擋住那個酵素。

   兩個陷阱。一是血中濃度夠高不代表組織裡夠高——兩支藥的組織血液比差很多。
   二是下游那一串變化全是相關性分析，論文自己標明是探索性的。 */

export default {
  id: 'm08', hall: 3, door: 2,
  title: '手術前的空白日曆',
  subtitle: '開刀前那幾天，可以問到什麼別的時候問不到的？',
  client: {
    name: '霍秉謙', is: '港區做了二十二年的驗貨員，姪女在神經外科當研究護理師',
    asks: '貨進保稅倉到放行，中間那幾天日曆上是空的。那幾天我可以開箱；放行之後我只剩單據。我姪女說他們有個試驗就是在開刀前那幾天做的——我想知道他們開箱看到了什麼。'
  },
  room: { shell: 'clinic', light: 'morning', dress: 'market' },
  budget: { credits: 42, label: '檢驗與分析額度', topup: 8 },

  hypotheses: {
    r_in:      { family: 'reach', text: '到得了，也擋住了：刀下來的腫瘤裡那個代謝物降了九成以上，而且腫瘤裡的藥物濃度遠高於擋住突變酵素所需的濃度' },
    r_blood:   { family: 'reach', text: '量血中濃度就夠了，不必取組織' },
    r_out:     { family: 'reach', text: '藥進不了腦，所以組織裡測不到變化' },
    r_noise:   { family: 'reach', text: '那個代謝物本來起伏就很大，降低只是自然波動' },

    d_chain:   { family: 'down',  text: '跟著變的有一串：羥甲基化上升、增生指標下降、一個特徵性的表現特徵被反轉、干擾素路徑上調、浸潤的 T 細胞增加——但這些全是相關性分析，論文自己標明是探索性的' },
    d_none:    { family: 'down',  text: '什麼都沒有跟著變' },
    d_methyl:  { family: 'down',  text: '甲基化本身跟著降低了' },
    d_proved:  { family: 'down',  text: '這些已經證明是擋住那個酵素造成的' },

    p_tissue:  { family: 'pick',  text: '選組織裡抑制比較一致、組織血液比比較高的那一支；安全性兩支都可接受，而早期的反應率不能用來選藥，因為這個試驗不是為了比療效設計的' },
    p_orr:     { family: 'pick',  text: '選早期腫瘤反應率比較高的那一支' },
    p_same:    { family: 'pick',  text: '兩支一樣，隨便選' },
    p_tox:     { family: 'pick',  text: '其中一支明顯比較毒，所以選另一支' }
  },
  families: {
    reach: { truth: 'r_in',     ask: '這個藥到得了腦子裡的腫瘤，而且真的擋住了那個酵素嗎？' },
    down:  { truth: 'd_chain',  ask: '擋住之後，腫瘤裡跟著變了什麼？' },
    pick:  { truth: 'p_tissue', ask: '要把哪一支推進下一期？' }
  },

  samples: [
    { id: 's_tissue', name: '手術取下的腫瘤組織', what: 'cells', cost: 3,
      note: '術前給藥 28 天，刀下來就送檢；沒給藥的對照組也有。' },
    { id: 's_archive', name: '過去手術留下的庫存組織', what: 'cells', cost: 2,
      note: '帶突變的和野生型的都有，當外部參考範圍用。' },
    { id: 's_paired', name: '同一位病人前後兩次手術的配對組織', what: 'cells', cost: 3,
      note: '第一次是過去的庫存，第二次是這次給藥後的。' },
    { id: 's_plasma', name: '血液', what: 'records', cost: 1,
      note: '每一位病人的藥物血中濃度。' },
    { id: 's_plan', name: '試驗計畫書與統計分析計畫', what: 'records', cost: 1,
      note: '隨機分配怎麼做、主要指標是哪一個、哪些分析事先寫好了。' },
    { id: 's_ae', name: '不良事件與用藥紀錄', what: 'records', cost: 1,
      note: '每一位病人的事件分級、以及後來為什麼停藥。' },
    { id: 's_mri', name: '術後追蹤的影像', what: 'records', cost: 2,
      note: '術後繼續服藥的病人，腫瘤大小的變化。' },
    { id: 's_ffpe', name: '包埋好的組織切片', what: 'cells', cost: 2,
      note: '可以染色，看細胞怎麼分布。' }
  ],

  assays: [
    { id: 'a_metab', name: '組織代謝物定量', needs: ['cells'], cost: 3,
      note: '每公克組織多少微克，也可以照腫瘤細胞比例校正。', blank: '這個方法要組織檢體。' },
    { id: 'a_drug', name: '藥物濃度測定', needs: ['cells', 'records'], cost: 3,
      note: '組織裡和血液裡各量一次，可以算比值。', blank: '這個方法要組織或血液。' },
    { id: 'a_epi', name: 'DNA 修飾分析', needs: ['cells'], cost: 3,
      note: '羥甲基化和甲基化分開量。', blank: '這個方法要組織檢體。' },
    { id: 'a_rna', name: '全基因體表現分析', needs: ['cells'], cost: 4,
      note: '照既有的路徑註解去看哪些路徑動了。', blank: '這個方法要組織檢體。' },
    { id: 'a_ihc', name: '免疫組織化學染色', needs: ['cells'], cost: 2,
      note: '增生指標、還有浸潤的 T 細胞密度。', blank: '這個方法要包埋好的切片。' },
    { id: 'a_chart', name: '病歷與事件歸因', needs: ['records'], cost: 2,
      note: '分級、時序、停藥原因。', blank: '這個方法要紀錄。' },
    { id: 'a_resp', name: '影像反應評估', needs: ['records'], cost: 2,
      note: '腫瘤大小的變化，算客觀反應率和信賴區間。', blank: '這個方法要影像紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_untreated', name: '對照同時隨機分到不給藥的那一組', note: '試驗內部的對照組，同一批病人隨機分出來的。' },
    { id: 'c_external', name: '對照過去的庫存組織', note: '外部參考範圍，不是隨機分出來的。' },
    { id: 'c_drug', name: '兩支藥分開比', note: '同樣的設計，兩支藥各自看。' },
    { id: 'c_ratio', name: '組織對血液', note: '同一位病人兩邊都量，算比值。' },
    { id: 'c_level', name: '依組織裡代謝物高低排開', note: '不是分組，是照濃度拉成一條線看趨勢。' },
    { id: 'c_prepost', name: '同一位病人前後兩次手術', note: '配對比較。' }
  ],

  runs: [
    /* ── 到得了嗎、擋住了嗎 ── */
    { sample: 's_tissue', assay: 'a_metab', arm: 'c_untreated',
      shows: '40 位病人的組織進了分析，包括全部 5 位隨機分到不給藥的。沒給藥那一組的腫瘤代謝物平均是每公克 154.9 微克（標準差 146.9）。給藥的：較高劑量那一支是 8.9（標準差 4.1），另一支較高劑量是 20.9（標準差 30.7）。相對於全部未治療對照，後驗平均降幅分別是 92.6%（95% 可信區間 76.1 到 97.6）和 91.1%（72.0 到 97.0）。',
      rules: ['r_out', 'r_noise'], supports: ['r_in'],
      where: 'Results — Tumor 2-HG and drug concentrations；Figure 2a' },

    { sample: 's_tissue', assay: 'a_drug', arm: 'c_ratio',
      shows: '兩支藥在腫瘤組織裡的濃度都遠高於擋住那個突變酵素所需的半數抑制濃度。可是組織對血液的比值，兩支差很多——其中一支明顯高得多。',
      rules: ['r_blood', 'p_same'], supports: ['r_in', 'p_tissue'],
      where: 'Results — Tumor 2-HG and drug concentrations（補充表 1）' },

    { sample: 's_tissue', assay: 'a_metab', arm: 'c_drug',
      shows: '把兩支藥的組織結果擺在一起看離散程度：一支的平均 8.9、標準差 4.1；另一支平均 20.9、標準差 30.7。照腫瘤細胞比例校正之後，每一組的變異都變小了。論文的結論是其中一支的組織抑制比較一致。',
      rules: ['r_blood', 'p_same'], supports: ['r_in', 'p_tissue'],
      where: 'Results — Tumor 2-HG and drug concentrations；Discussion' },

    /* ── 跟著變了什麼 ── */
    { sample: 's_tissue', assay: 'a_epi', arm: 'c_level',
      shows: '兩種 DNA 修飾分開量。羥甲基化和組織代謝物濃度呈反向相關——代謝物越低，羥甲基化越高。甲基化則和代謝物濃度沒有相關。',
      rules: ['d_methyl', 'd_none'], supports: ['d_chain'],
      where: 'Results — IDH pathway-related changes；Figure 2c' },

    { sample: 's_ffpe', assay: 'a_ihc', arm: 'c_level',
      shows: '增生指標的陽性細胞比例和組織代謝物濃度正相關，照腫瘤細胞比例校正之後還成立。浸潤的 T 細胞密度則是反向相關——代謝物越低，T 細胞越多。',
      rules: ['d_none'], supports: ['d_chain'],
      where: 'Results — IDH pathway-related changes；Figure 2b, 2g' },

    { sample: 's_tissue', assay: 'a_rna', arm: 'c_level',
      shows: '代謝物低的時候，一個這類腫瘤特徵性的表現特徵被反轉，和幹細胞性質有關的基因下調。路徑分析裡上調最明顯的是兩條干擾素路徑，而和細胞週期進程有關的那一組被壓下去。線性回歸找出 762 個隨代謝物抑制而被誘導或抑制的基因。',
      rules: ['d_none'], supports: ['d_chain'],
      where: 'Results — IDH pathway-related changes；Figure 2d, 2e' },

    { sample: 's_plan', assay: 'a_chart', arm: 'c_level',
      shows: '看這些分析是怎麼做的：它們全是在接受治療的病人之間、照組織代謝物濃度高低拉成一條線做的簡單線性回歸，P 值做過多重比較校正，論文把整段標為探索性分析。隨機分組的那一層只用在代謝物的主要指標上，沒有用在下游這一串。',
      rules: ['d_proved'], supports: ['d_chain'],
      where: 'Abstract；Results — IDH pathway-related changes；Figure 2 legend' },

    { sample: 's_paired', assay: 'a_ihc', arm: 'c_prepost',
      shows: '同一位病人前後兩次手術的配對分析顯示，要讓 T 細胞浸潤進來、以及壓住腫瘤細胞增生，代謝物得抑制得更完全才行。論文用的字是「顯示」，不是「證明」。',
      rules: ['d_proved'], supports: ['d_chain'],
      where: 'Results — IDH pathway-related changes（延伸資料圖 7）' },

    /* ── 要選哪一支 ── */
    { sample: 's_ae', assay: 'a_chart', arm: 'c_drug',
      shows: '全部病人都照原定計畫進手術，沒有任何因為治療而延遲。兩支藥都耐受良好。第三級以上的事件：一支是 24 位裡 7 位（29.2%），另一支是 25 位裡 6 位（24.0%）。',
      rules: ['p_tox'], supports: ['p_tissue'],
      where: 'Results — Safety；Table 2' },

    { sample: 's_ae', assay: 'a_chart', arm: 'c_none',
      shows: '分析截點時，一支還有 24 位裡 17 位（70.8%）在服藥，停藥的原因是疾病惡化 5 位、醫師判斷 2 位；另一支還有 25 位裡 15 位（60.0%），停藥原因是術後未續用 3 位、疾病惡化 6 位、不良事件 1 位（4.0%）。',
      rules: ['p_tox'], supports: ['p_tissue'],
      where: 'Results — Patient characteristics' },

    { sample: 's_mri', assay: 'a_resp', arm: 'c_drug',
      shows: '術後繼續服藥的客觀反應率：一支較高劑量是 42.9%（95% 信賴區間 17.7 到 71.1），另一支較高劑量是 35.7%（12.8 到 64.9）。兩個區間重疊得很厲害。而且 11 位術後沒有殘餘病灶的病人，只要沒有記錄到惡化就算作疾病穩定。',
      rules: ['p_orr'], supports: ['p_tissue'],
      where: 'Results — Preliminary assessment of antitumor activity；補充表 5' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_archive', assay: 'a_metab', arm: 'c_external',
      shows: '過去手術留下的庫存組織：野生型的腫瘤平均每公克 3.7 微克（標準差 3.1），帶突變的平均 276.8（標準差 231.4）。',
      rules: [], supports: ['r_in'],
      why: '這給了你一個參考範圍，很有用——可是庫存組織不是隨機分出來的，年代、取材、保存都不一樣。要排除「本來起伏就大」，你需要的是試驗內部那一組隨機分到不給藥的病人。',
      where: 'Results — Tumor 2-HG and drug concentrations' },

    { sample: 's_plasma', assay: 'a_drug', arm: 'c_drug',
      shows: '兩支藥的血中濃度都量得到，而且都達到預期的暴露量。',
      rules: [], supports: [],
      why: '這正是這一關的重點：血中濃度夠高，不告訴你腦子裡的腫瘤夠不夠高。要知道那件事，第三欄得填「組織對血液」，而且你得有刀下來的組織。',
      where: 'Results — Tumor 2-HG and drug concentrations' },

    { sample: 's_tissue', assay: 'a_metab', arm: 'c_none',
      shows: '這些組織量得出代謝物濃度。',
      rules: [], supports: [],
      why: '沒有對照組，一串濃度說不出降了沒有。第三欄要填「對照同時隨機分到不給藥的那一組」。' },

    { sample: 's_tissue', assay: 'a_rna', arm: 'c_untreated',
      shows: '表現分析在五位未治療病人身上也做得出來，不過這一組只有五個人，和治療組直接比的統計力太低，看不出什麼。',
      rules: [], supports: [],
      why: '那一組的人數是為主要指標設計的，不是為全基因體比較設計的。下游這一串只能照濃度拉成一條線看趨勢——而那就是它只能是相關性的原因。',
      where: 'Results — Tumor 2-HG and drug concentrations' },

    { sample: 's_archive', assay: 'a_rna', arm: 'c_external',
      shows: '庫存組織的 RNA 品質不足以做可靠的全基因體表現分析。',
      rules: [], supports: [],
      why: '庫存組織適合當代謝物的參考範圍。表現分析要新鮮取下、照同一套流程處理的檢體。' },

    { sample: 's_mri', assay: 'a_chart', arm: 'c_none',
      shows: '影像紀錄調得出來，每一次掃描的日期和腫瘤大小都在。',
      rules: [], supports: [],
      why: '不分兩支藥比，一串大小說不出選哪一支。第三欄要填「兩支藥分開比」。' },

    { sample: 's_ffpe', assay: 'a_metab', arm: 'c_none',
      shows: '包埋固定過的切片做不了代謝物定量。',
      rules: [], supports: [],
      why: '代謝物要新鮮冷凍的組織。切片是給染色用的。' },

    { sample: 's_ae', assay: 'a_resp', arm: 'c_none',
      shows: '不良事件紀錄裡沒有腫瘤大小。',
      rules: [], supports: [],
      why: '安全性和療效是兩套紀錄。' }
  ],

  items: [
    { id: 'calendar', name: '牆上的保稅倉日曆', at: [-5.6, -6.0], is: 'chart',
      art: { kind: 'rows', title: '那幾天', rows: [['進倉', '可以開箱'], ['放行後', '只剩單據'], ['中間', '二十八天'] ] },
      look: '一本大日曆，有一段日子被紅框圈起來，裡面什麼都沒寫。霍秉謙說那幾天看起來是空的，「其實那是唯一能開箱的時候」。',
      opens: { samples: ['s_tissue'], assays: ['a_metab'], arms: ['c_untreated'] } },

    { id: 'manifest', name: '一疊艙單', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '單據寫的', rows: [['裝了多少', '有'], ['箱裡剩多少', '沒有'], ['差別', '要開箱'] ] },
      look: '單據上寫得清清楚楚：裝了多少、什麼時候上船。霍秉謙用指節敲了一下：「這上面沒有一行告訴你箱子裡現在剩多少。」',
      opens: { samples: ['s_plasma'], assays: ['a_drug'], arms: ['c_ratio'] } },

    { id: 'two', name: '兩家貨主的抽驗紀錄', at: [-6.8, -2.6], is: 'card',
      art: { kind: 'forest', rows: [['這一家', 0.09, 0.05, 0.14], ['那一家', 0.21, 0.02, 0.52], ['參考值', 0.0, 0.0, 0.04] ] },
      look: '兩家貨主的抽驗紀錄並排。平均都還可以，但其中一家每一箱都差不多，另一家箱和箱之間差很遠。霍秉謙說他會選前面那一家，「不是因為平均，是因為穩」。',
      opens: { samples: ['s_ae', 's_mri'], assays: ['a_chart', 'a_resp'], arms: ['c_drug'] } },

    { id: 'old', name: '舊倉庫的歷年抽驗簿', at: [-6.8, 1.0], is: 'poster',
      art: { kind: 'scatter', xlab: '年份', ylab: '抽驗值', note: '保存條件不一樣' },
      look: '一本很舊的簿子，紀錄橫跨十幾年。霍秉謙說這本他還留著，「可以當個參考，但不能當對照——那幾年倉庫的溫度跟現在完全不一樣」。',
      opens: { samples: ['s_archive', 's_paired'], arms: ['c_external', 'c_prepost'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'scatter', xlab: '組織代謝物', ylab: '下游指標', note: '一條趨勢線，不是兩組' },
      look: '螢幕上停著一張散布圖，點沿著一條斜線排開。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_ffpe'], assays: ['a_epi', 'a_rna', 'a_ihc'], arms: ['c_level'] } }
  ],

  cast: [
    { id: 'client', name: '霍秉謙', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '那幾天日曆上是空的，其實那是唯一能開箱的時候。他們開箱看到了什麼？',
        mid: '你查。我想知道兩件事：箱子裡真的少了那麼多嗎，還有兩家貨主該選哪一家。',
        done: '開了箱，裡面真的少了九成。而且要選穩的那一家——這我做二十二年就是這樣選的。'
      },
      asks: [
        { id: 'q_window', cost: 0, q: '為什麼放行之後就不能開箱了？',
          a: '放行了貨就走了。你手上只剩一疊單據，單據上沒有一行寫箱子裡現在剩多少。' },
        { id: 'q_steady', cost: 0, q: '您選貨主看什麼？',
          a: '看穩。平均好看沒有用，我要每一箱都差不多的。有一家平均比較好，可是箱和箱之間差很遠，那種我不敢接。' },
        { id: 'q_old', cost: 1, q: '那本舊簿子能當對照嗎？', needs: 'old',
          a: '不能。可以當參考，但那幾年倉庫的溫度跟現在完全不一樣。要對照，你得在同一批貨裡留幾箱不動。' }
      ] },

    { id: 'mentor', name: '繆品臻', role: '神經腫瘤臨床試驗主持人', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：藥到不到得了腫瘤、擋住之後跟著變了什麼、還有要把哪一支推進下一期。',
        mid: '第二題最容易寫過頭。那一串下游變化全是相關性分析——論文自己標的。你的答案要照它寫。',
        done: '這三行站得住。而且第二行你沒有把「相關」寫成「證明」。'
      },
      asks: [
        { id: 'q_why', cost: 1, q: '為什麼要在開刀前給藥？',
          a: '因為這些病人本來就要開刀。術前那 28 天給藥，刀下來的組織就能直接回答血液檢查永遠答不了的問題。這叫手術前後期試驗。',
          opens: { samples: ['s_tissue'], arms: ['c_untreated'] } },
        { id: 'q_plasma', cost: 1, q: '血中濃度夠高還不夠嗎？',
          a: '不夠。腦子有屏障。兩支藥的血中暴露都達標，可是組織對血液的比值差很多——那個差別只有取組織才看得到。',
          opens: { samples: ['s_plasma'], assays: ['a_drug'], arms: ['c_ratio'] } },
        { id: 'q_corr', cost: 1, q: '下游那一串可以說是藥造成的嗎？',
          a: '不行。隨機分組只用在主要指標上。下游是在治療過的病人之間照濃度高低拉成一條線看趨勢——那是相關，不是因果。',
          opens: { samples: ['s_plan'], arms: ['c_level'] } },
        { id: 'q_orr', cost: 1, q: '反應率不能用來選藥嗎？',
          a: '這個試驗不是為了比療效設計的。你去看那兩個信賴區間重疊多少，就知道它分不開兩支藥。',
          opens: { samples: ['s_mri'], assays: ['a_resp'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '聶思齊', role: '轉譯研究技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。組織濃度沒有對照組，就只是一串數字。' },
        { id: 'q_frozen', cost: 1, q: '檢體要怎麼留？',
          a: '代謝物要新鮮冷凍的，染色要包埋固定的。留錯了，那一題就問不了。',
          opens: { samples: ['s_ffpe'], assays: ['a_epi', 'a_ihc'] } },
        { id: 'q_cellularity', cost: 1, q: '腫瘤細胞比例要校正嗎？',
          a: '要。低度膠質瘤裡正常腦組織的比例很高，不校正你看到的一半是稀釋效應。校正之後每一組的變異都變小了。',
          opens: { assays: ['a_metab'] } }
      ] }
  ],

  board: {
    title: '給霍秉謙的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'reach', family: 'reach', label: '藥到得了腫瘤嗎',
        options: [
          { id: 'A', text: '到得了也擋住了；組織裡代謝物降了九成以上，藥物濃度遠高於所需' },
          { id: 'B', text: '量血中濃度就夠了，不必取組織' },
          { id: 'C', text: '藥進不了腦，組織裡測不到變化' },
          { id: 'D', text: '那個代謝物起伏本來就大，降低只是自然波動' }
        ] },
      { id: 'down', family: 'down', label: '跟著變了什麼',
        options: [
          { id: 'A', text: '一串都跟著變，但全是相關性分析，論文自己標為探索性' },
          { id: 'B', text: '什麼都沒有跟著變' },
          { id: 'C', text: '甲基化本身跟著降低了' },
          { id: 'D', text: '已經證明是擋住那個酵素造成的' }
        ] },
      { id: 'pick', family: 'pick', label: '要選哪一支',
        options: [
          { id: 'A', text: '選組織裡抑制比較一致、組織血液比較高的那一支；反應率不能用來選' },
          { id: 'B', text: '選早期反應率比較高的那一支' },
          { id: 'C', text: '兩支一樣，隨便選' },
          { id: 'D', text: '其中一支明顯比較毒' }
        ] }
    ],
    reply: {
      reach: '開了箱才知道。單據上從來沒有那一行。',
      down: '相關不是證明。我驗貨也是——兩件事一起出現，不等於一件造成另一件。',
      pick: '要選穩的那一家。平均好看沒有用。'
    }
  },

  paper: {
    authors: 'Mellinghoff IK, Lu M, Wen PY, et al.',
    title: 'Vorasidenib and ivosidenib in IDH1-mutant low-grade glioma: a randomized, perioperative phase 1 trial',
    journal: 'Nat Med', year: 2023, vol: '29', pages: '615-622', pmid: '36823302',
    note: '這一關的每一個數字都出自這篇論文。霍秉謙與保稅倉是為教學寫的。'
  }
};
