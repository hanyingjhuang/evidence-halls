/* T05　港邊剩下的一盞燈
   七盞燈同時暗下去，只有一盞還亮著。燈還亮，不代表電路沒壞。

   科學依據：Tran E 等人，針對突變型 KRAS 的 T 細胞轉移治療（N Engl J Med
   2016;375:2255-2262，PMID 27959684）。全文已讀。每一個帶數字的結果都註明論文
   的哪一段。郝船長與港邊是為教學而寫。

   這一關的核心是「標靶還在，門不見了」。那一顆惡化的病灶仍然帶著 KRAS G12D，
   丟掉的是第六號染色體上那一份 HLA-C*08:02——把標靶拿出來給 T 細胞看的那個分子。
   學生很容易把「逃掉了」直接讀成「標靶不見了」（那是 T01 的答案），這一關要他們
   自己查出來不是。

   另外要記住的是：這是一位病人的報告。十二位接受治療的人裡，只有她的製品被特別
   富集成針對 KRAS 的細胞，所以這些結論的強度就是 n 等於一的強度。 */

export default {
  id: 't05', hall: 2, door: 4,
  title: '港邊剩下的一盞燈',
  subtitle: '六盞滅了，一盞還亮著——為什麼？',
  client: {
    name: '郝文昌', is: '港邊的老電工，妹妹是這位病人的看護',
    asks: '我修了四十年的燈。七盞一起暗，我不會先懷疑燈泡，我會去看線路。現在醫生說有一顆腫瘤「逃掉了」——我想知道逃的是什麼。'
  },
  room: { shell: 'lab', light: 'evening', dress: 'market' },
  budget: { credits: 70, label: '調閱與檢驗額度', topup: 12 },

  hypotheses: {
    x_hla:      { family: 'escape',  text: '標靶還在，但那顆腫瘤把呈現標靶的那個分子丟掉了' },
    x_antigen:  { family: 'escape',  text: 'KRAS G12D 這個標靶不見了' },
    x_noT:      { family: 'escape',  text: 'T 細胞沒有留下來，也不再認得標靶了' },
    x_notreach: { family: 'escape',  text: 'T 細胞進不到那一顆腫瘤裡' },

    d_both:     { family: 'door',    text: '要同時具備那個突變和那個 HLA 型別，缺一不可' },
    d_mut:      { family: 'door',    text: '有那個突變就行' },
    d_hla:      { family: 'door',    text: '有那個 HLA 型別就行' },
    d_any:      { family: 'door',    text: '任何 KRAS 的改變都認得' },

    p_no:       { family: 'product', text: '不是；輸注裡最多的那一群第 40 天就驗不到了，留下來的是比例較小的幾群' },
    p_yes:      { family: 'product', text: '最多的那一群就是留下來的那一群' },
    p_all:      { family: 'product', text: '四群全都留了下來' },
    p_none:     { family: 'product', text: '四群全都沒留下來' },

    r_screen:   { family: 'screen',  text: '要實際測才知道：大多數病人身上找得到，可是頻率極低，而且電腦預測會漏掉真正被認出來的標靶' },
    r_rare:     { family: 'screen',  text: '這種細胞很罕見，大多數病人身上根本沒有' },
    r_predict:  { family: 'screen',  text: '用電腦預測挑出最可能結合的胜肽就夠了' },
    r_burden:   { family: 'screen',  text: '突變越多的腫瘤，找得到的這種細胞就越多' },
    r_allele:   { family: 'screen',  text: '只要病人帶著任何一個被預測能結合這個突變的 HLA 型別，就會有反應' },

    g_no:       { family: 'general', text: '不行。同一組受體、同一個突變、同一個 HLA 型別，在另一位病人身上惡化時找不到任何一種已知的逃脫機制；而最早那一位病人的惡化病灶裡，突變還在、認得它的 T 細胞也在裡面' },
    g_always:   { family: 'general', text: '可以。這類療法失敗都是因為腫瘤丟掉了呈現標靶的那個分子' },
    g_persist:  { family: 'general', text: '可以。只要 T 細胞在血裡留得住，就不會惡化' },
    g_one:      { family: 'general', text: '一個病人的報告什麼都推廣不了，連這個療法有效都不能說' }
  },
  families: {
    escape:  { truth: 'x_hla',  ask: '那一顆病灶是靠什麼逃掉的？' },
    door:    { truth: 'd_both', ask: '這種療法要具備什麼條件才認得腫瘤？' },
    product: { truth: 'p_no',   ask: '輸注裡最多的那一群細胞，是不是留下來的那一群？' },
    screen:  { truth: 'r_screen', ask: '這種認得突變的細胞，要怎麼找出來？' },
    general: { truth: 'g_no',   ask: '這一顆的結論可以推廣到整類療法嗎？' }
  },

  samples: [
    { id: 's_pre', name: '治療前切下的三顆肺病灶', what: 'cells', cost: 2,
      note: '手術時一次取下三顆，都留了檢體。' },
    { id: 's_pro', name: '惡化那一顆的切片', what: 'cells', cost: 2,
      note: '九個月後單獨惡化、被切下來的那一顆。' },
    { id: 's_resp', name: '有反應那一顆的切片', what: 'cells', cost: 2,
      note: '同一次手術順便切下的、已經有反應的那一顆。' },
    { id: 's_product', name: '輸注前的細胞製品', what: 'cells', cost: 2,
      note: '打進去的那一袋，留樣。' },
    { id: 's_blood', name: '治療前後的周邊血', what: 'cells', cost: 2,
      note: '輸注前一週、第 40 天、第九個月。' },
    { id: 's_lines', name: '異體胰臟癌細胞株', what: 'cells', cost: 2,
      note: '別人的細胞株，可以自由改造它表現什麼。' },
    { id: 's_other', name: '另一位病人的紀錄', what: 'records', cost: 1,
      note: '同一個試驗裡，另一位也驗到 KRAS 反應性的病人。' },
    { id: 's_images', name: '逐次電腦斷層影像', what: 'records', cost: 1,
      note: '治療前、六週、九個月。' },
    { id: 's_ten', name: '十位胃腸道癌病人的篩檢紀錄', what: 'records', cost: 1,
      note: '這個受體最初是從這一系列裡找出來的。' },
    { id: 's_75', name: '七十五位病人的篩檢彙整', what: 'records', cost: 2,
      note: '同一個中心後來把同一套做法放大，一次做了七十五個人。' },
    { id: 's_wells', name: '同一顆腫瘤分出的二十幾個培養孔', what: 'cells', cost: 2,
      note: '一顆病灶切成許多小塊，各自養成一孔。' },
    { id: 's_bile', name: '膽管癌那一位病人的檢體與製品', what: 'cells', cost: 2,
      note: '最早被這樣治療的一位病人，治療過兩次。' },
    { id: 's_panc', name: '兩位胰臟癌病人的治療紀錄', what: 'records', cost: 2,
      note: '同一組受體後來被做成基因療法，用在兩個人身上。' },
    { id: 's_lesion', name: '惡化那位病人的病灶與周邊血', what: 'cells', cost: 2,
      note: '那兩位裡後來過世的那一位，惡化時留了檢體。' }
  ],

  assays: [
    { id: 'a_exome', name: '全外顯子與轉錄體定序', needs: ['cells'], cost: 3,
      note: '腫瘤帶什麼突變、而且真的表現出來。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_cnv', name: '拷貝數與 HLA 對偶基因分析', needs: ['cells'], cost: 3,
      note: '染色體少了哪一份、HLA 哪一邊不見了。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_tcr', name: 'T 細胞受體深度定序', needs: ['cells', 'records'], cost: 3,
      note: '每一型 T 細胞各佔多少，哪裡都能數。', blank: '這個方法要細胞檢體，或是已經定序過的紀錄。' },
    { id: 'a_pheno', name: '流式細胞分型', needs: ['cells'], cost: 3,
      note: '這些 T 細胞是哪一種狀態。', blank: '這個方法要活的細胞。' },
    { id: 'a_react', name: '體外反應測定', needs: ['cells'], cost: 3,
      note: '把受體裝到 T 細胞上，餵它不同的東西看它認不認。', blank: '這個方法要細胞檢體。' },
    { id: 'a_path', name: '病理切片判讀', needs: ['cells'], cost: 2,
      note: '顯微鏡下還有沒有活的腫瘤細胞。', blank: '這個方法要組織切片。' },
    { id: 'a_ct', name: '影像反應評估', needs: ['records'], cost: 2,
      note: '每一顆病灶各自的大小變化。', blank: '這要有影像紀錄。' },
    { id: 'a_chart', name: '病歷回顧', needs: ['records'], cost: 1,
      note: '另一位病人的製品和結果。', blank: '這要有病歷紀錄。' },
    { id: 'a_tmg', name: '串聯小基因篩檢', needs: ['cells', 'records'], cost: 3,
      note: '把病人每一個突變串成構築體餵給自己的抗原呈現細胞，看哪一個被認出來。', blank: '這要有細胞，或是已經篩過的紀錄。' },
    { id: 'a_predict', name: 'MHC 結合預測排名', needs: ['records'], cost: 2,
      note: '把胜肽丟進預測軟體，看它排第幾。', blank: '這要有序列紀錄。' },
    { id: 'a_clonal', name: '突變選殖性分析', needs: ['cells', 'records'], cost: 3,
      note: '那個突變是整顆腫瘤都帶，還是只有一部分帶。', blank: '這要有腫瘤檢體或定序紀錄。' },
    { id: 'a_expr', name: '轉錄本表現量分位', needs: ['cells', 'records'], cost: 2,
      note: '帶那個突變的基因，表現量落在第幾個四分位。', blank: '這要有轉錄體資料。' },
    { id: 'a_hlatype', name: 'HLA 型別比對', needs: ['records'], cost: 1,
      note: '這個人帶哪些型別，哪一個能呈現這個突變。', blank: '這要有型別紀錄。' },
    { id: 'a_subset', name: 'CD4／CD8 歸屬判定', needs: ['cells', 'records'], cost: 2,
      note: '這個反應是哪一種 T 細胞做的。', blank: '這要有細胞或判讀紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一個檢體自己的結果。' },
    { id: 'c_prepost', name: '治療前對惡化時', note: '同一位病人，兩個時間點的腫瘤。' },
    { id: 'c_hla', name: '有無那個 HLA 型別', note: '同一株細胞，改造成有和沒有。' },
    { id: 'c_peptide', name: '突變型對野生型胜肽', note: '只差一個胺基酸。' },
    { id: 'c_day', name: '第 40 天對第九個月', note: '同一個人，血裡的兩個時間點。' },
    { id: 'c_clone', name: '依 T 細胞型別分開', note: '四型分開數，不要加總。' },
    { id: 'c_patient', name: '和另一位病人相比', note: '製品成分差很多的兩個人。' },
    { id: 'c_many', name: '跨病人彙總', note: '不看單一個人，看整批人裡有幾個。' },
    { id: 'c_wells', name: '依培養孔分開', note: '同一顆腫瘤的每一孔各自算，不要合起來。' },
    { id: 'c_pred', name: '預測排名對實際反應', note: '軟體說會的，和真的被認出來的，兩張名單對照。' },
    { id: 'c_allele', name: '依 HLA 型別分組', note: '帶那個型別的和不帶的，分開看。' },
    { id: 'c_two', name: '第一次對第二次治療', note: '同一個人，兩次製品不一樣。' },
    { id: 'c_assay', name: '兩種判讀方法相比', note: '同一個孔，兩種讀法，看會不會給出不同答案。' }
  ],

  runs: [
    /* ── 那一顆是靠什麼逃掉的 ── */
    { sample: 's_pro', assay: 'a_exome', arm: 'c_prepost',
      shows: '惡化那一顆仍然帶著、而且仍然表現 KRAS G12D。標靶沒有不見。',
      rules: ['x_antigen'], supports: [],
      src: 'A', where: 'Results — Genetic Analysis of Tumors' },

    { sample: 's_pro', assay: 'a_cnv', arm: 'c_prepost',
      shows: '惡化那一顆有一組和其他腫瘤都不同的染色體變化，包括第六號染色體的「拷貝數不變型雜合性缺失」——少掉的那一份，正是帶著 HLA-C*08:02 的那一份。那個分子是 T 細胞認出腫瘤的必要條件。',
      rules: ['x_antigen'], supports: ['x_hla'],
      src: 'A', where: 'Results — Genetic Analysis of Tumors；Figure 3' },



    { sample: 's_product', assay: 'a_react', arm: 'c_peptide',
      shows: '把四個受體各自裝到 T 細胞上再測一次：它們都只認突變型的胜肽，不認野生型；濃度低到 1 到 10 奈莫耳就認得出來。這些受體本身沒有失能。',
      rules: ['x_noT'], supports: [],
      src: 'A', where: 'Results — Specificity and Sensitivity of KRAS G12D–Reactive T-Cell Receptors' },

    { sample: 's_pro', assay: 'a_tcr', arm: 'c_none',
      shows: '惡化那一顆腫瘤裡驗得到這些 T 細胞，但比例沒有比血裡高。它們到得了，只是沒有在那裡累積起來。',
      rules: ['x_notreach'], supports: ['x_hla'],
      src: 'A', where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    /* ── 要具備什麼條件才認得 ── */
    { sample: 's_lines', assay: 'a_react', arm: 'c_hla',
      shows: '拿別人的胰臟癌細胞株來試：這些細胞株都帶 KRAS G12D。只有在被改造成會表現 HLA-C*08:02 的時候，T 細胞才認得它；沒有那個分子的版本，完全不認。',
      rules: ['d_mut', 'd_hla'], supports: ['d_both'],
      src: 'A', where: 'Results — Specificity and Sensitivity；Figure 2C' },

    { sample: 's_product', assay: 'a_react', arm: 'c_none',
      shows: '餵自體的血液細胞——它們本來就帶 HLA-C*08:02——如果餵的是野生型 KRAS 胜肽，T 細胞完全沒反應。三個受體偏好九個胺基酸那一段，一個只認十個胺基酸那一段。',
      rules: ['d_any', 'd_hla'], supports: ['d_both'],
      src: 'A', where: 'Results — Specificity and Sensitivity；Figure 2B' },

    { sample: 's_resp', assay: 'a_path', arm: 'c_prepost',
      shows: '同一次手術也切下一顆已經有反應的病灶：顯微鏡下大片壞死，沒有活的腫瘤細胞。那一顆沒有丟掉 HLA——有突變又有那個分子的，就被清掉了。',
      rules: ['d_mut'], supports: ['d_both'],
      src: 'A', where: 'Results — Clinical Evaluation' },

    /* ── 最多的那一群是不是留下來的那一群 ── */
    { sample: 's_blood', assay: 'a_tcr', arm: 'c_clone',
      shows: '輸注裡佔最多的那一型（大約 7.3×10¹⁰ 個細胞）在第 40 天的血裡驗不到；其餘幾型在同一個時間點都驗得到。',
      rules: ['p_yes', 'p_all'], supports: ['p_no'],
      src: 'A', where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    { sample: 's_blood', assay: 'a_tcr', arm: 'c_day',
      shows: '九個月時，三型針對 KRAS G12D 的 T 細胞還在血裡，分別佔全部 T 細胞的 10.4%、4.5% 和 0.005%；血裡最多的那一型是 TRBV10-02，不是輸注時最多的那一型。細胞沒有消失，但主角換了。',
      rules: ['p_none', 'p_all', 'x_noT'], supports: ['p_no'],
      src: 'A', where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_clone',
      shows: '留得最久的那一型認的是十個胺基酸那一段，而且在輸注製品裡就帶著較多 CD28 和 CD57、以及中央記憶型的細胞，分化程度比製品裡其他 T 細胞低。',
      rules: ['p_yes'], supports: ['p_no'],
      src: 'A', where: 'Discussion（持續最久的選殖型表現型）' },

    { sample: 's_product', assay: 'a_tcr', arm: 'c_clone',
      shows: '輸注袋裡前三高的受體都是針對 KRAS G12D 的，各佔 49.5%、19.1% 和 6.9%；第四個只排到第 45 名，佔 0.04%。輸注前一週的血裡，這四型都驗不到（低於 0.0002%）。',
      rules: ['p_yes'], supports: [],
      src: 'A', where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_images', assay: 'a_ct', arm: 'c_none',
      shows: '治療後第 40 天的影像：七顆肺部轉移全部縮小。到第九個月，其中六顆完全消失或持續縮小，一顆惡化。',
      rules: [], supports: [],
      why: '這告訴你有一顆逃掉了，不告訴你它靠什麼逃掉。那是接下來要查的。',
      src: 'A', where: 'Results — Clinical Evaluation' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_patient',
      shows: '同一個試驗裡另一位也驗到 KRAS G12D 反應性的病人，製品裡只有 0.002% 的細胞針對 KRAS G12D，治療沒有反應。他的受體同樣受 HLA-C*08:02 限制。',
      rules: [], supports: [],
      why: '這指向「對的細胞要佔足夠比例」，是另一個重要的問題；但它分不開你手上這三個講法。',
      src: 'A', where: 'Discussion（另一位病人與其製品組成）' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_none',
      shows: '製品裡大多數的 T 細胞同時產生多種效應細胞激素（干擾素 γ、腫瘤壞死因子、介白素-2），也具備殺傷能力。',
      rules: [], supports: [],
      why: '製品品質好，不回答那一顆為什麼逃掉、也不回答哪一型留得下來。',
      src: 'A', where: 'Case Report；Figure 1A' },

    { sample: 's_pre', assay: 'a_exome', arm: 'c_none',
      shows: '治療前切下的三顆病灶都帶 KRAS G12D。定序深度中位分別是 128、131 和 163。',
      rules: [], supports: [],
      why: '治療前的狀態是基準線，不是答案。要知道惡化那一顆變了什麼，就要把惡化時的檢體一起調出來比。',
      src: 'A', where: 'Case Report' },

    { sample: 's_pre', assay: 'a_cnv', arm: 'c_none',
      shows: '治療前的病灶，兩份 HLA-C 都在。',
      rules: [], supports: [],
      why: '只有治療前這一個時間點，看不出後來有沒有掉。第三欄要填「治療前對惡化時」。' },

    { sample: 's_product', assay: 'a_react', arm: 'c_hla',
      shows: '自體的血液細胞本來就帶 HLA-C*08:02，沒辦法把它關掉再比一次。',
      rules: [], supports: [],
      why: '要比「有沒有那個分子」，得用可以改造的異體細胞株，不能用自己的細胞。' },

    { sample: 's_resp', assay: 'a_exome', arm: 'c_none',
      shows: '有反應那一顆裡沒有留下足夠的活腫瘤細胞可以定序。',
      rules: [], supports: [],
      why: '這一顆被清乾淨了，所以它問不出突變的問題——但它可以用病理切片回答另一件事。' },

    { sample: 's_blood', assay: 'a_pheno', arm: 'c_none',
      shows: '血裡驗得到 CD8 陽性的 T 細胞。',
      rules: [], supports: [],
      why: '沒有分型就只是一個總數。要回答哪一型留下來，第三欄得填「依 T 細胞型別分開」。' },

    { sample: 's_lines', assay: 'a_exome', arm: 'c_none',
      shows: '那些異體細胞株帶 KRAS G12D。',
      rules: [], supports: [],
      why: '這只是確認工具本身的性質，不構成任何一個講法的證據。' },

    /* ── 這種細胞要怎麼找出來 ── */
    { sample: 's_ten', assay: 'a_tmg', arm: 'c_many',
      shows: '這個受體最初是這樣找出來的：十位轉移性胃腸道癌病人，用全外顯子或全基因體定序找出各自的突變，再把每一個突變串成構築體餵給病人自己的抗原呈現細胞。十位裡有九位的腫瘤浸潤淋巴球含有認得自己腫瘤突變的 CD4 或 CD8 細胞，每人一到三個新抗原決定部位。而且這些病人之間，沒有任何一個共用的抗原決定部位——唯一的例外就是 KRAS G12D。',
      rules: ['r_rare'], supports: ['r_screen'],
      src: 'B', where: 'Results — TILs from 9 out of 10 patients' },

    { sample: 's_75', assay: 'a_tmg', arm: 'c_many',
      shows: '同一套做法後來放大到七十五位病人，全部是微衛星穩定、沒有錯配修復缺陷的胃腸道癌。突變數從二十二到九百二十八，中位一百一十四，其中九成四是單核苷酸變異。他們篩了全部變異的七成三，而且刻意沒有用 MHC 結合預測去篩。結果：七十五位裡有六十二位（八成三）找得到反應性 T 細胞，總共一百二十四個反應性族群——佔被篩變異的百分之一點六。',
      rules: ['r_rare'], supports: ['r_screen'],
      src: 'C', where: 'Results — we identified neoantigen reactive T cells in 62 of the 75 (83%) patients' },

    { sample: 's_ten', assay: 'a_tcr', arm: 'c_many',
      shows: '把冷凍的轉移病灶做 T 細胞受體深度定序，看這些反應性細胞本來在腫瘤裡佔多少：零點零零九趴到一點二五趴。十七個已知的反應性受體裡，只有四個排進那顆腫瘤裡最多的前十名，名次從第三名一路到第兩千七百一十八名。',
      rules: [], supports: ['r_screen'],
      src: 'B', where: 'Results — the frequency of the identified mutation-reactive T cells infiltrating the metastatic lesions was variable' },

    { sample: 's_wells', assay: 'a_tmg', arm: 'c_wells',
      shows: '陽性培養孔的比例中位數只有一成二點五。更極端的是：在二十三個切出超過二十孔的腫瘤檢體裡，那個最後被確認的新抗原只有一個孔是陽性的。',
      rules: [], supports: ['r_screen'],
      src: 'C', where: 'Results — for 23 of the tumor samples where more than 20 cultures were available, only a single well was positive' },

    { sample: 's_wells', assay: 'a_clonal', arm: 'c_wells',
      shows: '那麼「只有一個孔陽性」是因為腫瘤各處帶的突變不一樣嗎？把一百二十一個編碼新抗原的突變做選殖性分析：一百零八個（八成九）是選殖性的，也就是整顆腫瘤都帶。作者因此把那個現象歸因於別的事——T 細胞在腫瘤不同區域的浸潤與擴增差異，加上體外培養時的隨機擴增。',
      rules: [], supports: ['r_screen'],
      src: 'C', where: 'Results — Mutational clustering analysis indicated that 108 of the 121 (89%) somatic mutations encoding tumor neoantigens were clonal' },

    { sample: 's_75', assay: 'a_predict', arm: 'c_pred',
      shows: '把被 CD8 認出來的新抗原丟進 MHC 結合預測軟體排名：五十六個第一類抗原決定部位裡，四十三個排在對自體限制分子預測結合的前百分之零點五。可是有八個，連排名低於百分之二的預測結合胜肽都找不到——這八個是真的被 T 細胞認出來的，預測卻完全排不到。',
      rules: ['r_predict'], supports: ['r_screen'],
      src: 'C', where: 'Results — whereas for eight of the neoantigens there were no predicted binders with a rank below 2' },

    { sample: 's_ten', assay: 'a_tmg', arm: 'c_pred',
      shows: '另一個被過濾掉的例子出在更前面一步。他們原本用標準方法呼叫突變，每人找到十到一百五十五個；把門檻放寬以評估低覆蓋度、低信心的變異之後，候選數變成三十八到二百六十四。放寬之後多找到一個真的有免疫原性的突變——用原本較嚴格的方法，那一個會整個被漏掉。',
      rules: ['r_predict'], supports: ['r_screen'],
      src: 'B', where: 'Results — Our strategy of lowering the mutation-call threshold led to the identification of one immunogenic mutation' },

    { sample: 's_75', assay: 'a_expr', arm: 'c_many',
      shows: '那麼突變越多就找得到越多嗎？每位病人找到幾個新抗原，和篩了幾個變異的相關係數只有零點一五——幾乎沒有關係。真正高度相關的是抗原的表現量：一百零九個有轉錄體資料的新抗原裡，一百零六個（九成七）由表現量落在前兩個四分位的轉錄本編碼。',
      rules: ['r_burden'], supports: ['r_screen'],
      src: 'C', where: 'Results — The number of neoantigens identified for each patient was only weakly correlated with the number of variants screened' },

    { sample: 's_ten', assay: 'a_expr', arm: 'c_many',
      shows: '早一系列的個案更直接。那位胰臟癌病人整顆腫瘤只有十個突變，照樣找到一個被認出來的新抗原；而一位膽管癌病人有四十八個突變、評估了一百七十九個候選、養了五個培養孔，一個反應性族群都沒有。有免疫原性的突變本身落在很寬的表現量範圍上（每千鹼基每百萬讀序二點九到一百八十五點四個片段）。',
      rules: ['r_burden'], supports: ['r_screen'],
      src: 'B', where: 'Table 1 — Mutation-reactive T cells in metastatic GI cancers' },

    { sample: 's_ten', assay: 'a_hlatype', arm: 'c_allele',
      shows: '同一系列裡有兩位病人的腫瘤帶著 KRAS G12D，卻驗不到任何針對 KRAS 的反應性 T 細胞。這兩位都不帶 HLA-C*08:02——而他們確實帶著其他被預測能以中等親和力結合 KRAS G12D 的第一類分子。預測說會結合，實際上一個都沒有做到。',
      rules: ['r_allele'], supports: ['r_screen', 'd_both'],
      src: 'B', where: 'Results — These two patients did not express the HLA-C*08:02 allele' },

    { sample: 's_lines', assay: 'a_react', arm: 'c_allele',
      shows: '異體細胞株那邊也是同一件事。那些胰臟癌細胞株本來就各自帶著一整套自己的 HLA 分子，其中也有被預測能結合這個突變的。可是 T 細胞只有在細胞株被轉殖入 HLA-C*08:02 之後才認得它。帶著「預測會結合」的分子並不夠。',
      rules: ['r_allele'], supports: ['r_screen', 'd_both'],
      src: 'A', where: 'Results — Specificity and Sensitivity；Figure 2C' },

    /* ── 可以推廣到整類療法嗎 ── */
    { sample: 's_lesion', assay: 'a_exome', arm: 'c_prepost',
      shows: '同一組受體後來被做成基因療法，用在兩位胰臟癌病人身上。第二位（代號 CRI-3061）輸注了兩百九十六億顆細胞，其中六成七點七帶著其中一個受體。一個月後肺部病灶略為縮小、肝臟病灶穩定，之後病情惡化，治療後六個月過世。把惡化的病灶拿去做次世代定序與生物資訊分析：沒有 HLA 缺失、沒有標靶抗原缺失、沒有抗原呈現機器的突變、也沒有干擾素訊息路徑的突變。惡化病灶裡絕大多數的腫瘤細胞和免疫細胞染不出 PD-L1。作者寫他們還在研究這位病人治療失敗的機制。',
      rules: ['g_always'], supports: ['g_no'],
      src: 'D', where: 'Discussion — did not identify common mechanisms of resistance to immunotherapy' },

    { sample: 's_bile', assay: 'a_exome', arm: 'c_prepost',
      shows: '最早被這樣治療的那一位膽管癌病人情況又不一樣。她第一次治療後穩定了約十三個月，然後只有肺部惡化。一年半後切下三顆惡化的肺病灶：定序確認那個突變在每一顆裡都還在，而且那個基因在原本和復發的病灶裡表現量都還很高。',
      rules: ['g_always'], supports: ['g_no'],
      src: 'E', where: 'Results — Sanger sequencing validated the presence of the ERBB2IP mutation in all tumor lesions' },

    { sample: 's_lesion', assay: 'a_tcr', arm: 'c_prepost',
      shows: '那位後來過世的病人，T 細胞在血裡留得非常好——論文的用詞是「儘管血中 T 細胞持續程度很高」，病情還是惡化了。細胞在，標靶在，呈現標靶的分子也在，腫瘤照樣長。',
      rules: ['g_persist'], supports: ['g_no'],
      src: 'D', where: 'Discussion — despite high levels of T-cell persistence in the blood, the patient had progressive disease' },

    { sample: 's_bile', assay: 'a_tcr', arm: 'c_prepost',
      shows: '膽管癌那一位剛好相反。她的反應性選殖株在輸注前的血裡幾乎驗不到；第十天升到血中全部 T 細胞的兩趴以上，到第三十四天就掉回零點三趴以下。可是她穩定了十三個月，而一年半後切下的三顆肺病灶全部被這些細胞浸潤——其中一顆裡面，那一型是整顆腫瘤最多的一型，佔腫瘤 T 細胞將近百分之八。另一型也在三顆裡都比血裡富集。',
      rules: ['g_persist'], supports: ['g_no'],
      src: 'E', where: 'Results — Three lung metastases, which were resected nearly a year and a half after ACT, were infiltrated' },

    { sample: 's_bile', assay: 'a_react', arm: 'c_two',
      shows: '而「一個病人推不出任何東西」這句話，被同一個病人自己反駁了。第一次治療輸的是四百二十四億顆細胞，其中大約兩成五（超過一百億顆）是認得那個突變的多功能第一型輔助細胞：兩個月回診時看到腫瘤縮小，第七個月達到最大的三成縮小，疾病穩定約十三個月。惡化之後，她被用一袋純度超過九成五的同一型細胞再治療一次——一千兩百六十億顆，其中一千兩百億顆是那一型。這一次第一個月回診就看到縮小，而且到最後一次追蹤的第六個月還在縮小。同一個人、兩次、把那一型細胞提純就更快。',
      rules: ['g_one'], supports: ['g_no'],
      src: 'E', where: 'Results — the patient experienced a decrease in target lesions, but, unlike the first treatment, tumor regression was observed even at the first-month follow-up' },

    { sample: 's_panc', assay: 'a_ct', arm: 'c_prepost',
      shows: '那兩位胰臟癌病人裡的第一位，用的是把這兩個受體裝進周邊血 T 細胞的基因療法：一次輸注一百六十二億顆，其中九成一點五帶著針對 KRAS G12D 的受體，約兩成九帶認九個胺基酸那一段的受體、約七成一帶認十個胺基酸那一段的。前處理只用了減量的環磷醯胺，輸注前五天先給了一劑抗體預防細胞激素釋放症候群。一個月後第一次回診就看到肺部轉移縮小，依實體腫瘤反應評估標準為六成二的部分反應；六個月時是七成二，而且還在持續。工程細胞在第一個月佔循環 T 細胞的一成三，第三個月三點三趴，第六個月二點四趴。',
      rules: ['g_one'], supports: ['g_no'],
      src: 'D', where: 'Results — Clinical Evaluation' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_wells', assay: 'a_react', arm: 'c_assay',
      shows: '兩種判讀方法大致吻合，可是會不一致，而且不一致的方向很嚇人。有一個培養孔用干擾素 ELISPOT 判定認得某個突變，CD3 陽性的 CD4 細胞上卻完全看不到活化標記。把流式資料重新圈一次——先圈 CD4，再分別看 CD3 陽性和陰性的細胞——發現刺激之後大約四成四的 CD4 細胞把表面的 CD3 整個丟掉了，而那些 CD3 陰性的細胞裡約八成六帶著活化標記。另外，刺激太強的時候反應性細胞會在隔夜共培養裡死掉，用活化標記算就會低估。',
      rules: [], supports: [],
      why: '這是判讀方法自己的陷阱，而且非常值得記住：一個陰性可能是假陰性，原因在圈圖的順序。可是它不分開你手上任何兩種講法——知道某個陰性不可信，和知道那一顆病灶靠什麼逃掉，是兩件事。',
      src: 'C', where: 'Results — IFNγ ELISPOT vs. 4-1BB upregulation assays' },

    { sample: 's_75', assay: 'a_tmg', arm: 'c_pred',
      shows: '位移突變佔被篩突變轉錄本的百分之四點四，卻一個新抗原都沒有編碼出來。按單核苷酸變異百分之一點六的命中率，本來該有兩個以上。作者提到無義介導的降解可能有關，接著寫下：真正在 RNA 定序裡看得到的位移轉錄本只有一百三十五個，數量太少，除了「它們看起來不比單核苷酸變異更容易成為標靶」之外，下不了任何結論。',
      rules: [], supports: [],
      why: '一個漂亮的陰性，而且作者自己說它下不了結論。這種東西值得讀，不值得填進說明單。',
      src: 'C', where: 'Results — Frameshift mutations encoded 4.4% of the screened mutant transcripts' },

    { sample: 's_75', assay: 'a_subset', arm: 'c_many',
      shows: '被認出來的新抗原裡，四成六由 CD8 細胞認出、五成四由 CD4 細胞認出。作者在同一句話裡指出這可能只是反映培養物本身的組成：那些培養孔的 CD8 中位是三成一點七，CD4 是五成七點八。另外，五成三的病人身上有認得一個以上突變的 T 細胞。',
      rules: [], supports: [],
      why: '一個比例像什麼，多半先反映你培養出什麼。這一張在提醒你不要把培養物的組成讀成免疫系統的偏好——重要，但不分開這個房間的任何一行。',
      src: 'C', where: 'Results — Overall, 46% of the identified neoantigens were recognized by CD8+ T cells' },

    { sample: 's_bile', assay: 'a_pheno', arm: 'c_none',
      shows: '膽管癌那一位病人的反應性 CD4 細胞是多功能的第一型輔助細胞：用突變胜肽刺激會同時大量產生干擾素、腫瘤壞死因子和介白素-2，幾乎不產生介白素-4 或介白素-17，表型以效應記憶型為主，也具備殺傷能力。而她的腫瘤浸潤淋巴球裡至少有三個不同的多功能 CD4 選殖株認得同一個突變，作者因此認為那個突變的免疫原性很強。',
      rules: [], supports: [],
      why: '製品的品質描述，而且是另一位病人、另一種癌、另一個突變。它不分開這個房間的任何一行。',
      src: 'E', where: 'Results — these cells were polyfunctional TH1 cells' },

    { sample: 's_bile', assay: 'a_tmg', arm: 'c_none',
      shows: '她的腫瘤只有二十六個非同義突變。反應落在其中一個構築體上，而那個構築體裡有九個突變。他們做了九個新的版本，每一個把其中一個突變還原成野生型序列——只有把 ERBB2IP 那一個還原時，反應才消失。那個反應受 HLA-DQB1*0601 限制，最小抗原決定部位落在十三個胺基酸的一段序列裡。',
      rules: [], supports: [],
      why: '一個很乾淨的歸因實驗，示範了「怎麼確定是哪一個突變」。可是它回答的是那一位病人的問題，不是這個房間的。',
      src: 'E', where: 'Results — Reactivity of 3737-TIL to TMG-1 was abrogated only when the ERBB2IP mutation was reverted' },

    { sample: 's_panc', assay: 'a_hlatype', arm: 'c_many',
      shows: 'HLA-C*08:02 在美國大約八趴的白人和十一趴的黑人身上表現，其他族群更低。而 KRAS G12D 出現在約四成五的胰臟癌和約一成三的大腸癌。作者寫這個限制讓這個療法只適用於相對少數的病人，但其他已經找到的、受不同 HLA 分子限制的 KRAS 受體可以把範圍擴大。',
      rules: [], supports: [],
      why: '這是在算有多少人用得到這個療法。重要的政策問題，不是這個房間的問題。',
      src: 'D', where: 'Discussion — expressed by approximately 8% of White persons and 11% of Black persons' },

    { sample: 's_other', assay: 'a_hlatype', arm: 'c_allele',
      shows: '那另一位也驗到 KRAS 反應性的病人，他的受體同樣受 HLA-C*08:02 限制，而且和這位病人的兩個受體共用完全相同的受體 α 鏈第三互補決定區序列。不同人之間共用一模一樣的受體鏈被認為極其罕見，但在所謂的「公共 T 細胞反應」裡會發生——那通常是對共用抗原（例如常見病毒）的反應才有的現象。',
      rules: [], supports: [],
      why: '一件很迷人的事，而且暗示這個標靶可能有通用的解法。可是它不分開這個房間的任何兩種講法。',
      src: 'A', where: 'Discussion — shared the identical T-cell receptor alpha-chain complementarity determining region 3 (CDR3) sequence' },

    { sample: 's_panc', assay: 'a_ct', arm: 'c_two',
      shows: '那兩位胰臟癌病人的差別不只一個。後來過世的那一位，製品是用不同的體外培養條件做的，而且前處理沒有加上那劑預防細胞激素釋放症候群的抗體。他出現第三級細胞激素釋放症候群和第二級免疫效應細胞相關神經毒性，腫瘤標記只短暫下降一個月。',
      rules: [], supports: [],
      why: '兩個人之間同時有好幾個不一樣：製品的做法、前處理、受體的比例。一個對照不足的比較，講不出哪一個差別造成了哪一個結果。',
      src: 'D', where: 'Discussion — the infusion product for this patient was manufactured with the use of different in vitro growth conditions' },

    { sample: 's_lesion', assay: 'a_pheno', arm: 'c_none',
      shows: '那位惡化病人的病灶裡，腫瘤細胞和免疫細胞的免疫組織化學染色絕大多數驗不到 PD-L1。',
      rules: [], supports: [],
      why: '一個陰性的染色，而且論文把它寫在括號裡標註「資料未顯示」。它排除不了任何一個講法。',
      src: 'D', where: 'Discussion — negative for PD-L1 expression on immunohistochemical staining' }
  ],

  items: [
    { id: 'lamps', name: '港邊的七盞燈', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'funnel', steps: [['原本亮著', 7], ['六週後全暗', 0], ['九個月又亮一盞', 1]], mid: [['六週', '七顆都縮小'], ['九個月', '一顆回頭']], hidden: false },
      look: '郝文昌畫在木板上的巡燈圖。七盞一起暗下去，九個月後又有一盞亮起來。「同時暗，是線路；一盞自己亮回來，是那盞燈自己有別的狀況。」',
      opens: { samples: ['s_images'], assays: ['a_ct'] } },

    { id: 'socket', name: '拆開的燈座', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '燈不亮的兩種', rows: [['燈泡壞了', '換燈泡'], ['燈座沒接', '燈泡好的'], ['分不清', '就會換錯'] ] },
      look: '燈座被拆成兩半攤在布上。郝文昌說新手最常犯的錯是看到燈不亮就換燈泡：「燈泡好得很，是燈座沒把電送到它那裡。兩件事，修法完全不同。」',
      opens: { samples: ['s_pro', 's_pre'], assays: ['a_exome', 'a_cnv'] } },

    { id: 'key', name: '一把配不上的鑰匙', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'badge', ring: '#2f6a8a', gone: true },
      look: '配電箱換過鎖，舊鑰匙留在抽屜裡。郝文昌說鑰匙沒壞，鎖也沒壞，可是門就是開不了——「要兩邊對得上才算有門。」',
      opens: { samples: ['s_lines'], assays: ['a_react'] } },

    { id: 'crew', name: '夜班巡燈的名冊', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'rows', title: '上工的人', rows: [['派最多的', '沒撐住'], ['派最少的', '還在'], ['所以', '不只看人數'] ] },
      look: '名冊上記著每晚派出去的人。郝文昌用紅筆圈了一行：「那年我派最多人的那一組，兩個月就走光了。撐到最後的是最小那一組。」',
      opens: { samples: ['s_product', 's_blood'], assays: ['a_tcr', 'a_pheno'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'cyto', dense: true, tag: 'HLA-C', axes: ['對偶基因頻率'] },
      look: '螢幕上停著一張流式圖，兩群細胞分得很開。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_resp', 's_other'], assays: ['a_path', 'a_chart'] } },

    { id: 'logbook', name: '歷年巡燈總簿', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'funnel', steps: [['查過的人', 75], ['找到的', 62], ['真的能用的標靶', 124]], mid: [['命中率', '百分之一點六']], hidden: false },
      look: '一本厚簿子，前面十頁是十個人，後面幾十頁是七十五個人。郝文昌翻著說：「我師父也是這樣——先修十盞，記下來；再修七十五盞，才知道哪些毛病是真的常見。」',
      opens: { samples: ['s_ten', 's_75'],
               assays: ['a_tmg', 'a_predict', 'a_subset'],
               arms: ['c_many', 'c_pred'] } },

    { id: 'tray', name: '切成二十四格的培養盤', at: [2.6, -2.6], is: 'card',
      art: { kind: 'scatter', xlab: '培養孔', ylab: '反應強度', note: '二十四孔裡只有一孔' },
      look: '一顆腫瘤被切成許多小塊，每一塊自己養成一孔。大部分孔什麼都沒有。「同一條線路，分段量，」郝文昌說，「量到有電的那一段，才知道斷在哪裡。」',
      opens: { samples: ['s_wells'], assays: ['a_clonal', 'a_expr'],
               arms: ['c_wells', 'c_assay'] } },

    { id: 'twofiles', name: '另外三個人的病歷', at: [-2.6, -2.6], is: 'chart',
      art: { kind: 'rows', title: '同樣的受體，三種結果', rows: [['膽管癌那位', '治療兩次'], ['胰臟癌第一位', '還在縮小'], ['胰臟癌第二位', '找不到原因'] ] },
      look: '三本薄薄的病歷夾在一起。同一套想法用在三個人身上，結果一個比一個難解釋。郝文昌看了很久：「第三個最麻煩——燈不亮，線路全是好的。」',
      opens: { samples: ['s_bile', 's_panc', 's_lesion'],
               assays: ['a_hlatype'], arms: ['c_allele', 'c_two'] } }
  ],

  cast: [
    { id: 'client', name: '郝文昌', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '七盞一起暗，我不會先懷疑燈泡。現在有一顆腫瘤逃掉了，我要知道逃的是什麼東西。',
        mid: '你慢慢查。我只要你分清楚：是燈泡壞了，還是電沒送到。',
        done: '燈泡好的，是燈座不見了。這個我懂——這個修法完全不一樣。'
      },
      asks: [
        { id: 'q_seven', cost: 0, q: '七盞一起暗代表什麼？',
          a: '代表問題在共同的那一段。一盞一盞壞不會剛好同一天。' },
        { id: 'q_bulb', cost: 0, q: '新手最常犯什麼錯？',
          a: '看到燈不亮就換燈泡。燈泡好得很，是燈座沒把電送到它那裡。' },
        { id: 'q_key', cost: 1, q: '那把配不上的鑰匙呢？', needs: 'key',
          a: '鑰匙沒壞，鎖也沒壞，門就是開不了。要兩邊對得上才算有門——少一邊就不行。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：那一顆靠什麼逃掉、這個療法要什麼條件才認得腫瘤、還有輸進去最多的那一群是不是留下來的那一群。',
        mid: '先問你自己：如果某一種講法是真的，這一張單子會長什麼樣子？長得一樣，就分不開。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_two', cost: 1, q: 'T 細胞要認出腫瘤，需要幾個東西？',
          a: '兩個。腫瘤要帶那個突變，還要把它呈現出來——呈現靠的是一個特定的 HLA 分子。少一邊，T 細胞就看不到。',
          opens: { samples: ['s_lines'], assays: ['a_react'] } },
        { id: 'q_lose', cost: 1, q: '腫瘤逃掉有幾種方式？',
          a: '至少兩種：丟掉標靶，或丟掉呈現標靶的那個分子。兩種的影像看起來一樣，定序看起來不一樣。你要兩個都查。',
          opens: { samples: ['s_pro'], assays: ['a_exome', 'a_cnv'] } },
        { id: 'q_clone', cost: 1, q: '輸進去的細胞要怎麼追？',
          a: '依型別分開數，不要加總。加總會把「換了主角」這件事藏起來。',
          opens: { samples: ['s_blood'], assays: ['a_tcr'] } },
        { id: 'q_n', cost: 0, q: '這是幾個病人的資料？',
          a: '一個。十二位接受這個試驗治療的人裡，只有她的製品被特別富集成針對 KRAS 的細胞。你寫結論的時候，要記得這件事。' },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '簡亞璇', role: '定序核心技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。只有一個時間點的腫瘤，說不出它是本來就這樣還是後來變的。' },
        { id: 'q_cnv', cost: 1, q: '「拷貝數不變」還能叫缺失嗎？',
          a: '可以。兩份變成同一份的兩個複本，總數沒變，但其中一種型別整個不見了。看總拷貝數會漏掉它，要看對偶基因的比例。',
          opens: { assays: ['a_cnv'] } },
        { id: 'q_line', cost: 1, q: '為什麼要用別人的細胞株？',
          a: '因為自己的細胞本來就帶那個 HLA，關不掉。要證明那個分子是必要的，你需要一株可以自由改造成有和沒有的細胞。',
          opens: { samples: ['s_lines'] } }
      ] }
  ],

  board: {
    title: '給郝文昌的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'escape', family: 'escape', label: '那一顆靠什麼逃掉',
        options: [
          { id: 'A', text: '標靶還在，是呈現標靶的那個分子被丟掉了' },
          { id: 'B', text: '標靶不見了' },
          { id: 'C', text: 'T 細胞沒留下來，也不認得了' },
          { id: 'D', text: 'T 細胞進不到那一顆裡' }
        ] },
      { id: 'door', family: 'door', label: '要什麼條件才認得腫瘤',
        options: [
          { id: 'A', text: '突變和那個 HLA 型別都要有，缺一不可' },
          { id: 'B', text: '有突變就行' },
          { id: 'C', text: '有那個 HLA 型別就行' },
          { id: 'D', text: '任何 KRAS 的改變都認得' }
        ] },
      { id: 'product', family: 'product', label: '最多的那一群與留下來的那一群',
        options: [
          { id: 'A', text: '不是同一群；最多的那一群最早消失' },
          { id: 'B', text: '最多的就是留下來的' },
          { id: 'C', text: '四群全都留下來了' },
          { id: 'D', text: '四群全都沒留下來' }
        ] },
      { id: 'screen', family: 'screen', label: '這種細胞要怎麼找出來',
        options: [
          { id: 'A', text: '只能實際測。大多數病人身上找得到，可是頻率極低，常常二十幾個培養孔裡只有一個是陽性的；而電腦預測會漏掉真的被認出來的標靶' },
          { id: 'B', text: '這種細胞很罕見，大多數病人身上根本沒有' },
          { id: 'C', text: '用電腦預測挑出最可能結合的胜肽就夠了' },
          { id: 'D', text: '突變越多的腫瘤，找得到的就越多' },
          { id: 'E', text: '只要帶著任何一個被預測能結合這個突變的 HLA 型別，就會有反應' }
        ] },
      { id: 'general', family: 'general', label: '能不能推廣到整類療法',
        options: [
          { id: 'A', text: '不能這樣推廣。同一組受體用在另一位病人身上惡化時，四種已知的逃脫機制一個都找不到；而最早那一位病人的惡化病灶裡，突變還在、認得它的細胞也在裡面' },
          { id: 'B', text: '能。這類療法失敗都是因為丟掉了呈現標靶的那個分子' },
          { id: 'C', text: '能。只要細胞在血裡留得住就不會惡化' },
          { id: 'D', text: '一個病人的報告什麼都推不出來' }
        ] }
    ],
    reply: {
      escape: '燈泡好的，是燈座不見了。那就不能再換燈泡——要換一條路把電送進去。',
      door: '兩邊對得上才算有門。少一邊，鑰匙再好也沒用。',
      product: '我派最多人的那一組最早走光。這件事我早就知道，只是沒想到細胞也一樣。',
      screen: '所以沒有圖可以照著查，只能一段一段量。七十五條線路量下來才知道哪些毛病常見——這個我服氣。',
      general: '這個最要緊。我會的那一招只修得好我會的那一種壞法。第三個人那盞燈，線路全是好的，還是不亮——那就是我還不知道的壞法。'
    }
  },

  papers: [
    { key: 'A', short: 'Tran 2016', role: '主線：七顆病灶同時縮小，一顆逃掉；逃掉的機制在這一篇被直接測出來',
      authors: 'Tran E, Robbins PF, Lu YC, et al.',
      title: 'T-Cell Transfer Therapy Targeting Mutant KRAS in Cancer',
      journal: 'N Engl J Med', year: 2016, vol: '375', pages: '2255-2262', pmid: '27959684' },
    { key: 'B', short: 'Tran 2015', role: '這個受體是從哪裡來的：十位病人的篩檢，以及兩位帶著同一個突變卻沒有反應的病人',
      authors: 'Tran E, Ahmadzadeh M, Lu YC, et al.',
      title: 'Immunogenicity of somatic mutations in human gastrointestinal cancers',
      journal: 'Science', year: 2015, vol: '350', pages: '1387-1390', pmid: '26516200' },
    { key: 'C', short: 'Parkhurst 2019', role: '同一套做法放大到七十五人：找得到的比例、找不到的原因，以及預測漏掉的那八個',
      authors: 'Parkhurst MR, Robbins PF, Tran E, et al.',
      title: 'Unique neoantigens arise from somatic mutations in patients with gastrointestinal cancers',
      journal: 'Cancer Discov', year: 2019, vol: '9', pages: '1022-1035', pmid: '31164343' },
    { key: 'D', short: 'Leidner 2022', role: '同樣的兩個受體做成基因療法用在兩位胰臟癌病人身上：一位還在縮小，一位惡化而四種已知機制都找不到',
      authors: 'Leidner R, Sanjuan Silva N, Huang H, et al.',
      title: 'Neoantigen T-Cell Receptor Gene Therapy in Pancreatic Cancer',
      journal: 'N Engl J Med', year: 2022, vol: '386', pages: '2112-2119', pmid: '35648703' },
    { key: 'E', short: 'Tran 2014', role: '這條路的起點：同一位病人治療兩次，而惡化的病灶裡突變還在、認得它的細胞也在裡面',
      authors: 'Tran E, Turcotte S, Gros A, et al.',
      title: 'Cancer Immunotherapy Based on Mutation-Specific CD4+ T Cells in a Patient with Epithelial Cancer',
      journal: 'Science', year: 2014, vol: '344', pages: '641-645', pmid: '24812403' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文排起來是同一條路的五個路口：第五篇先證明一個突變真的能被自己的免疫系統認出來（二十六個突變的腫瘤，一個 CD4 選殖株，治療兩次）；第二篇把同一套篩檢做在十個人身上，順手撿到那個受 HLA-C*08:02 限制的 KRAS G12D 受體；第一篇用它治好了七顆病灶裡的六顆，而第七顆丟掉了第六號染色體上帶著那個 HLA 的那一份；第三篇把篩檢放大到七十五人，量出這種細胞有多難找、以及電腦預測會漏掉幾個；第四篇把那個受體做成基因療法，一位病人還在縮小，另一位惡化時四種已知的逃脫機制一個都找不到。最後那一件事是這一關真正想留給學生的：一個被完整解釋的失敗，不保證下一個失敗也是同一種。郝文昌與港邊是為教學而寫。'
};
