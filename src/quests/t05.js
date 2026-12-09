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
  budget: { credits: 38, label: '調閱與檢驗額度', topup: 8 },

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
    p_none:     { family: 'product', text: '四群全都沒留下來' }
  },
  families: {
    escape:  { truth: 'x_hla',  ask: '那一顆病灶是靠什麼逃掉的？' },
    door:    { truth: 'd_both', ask: '這種療法要具備什麼條件才認得腫瘤？' },
    product: { truth: 'p_no',   ask: '輸注裡最多的那一群細胞，是不是留下來的那一群？' }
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
      note: '治療前、六週、九個月。' }
  ],

  assays: [
    { id: 'a_exome', name: '全外顯子與轉錄體定序', needs: ['cells'], cost: 3,
      note: '腫瘤帶什麼突變、而且真的表現出來。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_cnv', name: '拷貝數與 HLA 對偶基因分析', needs: ['cells'], cost: 3,
      note: '染色體少了哪一份、HLA 哪一邊不見了。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_tcr', name: 'T 細胞受體深度定序', needs: ['cells'], cost: 3,
      note: '每一型 T 細胞各佔多少，哪裡都能數。', blank: '這個方法要細胞檢體。' },
    { id: 'a_pheno', name: '流式細胞分型', needs: ['cells'], cost: 3,
      note: '這些 T 細胞是哪一種狀態。', blank: '這個方法要活的細胞。' },
    { id: 'a_react', name: '體外反應測定', needs: ['cells'], cost: 3,
      note: '把受體裝到 T 細胞上，餵它不同的東西看它認不認。', blank: '這個方法要細胞檢體。' },
    { id: 'a_path', name: '病理切片判讀', needs: ['cells'], cost: 2,
      note: '顯微鏡下還有沒有活的腫瘤細胞。', blank: '這個方法要組織切片。' },
    { id: 'a_ct', name: '影像反應評估', needs: ['records'], cost: 2,
      note: '每一顆病灶各自的大小變化。', blank: '這要有影像紀錄。' },
    { id: 'a_chart', name: '病歷回顧', needs: ['records'], cost: 1,
      note: '另一位病人的製品和結果。', blank: '這要有病歷紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一個檢體自己的結果。' },
    { id: 'c_prepost', name: '治療前對惡化時', note: '同一位病人，兩個時間點的腫瘤。' },
    { id: 'c_hla', name: '有無那個 HLA 型別', note: '同一株細胞，改造成有和沒有。' },
    { id: 'c_peptide', name: '突變型對野生型胜肽', note: '只差一個胺基酸。' },
    { id: 'c_day', name: '第 40 天對第九個月', note: '同一個人，血裡的兩個時間點。' },
    { id: 'c_clone', name: '依 T 細胞型別分開', note: '四型分開數，不要加總。' },
    { id: 'c_patient', name: '和另一位病人相比', note: '製品成分差很多的兩個人。' }
  ],

  runs: [
    /* ── 那一顆是靠什麼逃掉的 ── */
    { sample: 's_pro', assay: 'a_exome', arm: 'c_prepost',
      shows: '惡化那一顆仍然帶著、而且仍然表現 KRAS G12D。標靶沒有不見。',
      rules: ['x_antigen'], supports: [],
      where: 'Results — Genetic Analysis of Tumors' },

    { sample: 's_pro', assay: 'a_cnv', arm: 'c_prepost',
      shows: '惡化那一顆有一組和其他腫瘤都不同的染色體變化，包括第六號染色體的「拷貝數不變型雜合性缺失」——少掉的那一份，正是帶著 HLA-C*08:02 的那一份。那個分子是 T 細胞認出腫瘤的必要條件。',
      rules: ['x_antigen'], supports: ['x_hla'],
      where: 'Results — Genetic Analysis of Tumors；Figure 3' },



    { sample: 's_product', assay: 'a_react', arm: 'c_peptide',
      shows: '把四個受體各自裝到 T 細胞上再測一次：它們都只認突變型的胜肽，不認野生型；濃度低到 1 到 10 奈莫耳就認得出來。這些受體本身沒有失能。',
      rules: ['x_noT'], supports: [],
      where: 'Results — Specificity and Sensitivity of KRAS G12D–Reactive T-Cell Receptors' },

    { sample: 's_pro', assay: 'a_tcr', arm: 'c_none',
      shows: '惡化那一顆腫瘤裡驗得到這些 T 細胞，但比例沒有比血裡高。它們到得了，只是沒有在那裡累積起來。',
      rules: ['x_notreach'], supports: ['x_hla'],
      where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    /* ── 要具備什麼條件才認得 ── */
    { sample: 's_lines', assay: 'a_react', arm: 'c_hla',
      shows: '拿別人的胰臟癌細胞株來試：這些細胞株都帶 KRAS G12D。只有在被改造成會表現 HLA-C*08:02 的時候，T 細胞才認得它；沒有那個分子的版本，完全不認。',
      rules: ['d_mut', 'd_hla'], supports: ['d_both'],
      where: 'Results — Specificity and Sensitivity；Figure 2C' },

    { sample: 's_product', assay: 'a_react', arm: 'c_none',
      shows: '餵自體的血液細胞——它們本來就帶 HLA-C*08:02——如果餵的是野生型 KRAS 胜肽，T 細胞完全沒反應。三個受體偏好九個胺基酸那一段，一個只認十個胺基酸那一段。',
      rules: ['d_any', 'd_hla'], supports: ['d_both'],
      where: 'Results — Specificity and Sensitivity；Figure 2B' },

    { sample: 's_resp', assay: 'a_path', arm: 'c_prepost',
      shows: '同一次手術也切下一顆已經有反應的病灶：顯微鏡下大片壞死，沒有活的腫瘤細胞。那一顆沒有丟掉 HLA——有突變又有那個分子的，就被清掉了。',
      rules: ['d_mut'], supports: ['d_both'],
      where: 'Results — Clinical Evaluation' },

    /* ── 最多的那一群是不是留下來的那一群 ── */
    { sample: 's_blood', assay: 'a_tcr', arm: 'c_clone',
      shows: '輸注裡佔最多的那一型（大約 7.3×10¹⁰ 個細胞）在第 40 天的血裡驗不到；其餘幾型在同一個時間點都驗得到。',
      rules: ['p_yes', 'p_all'], supports: ['p_no'],
      where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    { sample: 's_blood', assay: 'a_tcr', arm: 'c_day',
      shows: '九個月時，三型針對 KRAS G12D 的 T 細胞還在血裡，分別佔全部 T 細胞的 10.4%、4.5% 和 0.005%；血裡最多的那一型是 TRBV10-02，不是輸注時最多的那一型。細胞沒有消失，但主角換了。',
      rules: ['p_none', 'p_all', 'x_noT'], supports: ['p_no'],
      where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_clone',
      shows: '留得最久的那一型認的是十個胺基酸那一段，而且在輸注製品裡就帶著較多 CD28 和 CD57、以及中央記憶型的細胞，分化程度比製品裡其他 T 細胞低。',
      rules: ['p_yes'], supports: ['p_no'],
      where: 'Discussion（持續最久的選殖型表現型）' },

    { sample: 's_product', assay: 'a_tcr', arm: 'c_clone',
      shows: '輸注袋裡前三高的受體都是針對 KRAS G12D 的，各佔 49.5%、19.1% 和 6.9%；第四個只排到第 45 名，佔 0.04%。輸注前一週的血裡，這四型都驗不到（低於 0.0002%）。',
      rules: ['p_yes'], supports: [],
      where: 'Results — In Vivo Frequency of KRAS G12D–Reactive CD8+ T Cells' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_images', assay: 'a_ct', arm: 'c_none',
      shows: '治療後第 40 天的影像：七顆肺部轉移全部縮小。到第九個月，其中六顆完全消失或持續縮小，一顆惡化。',
      rules: [], supports: [],
      why: '這告訴你有一顆逃掉了，不告訴你它靠什麼逃掉。那是接下來要查的。',
      where: 'Results — Clinical Evaluation' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_patient',
      shows: '同一個試驗裡另一位也驗到 KRAS G12D 反應性的病人，製品裡只有 0.002% 的細胞針對 KRAS G12D，治療沒有反應。他的受體同樣受 HLA-C*08:02 限制。',
      rules: [], supports: [],
      why: '這指向「對的細胞要佔足夠比例」，是另一個重要的問題；但它分不開你手上這三個講法。',
      where: 'Discussion（另一位病人與其製品組成）' },

    { sample: 's_product', assay: 'a_pheno', arm: 'c_none',
      shows: '製品裡大多數的 T 細胞同時產生多種效應細胞激素（干擾素 γ、腫瘤壞死因子、介白素-2），也具備殺傷能力。',
      rules: [], supports: [],
      why: '製品品質好，不回答那一顆為什麼逃掉、也不回答哪一型留得下來。',
      where: 'Case Report；Figure 1A' },

    { sample: 's_pre', assay: 'a_exome', arm: 'c_none',
      shows: '治療前切下的三顆病灶都帶 KRAS G12D。定序深度中位分別是 128、131 和 163。',
      rules: [], supports: [],
      why: '治療前的狀態是基準線，不是答案。要知道惡化那一顆變了什麼，就要把惡化時的檢體一起調出來比。',
      where: 'Case Report' },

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
      why: '這只是確認工具本身的性質，不構成任何一個講法的證據。' }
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
      opens: { samples: ['s_resp', 's_other'], assays: ['a_path', 'a_chart'] } }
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
        ] }
    ],
    reply: {
      escape: '燈泡好的，是燈座不見了。那就不能再換燈泡——要換一條路把電送進去。',
      door: '兩邊對得上才算有門。少一邊，鑰匙再好也沒用。',
      product: '我派最多人的那一組最早走光。這件事我早就知道，只是沒想到細胞也一樣。'
    }
  },

  paper: {
    authors: 'Tran E, Robbins PF, Lu YC, et al.',
    title: 'T-Cell Transfer Therapy Targeting Mutant KRAS in Cancer',
    journal: 'N Engl J Med', year: 2016, vol: '375', pages: '2255-2262', pmid: '27959684',
    note: '這一關的每一個數字都出自這篇單一病人的報告。郝文昌與港邊是為教學寫的。'
  }
};
