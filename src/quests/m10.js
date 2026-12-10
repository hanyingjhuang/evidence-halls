/* M10　畢業紀念冊裡的淡影
   修照片的老師傅說，畢業照上站在最前排的那個人，入學照裡往往也在——站在最後一排，
   被前面的人遮掉大半，一般的掃描看不出來。他不是後來才出現的，是後來才站到前面。

   科學依據：Mullighan CG 等人，復發型急性淋巴性白血病中的 CREBBP 突變
   （Nature 2011;471:235-239，PMID 21390130）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。照相館和老師傅是為教學而寫。

   這一關是抗藥廳的核心一課：抗藥不一定是「長出新的」，也可以是「本來就在的那一小群
   被選出來」。要看見那一小群，一般的定序圖譜只給你一個小峰——你得把診斷檢體的 DNA
   拆成一個一個菌落分別定序。

   第三個問題是這一關最重要的那一格。論文用的字是「可能」影響治療反應，而不是「證明」。
   細胞株的實驗顯示抗藥不只這一個原因，而選項裡有一個寫著「已經證明」。 */

export default {
  id: 'm10', hall: 3, door: 4,
  title: '畢業紀念冊裡的淡影',
  subtitle: '復發時站在最前面的，入學照裡在哪裡？',
  client: {
    name: '蒲慶年', is: '修老照片修了三十年的照相館師傅，外甥女在兒童血液科',
    asks: '畢業照最前排那個人，入學照裡往往也在，只是被遮掉大半。我外甥女說有些白血病復發的時候冒出一個突變，我想知道那個突變在一開始的片子裡找不找得到。'
  },
  room: { shell: 'ward', light: 'evening', dress: 'school' },
  budget: { credits: 56, label: '定序與分析額度', topup: 9 },

  hypotheses: {
    w_sub:     { family: 'when',   text: '至少有三個復發時看到的突變，在診斷檢體裡就以少數細胞的形式存在——圖譜上只是一個小峰，要把診斷檢體拆成單一菌落分別定序才看得到' },
    w_new:     { family: 'when',   text: '全部都是治療之後新長出來的' },
    w_germ:    { family: 'when',   text: '那是遺傳帶來的，不是腫瘤自己的' },
    w_all:     { family: 'when',   text: '每一個復發時的突變，在診斷時都找得到' },

    e_steroid: { family: 'effect', text: '它們削弱了對類固醇有反應的基因的表現，而類固醇正是這個病的主力用藥；不過細胞株實驗顯示抗藥不只這一個原因，而這些細胞對另一類藥物仍然敏感' },
    e_none:    { family: 'effect', text: '對蛋白和下游都沒有影響，只是旁觀的變異' },
    e_only:    { family: 'effect', text: '這個突變就是類固醇抗藥的唯一原因' },
    e_nodrug:  { family: 'effect', text: '和任何藥物反應都無關' },

    c_may:     { family: 'cause',  text: '論文的結論是這些改變「可能」影響治療反應：復發組的頻率高、沒有復發的那一組幾乎沒有，加上突變在診斷到復發之間被保留、被複製、或從少數細胞浮上來——但沒有做前瞻性的檢驗' },
    c_proved:  { family: 'cause',  text: '已經證明是抗藥的原因' },
    c_coin:    { family: 'cause',  text: '只是碰巧，和復發沒有關係' },
    c_allcan:  { family: 'cause',  text: '所有的急性白血病都有這個改變' },

    p_two:     { family: 'press',  text: '治療是一股選擇壓力，而且兩個方向都走。診斷時只佔百分之幾的少數選殖被選上來，成為復發的源頭；而診斷時就帶著突變的選殖，有的反而被洗掉。同一個突變可以讓一種藥失效、卻讓另一種藥更有效' },
    p_up:      { family: 'press',  text: '治療只是把診斷時最大、最強的那一群留下來' },
    p_mut:     { family: 'press',  text: '復發的細胞是治療本身打出來的新突變' },
    p_space:   { family: 'press',  text: '治療只是清空了位置，誰補上去是隨機的' }
  },
  families: {
    when:   { truth: 'w_sub',     ask: '復發時看到的那些突變，是什麼時候出現的？' },
    effect: { truth: 'e_steroid', ask: '這些突變對治療有什麼影響？' },
    cause:  { truth: 'c_may',     ask: '這算不算抗藥的原因？' },
    press:  { truth: 'p_two',     ask: '治療本身在這個故事裡扮演什麼角色？' }
  },

  samples: [
    { id: 's_pair', name: '配對的診斷與復發檢體', what: 'cells', cost: 3,
      note: '同一位病人兩個時間點的白血病細胞，純度都在八成以上。' },
    { id: 's_normal', name: '同一位病人的正常 DNA', what: 'cells', cost: 2,
      note: '緩解期的檢體，還有未經全基因體擴增的配對正常組織。' },
    { id: 's_norel', name: '沒有復發那一群的診斷檢體', what: 'cells', cost: 3,
      note: '兩百多位從來沒有復發過的孩子，兩種白血病都有。' },
    { id: 's_colony', name: '診斷檢體拆成的單一菌落', what: 'cells', cost: 3,
      note: '同一管 DNA 做成很多個菌落，每一個分別定序。' },
    { id: 's_array', name: '拷貝數與雜合度資料', what: 'records', cost: 2,
      note: '每一位定序過的病人都有，另外還有一批只有晶片沒有定序的。' },
    { id: 's_dko', name: '雙基因剔除的小鼠細胞', what: 'cells', cost: 3,
      note: '兩個同源的基因都剔掉了，可以把野生型或各種突變型裝回去。' },
    { id: 's_lines', name: '一整排白血病細胞株', what: 'cells', cost: 3,
      note: '有的帶突變、有的是野生型，可以直接試藥。' },
    { id: 's_struct', name: '同源蛋白的晶體結構', what: 'records', cost: 1,
      note: '高度相似的那個蛋白的結構已經解出來了。' },

    { id: 's_tall', name: '另一種細胞系別的復發檢體', what: 'cells', cost: 3,
      note: '一百多位 T 細胞系的復發檢體，另外還有三十幾位 B 前驅細胞系的。' },
    { id: 's_dxonly', name: '只有診斷、從未復發的檢體', what: 'cells', cost: 3,
      note: '兩種細胞系別各二十幾位，只取診斷那一次。' },
    { id: 's_rna', name: '配對的轉錄體', what: 'cells', cost: 3,
      note: '十對診斷與復發的骨髓，做的是 RNA 而不是 DNA。' },
    { id: 's_iso', name: '同基因背景、只差一個訊號突變的細胞', what: 'cells', cost: 3,
      note: '從同一隻動物的前驅細胞做出來，一邊把那個突變打開、一邊不打開。' },
    { id: 's_mixed', name: '兩種基因型混在同一個培養皿', what: 'cells', cost: 3,
      note: '帶突變的和不帶的混在一起養，可以看誰被選上來。' },
    { id: 's_trees', name: '四十八棵演化樹', what: 'records', cost: 2,
      note: '每一位病人一棵，記著哪些改變是共有的、哪些只在一端。' },
    { id: 's_bfm', name: '一個治療群的臨床紀錄', what: 'records', cost: 2,
      note: '復發的時間點、第幾次治療當中復發、用的是哪一套上游方案。' },
    { id: 's_net', name: '蛋白交互作用資料', what: 'records', cost: 1,
      note: '已經做過實驗驗證的交互作用，可以把基因連成一張網。' }
  ],

  assays: [
    { id: 'a_seq', name: '毛細管定序', needs: ['cells'], cost: 3,
      note: '一次定三百個基因，或者只定其中一兩個。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_colony', name: '菌落定序', needs: ['cells'], cost: 3,
      note: 'PCR、選殖、再把多個菌落雙向定序。', blank: '這個方法要做成菌落的 DNA。' },
    { id: 'a_loh', name: '雜合度與拷貝數分析', needs: ['records', 'cells'], cost: 3,
      note: '哪一段染色體少了一份、哪一段被複製。', blank: '這個方法要晶片資料。' },
    { id: 'a_acet', name: '乙醯化免疫螢光定量', needs: ['cells'], cost: 3,
      note: '每個細胞核的訊號強度，用裝進去的蛋白量校正。', blank: '這個方法要表現過的細胞。' },
    { id: 'a_rt', name: '定量反轉錄 PCR', needs: ['cells'], cost: 3,
      note: '幾條不同路徑的標的基因各量一次。', blank: '這個方法要細胞。' },
    { id: 'a_drug', name: '藥物反應測定', needs: ['cells'], cost: 3,
      note: '濃度梯度，算半數抑制濃度。', blank: '這個方法要會長的細胞。' },
    { id: 'a_model', name: '結構模擬', needs: ['records'], cost: 2,
      note: '把突變放進同源蛋白的結構裡，推測它會壞掉什麼。', blank: '這個方法要結構資料。' },
    { id: 'a_count', name: '頻率統計', needs: ['cells', 'records'], cost: 2,
      note: '兩群之間的比例，分子分母都要寫清楚。', blank: '這個方法要成組的檢體或紀錄。' },

    { id: 'a_deep', name: '超深度擴增子定序', needs: ['cells'], cost: 4,
      note: '只定一小段，但定到幾萬倍。能看到萬分之一的訊號。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_enzyme', name: '酵素活性測定', needs: ['cells'], cost: 3,
      note: '把蛋白做出來，量它一分鐘水解掉多少底物，和野生型比。', blank: '這個方法要能表現蛋白的材料。' },
    { id: 'a_spectrum', name: '突變種類與頻譜分析', needs: ['cells', 'records'], cost: 2,
      note: '轉換與轉位各佔多少，兩個時間點各算一次。', blank: '這個方法要定序過的檢體或紀錄。' },
    { id: 'a_tree', name: '選殖譜系重建', needs: ['records'], cost: 3,
      note: '用每個突變的等位基因比例推回去，排出誰是誰的後代。', blank: '這個方法要成套的定量紀錄。' },
    { id: 'a_compete', name: '混合培養競爭測定', needs: ['cells'], cost: 3,
      note: '兩種基因型混養，加藥一段時間後數比例怎麼變。', blank: '這個方法要兩種都會長的細胞。' },
    { id: 'a_time', name: '復發時間分析', needs: ['records'], cost: 2,
      note: '帶突變與不帶突變的兩群，各算到復發的時間。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_network', name: '交互作用網路分析', needs: ['records'], cost: 2,
      note: '把基因連成網，看哪幾個點連得最多。', blank: '這個方法要交互作用資料。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_dxrel', name: '診斷對復發', note: '同一位病人兩個時間點。' },
    { id: 'c_normal', name: '對照同一位病人的正常 DNA', note: '緩解期和未擴增的配對正常組織都驗一次。' },
    { id: 'c_norel', name: '對照沒有復發的那一群', note: '同一個基因，換成從沒復發過的孩子。' },
    { id: 'c_wtmut', name: '野生型對各種突變型', note: '把每一種突變分別裝回去，一個一個比。' },
    { id: 'c_status', name: '依基因狀態分開', note: '帶突變的細胞株和野生型的分成兩群。' },
    { id: 'c_pred', name: '預測對實測', note: '結構推測說會壞掉的，實際量出來掉了多少。' },

    { id: 'c_depth', name: '換不同的定序深度', note: '同一個位置，一般深度和幾萬倍各看一次。' },
    { id: 'c_lineage', name: '依細胞系別分開', note: 'T 細胞系和 B 前驅細胞系分成兩群算。' },
    { id: 'c_class', name: '換不同類別的藥', note: '同一批細胞，幾種機制不同的藥各試一次。' },
    { id: 'c_dxpool', name: '對照只有診斷的檢體', note: '同一個基因，換成從未復發過的診斷檢體。' },
    { id: 'c_two', name: '兩種核心藥各做一次', note: '抗葉酸藥和紡錘體毒各量一次，不要只量一種。' }
  ],

  runs: [
    /* ── 什麼時候出現的 ── */
    { sample: 's_colony', assay: 'a_colony', arm: 'c_dxrel',
      shows: '有一位病人復發時帶一個提早終止的突變，在配對的正常檢體裡沒有，而在診斷檢體的圖譜上只是一個小峰。把那管診斷檢體的 DNA 做成很多個菌落、一個一個雙向定序，證實那個突變確實存在於診斷時的一小群細胞裡。全部有三個在復發時看到的突變，在診斷檢體裡測到低量的訊號。',
      rules: ['w_new'], supports: ['w_sub'],
      src: 'A', where: 'Results — 第七段；Figure 1d' },

    { sample: 's_array', assay: 'a_loh', arm: 'c_dxrel',
      shows: '另一位病人在診斷時就帶一個酵素區域的突變、而且是雜合的；到了復發變成同型合子，同時那一段染色體出現拷貝數不變的雜合度喪失。意思是帶野生型的那一份被刪掉，帶突變的那一份被複製——復發時的主要族群是從診斷時就存在的那一支長出來的。',
      rules: ['w_new'], supports: ['w_sub'],
      src: 'A', where: 'Results — 第七段；Figure 1c' },

    { sample: 's_normal', assay: 'a_seq', arm: 'c_normal',
      shows: '所有候選的突變都拿緩解期的 DNA 驗過一次，也拿未經全基因體擴增的腫瘤和配對正常組織各驗一次，才被認定是腫瘤自己的、不是遺傳帶來的。',
      rules: ['w_germ'], supports: ['w_sub'],
      src: 'A', where: 'Methods Summary' },

    { sample: 's_pair', assay: 'a_seq', arm: 'c_dxrel',
      shows: '一次定三百個基因，配對的診斷與復發檢體，二十三位孩子。找到 52 個腫瘤自己的蛋白編碼變異，分布在 32 個基因、20 位病人身上，平均每人 2.5 個（範圍 0 到 5）。這些突變有的在診斷時就在、有的在復發時才出現——兩種都有。',
      rules: ['w_all'], supports: ['w_sub'],
      src: 'A', where: 'Results — 第三段；Abstract' },

    /* ── 對治療有什麼影響 ── */
    { sample: 's_dko', assay: 'a_acet', arm: 'c_wtmut',
      shows: '把野生型和各種突變型分別裝回雙基因剔除的細胞，量組織蛋白上一個已知受質位置的乙醯化：酵素區域的突變都讓乙醯化下降，可是論文寫得很清楚——是「減弱但沒有被擋掉」，而且不同突變減弱的程度不一樣。每個細胞核的訊號都用裝進去的蛋白量校正過，每一種載體量了 40 到 61 個細胞核。',
      rules: ['e_none'], supports: ['e_steroid'],
      src: 'A', where: 'Results — 第九段；Figure 2a, 2b' },

    { sample: 's_dko', assay: 'a_rt', arm: 'c_wtmut',
      shows: '同一套細胞量標的基因的表現：酵素區域的突變讓一條訊號路徑的標的基因表現下降；而在酵素區域後段造成蛋白提早終止的那些突變，影響的是另外兩類標的——其中一類正是對類固醇有反應的基因。論文強調下降的幅度要看是哪一個基因、哪一個突變、哪一條路徑。',
      rules: ['e_none', 'e_nodrug'], supports: ['e_steroid'],
      src: 'A', where: 'Results — 第十段；Figure 2c' },

    { sample: 's_lines', assay: 'a_drug', arm: 'c_status',
      shows: '一整排細胞株，帶突變的和野生型的分開試兩種藥。類固醇：大多數細胞株都抗藥——包括野生型的那些。另一類藥物（抑制去乙醯化的那一類）：大多數細胞株在臨床上用得到的濃度（半數抑制濃度低於 1 微莫耳）就有反應。論文的結論是影響類固醇反應的機制不只一個。',
      rules: ['e_only', 'e_nodrug'], supports: ['e_steroid'],
      src: 'A', where: 'Results — 第十段；補充表 7' },

    /* ── 算不算抗藥的原因 ── */
    { sample: 's_norel', assay: 'a_count', arm: 'c_norel',
      shows: '把分母寫清楚再算：復發的那一群，71 位裡有 13 位（18.3%）帶這個基因的序列改變或局部缺失。從來沒有復發過的那一群，200 位定序過的孩子裡只多找到 1 個突變；而 307 位有晶片資料的病人裡，只有 3 位在診斷時就有局部缺失。',
      rules: ['c_coin'], supports: ['c_may'],
      src: 'A', where: 'Results — 第六段' },

    { sample: 's_pair', assay: 'a_count', arm: 'c_dxrel',
      shows: '看這些突變在兩個時間點之間怎麼走：診斷時就有的都被保留下來，有的還被複製成兩份。三個病例帶雙套的突變，其中一位是同一個突變的同型合子。另外有三個在復發時看到的突變，在診斷檢體裡測到低量的訊號。也就是說，它們是被選出來的，不是隨機出現的。',
      rules: ['c_coin'], supports: ['c_may'],
      src: 'A', where: 'Results — 第七段' },

    { sample: 's_norel', assay: 'a_seq', arm: 'c_norel',
      shows: '另一種急性白血病完全沒有觀察到這個基因的改變。同時，那個高度同源的旁系基因在 71 位復發病人裡只找到 1 個突變。',
      rules: ['c_allcan'], supports: ['c_may'],
      src: 'A', where: 'Results — 第六段' },

    { sample: 's_struct', assay: 'a_count', arm: 'c_none',
      shows: '看論文自己怎麼下結論：用的字是這些改變「可能」影響治療反應和復發的機會。沒有任何前瞻性的檢驗，而細胞株那一段明說影響類固醇反應的機制不只一個。',
      rules: ['c_proved'], supports: ['c_may'],
      src: 'A', where: 'Results — 第八段；Discussion' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_struct', assay: 'a_model', arm: 'c_pred',
      shows: '把每一個突變放進同源蛋白的晶體結構裡推測：有的會破壞和受質結合的接觸、有的會打斷一段關鍵的螺旋、有的會破壞疏水核心。可是實際量出來，被推測會打斷關鍵螺旋的那一個，乙醯化只降低了一點點——論文因此提出三種可能：這些突變還有別的壞處、或者量到的那個位置不是關鍵受質、或者剩下的那點活性就足以造成表型。',
      rules: [], supports: ['e_steroid'],
      why: '這是整篇論文裡最誠實的一段：預測和實測不一致，作者沒有挑對自己有利的那一邊。可是推測本身不是測量——它分不開你手上任何一組講法。',
      src: 'A', where: 'Results — 第六、九段；Figure 1b' },

    { sample: 's_pair', assay: 'a_seq', arm: 'c_none',
      shows: '這些檢體定得出序列，三百個基因都有讀到。',
      rules: [], supports: [],
      why: '沒有配對的時間點、也沒有正常 DNA，一串變異分不出哪個是腫瘤的、哪個是遺傳的，更分不出什麼時候出現。第三欄要填。' },

    { sample: 's_colony', assay: 'a_seq', arm: 'c_dxrel',
      shows: '用一般的毛細管定序去看診斷檢體：那個位置只有一個很小的峰，判讀不出來是真的變異還是雜訊。',
      rules: [], supports: ['w_sub'],
      why: '這正是為什麼要做菌落定序。一般的圖譜是整管細胞的平均，少數族群會被多數蓋掉。要看見那一小群，得把 DNA 拆成一個一個菌落。',
      src: 'A', where: 'Results — 第七段；Figure 1d' },

    { sample: 's_dko', assay: 'a_drug', arm: 'c_wtmut',
      shows: '這些是小鼠的纖維母細胞，不是白血病細胞；對類固醇的反應沒辦法外推到病人的治療。',
      rules: [], supports: [],
      why: '這套細胞的用處是乾淨地測蛋白功能——兩個同源基因都剔掉了，裝什麼進去就看什麼。藥物反應要在白血病細胞株上問。' },

    { sample: 's_lines', assay: 'a_seq', arm: 'c_status',
      shows: '一整排細胞株都定序過，哪一株帶突變、哪一株是野生型都標清楚了。',
      rules: [], supports: [],
      why: '這是試藥之前必須做的分組依據，本身不是結果。有了它，第三欄才填得出「依基因狀態分開」。' },

    { sample: 's_norel', assay: 'a_loh', arm: 'c_none',
      shows: '這一群的晶片資料調得出來，拷貝數都在。',
      rules: [], supports: [],
      why: '沒有跟復發那一群比，一組數字說不出頻率高不高。第三欄要填「對照沒有復發的那一群」。' },

    { sample: 's_normal', assay: 'a_acet', arm: 'c_none',
      shows: '正常 DNA 不是會長的細胞，做不了乙醯化定量。',
      rules: [], supports: [],
      why: '正常 DNA 的用處是判定突變是不是腫瘤自己的。功能要在能表現蛋白的細胞裡測。' },

    /* ── 第二組人：深度決定你看見什麼 ── */
    { sample: 's_rna', assay: 'a_seq', arm: 'c_dxrel',
      shows: '另一組人改用 RNA 定序，十對診斷與復發的骨髓，每一份約八千四百萬條讀序。找出二十個只在復發檢體有、在緩解期和診斷檢體都沒有的錯義突變，每一位帶一到六個。全部都是半合子，野生型的那一條還在表現。鹼基變化以一種特定方向的轉換為主，轉換對轉位的比值是一點二二，和其他人類癌症的研究差不多。',
      rules: [], supports: [],
      why: '二十個突變看起來是豐收，可是其中絕大多數後來證明與抗藥無關。要知道哪一個算，得去更多病人身上找同一個基因。',
      src: 'C', where: 'Main — transcriptome profiling' },

    { sample: 's_rna', assay: 'a_deep', arm: 'c_depth',
      shows: '同一組人回頭追。先算清楚：那兩個位置在診斷檢體的覆蓋深度是九十六倍和一百一十二倍，所以一個佔不到百分之一的少數選殖，用這個深度本來就看不到。接著改用超深度擴增子定序，兩萬五千倍和三萬二千倍：七個病人裡有兩個，診斷時確實已經存在那個突變，佔總讀序的萬分之一和萬分之二。剩下五個，就算定到幾萬倍，診斷時仍然測不到。',
      rules: ['w_new', 'w_all'], supports: ['w_sub'],
      src: 'C', where: 'Main — deep amplicon sequencing of NT5C2 mutations' },

    { sample: 's_rna', assay: 'a_enzyme', arm: 'c_wtmut',
      shows: '那兩個復發特有的突變落在同一個酵素上。把野生型和三種突變型分別在細菌裡表現出來，誘導後量水解單磷酸的速度：三種突變型的活性都顯著高於野生型。沒有誘導的對照測不到背景以上的活性。結構上，這五個突變全部落在同一個功能單元，集中在一段和次單元結合與解離有關的區域——它們不是把酵素打壞，而是給了它新的性質。',
      rules: ['e_none'], supports: [],
      src: 'C', where: 'Main — enzymatic analysis of mutant proteins' },

    { sample: 's_rna', assay: 'a_drug', arm: 'c_class',
      shows: '把野生型和三種突變型裝進一株 B 細胞系白血病細胞，加藥二十四到七十二小時後量細胞凋亡。帶突變的細胞對兩種嘌呤類似物明顯更抗；換成另外四類機制不同的藥——核苷類似物、兩種不同的細胞毒藥、以及類固醇——完全看不到抗藥。機制也量到了：加了嘌呤藥之後，帶突變的細胞裡那個活性代謝物的量比野生型和空載對照都低。',
      rules: ['e_only', 'p_space'], supports: ['e_steroid'],
      src: 'C', where: 'Main — NT5C2 mutations confer chemoresistance to purine nucleoside analog treatment' },

    { sample: 's_rna', assay: 'a_seq', arm: 'c_dxpool',
      shows: '那二十個突變裡，有十個基因做了延伸驗證：另外六十二對診斷與復發檢體，針對同一個外顯子定序。結果是零——沒有找到任何額外的腫瘤特有突變，共有的和復發特有的都沒有。作者自己寫下的結論是，其中有些變異可能與抗藥無關，或者每一位病人的逃脫機制各不相同。',
      rules: [], supports: [],
      why: '這一張是整關最該看清楚的一張。一個發現清單上二十個名字，延伸驗證之後只有一個站得住。做研究大部分時候長這樣，而不是像摘要寫的那樣。',
      src: 'C', where: 'Main — transcriptome profiling' },

    { sample: 's_bfm', assay: 'a_time', arm: 'c_status',
      shows: '依基因狀態把病人分成兩群算到復發的時間。帶突變的那一群全部在三十六個月內復發（p 等於零點零三），中位數是五百一十六天，不帶的是九百三十天。在所有早期復發的病人裡，約六分之一帶著這個突變。另一組人在另一個治療群裡也看到同樣的方向：這個突變和很早復發有關，也和治療當中就復發有關（p 等於零點零零二），而且與上游用的是哪一套方案無關。',
      rules: ['c_coin'], supports: ['c_may'],
      src: 'C', where: 'Main — characteristics of subjects according to NT5C2 mutation status' },

    /* ── 第三組人：同一個酵素，不同的數字 ── */
    { sample: 's_tall', assay: 'a_seq', arm: 'c_lineage',
      shows: '第三組人同一個月發表，用全外顯子定序。先在五位 T 細胞系病人身上做配對：平均每份十三個體突變（五到十七個），六十個突變裡十七個兩個時間點都有、二十四個只在復發、十九個只在診斷。四位在復發時失去了至少一個診斷時的標記，而單核苷酸多型性分析排除了「那是復發時雜合度丟失造成的」這個解釋。延伸到九十八份 T 細胞系和三十五份 B 前驅細胞系的復發檢體，依系別分開算：T 細胞系一百零三份裡二十份帶突變（百分之十九），B 前驅細胞系三十五份裡只有一份（百分之三）。',
      rules: ['w_germ', 'p_up'], supports: ['w_sub'],
      src: 'D', where: 'Main — whole-exome sequencing of matched diagnosis, remission and relapse samples' },

    { sample: 's_dxonly', assay: 'a_seq', arm: 'c_dxpool',
      shows: '第三組人的特異性對照。另外取二十三份 T 細胞系和二十七份 B 前驅細胞系的診斷檢體——這些病人只取診斷那一次——在同一個基因上定序：沒有找到任何突變。另外，在有診斷檢體可查的九位病人身上，那些突變都確定是在復發時才出現的。',
      rules: ['c_coin'], supports: ['c_may'],
      src: 'D', where: 'Main — NT5C2 mutations in relapsed pediatric ALL' },

    { sample: 's_tall', assay: 'a_enzyme', arm: 'c_pred',
      shows: '第三組人把結構和活性放在一起。這個酵素本來就有一個正向調節口袋，幾種磷酸化合物結合上去會讓一段螺旋排得更整齊，把一個芳香族殘基推出催化中心、把一個酸性殘基推進去。其中一個突變的模型預測它會讓那段螺旋更穩，也就是把酵素鎖在活化構形——實測活性是野生型的四十八倍。可是另外兩個突變，結構上看不出任何線索，實測卻分別是十八倍和十六倍。還有一個無義突變，直接把 C 端的抑制區切掉了。',
      rules: ['e_none'], supports: [],
      src: 'D', where: 'Main — structure-function analysis of the NT5C2 K359Q mutant protein' },

    /* ── 第四組人：七十五個百分比和一個反向的例子 ── */
    { sample: 's_trees', assay: 'a_tree', arm: 'c_dxrel',
      shows: '第四組人深度全外顯子定序二十對 B 細胞系檢體，覆蓋約兩百倍，再用捕獲定序驗證過兩千多個變異（平均六百九十六倍，兩種方法的等位基因比例相關係數零點九七三）。合起來八百八十三倍，有能力偵測到比例低到百分之一的突變。重建譜系之後：診斷和復發的次選殖數目沒有差別（中位數各三個），而二十個病人裡有十五個（百分之七十五），後來長起來的那一支在診斷時只是個少數次選殖，族群比例中位數百分之七，範圍百分之二到二十。更關鍵的是，長起來那一支帶的突變數（中位數十一個）和被洗掉那幾支（中位數十一個）沒有差別——活下來不是因為突變比較多。',
      rules: ['p_up'], supports: ['p_two', 'w_sub'],
      src: 'E', where: 'Results — Rise and fall of subclones from diagnosis to relapse' },

    { sample: 's_trees', assay: 'a_tree', arm: 'c_none',
      shows: '同一組人的兩個個案。一位病人在診斷時，同一個激酶的同一個殘基上有三個不同的突變：主要那一個佔四成二，另外兩個各佔千分之七和千分之五。復發時只有千分之七那一個留下來，變成四成四。另一位病人有兩支都在升，不過方向相反：診斷時佔四分之三的那一支，復發時只剩百分之八；診斷時佔八分之一的那一支，兩個後代合起來佔了九成二。這兩支各自帶著不同的同型缺失。',
      rules: ['p_up'], supports: ['p_two'],
      src: 'E', where: 'Results — Clonal evolution from diagnosis to relapse' },

    { sample: 's_pair', assay: 'a_spectrum', arm: 'c_dxrel',
      shows: '兩組人各自算了突變頻譜。第四組人：十六位非超突變病人復發時的編碼突變數（中位數三十一）顯著高於診斷時（中位數十八，p 等於零點零零四），可是沒有一位在結構變異或拷貝數上顯著增加，而且突變種類的比例沒有明顯移動。第三組人的結論一樣：這個病的突變看起來來自自發的鹼基脫胺，兩個時間點都是同一個機制，而化學致突變特有的那種鹼基變化並沒有變多。',
      rules: ['p_mut', 'w_new'], supports: ['p_two'],
      src: 'E', where: 'Results — Somatic mutation profile at diagnosis and relapse' },

    { sample: 's_pair', assay: 'a_deep', arm: 'c_depth',
      shows: '第四組人另外兩個低比例的例子。一位病人的一個甲基轉移酶突變，診斷時等位基因比例是百分之一，復發時是四成九。另一位病人的一個基因內缺失，診斷時只有高覆蓋的捕獲定序看得到，復發時已經是整個族群都有。這兩個在一般深度的定序裡都會被歸成「復發時才出現」。',
      rules: ['w_new'], supports: ['w_sub'],
      src: 'E', where: 'Results — Recurrently mutated genes/pathways at diagnosis and relapse' },

    /* ── 第五組人：同一個突變，兩種藥，兩個方向 ── */
    { sample: 's_trees', assay: 'a_tree', arm: 'c_status',
      shows: '第五組人在五十五位病人身上做配對定序，其中四十八位可以重建譜系。四十一位（百分之八十五）是分枝式的——復發檢體只帶著診斷時主選殖的一部分改變；只有兩位（百分之四）是線性的，而把這兩位加上一個界線個案拿去做全基因體定序，連非編碼區都算進來之後，三位全部呈現清楚的分枝。同一批病人裡，一條訊號路徑的活化突變出現在五十五位裡的二十四位。這二十四位的走向不一樣：一半在復發時被保留，有一位換成同一條路徑上另一個突變，六位是復發時才冒出新的突變選殖——而五位（百分之二十一）是帶著突變進來、復發時卻由不帶突變的那一群接手。',
      rules: ['p_up', 'w_all'], supports: ['p_two'],
      src: 'B', where: 'Results — Analysis of clonal evolution dynamics of relapsed ALL' },

    { sample: 's_iso', assay: 'a_drug', arm: 'c_two',
      shows: '第五組人把那個訊號突變做成同基因對照：同一隻動物的前驅細胞，一邊把突變從內源位置打開、一邊不打開，兩種藥各量一次。抗葉酸藥那一邊，帶突變的明顯更抗（p 小於零點零零一）；可是紡錘體毒那一邊方向反過來——帶突變的存活率更低、凋亡更多、停在分裂期的更多。換成人的細胞株、用誘導方式表現突變蛋白，兩個方向都重現了，而且抗葉酸藥的抗性隨著下游訊號的強度遞增：雙突變的訊號更強、也更抗。',
      rules: ['p_up', 'p_space'], supports: ['p_two'],
      src: 'B', where: 'Results — To evaluate the specific role of RAS-MAPK-activating mutations in chemotherapy resistance' },

    { sample: 's_mixed', assay: 'a_compete', arm: 'c_two',
      shows: '同一組人把兩種基因型混在同一個培養皿裡，各加一種藥。抗葉酸藥的選擇之下，帶突變的那一群比例上升；紡錘體毒的選擇之下，不帶突變的那一群反而上升。另外在人的 B 細胞系白血病檢體上，帶那個突變的樣本顯著富集一組「對紡錘體毒更敏感」的基因表現特徵，換成另一個同路徑基因的特徵也一樣。',
      rules: ['p_space'], supports: ['p_two'],
      src: 'B', where: 'Results — Kras G12D mutant cells were enriched over their Kras wild-type counterparts' },

    { sample: 's_iso', assay: 'a_drug', arm: 'c_class',
      shows: '同一組人的特異性對照。同一批同基因細胞，另外四種藥各量一次——類固醇、一種蒽環類、一種核苷類似物、一種烷化劑的活性型——帶突變和不帶突變之間沒有顯著差別。另外量到帶突變的細胞一個分裂期激酶的活化環磷酸化上升，而且轉錄體上一整組分裂相關基因被下調。',
      rules: ['e_only'], supports: ['p_two'],
      src: 'B', where: 'Results — There were no significant differences in the response to dexamethasone, daunorubicin, cytarabine, and mafosfamide' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_tall', assay: 'a_count', arm: 'c_lineage',
      shows: '四組人在同一個酵素上給了四個不同的頻率。第二組人：七十一位 B 細胞系復發病人裡七位，百分之十。第三組人：T 細胞系百分之十九、B 前驅細胞系百分之三。第四組人：二十位 B 細胞系裡，復發時獨有的佔四成五。第五組人：五十五位裡十位，百分之十八，分開算是 T 細胞系百分之二十七、B 前驅細胞系百分之五。',
      rules: [], supports: [],
      why: '這四個數字不是互相矛盾。細胞系別不一樣、收案條件不一樣、定序深度不一樣，三件事都會改變分子和分母。寫答案的時候要說清楚是哪一群人、用什麼方法算的，不能寫成一個數字。',
      src: 'D', where: 'Main — NT5C2 mutations in relapsed pediatric ALL' },

    { sample: 's_tall', assay: 'a_seq', arm: 'c_none',
      shows: '第三組人也做了另外三個基因的延伸驗證：那三個都和一條抑癌訊號有關，是在最初五位病人身上找到的。十八對額外的檢體裡，兩個基因完全沒有再找到突變，第三個找到兩個——一個兩個時間點都有，一個只在復發。',
      rules: [], supports: [],
      why: '和第二組人那十個基因的結果是同一件事：發現清單上的名字，大多數在第二批檢體裡站不住。這告訴你清單要怎麼讀，不告訴你這一關的四個問題該怎麼答。',
      src: 'D', where: 'Main — extended mutation analysis of TP53, BANP and RPL11' },

    { sample: 's_net', assay: 'a_network', arm: 'c_none',
      shows: '第五組人把一百五十三個「復發時新獲得至少一個突變」的基因產物連成一張網，用的是已經做過實驗驗證的交互作用。網的結構很集中：大部分連線收束到少數幾個高度連接的點，而連得最多的那幾個，正好是已知突變會造成抗藥的那幾個——逃脫 DNA 損傷反應的、以及和類固醇反應有關的兩個。',
      rules: [], supports: [],
      why: '一張用已知交互作用畫出來的網，只能告訴你這些基因在生物學上原本就相連。它不能說這些病人身上被選擇的是哪一個點——網上連得最多的點，是文獻研究得最多的點。',
      src: 'B', where: 'Results — analysis of experimentally established protein-protein interactions' },

    { sample: 's_tall', assay: 'a_spectrum', arm: 'c_none',
      shows: '第五組人在討論裡對照了另一種血液惡性腫瘤：那個病的復發基因體裡，化學致突變特有的那種鹼基變化頻率確實上升，而這個病沒有。同一組人也指出，一半以上的突變等位基因比例低於零點三，所以多數本來就是次選殖的。',
      rules: [], supports: [],
      why: '另一種病的結果不能用來答這一關的問題，哪怕方向正好相反。它的用處是提醒你：治療會不會打出新突變，是一個病一個病去量的，不是一條通則。',
      src: 'B', where: 'Discussion — This is in contrast with findings in acute myeloid leukemia' },

    { sample: 's_iso', assay: 'a_drug', arm: 'c_wtmut',
      shows: '第五組人另外試了兩個抑制下游訊號的化合物。帶突變的細胞對它們更敏感，而且把它們和抗葉酸藥一起給，殺細胞的效果比單給更強。',
      rules: [], supports: [],
      why: '這是一條可以往下走的治療線索，可是它回答的是「接下來能做什麼」，不是這一關問的四件事。',
      src: 'B', where: 'Results — suppression of MAPK signaling with the U0126 and the PD0325901 MEK inhibitors' },

    { sample: 's_bfm', assay: 'a_count', arm: 'c_none',
      shows: '第五組人把樣本數的檢定力寫出來了：這個規模有九成五的檢定力偵測到出現在超過百分之五樣本裡的重複突變，但只有七成八的檢定力把它認定為「至少在兩個樣本裡重複出現」。另外他們也做了延伸驗證，兩百七十九位裡有一百六十位（百分之五十七）至少帶一個已知的復發相關驅動突變。',
      rules: [], supports: [],
      why: '檢定力告訴你這個世代看不到什麼，不告訴你它看到的是什麼意思。一個在這個規模裡只出現一次的基因，可能是真的少見，也可能根本不存在。',
      src: 'B', where: 'Materials and Methods — Sample size was determined to have 95% power' },

    { sample: 's_rna', assay: 'a_enzyme', arm: 'c_none',
      shows: '第二組人在討論裡提到兩件早年的文獻。一是有人量過診斷時白血球的這個酵素活性，和體外對嘌呤藥的抗性對不起來，只有酵素的總量有微弱相關。二是另一種血液腫瘤的研究把這個酵素的訊息量和另一類藥的抗性連起來，可是也有人證明純化出來的酵素並不水解那個藥的單磷酸型。第二組人自己的結果支持後者。',
      rules: [], supports: [],
      why: '那些病人的酵素大概都是野生型，所以活性量不出差別很合理——那不是反證。酵素的「總量」和「單位活性」是兩件事，而換一個藥、換一個病，水解不水解要另外量。',
      src: 'C', where: 'Main — A previous study did not correlate cytosolic 5-nucleotidase activity' },

    { sample: 's_dxonly', assay: 'a_acet', arm: 'c_none',
      shows: '這些只有診斷的檢體可以表現蛋白，乙醯化定量做得出來，訊號都在正常範圍。',
      rules: [], supports: [],
      why: '沒有復發端可以比。這些檢體的用處是當特異性對照，那要去定序，不是量功能。' },

    { sample: 's_mixed', assay: 'a_seq', arm: 'c_none',
      shows: '混合培養的細胞定序出來，兩種基因型的讀序都在。',
      rules: [], supports: [],
      why: '沒有加藥、沒有時間點，一次定序只是確認混進去了。競爭要看加藥之後比例怎麼變。' },

    { sample: 's_trees', assay: 'a_loh', arm: 'c_none',
      shows: '演化樹的紀錄裡附了拷貝數，調得出來。',
      rules: [], supports: [],
      why: '樹本身已經把拷貝數算進去了。再看一次拷貝數不會多出任何資訊——要用樹，就去重建譜系。' }
  ],

  items: [
    { id: 'album', name: '一本攤開的畢業紀念冊', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '兩張班級照', rows: [['入學照', '最後一排'], ['畢業照', '最前排'], ['同一個人', '沒換過'] ] },
      look: '兩張班級照並排。蒲慶年用鉛筆尖指著入學照最後一排一個模糊的輪廓，再指畢業照最前排中間：「同一個人。他不是後來才出現的，是後來才站到前面。」',
      opens: { samples: ['s_pair'], assays: ['a_seq'], arms: ['c_dxrel'] } },

    { id: 'scan', name: '放大鏡與高解析掃描件', at: [-2.6, -6.0], is: 'screen',
      art: { kind: 'funnel',
             steps: [['整張掃', 1], ['看得見的', 0.62], ['要放大的', 0.21], ['要逐格拆的', 0.06]],
             mid: [['一般掃描', '看不出'], ['逐格拆開', '看得出']], hidden: false },
      look: '同一張底片兩種掃法並排。一般那張最後一排是一團灰；逐格拆開放大的那張，臉就認得出來了。蒲慶年說這工序貴，「可是不拆你永遠只能說大概有個人」。',
      opens: { samples: ['s_colony'], assays: ['a_colony'] } },

    { id: 'negbox', name: '一盒底片和一台放大到底的機器', at: [2.6, -6.0], is: 'screen',
      art: { kind: 'funnel',
             steps: [['一般深度', 1], ['放大一百倍', 0.4], ['放大一萬倍', 0.08], ['還是看不到的', 0.06]],
             mid: [['七個人', '兩個找到'], ['五個人', '找不到'] ], hidden: true },
      look: '一台看起來過度精密的放大機，旁邊一盒編號的底片。蒲慶年轉著焦距說：「放到底，有兩張真的認出人來了。剩下五張放到底還是一片灰——那不代表沒人，也不代表有人。」',
      opens: { samples: ['s_rna', 's_tall', 's_dxonly'], assays: ['a_deep', 'a_enzyme'], arms: ['c_depth', 'c_lineage', 'c_dxpool'] } },

    { id: 'treewall', name: '釘滿四十八張族譜的牆', at: [2.6, -2.6], is: 'cloth',
      art: { kind: 'rows', title: '誰是誰的後代', rows: [['後來長起來的', '診斷時佔七分'], ['被洗掉的', '診斷時佔七成五'], ['突變數', '一樣多'] ] },
      look: '一整面牆釘著手畫的族譜，線條從上往下分枝。蒲慶年指著一張：「這一支當年站最後一排。另外那一支當年站正中間，現在沒人記得。」',
      opens: { samples: ['s_trees', 's_bfm', 's_net'], assays: ['a_tree', 'a_time', 'a_network', 'a_spectrum'] } },

    { id: 'twobath', name: '兩盤顯影液', at: [-2.6, -2.6], is: 'card',
      art: { kind: 'bracket', cap: '同一張底片　兩盤藥水', fine: '這一盤洗得出來的，那一盤反而糊掉' },
      look: '兩盤顏色不同的顯影液並排，各泡著同一張底片的一半。蒲慶年說：「同一張片子，這盤裡它清楚，那盤裡它爛。藥水不是只有強弱的差別。」',
      opens: { samples: ['s_iso', 's_mixed'], assays: ['a_compete'], arms: ['c_class', 'c_two'] } },

    { id: 'ledger', name: '歷年班級名冊', at: [-6.8, -2.6], is: 'card',
      art: { kind: 'forest', rows: [['後來轉學的', 0.18, 0.1, 0.29], ['一路念完的', 0.005, 0.0, 0.03], ['另一所學校', 0.0, 0.0, 0.02] ] },
      look: '一疊名冊按年份排。蒲慶年翻給你看：同一個特徵在某一群人裡常見，在另一群裡幾乎沒有，「分母不一樣，比起來才有意思」。',
      opens: { samples: ['s_norel', 's_array'], assays: ['a_count', 'a_loh'], arms: ['c_norel'] } },

    { id: 'retouch', name: '一盒修片用的筆和刀', at: [-6.8, 1.0], is: 'paper',
      art: { kind: 'bracket', cap: '推測　對　實測', fine: '猜它壞在哪，跟量它壞多少，是兩件事' },
      look: '一盒細筆、一把薄刀。蒲慶年說他看一張片子就能猜出哪裡褪色，「可是猜完我還是要上機量一次。有幾次我猜錯得很厲害」。',
      opens: { samples: ['s_struct'], assays: ['a_model'], arms: ['c_pred'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'cyto', dense: false, tag: '野生型　對　突變型', axes: ['乙醯化訊號'] },
      look: '螢幕上停著一排細胞核的螢光影像，亮度深淺不一。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_normal', 's_dko', 's_lines'], assays: ['a_acet', 'a_rt', 'a_drug'] } }
  ],

  cast: [
    { id: 'client', name: '蒲慶年', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '畢業照最前排那個人，入學照裡往往也在，只是被遮掉大半。那個突變呢？',
        mid: '你查。我只想知道：它一開始就在片子裡，還是真的後來才出現。',
        done: '一開始就在，只是站在最後一排。拆開來看才看見——這跟我修片一模一樣。'
      },
      asks: [
        { id: 'q_back', cost: 0, q: '您怎麼確定是同一個人？',
          a: '把那一格放大到不能再大。看得出來就是看得出來；看不出來，我就只寫「疑似」。' },
        { id: 'q_cost', cost: 0, q: '逐格拆開很費工吧？',
          a: '很貴。可是不拆，你永遠只能說大概有個人。客人要的是名字。' },
        { id: 'q_guess', cost: 1, q: '您看一眼就猜得出哪裡褪色？', needs: 'retouch',
          a: '猜得出。可是猜完我還是上機量一次——有幾次我猜錯得很厲害。猜跟量是兩件事。' }
      ] },

    { id: 'mentor', name: '司馬蘊', role: '兒童白血病基因體研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：那些突變什麼時候出現的、對治療有什麼影響、還有這算不算抗藥的原因。',
        mid: '第三題最容易寫過頭。論文用的字是「可能」——你去看它自己怎麼寫的。',
        done: '這三行站得住。而且第三行你用了跟論文一樣的字。'
      },
      asks: [
        { id: 'q_minor', cost: 1, q: '診斷時那個小峰要怎麼確認？',
          a: '一般的圖譜是整管細胞的平均，少數族群會被蓋掉。要確認，得把 DNA 拆成一個一個菌落分別定序。',
          opens: { samples: ['s_colony'], assays: ['a_colony'] } },
        { id: 'q_soma', cost: 1, q: '怎麼知道突變是腫瘤自己的？',
          a: '拿同一位病人緩解期的 DNA 驗一次，再拿未擴增的配對正常組織驗一次。兩邊都沒有，才算腫瘤自己的。',
          opens: { samples: ['s_normal'], arms: ['c_normal'] } },
        { id: 'q_loh', cost: 1, q: '還有別的辦法看出它一開始就在嗎？',
          a: '有。如果診斷時是雜合、復發時變成同型合子，而且那段染色體出現拷貝數不變的雜合度喪失，那就是帶突變的那一份被複製了。',
          opens: { samples: ['s_array'], assays: ['a_loh'] } },
        { id: 'q_denom', cost: 1, q: '頻率要怎麼算才有意義？',
          a: '分母要寫清楚，而且要有一組沒有復發的人來比。只報復發組的比例，那個數字沒有意義。',
          opens: { samples: ['s_norel'], arms: ['c_norel'] } },
        { id: 'q_word', cost: 1, q: '這能說是抗藥的原因嗎？',
          a: '不能說「證明」。沒有前瞻性的檢驗，而細胞株那一段明說影響類固醇反應的機制不只一個——連野生型的細胞株多數也抗藥。' },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '歐陽翊', role: '基因體技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管檢體的序列自己站著，什麼都說不出來。' },
        { id: 'q_dko', cost: 1, q: '為什麼要用那套剔除的細胞？',
          a: '因為兩個同源的基因都剔掉了。你裝什麼進去就只看到那個東西的作用，不會被內生的蛋白干擾。',
          opens: { samples: ['s_dko'], arms: ['c_wtmut'] } },
        { id: 'q_lines', cost: 1, q: '細胞株要怎麼分組？',
          a: '先把每一株都定序，標清楚誰帶突變、誰是野生型，再拿去試藥。順序顛倒就白做了。',
          opens: { samples: ['s_lines'], arms: ['c_status'] } }
      ] }
  ],

  board: {
    title: '給蒲慶年的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'when', family: 'when', label: '那些突變什麼時候出現的',
        options: [
          { id: 'A', text: '至少三個在診斷時就以少數細胞存在；圖譜上只是小峰，要拆成單一菌落才看得到' },
          { id: 'B', text: '全部都是治療之後新長出來的' },
          { id: 'C', text: '那是遺傳帶來的，不是腫瘤自己的' },
          { id: 'D', text: '每一個復發時的突變，診斷時都找得到' }
        ] },
      { id: 'effect', family: 'effect', label: '對治療有什麼影響',
        options: [
          { id: 'A', text: '削弱了對類固醇有反應的基因；但抗藥不只這一個原因，而這些細胞對另一類藥物仍有反應' },
          { id: 'B', text: '對蛋白和下游都沒有影響' },
          { id: 'C', text: '這就是類固醇抗藥的唯一原因' },
          { id: 'D', text: '和任何藥物反應都無關' }
        ] },
      { id: 'press', family: 'press', label: '治療本身在這裡扮演什麼角色',
        options: [
          { id: 'A', text: '是一股選擇壓力，而且兩個方向都走：診斷時只佔一小部分的少數選殖被選上來，而診斷時就帶著突變的選殖有的反而被洗掉。同一個突變可以讓一種藥失效、卻讓另一種藥更有效' },
          { id: 'B', text: '只是把診斷時最大、最強的那一群留下來' },
          { id: 'C', text: '復發的細胞是治療本身打出來的新突變' },
          { id: 'D', text: '只是清空了位置，誰補上去是隨機的' }
        ] },
      { id: 'cause', family: 'cause', label: '這算不算抗藥的原因',
        options: [
          { id: 'A', text: '論文寫的是「可能」：復發組頻率高、未復發組幾乎沒有、而且被選出來——但沒有前瞻性檢驗' },
          { id: 'B', text: '已經證明是抗藥的原因' },
          { id: 'C', text: '只是碰巧，和復發沒有關係' },
          { id: 'D', text: '所有的急性白血病都有' }
        ] }
    ],
    reply: {
      when: '一開始就在，只是站在最後一排。拆開來看才看見。',
      effect: '壞了一處，不是整台壞掉。而且還有別的路可以走。',
      cause: '「可能」就寫「可能」。我寫鑑定書也是這樣，看不清楚的我不寫名字。',
      press: '藥不是只有強弱。你寫對了兩件事：站最後一排的那個後來站到前面，而且有人是被同一盤藥水洗掉的。這兩句話一起才是完整的。'
    }
  },

  papers: [
    { key: 'A', short: 'Mullighan 2011', role: '主線：那個乙醯轉移酶的突變、單一菌落定序、以及與未復發那一群的頻率對比',
      authors: 'Mullighan CG, Zhang J, Kasper LH, et al.',
      title: 'CREBBP mutations in relapsed acute lymphoblastic leukaemia',
      journal: 'Nature', year: 2011, vol: '471', pages: '235-239', pmid: '21390130' },
    { key: 'B', short: 'Oshima 2016', role: '五十五位病人的譜系、以及同一個突變讓一種藥失效卻讓另一種藥更有效的那組實驗',
      authors: 'Oshima K, Khiabanian H, da Silva-Almeida AC, et al.',
      title: 'Mutational landscape, clonal evolution patterns, and role of RAS mutations in relapsed acute lymphoblastic leukemia',
      journal: 'Proc Natl Acad Sci U S A', year: 2016, vol: '113', pages: '11306-11311', pmid: '27655895' },
    { key: 'C', short: 'Meyer 2013', role: '超深度回頭追：七個病人裡兩個在診斷時已存在，五個就算定到幾萬倍也測不到',
      authors: 'Meyer JA, Wang J, Hogan LE, et al.',
      title: 'Relapse-specific mutations in NT5C2 in childhood acute lymphoblastic leukemia',
      journal: 'Nat Genet', year: 2013, vol: '45', pages: '290-294', pmid: '23377183' },
    { key: 'D', short: 'Tzoneva 2013', role: '同一個月、另一組人、另一個細胞系別：同一個酵素，不同的頻率與結構解釋',
      authors: 'Tzoneva G, Perez-Garcia A, Carpenter Z, et al.',
      title: 'Activating mutations in the NT5C2 nucleotidase gene drive chemotherapy resistance in relapsed ALL',
      journal: 'Nat Med', year: 2013, vol: '19', pages: '368-371', pmid: '23377281' },
    { key: 'E', short: 'Ma 2015', role: '二十對檢體的譜系重建：後來長起來的那一支，四分之三在診斷時只是少數',
      authors: 'Ma X, Edmonson M, Yergeau D, et al.',
      title: 'Rise and fall of subclones from diagnosis to relapse in pediatric B-acute lymphoblastic leukaemia',
      journal: 'Nat Commun', year: 2015, vol: '6', pages: '6604', pmid: '25790293' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文來自五組人馬。同一個酵素在四份報告裡給出四個不同的頻率，那不是矛盾——細胞系別、收案條件和定序深度都不一樣。治療會不會打出新突變這件事，這個病和另一種血液腫瘤的答案相反，兩邊都照各自量到的寫。蒲慶年與照相館是為教學而寫。'
};
