/* M08　手術前的空白日曆
   驗貨員說，貨進了保稅倉到放行，中間那幾天日曆上是空的。那幾天你可以開箱看裡面；
   放行之後，你只剩一疊單據。

   科學依據：六篇論文，全文都讀過。四篇是同一支藥一路走上來的試驗：兩個第一期、
   一個手術前後期、一個第三期。每一個帶數字的結果都註明出自哪一篇的哪一段。
   保稅倉和驗貨員是為教學而寫。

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
    p_tox:     { family: 'pick',  text: '其中一支明顯比較毒，所以選另一支' },

    l_phase3:  { family: 'later', text: '這個試驗本身沒有、也不可能回答這一題——它只有 28 天和一次手術。回答它的是後來同一種病人身上的雙盲安慰劑對照第三期試驗：無惡化存活從 11.1 個月變成 27.7 個月，下一次治療的時間也往後推' },
    l_window:  { family: 'later', text: '這個手術前後期試驗本身就已經證明病人會得到好處' },
    l_shrink:  { family: 'later', text: '腫瘤縮小就是病人得到好處的證據' },
    l_none:    { family: 'later', text: '到目前為止沒有任何試驗顯示病人得到好處' }
  },
  families: {
    reach: { truth: 'r_in',     ask: '這個藥到得了腦子裡的腫瘤，而且真的擋住了那個酵素嗎？' },
    down:  { truth: 'd_chain',  ask: '擋住之後，腫瘤裡跟著變了什麼？' },
    pick:  { truth: 'p_tissue', ask: '要把哪一支推進下一期？' },
    later: { truth: 'l_phase3',  ask: '這樣選出來的藥，後來真的讓病人得到好處了嗎？' }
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
      note: '可以染色，看細胞怎麼分布。' },
    { id: 's_iv1', name: '第一支藥的第一期試驗紀錄', what: 'records', cost: 2,
      note: '66 位膠質瘤病人，劑量爬升加擴充，含先前治療與影像判讀。' },
    { id: 's_vo1', name: '第二支藥的第一期試驗紀錄', what: 'records', cost: 2,
      note: '52 位膠質瘤病人，22 位沒有對比劑強化、30 位有。' },
    { id: 's_p3', name: '第三期雙盲試驗紀錄', what: 'records', cost: 3,
      note: '331 位第二級、除手術外沒接受過其他治療的病人，隨機分到用藥或安慰劑。' },
    { id: 's_vol', name: '入組前後的連續影像', what: 'records', cost: 2,
      note: '入組前至少三次、每次隔兩個月，可以算治療前的成長率。' },
    { id: 's_nonglioma', name: '同一批試驗裡非膠質瘤的病人', what: 'records', cost: 1,
      note: '別的癌別，劑量和合併用藥都不一樣。' }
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
      note: '腫瘤大小的變化，算客觀反應率和信賴區間。', blank: '這個方法要影像紀錄。' },
    { id: 'a_pfs', name: '無惡化存活與下一次治療時間', needs: ['records'], cost: 3,
      note: '算中位數、風險比與信賴區間。', blank: '這個方法要試驗紀錄。' },
    { id: 'a_blind', name: '盲性獨立判讀', needs: ['records'], cost: 3,
      note: '影像由不知道分組的委員會判讀，再和主持人的判讀對照。', blank: '這個方法要試驗紀錄。' },
    { id: 'a_growth', name: '腫瘤體積成長率', needs: ['records'], cost: 3,
      note: '用入組前的連續影像算治療前的斜率，再和治療期間比。', blank: '這個方法要入組前的連續影像。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_untreated', name: '對照同時隨機分到不給藥的那一組', note: '試驗內部的對照組，同一批病人隨機分出來的。' },
    { id: 'c_external', name: '對照過去的庫存組織', note: '外部參考範圍，不是隨機分出來的。' },
    { id: 'c_drug', name: '兩支藥分開比', note: '同樣的設計，兩支藥各自看。' },
    { id: 'c_ratio', name: '組織對血液', note: '同一位病人兩邊都量，算比值。' },
    { id: 'c_level', name: '依組織裡代謝物高低排開', note: '不是分組，是照濃度拉成一條線看趨勢。' },
    { id: 'c_prepost', name: '同一位病人前後兩次手術', note: '配對比較。' },
    { id: 'c_placebo', name: '對照隨機分到安慰劑的那一組', note: '雙盲，外觀相同的對照。' },
    { id: 'c_enh', name: '依有沒有對比劑強化分開', note: '兩群病人分開算，不要合起來。' },
    { id: 'c_pre', name: '對照同一位病人治療前的成長率', note: '自己比自己，用入組前的影像。' }
  ],

  runs: [
    /* ── 到得了嗎、擋住了嗎 ── */
    { sample: 's_tissue', assay: 'a_metab', arm: 'c_untreated',
      shows: '40 位病人的組織進了分析，包括全部 5 位隨機分到不給藥的。沒給藥那一組的腫瘤代謝物平均是每公克 154.9 微克（標準差 146.9）。給藥的：較高劑量那一支是 8.9（標準差 4.1），另一支較高劑量是 20.9（標準差 30.7）。相對於全部未治療對照，後驗平均降幅分別是 92.6%（95% 可信區間 76.1 到 97.6）和 91.1%（72.0 到 97.0）。',
      rules: ['r_out', 'r_noise'], supports: ['r_in'],
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations；Figure 2a' },

    { sample: 's_tissue', assay: 'a_drug', arm: 'c_ratio',
      shows: '兩支藥在腫瘤組織裡的濃度都遠高於擋住那個突變酵素所需的半數抑制濃度。可是組織對血液的比值，兩支差很多——其中一支明顯高得多。',
      rules: ['r_blood', 'p_same'], supports: ['r_in', 'p_tissue'],
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations（補充表 1）' },

    { sample: 's_tissue', assay: 'a_metab', arm: 'c_drug',
      shows: '把兩支藥的組織結果擺在一起看離散程度：一支的平均 8.9、標準差 4.1；另一支平均 20.9、標準差 30.7。照腫瘤細胞比例校正之後，每一組的變異都變小了。論文的結論是其中一支的組織抑制比較一致。',
      rules: ['r_blood', 'p_same'], supports: ['r_in', 'p_tissue'],
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations；Discussion' },

    /* ── 跟著變了什麼 ── */
    { sample: 's_tissue', assay: 'a_epi', arm: 'c_level',
      shows: '兩種 DNA 修飾分開量。羥甲基化和組織代謝物濃度呈反向相關——代謝物越低，羥甲基化越高。甲基化則和代謝物濃度沒有相關。',
      rules: ['d_methyl', 'd_none'], supports: ['d_chain'],
      src: 'A', where: 'Results — IDH pathway-related changes；Figure 2c' },

    { sample: 's_ffpe', assay: 'a_ihc', arm: 'c_level',
      shows: '增生指標的陽性細胞比例和組織代謝物濃度正相關，照腫瘤細胞比例校正之後還成立。浸潤的 T 細胞密度則是反向相關——代謝物越低，T 細胞越多。',
      rules: ['d_none'], supports: ['d_chain'],
      src: 'A', where: 'Results — IDH pathway-related changes；Figure 2b, 2g' },

    { sample: 's_tissue', assay: 'a_rna', arm: 'c_level',
      shows: '代謝物低的時候，一個這類腫瘤特徵性的表現特徵被反轉，和幹細胞性質有關的基因下調。路徑分析裡上調最明顯的是兩條干擾素路徑，而和細胞週期進程有關的那一組被壓下去。線性回歸找出 762 個隨代謝物抑制而被誘導或抑制的基因。',
      rules: ['d_none'], supports: ['d_chain'],
      src: 'A', where: 'Results — IDH pathway-related changes；Figure 2d, 2e' },

    { sample: 's_plan', assay: 'a_chart', arm: 'c_level',
      shows: '看這些分析是怎麼做的：它們全是在接受治療的病人之間、照組織代謝物濃度高低拉成一條線做的簡單線性回歸，P 值做過多重比較校正，論文把整段標為探索性分析。隨機分組的那一層只用在代謝物的主要指標上，沒有用在下游這一串。',
      rules: ['d_proved'], supports: ['d_chain'],
      src: 'A', where: 'Abstract；Results — IDH pathway-related changes；Figure 2 legend' },

    { sample: 's_paired', assay: 'a_ihc', arm: 'c_prepost',
      shows: '同一位病人前後兩次手術的配對分析顯示，要讓 T 細胞浸潤進來、以及壓住腫瘤細胞增生，代謝物得抑制得更完全才行。論文用的字是「顯示」，不是「證明」。',
      rules: ['d_proved'], supports: ['d_chain'],
      src: 'A', where: 'Results — IDH pathway-related changes（延伸資料圖 7）' },

    /* ── 要選哪一支 ── */
    { sample: 's_ae', assay: 'a_chart', arm: 'c_drug',
      shows: '全部病人都照原定計畫進手術，沒有任何因為治療而延遲。兩支藥都耐受良好。第三級以上的事件：一支是 24 位裡 7 位（29.2%），另一支是 25 位裡 6 位（24.0%）。',
      rules: ['p_tox'], supports: ['p_tissue'],
      src: 'A', where: 'Results — Safety；Table 2' },

    { sample: 's_ae', assay: 'a_chart', arm: 'c_none',
      shows: '分析截點時，一支還有 24 位裡 17 位（70.8%）在服藥，停藥的原因是疾病惡化 5 位、醫師判斷 2 位；另一支還有 25 位裡 15 位（60.0%），停藥原因是術後未續用 3 位、疾病惡化 6 位、不良事件 1 位（4.0%）。',
      rules: ['p_tox'], supports: ['p_tissue'],
      src: 'A', where: 'Results — Patient characteristics' },

    { sample: 's_mri', assay: 'a_resp', arm: 'c_drug',
      shows: '術後繼續服藥的客觀反應率：一支較高劑量是 42.9%（95% 信賴區間 17.7 到 71.1），另一支較高劑量是 35.7%（12.8 到 64.9）。兩個區間重疊得很厲害。而且 11 位術後沒有殘餘病灶的病人，只要沒有記錄到惡化就算作疾病穩定。',
      rules: ['p_orr'], supports: ['p_tissue'],
      src: 'A', where: 'Results — Preliminary assessment of antitumor activity；補充表 5' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_archive', assay: 'a_metab', arm: 'c_external',
      shows: '過去手術留下的庫存組織：野生型的腫瘤平均每公克 3.7 微克（標準差 3.1），帶突變的平均 276.8（標準差 231.4）。',
      rules: [], supports: ['r_in'],
      why: '這給了你一個參考範圍，很有用——可是庫存組織不是隨機分出來的，年代、取材、保存都不一樣。要排除「本來起伏就大」，你需要的是試驗內部那一組隨機分到不給藥的病人。',
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations' },

    { sample: 's_plasma', assay: 'a_drug', arm: 'c_drug',
      shows: '兩支藥的血中濃度都量得到，而且都達到預期的暴露量。',
      rules: [], supports: [],
      why: '這正是這一關的重點：血中濃度夠高，不告訴你腦子裡的腫瘤夠不夠高。要知道那件事，第三欄得填「組織對血液」，而且你得有刀下來的組織。',
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations' },

    { sample: 's_tissue', assay: 'a_metab', arm: 'c_none',
      shows: '這些組織量得出代謝物濃度。',
      rules: [], supports: [],
      why: '沒有對照組，一串濃度說不出降了沒有。第三欄要填「對照同時隨機分到不給藥的那一組」。' },

    { sample: 's_tissue', assay: 'a_rna', arm: 'c_untreated',
      shows: '表現分析在五位未治療病人身上也做得出來，不過這一組只有五個人，和治療組直接比的統計力太低，看不出什麼。',
      rules: [], supports: [],
      why: '那一組的人數是為主要指標設計的，不是為全基因體比較設計的。下游這一串只能照濃度拉成一條線看趨勢——而那就是它只能是相關性的原因。',
      src: 'A', where: 'Results — Tumor 2-HG and drug concentrations' },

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
      why: '安全性和療效是兩套紀錄。' },

    /* ── 後來病人真的得到好處了嗎 ── */
    { sample: 's_p3', assay: 'a_pfs', arm: 'c_placebo',
      shows: '331 位第二級、帶 IDH 突變、除手術外沒接受過其他治療的病人，雙盲隨機分到每天 40 毫克或外觀相同的安慰劑：168 對 163。主要指標是影像上的無惡化存活。安慰劑組 163 位裡 88 位（54.0%）惡化，用藥組 168 位裡 47 位（28.0%）。中位無惡化存活 27.7 個月（95% CI 17.0 到無法估計）對 11.1 個月（95% CI 11.0 到 13.7），風險比 0.39（95% CI 0.27 到 0.56），雙尾 P = 0.000000135。主要指標沒有一位失去追蹤，兩組都沒有人死亡。',
      rules: ['l_none'], supports: ['l_phase3'],
      src: 'D', where: 'Results — Follow-up and outcomes' },

    { sample: 's_p3', assay: 'a_blind', arm: 'c_placebo',
      shows: '主要指標由不知道分組的獨立委員會判讀；事先寫好的另一個分析改用主持人的判讀，結果一致（風險比 0.35，95% CI 0.23 到 0.54）。下一次治療的時間也往後推：風險比 0.26（95% CI 0.15 到 0.43）。十八個月時還沒接受下一次治療的機率，用藥組 85.6%（95% CI 77.8 到 90.8），安慰劑組 47.4%（95% CI 35.8 到 58.2）；二十四個月時 83.4% 對 27.0%。各個次族群都偏向用藥組，包含反映病理亞型的 1p/19q 共同缺失狀態。',
      rules: ['l_none'], supports: ['l_phase3'],
      src: 'D', where: 'Results — Follow-up and outcomes' },

    { sample: 's_plan', assay: 'a_chart', arm: 'c_placebo',
      shows: '把兩份計畫書並排看。手術前後期那一個：主要目的是量組織裡的代謝物抑制，給藥 28 天然後開刀，沒有任何臨床結果指標，也沒有安慰劑組。第三期那一個：主要指標是影像上的無惡化存活，雙盲、安慰劑對照、由獨立委員會判讀，中位追蹤 14 個月。兩份計畫書回答的是不同的問題。',
      rules: ['l_window'], supports: ['l_phase3'],
      src: 'D', where: 'Methods；Results — Follow-up and outcomes' },

    { sample: 's_iv1', assay: 'a_resp', arm: 'c_enh',
      shows: '第一支藥的第一期試驗，66 位膠質瘤病人。主持人判讀的客觀反應率是 2.9%——只有一位部分反應。可是 44 位（66.7%）的最佳反應是疾病穩定：沒有對比劑強化的 35 位裡 30 位（85.7%）穩定，有強化的 31 位裡只有 14 位（45.2%）。中位無惡化存活，沒有強化的 13.6 個月（95% CI 9.2 到 33.2），有強化的 1.4 個月（95% CI 1.0 到 1.9）。',
      rules: ['l_shrink', 'p_orr'], supports: [],
      src: 'B', where: 'Results — Investigator-Reported Response' },

    { sample: 's_vo1', assay: 'a_resp', arm: 'c_enh',
      shows: '第二支藥的第一期試驗，52 位膠質瘤病人，22 位沒有強化、30 位有。沒有強化的那一組照低度膠質瘤的判讀標準算，客觀反應率 18%：一位部分反應、三位輕微反應，四位都持續了 7.4 到 27.7 個月；16 位（72.7%）穩定，其中不少人的病灶直徑乘積和縮小不到 25%，所以不算輕微反應。有強化的 30 位沒有一位得到確認的影像反應——其中一位的乘積和縮小超過五成，因為沒有得到確認，仍歸類為穩定。中位無惡化存活：沒有強化的 36.8 個月（95% CI 11.2 到 40.8），有強化的 3.6 個月（95% CI 1.8 到 6.5）。',
      rules: ['l_shrink'], supports: [],
      src: 'C', where: 'Results — Efficacy' },

    { sample: 's_vol', assay: 'a_growth', arm: 'c_pre',
      shows: '換一個量法。計畫書要求入組前至少三次腦部影像、每次至少隔兩個月，且入組前六個月內沒有開刀或放療。24 位沒有強化的病人、239 張影像，其中 63 張是入組前的歷史影像。每六個月的腫瘤成長率：治療前 26%（95% CI 9% 到 46%），用藥期間 9%（95% CI 1% 到 20%）；模型估計的成長率變化是 −14%（95% CI −25% 到 −0.4%）。另外做了影像共位校正的中央判讀，以減少頭部傾斜造成的掃描間差異。',
      rules: ['l_shrink'], supports: [],
      src: 'B', where: 'Results — Exploratory Evaluation of Tumor Volume Growth Rates' },

    /* ── 血液答不答得出來：另一個試驗的同一句話 ── */
    { sample: 's_iv1', assay: 'a_drug', arm: 'c_none',
      shows: '第一支藥的第一期試驗怎麼挑劑量：500 毫克一天一次是照所有實體腫瘤族群的藥動與藥效資料選的——暴露量的增加不成比例，而非膠質瘤病人的血中 2HG 在 500 毫克達到最大抑制。可是同一段還寫了一句：膠質瘤病人的血中 2HG 本來就沒有高於正常值。',
      rules: ['r_blood'], supports: [],
      src: 'B', where: 'Results — Safety' },

    /* ── 兩支藥的毒性，各自獨立的紀錄 ── */
    { sample: 's_iv1', assay: 'a_chart', arm: 'c_drug',
      shows: '第一支藥：66 位裡 63 位（95.5%）有任何等級的不良事件，第三級以上 13 位（19.7%）——頭痛 4.5%、低磷酸鹽 3.0%、癲癇 3.0%。與治療相關的 39 位（59.1%），大多第一或第二級；第三級以上且與治療相關的只有 2 位。11 位（16.7%）有嚴重不良事件，沒有一件判定與治療相關。沒有人因不良事件停藥，8 位（12.1%）暫停，沒有人減量。沒有劑量限制毒性，最大耐受劑量沒有達到。',
      rules: ['p_tox'], supports: [],
      src: 'B', where: 'Results — Safety' },

    { sample: 's_vo1', assay: 'a_chart', arm: 'c_drug',
      shows: '第二支藥：膠質瘤病人的劑量限制毒性是轉胺酶上升，發生在 100 毫克以上，共五件第二級以上。這些事件隨劑量而定、沒有伴隨膽紅素上升，調整劑量或停藥後都退回第一級以下；兩位因此停藥。膠質瘤病人第三級以上不良事件 10 位（19.2%），最常見是癲癇 4 位（7.7%）、ALT 上升 3 位（5.8%）。因為毒性隨劑量而定，主持人與申請者建議不要再往 300 毫克以上加，並進一步探索 100 毫克以下的劑量。',
      rules: ['p_same'], supports: [],
      src: 'C', where: 'Results — Safety' },

    { sample: 's_p3', assay: 'a_chart', arm: 'c_placebo',
      shows: '選出來的那一支，用後來定下的 40 毫克，在 331 位病人身上追了 14 個月：第三級以上的治療期間不良事件，用藥組 27 位（16.2%），安慰劑組 9 位（5.5%）。最常見的是 ALT 上升（9.6% 對 0%），其次 AST（4.2% 對 0%）和 GGT（3.0% 對 1.2%）。嚴重的治療相關事件 1.8% 對 0%。因不良事件停藥 6 位（3.6%）對 2 位（1.2%），減量 18 位（10.8%）對 5 位（3.1%）。',
      rules: ['p_tox'], supports: ['p_tissue'],
      src: 'D', where: 'Results — Safety' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_vo1', assay: 'a_drug', arm: 'c_none',
      shows: '第二支藥在膠質瘤病人身上，10 到 300 毫克的血中暴露量隨劑量成比例增加；非膠質瘤病人在 25 到 400 毫克則不成比例。半衰期很長：膠質瘤 46.9 到 87.3 小時，非膠質瘤 45.5 到 176 小時。',
      rules: [], supports: [],
      why: '血中的藥動學告訴你吃下去的藥到了血裡、待得夠久。它不告訴你藥過不過得了腦血管障壁，更不告訴你腫瘤裡那個酵素有沒有被擋住。那只有刀下來的組織答得出來。',
      src: 'C', where: 'Results — Pharmacokinetics' },

    { sample: 's_nonglioma', assay: 'a_chart', arm: 'c_drug',
      shows: '同一批第一期試驗裡的非膠質瘤病人。第一支藥那一批，第三級以上不良事件 19 位（46.3%），比膠質瘤那一組的 19.2% 高出一截。第二支藥的非膠質瘤族群在 400 毫克以下都沒有劑量限制毒性，最大耐受劑量也沒達到；這一組的收案在 2016 年 10 月被申請者停掉，改專心做膠質瘤。',
      rules: [], supports: [],
      why: '這些是別的癌別的病人，劑量、合併用藥、器官功能都不一樣。拿他們的毒性率去推膠質瘤病人會錯得很遠——事實上兩邊的數字方向就相反。',
      src: 'C', where: 'Results — Patients；Safety' },

    { sample: 's_iv1', assay: 'a_chart', arm: 'c_none',
      shows: '第一支藥那 66 位病人先前用過的治療：中位 2 種系統性治療（範圍 1 到 6），48 位用過帝盟多、8 位用過 PCV 三合一、10 位用過癌思停；49 位接受過放射治療。12 位（18.2%）是第四級，其餘是低度膠質瘤。',
      rules: [], supports: [],
      why: '這是一群已經治療過、而且復發或惡化的病人。他們的數字不能直接套到還沒接受過其他治療的病人身上——第三期試驗收的正是後者。先看收的是誰，再看數字。',
      src: 'B', where: 'Results — Patients' },

    { sample: 's_p3', assay: 'a_chart', arm: 'c_none',
      shows: '第三期試驗的基線：中位年齡 40.5 對 39.0 歲，兩組都有超過一半的人功能狀態滿分。所有病人都開過刀，21.5% 開過兩次以上；最後一次手術到隨機分配的中位間隔 2.4 年。兩組的星狀細胞瘤和寡樹突細胞瘤數目相近，八成以上的病人基線腫瘤至少 2 公分。77 個中心、10 個國家。',
      rules: [], supports: [],
      why: '基線表是用來看兩組有沒有分得平均的——這一張看起來很平均，所以後面的差別不容易是分配不均造成的。可是基線本身不是結果。',
      src: 'D', where: 'Results — Characteristics of the patients' },

    { sample: 's_iv1', assay: 'a_pfs', arm: 'c_none',
      shows: '拿存檔的腫瘤做標的定序。第一支藥的試驗做了 15 位有強化和 16 位沒有強化的病人，沒有強化的那一組裡，細胞週期路徑上有變異的人無惡化存活較短（P < 0.001）。第二支藥的試驗做了 18 位有強化和 11 位沒有強化的病人，在這麼小的樣本裡沒有找到任何單一基因突變和腫瘤反應的關聯。',
      rules: [], supports: [],
      why: '兩個試驗各自做了探索性的定序，一個找到關聯、一個沒有，樣本都只有十幾位。這種分析是用來想下一個假說的，不是用來回答這幾題的。',
      src: 'B', where: 'Results — Exploratory Evaluation of Tumor Genetics' },

    { sample: 's_p3', assay: 'a_resp', arm: 'c_placebo',
      shows: '第三期試驗允許安慰劑組在確認影像惡化後換成用藥。77 位病人在停掉盲性治療後接受了另一種抗癌治療：安慰劑組 58 位（35.6%），其中 52 位（31.9%）是換藥；用藥組 19 位（11.3%）。',
      rules: [], supports: [],
      why: '換藥會讓總存活這個指標看不出差別，所以這個試驗的主要指標是無惡化存活而不是總存活。知道這一點很重要，但它本身沒有排除任何一個可能。',
      src: 'D', where: 'Results — Follow-up and outcomes' },

    { sample: 's_vol', assay: 'a_resp', arm: 'c_pre',
      shows: '四位沒有強化的病人，影像共位校正後逐張看。第一位是退化性寡樹突細胞瘤，先前手術、放療、帝盟多都做過，停藥三年後訊號慢慢變大；開始用藥後體積縮小，主持人當時判為疾病穩定，後來照低度膠質瘤的標準達到部分反應。第二位是星狀細胞瘤，入組前六年切除過、之後沒有再治療，入組前體積在增加，用藥後縮小。第三、第四位的體積在用藥後下降或停止增加。四位在分析時都還在用藥。',
      rules: [], supports: [],
      why: '四個病人的故事很有說服力，可是這是四個挑出來的病人，而且沒有對照。同一篇論文已經用全部 24 位算過成長率——那個數字才是這個分析的結論。',
      src: 'B', where: 'Results — Exploratory Evaluation of Tumor Volume Growth Rates' },

    { sample: 's_vo1', assay: 'a_pfs', arm: 'c_none',
      shows: '第二支藥把全部 52 位膠質瘤病人合起來算，中位無惡化存活 7.5 個月（95% CI 3.7 到 12.9），事件數達到 75%。沒有強化的那一組另外算是 36.8 個月，事件數 59%，九位設限的病人裡有六位還在用藥，這六位的無惡化存活落在 33.2 到 49.6 個月。',
      rules: [], supports: [],
      why: '7.5 個月這個數字是把兩群差了十倍的病人平均出來的，所以它既不描述其中任何一群，也不能和別的試驗比。合起來算的中位數在這裡是最容易誤導的一個數字。',
      src: 'C', where: 'Results — Efficacy' },

    { sample: 's_p3', assay: 'a_growth', arm: 'c_none',
      shows: '第三期試驗沒有收入組前的連續影像，算不出治療前的成長率。',
      rules: [], supports: [],
      why: '這個量法要有入組前至少三次、每次隔兩個月的影像，第三期試驗的設計裡沒有這一項。想用哪個量法，要先看那個試驗有沒有收到需要的資料。' },

    { sample: 's_plan', assay: 'a_pfs', arm: 'c_none',
      shows: '手術前後期試驗的病人給藥不到一個月就開刀，追蹤期短，算不出有意義的無惡化存活。',
      rules: [], supports: [],
      why: '這正是窗期試驗的設計：它用不到一個月和一次手術換到組織，代價就是回答不了臨床結果的問題。要那個答案，得去看另一個試驗。' },

    { sample: 's_plan', assay: 'a_blind', arm: 'c_none',
      shows: '計畫書為什麼挑第二級、帶這個突變、只開過刀的病人。另一組人在九百多顆腫瘤上測過：這個突變在第二、三級的星狀細胞瘤和寡樹突細胞瘤裡超過七成，帶突變的病人明顯年輕（第四級的中位年齡三十多歲對五十多歲），而且活得比較久（第四級的中位總存活三十一個月對十五個月，退化性星狀細胞瘤六十五個月對二十個月）。七顆有低級別與高級別配對檢體的腫瘤，兩邊都驗到同一個突變。',
      rules: [], supports: [],
      why: '這說明這一類病人為什麼值得這樣慢慢做：病程長，所以「把下一次治療往後推」才算是有意義的指標。可是它是別人在別的病人身上量到的自然病程，不是這個藥的效果。',
      src: 'E', where: 'Results — Sequence analysis' },

    { sample: 's_archive', assay: 'a_metab', arm: 'c_none',
      shows: '庫存組織的參考範圍是怎麼來的。原本找出這個代謝物的那一組人測過：帶突變的腫瘤裡它比野生型高出一到兩個數量級，而同一批掃描裡六種典型的三羧酸循環代謝物在兩者之間都沒有顯著差別。',
      rules: ['r_noise'], supports: [],
      src: 'F', where: 'Results — Metabolite profiling identifies elevated 2HG levels' }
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
      opens: { samples: ['s_ffpe'], assays: ['a_epi', 'a_rna', 'a_ihc'], arms: ['c_level'] } },

    { id: 'binder', name: '四本試驗報告', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '一路走上來', rows: [['兩個第一期', '劑量與安全性'], ['手術前後期', '組織裡的抑制'], ['第三期', '病人的結果'] ] },
      look: '四本不同厚度的報告疊在一起，最上面那本最薄。霍秉謙翻了翻說：你們這行跟我一樣，前面幾本都是在決定要不要做最後那一本。',
      opens: { samples: ['s_iv1', 's_vo1', 's_p3'], assays: ['a_pfs', 'a_blind'], arms: ['c_placebo'] } },

    { id: 'films', name: '一疊入組前的影像', at: [2.6, -2.6], is: 'screen',
      art: { kind: 'curve', title: '入組前後', pts: [[0, 0.2], [2, 0.38], [4, 0.6], [6, 0.66], [8, 0.68], [10, 0.67]], open: true, xlab: '月' },
      look: '螢幕上並排著同一位病人的好幾張影像，日期從入組前兩年排到現在。旁邊貼了一張條件：入組前至少三次、每次隔兩個月，六個月內沒開刀也沒放療。',
      opens: { samples: ['s_vol', 's_nonglioma'], assays: ['a_growth'], arms: ['c_enh', 'c_pre'] } }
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
      { id: 'later', family: 'later', label: '後來病人真的得到好處了嗎',
        options: [
          { id: 'A', text: '這個試驗本身答不了——回答它的是後來同一種病人身上的雙盲安慰劑對照試驗，那裡無惡化存活和下一次治療的時間都往後推了' },
          { id: 'B', text: '這個手術前後期試驗本身就已經證明了' },
          { id: 'C', text: '腫瘤縮小就是證據' },
          { id: 'D', text: '到目前為止沒有任何試驗顯示病人得到好處' }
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
      pick: '要選穩的那一家。平均好看沒有用。',
      later: '開箱是為了決定要不要簽那張長約——開箱本身不是長約。你把兩件事分清楚了，這張單我收。'
    }
  },

  papers: [
    { key: 'A', short: 'Mellinghoff 2023a', role: '這一關的主線：開刀前 28 天給藥，用刀下來的組織回答血液答不了的問題',
      authors: 'Mellinghoff IK, Lu M, Wen PY, et al.',
      title: 'Vorasidenib and ivosidenib in IDH1-mutant low-grade glioma: a randomized, perioperative phase 1 trial',
      journal: 'Nat Med', year: 2023, vol: '29', pages: '615-622', pmid: '36823302' },
    { key: 'B', short: 'Mellinghoff 2020', role: '第一支藥的第一期試驗。它寫下一句關鍵的話：膠質瘤病人的血中那個代謝物本來就沒有升高',
      authors: 'Mellinghoff IK, Ellingson BM, Touat M, et al.',
      title: 'Ivosidenib in isocitrate dehydrogenase 1-mutated advanced glioma',
      journal: 'J Clin Oncol', year: 2020, vol: '38', pages: '3398-3406', pmid: '32530764' },
    { key: 'C', short: 'Mellinghoff 2021', role: '第二支藥的第一期試驗。兩支藥的毒性長得不一樣，而且同一個病人分群的差異在這裡獨立重現',
      authors: 'Mellinghoff IK, Penas-Prado M, Peters KB, et al.',
      title: 'Vorasidenib, a dual inhibitor of mutant IDH1/2, in recurrent or progressive glioma: results of a first-in-human phase I trial',
      journal: 'Clin Cancer Res', year: 2021, vol: '27', pages: '4491-4499', pmid: '34078652' },
    { key: 'D', short: 'Mellinghoff 2023b', role: '第三期雙盲安慰劑對照試驗。病人的結果在這裡，不在前面任何一本',
      authors: 'Mellinghoff IK, van den Bent MJ, Blumenthal DT, et al.',
      title: 'Vorasidenib in IDH1- or IDH2-mutant low-grade glioma',
      journal: 'N Engl J Med', year: 2023, vol: '389', pages: '589-601', pmid: '37272516' },
    { key: 'E', short: 'Yan 2009', role: '這是什麼病：939 顆腫瘤的序列、分級與存活，說明為什麼第二級膠質瘤值得這樣慢慢做',
      authors: 'Yan H, Parsons DW, Jin G, et al.',
      title: 'IDH1 and IDH2 mutations in gliomas',
      journal: 'N Engl J Med', year: 2009, vol: '360', pages: '765-773', pmid: '19228619' },
    { key: 'F', short: 'Dang 2009', role: '那個代謝物是什麼、為什麼擋住這個酵素會讓它降下來',
      authors: 'Dang L, White DW, Gross S, et al.',
      title: 'Cancer-associated IDH1 mutations produce 2-hydroxyglutarate',
      journal: 'Nature', year: 2009, vol: '462', pages: '739-744', pmid: '19935646' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。六篇論文裡有四篇是同一支藥一路走上來的試驗，所以學生看得到的不只是一次實驗，而是一個決定接著一個決定。霍秉謙與保稅倉是為教學而寫。'
};
