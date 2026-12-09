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
  budget: { credits: 52, label: '定序與分析額度', topup: 8 },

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
    c_allcan:  { family: 'cause',  text: '所有的急性白血病都有這個改變' }
  },
  families: {
    when:   { truth: 'w_sub',     ask: '復發時看到的那些突變，是什麼時候出現的？' },
    effect: { truth: 'e_steroid', ask: '這些突變對治療有什麼影響？' },
    cause:  { truth: 'c_may',     ask: '這算不算抗藥的原因？' }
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
      note: '高度相似的那個蛋白的結構已經解出來了。' }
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
      note: '兩群之間的比例，分子分母都要寫清楚。', blank: '這個方法要成組的檢體或紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_dxrel', name: '診斷對復發', note: '同一位病人兩個時間點。' },
    { id: 'c_normal', name: '對照同一位病人的正常 DNA', note: '緩解期和未擴增的配對正常組織都驗一次。' },
    { id: 'c_norel', name: '對照沒有復發的那一群', note: '同一個基因，換成從沒復發過的孩子。' },
    { id: 'c_wtmut', name: '野生型對各種突變型', note: '把每一種突變分別裝回去，一個一個比。' },
    { id: 'c_status', name: '依基因狀態分開', note: '帶突變的細胞株和野生型的分成兩群。' },
    { id: 'c_pred', name: '預測對實測', note: '結構推測說會壞掉的，實際量出來掉了多少。' }
  ],

  runs: [
    /* ── 什麼時候出現的 ── */
    { sample: 's_colony', assay: 'a_colony', arm: 'c_dxrel',
      shows: '有一位病人復發時帶一個提早終止的突變，在配對的正常檢體裡沒有，而在診斷檢體的圖譜上只是一個小峰。把那管診斷檢體的 DNA 做成很多個菌落、一個一個雙向定序，證實那個突變確實存在於診斷時的一小群細胞裡。全部有三個在復發時看到的突變，在診斷檢體裡測到低量的訊號。',
      rules: ['w_new'], supports: ['w_sub'],
      where: 'Results — 第七段；Figure 1d' },

    { sample: 's_array', assay: 'a_loh', arm: 'c_dxrel',
      shows: '另一位病人在診斷時就帶一個酵素區域的突變、而且是雜合的；到了復發變成同型合子，同時那一段染色體出現拷貝數不變的雜合度喪失。意思是帶野生型的那一份被刪掉，帶突變的那一份被複製——復發時的主要族群是從診斷時就存在的那一支長出來的。',
      rules: ['w_new'], supports: ['w_sub'],
      where: 'Results — 第七段；Figure 1c' },

    { sample: 's_normal', assay: 'a_seq', arm: 'c_normal',
      shows: '所有候選的突變都拿緩解期的 DNA 驗過一次，也拿未經全基因體擴增的腫瘤和配對正常組織各驗一次，才被認定是腫瘤自己的、不是遺傳帶來的。',
      rules: ['w_germ'], supports: ['w_sub'],
      where: 'Methods Summary' },

    { sample: 's_pair', assay: 'a_seq', arm: 'c_dxrel',
      shows: '一次定三百個基因，配對的診斷與復發檢體，二十三位孩子。找到 52 個腫瘤自己的蛋白編碼變異，分布在 32 個基因、20 位病人身上，平均每人 2.5 個（範圍 0 到 5）。這些突變有的在診斷時就在、有的在復發時才出現——兩種都有。',
      rules: ['w_all'], supports: ['w_sub'],
      where: 'Results — 第三段；Abstract' },

    /* ── 對治療有什麼影響 ── */
    { sample: 's_dko', assay: 'a_acet', arm: 'c_wtmut',
      shows: '把野生型和各種突變型分別裝回雙基因剔除的細胞，量組織蛋白上一個已知受質位置的乙醯化：酵素區域的突變都讓乙醯化下降，可是論文寫得很清楚——是「減弱但沒有被擋掉」，而且不同突變減弱的程度不一樣。每個細胞核的訊號都用裝進去的蛋白量校正過，每一種載體量了 40 到 61 個細胞核。',
      rules: ['e_none'], supports: ['e_steroid'],
      where: 'Results — 第九段；Figure 2a, 2b' },

    { sample: 's_dko', assay: 'a_rt', arm: 'c_wtmut',
      shows: '同一套細胞量標的基因的表現：酵素區域的突變讓一條訊號路徑的標的基因表現下降；而在酵素區域後段造成蛋白提早終止的那些突變，影響的是另外兩類標的——其中一類正是對類固醇有反應的基因。論文強調下降的幅度要看是哪一個基因、哪一個突變、哪一條路徑。',
      rules: ['e_none', 'e_nodrug'], supports: ['e_steroid'],
      where: 'Results — 第十段；Figure 2c' },

    { sample: 's_lines', assay: 'a_drug', arm: 'c_status',
      shows: '一整排細胞株，帶突變的和野生型的分開試兩種藥。類固醇：大多數細胞株都抗藥——包括野生型的那些。另一類藥物（抑制去乙醯化的那一類）：大多數細胞株在臨床上用得到的濃度（半數抑制濃度低於 1 微莫耳）就有反應。論文的結論是影響類固醇反應的機制不只一個。',
      rules: ['e_only', 'e_nodrug'], supports: ['e_steroid'],
      where: 'Results — 第十段；補充表 7' },

    /* ── 算不算抗藥的原因 ── */
    { sample: 's_norel', assay: 'a_count', arm: 'c_norel',
      shows: '把分母寫清楚再算：復發的那一群，71 位裡有 13 位（18.3%）帶這個基因的序列改變或局部缺失。從來沒有復發過的那一群，200 位定序過的孩子裡只多找到 1 個突變；而 307 位有晶片資料的病人裡，只有 3 位在診斷時就有局部缺失。',
      rules: ['c_coin'], supports: ['c_may'],
      where: 'Results — 第六段' },

    { sample: 's_pair', assay: 'a_count', arm: 'c_dxrel',
      shows: '看這些突變在兩個時間點之間怎麼走：診斷時就有的都被保留下來，有的還被複製成兩份。三個病例帶雙套的突變，其中一位是同一個突變的同型合子。另外有三個在復發時看到的突變，在診斷檢體裡測到低量的訊號。也就是說，它們是被選出來的，不是隨機出現的。',
      rules: ['c_coin'], supports: ['c_may'],
      where: 'Results — 第七段' },

    { sample: 's_norel', assay: 'a_seq', arm: 'c_norel',
      shows: '另一種急性白血病完全沒有觀察到這個基因的改變。同時，那個高度同源的旁系基因在 71 位復發病人裡只找到 1 個突變。',
      rules: ['c_allcan'], supports: ['c_may'],
      where: 'Results — 第六段' },

    { sample: 's_struct', assay: 'a_count', arm: 'c_none',
      shows: '看論文自己怎麼下結論：用的字是這些改變「可能」影響治療反應和復發的機會。沒有任何前瞻性的檢驗，而細胞株那一段明說影響類固醇反應的機制不只一個。',
      rules: ['c_proved'], supports: ['c_may'],
      where: 'Results — 第八段；Discussion' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_struct', assay: 'a_model', arm: 'c_pred',
      shows: '把每一個突變放進同源蛋白的晶體結構裡推測：有的會破壞和受質結合的接觸、有的會打斷一段關鍵的螺旋、有的會破壞疏水核心。可是實際量出來，被推測會打斷關鍵螺旋的那一個，乙醯化只降低了一點點——論文因此提出三種可能：這些突變還有別的壞處、或者量到的那個位置不是關鍵受質、或者剩下的那點活性就足以造成表型。',
      rules: [], supports: ['e_steroid'],
      why: '這是整篇論文裡最誠實的一段：預測和實測不一致，作者沒有挑對自己有利的那一邊。可是推測本身不是測量——它分不開你手上任何一組講法。',
      where: 'Results — 第六、九段；Figure 1b' },

    { sample: 's_pair', assay: 'a_seq', arm: 'c_none',
      shows: '這些檢體定得出序列，三百個基因都有讀到。',
      rules: [], supports: [],
      why: '沒有配對的時間點、也沒有正常 DNA，一串變異分不出哪個是腫瘤的、哪個是遺傳的，更分不出什麼時候出現。第三欄要填。' },

    { sample: 's_colony', assay: 'a_seq', arm: 'c_dxrel',
      shows: '用一般的毛細管定序去看診斷檢體：那個位置只有一個很小的峰，判讀不出來是真的變異還是雜訊。',
      rules: [], supports: ['w_sub'],
      why: '這正是為什麼要做菌落定序。一般的圖譜是整管細胞的平均，少數族群會被多數蓋掉。要看見那一小群，得把 DNA 拆成一個一個菌落。',
      where: 'Results — 第七段；Figure 1d' },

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
      why: '正常 DNA 的用處是判定突變是不是腫瘤自己的。功能要在能表現蛋白的細胞裡測。' }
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
      cause: '「可能」就寫「可能」。我寫鑑定書也是這樣，看不清楚的我不寫名字。'
    }
  },

  paper: {
    authors: 'Mullighan CG, Zhang J, Kasper LH, et al.',
    title: 'CREBBP mutations in relapsed acute lymphoblastic leukaemia',
    journal: 'Nature', year: 2011, vol: '471', pages: '235-239', pmid: '21390130',
    note: '這一關的每一個數字都出自這篇論文。蒲慶年與照相館是為教學寫的。'
  }
};
