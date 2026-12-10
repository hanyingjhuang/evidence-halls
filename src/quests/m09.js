/* M09　一直亮著的招牌
   霓虹招牌上幾十根燈管，隨時都有兩三根自己閃一下又暗掉。電壓一衝，閃著的那幾根
   就固定亮著不熄了，其餘的全暗。師傅說那幾根不是比較好的燈管——是衝下來的那一刻
   剛好亮著的那幾根。而且它們後來亮的樣子，和當初閃那一下也不一樣了。

   科學依據：五篇論文，全文都讀過，主線那一篇讀的是線上已更新的版本（該文於 2018 年
   2 月 21 日有一則更正）。每一個帶數字的結果都註明出自哪一篇的哪一段。
   招牌店與師傅是為教學而寫。

   這一關的三課都反直覺。第一，「本來就不一樣」不等於「基因不一樣」——這裡用的是
   一個一九四三年就有的統計設計：如果抗藥會遺傳，分裝出去的培養皿之間會出現幾個
   極端值；沒有極端值，就不是遺傳。第二，那個狀態是暫時的，挑出來先不加藥養一週
   就幾乎回去了；可是一旦變成穩定抗藥，停藥反而不會回去——同一個系統，兩個方向
   的答案不一樣。第三，這篇論文自己想到了一個會騙人的解釋（藥只是把本來就抗藥的
   選出來），而且專門做了一個實驗去排除它。那個實驗要學生自己找出來。

   第四課來自另外四組人馬。他們在別的癌、別的藥上看到同一件事，而且找到三個只殺
   活下來那一群、不殺母細胞的下手點。可是其中一組把自己找到的那條路堵住之後，抗藥
   改走了基因突變那一條——這是整關最重要的一個結果。

   這裡有一個真實的、沒有被解決的分歧，學生會踫到：活下來的那一群到底在分裂還是
   不分裂？主線那一組用加藥那一刻的連續影像，看到標記高的細胞後來繼續分裂；另外
   兩組用膜染料留存和增生標記，量到的是倍增時間超過四週的慢週期細胞。沒有人在同一
   個系統裡用同一套標記驗過兩邊是不是同一群細胞。這一關照各組量到的寫，不替他們
   和解。 */

export default {
  id: 'm09', hall: 3, door: 3,
  title: '一直亮著的招牌',
  subtitle: '衝一下之後固定亮著的，是那一刻剛好亮著的',
  client: {
    name: '龔明珠', is: '做霓虹招牌四十年的師傅，女兒在做癌症細胞的單細胞影像',
    asks: '一面招牌幾十根燈管，隨時有兩三根自己閃一下又暗掉。電壓衝過一次，閃著的那幾根就固定亮著，其餘全暗。我女兒說她們的細胞也是這樣，我想知道是不是同一回事。'
  },
  room: { shell: 'clinic', light: 'night', dress: 'fairground' },
  budget: { credits: 84, label: '單細胞影像與定序額度', topup: 13 },

  hypotheses: {
    w_rare:  { family: 'which', text: '本來就不一樣，可是不是基因上的不一樣：少數細胞（大約五十到五百個裡一個）在加藥之前就把一群抗藥相關的基因開得很高，而且這些基因傾向一起開；把標記高的細胞挑出來，加藥後長出的抗藥群落多了大約八倍' },
    w_mut:   { family: 'which', text: '是基因突變，而且會遺傳給子代' },
    w_same:  { family: 'which', text: '所有細胞在加藥前都一樣，活下來純粹靠運氣' },
    w_sleep: { family: 'which', text: '活下來的是休眠、不分裂的那一群細胞' },

    k_trans: { family: 'keep',  text: '不會遺傳：把標記高的細胞挑出來、先不加藥養一週，它們相對於混合族群長出抗藥群落的比例從大約十三倍掉到接近一倍。可是一旦變成穩定抗藥就反過來——停藥不會讓轉錄體或抗藥的表型回去' },
    k_heri:  { family: 'keep',  text: '會遺傳，挑出來養多久都一樣' },
    k_both:  { family: 'keep',  text: '連穩定抗藥之後停藥也會回去' },
    k_full:  { family: 'keep',  text: '養那一週就完全回到和混合族群一模一樣' },

    a_prog:  { family: 'after', text: '藥把那個短暫的狀態燒成固定的：加藥前那些細胞只有一千四百多個抗藥基因裡的七十二個開到接近抗藥的程度，一週後六百個開到八成以上，四週後九百六十六個。染色質的開放位點先大量關掉、再大量打開，而加藥前的細胞和不抗藥的細胞之間只差三十三個位點' },
    a_sel:   { family: 'after', text: '藥只是把本來就抗藥的那一群選出來，細胞本身沒有變' },
    a_once:  { family: 'after', text: '一步就變成抗藥，沒有先後順序' },
    a_shift: { family: 'after', text: '加藥前那些細胞的染色質已經和抗藥細胞一樣了' },

    u_window:{ family: 'use',   text: '有，而且分成兩段。一段是被藥燒定之前的窗口；另一段是活下來的細胞獲得了母細胞沒有的新弱點。三組人各找到一個不殺母細胞的下手點——染色質、IGF-1 受體、脂質過氧化酶。但把其中一條堵住，抗藥會改走基因突變那一條路' },
    u_none:  { family: 'use',   text: '這群細胞沒有可以下手的弱點' },
    u_slow:  { family: 'use',   text: '它們只是長得慢，所以任何抑制生長的藥都殺得掉' },
    u_block: { family: 'use',   text: '把這條非基因的路堵住，就不會有抗藥了' }
  },
  families: {
    which: { truth: 'w_rare',  ask: '活下來的那一群細胞，是本來就不一樣嗎？' },
    keep:  { truth: 'k_trans', ask: '那個「本來就不一樣」會遺傳下去嗎？' },
    after: { truth: 'a_prog',  ask: '加藥之後發生了什麼？' },
    use:   { truth: 'u_window', ask: '知道有這一群細胞，能拿來做什麼？' }
  },

  samples: [
    { id: 's_cell', name: '從病人身上建立的黑色素瘤細胞', what: 'cells', cost: 3,
      note: '兩位病人各一株，而且都先從單一細胞長出來，把原有的基因差異壓到最低。' },
    { id: 's_split', name: '分裝出去的幾十個培養皿', what: 'cells', cost: 4,
      note: '一個細胞分七到八代、約一百萬個，再分裝成幾十皿，每皿各自加藥數群落。' },
    { id: 's_sorted', name: '依標記高低分選出來的細胞', what: 'cells', cost: 4,
      note: '用活細胞抗體染，挑最高的那 0.02 到 0.2%；也可以兩個標記一起染、分成四群。' },
    { id: 's_res', name: '已經穩定抗藥的亞株', what: 'cells', cost: 3,
      note: '長期養在藥裡長出來的，可以停藥看會不會回去。' },
    { id: 's_time', name: '三個時間點分選出來的細胞', what: 'cells', cost: 4,
      note: '加藥前、加藥一週、加藥四週，各分選一次。' },
    { id: 's_live', name: '放在顯微鏡裡連續拍的培養皿', what: 'cells', cost: 4,
      note: '每兩小時拍一次、拍二十八天，整皿都在畫面裡。' },
    { id: 's_other', name: '另外幾種細胞與正常黑色素細胞', what: 'cells', cost: 3,
      note: '三株別的黑色素瘤、四種別的癌，還有從正常組織取的黑色素細胞。' },
    { id: 's_drug2', name: '一個針對那個表面標記的抑制劑', what: 'cells', cost: 3,
      note: '可以選在加藥之前給，或在加藥之後的重編程期間給。' },
    { id: 's_clones', name: '四十幾個各自長起來的單株', what: 'cells', cost: 4,
      note: '同一株細胞分出四十幾個單株，各自養到約十萬個；另有一批先長大再分裝的當技術對照。' },
    { id: 's_lung', name: '肺癌細胞與它活下來的那一群', what: 'cells', cost: 3,
      note: '帶標的突變、對標的藥極敏感的肺癌細胞，加藥九天以上還活著的那一小群也留了。' },
    { id: 's_breast', name: '乳癌細胞與它活下來的那一群', what: 'cells', cost: 3,
      note: '三陰性和另一型各一株，用的藥和黑色素瘤那一支機制完全不同。' },
    { id: 's_persist', name: '四種癌、四種藥各自做出來的耐受細胞', what: 'cells', cost: 4,
      note: '乳癌、黑色素瘤、肺癌、卵巢癌，標的藥和化學治療都有；每一種的母細胞也都在。' },
    { id: 's_normal', name: '非癌化的乳腺上皮細胞', what: 'cells', cost: 2,
      note: '正常細胞的對照，看下手點會不會連它一起殺。' },
    { id: 's_slow', name: '用膜染料留存法分出來的慢週期細胞', what: 'cells', cost: 3,
      note: '染上膜染料養四週，留住最多染料的那一群；也可以同時染增生標記。' },
    { id: 's_mouse', name: '小鼠移植瘤的治療與復發紀錄', what: 'records', cost: 3,
      note: '兩側各一顆腫瘤，先縮小再看會不會復發。' }
  ],

  assays: [
    { id: 'a_fluct', name: '波動分析', needs: ['cells'], cost: 4,
      note: '一九四三年的設計：看分裝出去那幾十皿的群落數分布有沒有極端值，再和模擬比。', blank: '這個方法要很多個各自長起來的培養皿。' },
    { id: 'a_dna', name: '標的基因定序', needs: ['cells'], cost: 3,
      note: '一百一十九個癌症相關基因，看抗藥亞株有沒有新的突變。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_fish', name: '單分子 RNA 原位雜交', needs: ['cells'], cost: 4,
      note: '一個一個細胞數 mRNA 的分子數，一次幾千到四萬個細胞；還能反覆雜交，同一批細胞量十九個基因。', blank: '這個方法要固定好的細胞。' },
    { id: 'a_seq', name: '族群層次 RNA 定序', needs: ['cells'], cost: 3,
      note: '一群細胞的平均表現。用來定出「抗藥特徵基因」那張清單。', blank: '這個方法要細胞的 RNA。' },
    { id: 'a_col', name: '抗藥群落計數', needs: ['cells'], cost: 3,
      note: '加藥養兩到四週，數長出幾個群落、各多大。', blank: '這個方法要會長的細胞。' },
    { id: 'a_film', name: '長時間縮時攝影', needs: ['cells'], cost: 4,
      note: '每兩小時一張，追蹤單一細胞在加藥前後分不分裂。', blank: '這個方法要活的、連續拍得到的培養皿。' },
    { id: 'a_atac', name: '染色質開放性定序', needs: ['cells'], cost: 4,
      note: '全基因體掃一遍哪些位點是開的，再比對是哪一類結合位點。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_gini', name: '不均度係數計算', needs: ['cells'], cost: 2,
      note: '零是每個細胞的分子數都一樣，一是只有一個細胞全包。用來比不同基因散不散。', blank: '這個方法要單細胞的計數資料。' },
    { id: 'a_memory', name: '單株間變異度定序', needs: ['cells'], cost: 4,
      note: '一九四三年那個設計搬到定序上：四十幾株各自長大再定序，算每個基因在株間的變異，和技術對照比。', blank: '這個方法要很多個各自長起來的單株。' },
    { id: 'a_screen', name: '小分子併用篩選', needs: ['cells'], cost: 4,
      note: '一批化合物各自和主藥併用，數還長不長得出抗藥群落；母細胞那邊也各做一次。', blank: '這個方法要會長的細胞和一批化合物。' },
    { id: 'a_lineage', name: '單細胞譜系追蹤', needs: ['cells'], cost: 4,
      note: '連續拍照追到每一次分裂，結束後固定染色回頭對同一顆細胞。', blank: '這個方法要活的、連續拍得到的培養皿。' },
    { id: 'a_redox', name: '氧化還原與脂質過氧化測定', needs: ['cells'], cost: 3,
      note: '麩胱甘肽、NADPH 與脂質過氧化各量一次，也可以加各種解救藥看救不救得回來。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_dye', name: '膜染料留存與增生標記', needs: ['cells'], cost: 3,
      note: '看哪些細胞四週還留著染料、哪些細胞的增生標記是陰性。', blank: '這個方法要染過的活細胞。' },
    { id: 'a_relapse', name: '移植瘤復發追蹤', needs: ['records'], cost: 3,
      note: '先把腫瘤縮到最小，再看哪一側長回來。', blank: '這個方法要動物紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_sim', name: '對照兩種模型的模擬結果', note: '遺傳模型和暫時模型各模擬一次，看實際資料像哪一個。' },
    { id: 'c_hm', name: '標記高的對混合族群', note: '分選出來的和沒分選的，同時加藥。' },
    { id: 'c_wait', name: '分選後先不加藥養一段時間', note: '養幾天到一週再加藥，看差距還在不在。' },
    { id: 'c_holiday', name: '穩定抗藥之後停藥', note: '把藥撤掉養一段時間，看轉錄體和表型回不回去。' },
    { id: 'c_stage', name: '加藥前對一週對四週', note: '三個時間點各分選一次，一起比。' },
    { id: 'c_house', name: '對照家務基因與分化因子', note: '同一批細胞裡，把不該散的基因也量一遍。' },
    { id: 'c_when', name: '抑制劑在加藥前給對加藥後給', note: '同一個抑制劑，兩個時機各做一次。' },
    { id: 'c_sib', name: '比姊妹細胞、表姊妹與無關細胞', note: '同一次分裂出來的、隔一代的、完全無關的，三種相關性各算一次。' },
    { id: 'c_parent', name: '活下來的那一群對母細胞', note: '同一株的兩種狀態，同時加同一個東西。' },
    { id: 'c_cross', name: '換癌別、換藥各做一次', note: '不同的癌、機制不同的藥，看同一句話還成不成立。' },
    { id: 'c_long', name: '停藥養很久', note: '不是幾天，是幾十代、好幾個月。' }
  ],

  runs: [
    /* ── 本來就不一樣嗎 ── */
    { sample: 's_split', assay: 'a_fluct', arm: 'c_sim',
      shows: '一個細胞分七到八代、約一百萬個，再分裝成幾十皿，每皿各自加藥數群落。如果抗藥會遺傳，早期偶然轉成抗藥的細胞會在擴增中被複製很多份，於是少數幾皿會冒出極端大的群落數。實際的分布沒有極端值。拿兩種模型的模擬去比，第一株兩次重複（43 皿與 29 皿）的 p 值是 0.0005 和 0.0012，第二株是 0.0395。',
      rules: ['w_mut', 'k_heri'], supports: ['w_rare', 'k_trans'],
      src: 'A', where: 'Results — 第三、四段；Figure 1a, 1b' },

    { sample: 's_res', assay: 'a_dna', arm: 'c_none',
      shows: '把一百一十九個癌症相關基因在兩株抗藥亞株裡定序：沒有新的突變。',
      rules: ['w_mut'], supports: ['w_rare'],
      src: 'A', where: 'Results — 第四段' },

    { sample: 's_cell', assay: 'a_fish', arm: 'c_house',
      shows: '加藥之前，一個一個細胞數 mRNA 的分子數（八千多個細胞）：絕大多數細胞的抗藥相關基因都很低，可是有少數細胞把它們開得很高——頻率大約五十到五百個裡一個。這不是技術假象：用家務基因校正之後，那些極端值還在。同一批細胞量十九個基因，用不均度係數排一排——二十三個基因裡有十三個超過 0.5；家務基因都在 0.5 以下，而細胞週期和慢分裂的標記只略高於 0.5。',
      rules: ['w_same'], supports: ['w_rare'],
      src: 'A', where: 'Results — 第六、八段；Figure 1c, 2b' },

    { sample: 's_sorted', assay: 'a_col', arm: 'c_hm',
      shows: '用活細胞抗體挑出一個標記最高的那 0.02 到 0.2%，和混合族群同時加藥三週：標記高的那一群長出的抗藥群落多了 7.9 ± 0.92 倍，而且平均大 2.4 倍。再把兩個標記一起染、分成四群加藥兩週：兩個標記都陰性的長出 2 個群落，只有其中一個陽性的各長出 11 和 12 個，兩個都陽性的長出 36 個。',
      rules: ['w_same'], supports: ['w_rare'],
      src: 'A', where: 'Results — 第七、十一段；Figure 1f, 3c' },

    { sample: 's_live', assay: 'a_film', arm: 'c_none',
      shows: '每兩小時拍一次、拍二十八天：抗藥群落可以從加藥前就正常分裂的單一細胞長出來。也就是說活下來的那些不是休眠的細胞。',
      rules: ['w_sleep'], supports: ['w_rare'],
      src: 'A', where: 'Results — 第二段' },

    /* ── 會遺傳下去嗎 ── */
    { sample: 's_sorted', assay: 'a_col', arm: 'c_wait',
      shows: '把標記高的細胞挑出來，先不加藥在培養皿裡養，再加藥：標記高相對於混合族群的群落數比例從 13.4 ± 10.6 掉到 1.17 ± 0.47，只養了一週。那個狀態在這個時間尺度上不遺傳。',
      rules: ['k_heri'], supports: ['k_trans'],
      src: 'A', where: 'Results — 第七段；Figure 1g' },

    { sample: 's_res', assay: 'a_seq', arm: 'c_holiday',
      shows: '反方向問一次：已經穩定抗藥的細胞把藥撤掉養一段時間，轉錄體沒有變，抗藥的表型也沒有回去。同一個系統，加藥前的狀態是暫時的、抗藥之後的狀態是穩定的——兩個方向的答案不一樣。',
      rules: ['k_both'], supports: ['k_trans'],
      src: 'A', where: 'Results — 第十三段' },

    { sample: 's_sorted', assay: 'a_fish', arm: 'c_wait',
      shows: '看論文自己怎麼寫那一週的結果：比例掉到 1.17，不是掉到 1.00。作者把這件事寫出來，並說最長那個時間點沒有完全回去，可能是不同培養皿之間旁分泌訊號的差異造成的。',
      rules: ['k_full'], supports: ['k_trans'],
      src: 'A', where: 'Results — 第七段' },

    /* ── 加藥之後發生了什麼 ── */
    { sample: 's_time', assay: 'a_seq', arm: 'c_stage',
      shows: '三個時間點各分選一次再定序：加藥前那些標記高的細胞，一千四百五十六個抗藥特徵基因裡只有七十二個開到接近抗藥的程度。加藥一週後有六百個開到八成以上，四週後是九百六十六個。轉錄體是一步一步被改過去的。',
      rules: ['a_sel', 'a_shift'], supports: ['a_prog'],
      src: 'A', where: 'Results — 第十四段；Figure 4a' },

    { sample: 's_time', assay: 'a_fish', arm: 'c_stage',
      shows: '這一欄是論文自己想到的那個反駁。作者寫明一個會騙人的解釋：分選本身加上後來的選擇，就能製造出「表現變了」的假象。於是他們挑了一個基因——它是抗藥的標記，但不是加藥前那個狀態的標記。結果：加藥前的族群裡沒有任何一個細胞表現它，而穩定抗藥的細胞表現得很高。另外，好幾個標記基因在加藥前那些高表現的細胞裡，表現量還是比抗藥細胞低。所以細胞真的被改過，不只是被挑出來。',
      rules: ['a_sel'], supports: ['a_prog'],
      src: 'A', where: 'Results — 第十五段' },

    { sample: 's_time', assay: 'a_atac', arm: 'c_stage',
      shows: '掃染色質的開放位點：加藥前標記高的細胞和不抗藥的細胞之間，只有三十三個位點不一樣——那個暫時的狀態只是淺淺地偏離了原來的樣子。而從未加藥到加藥四週，關掉了 1,787 個位點、打開了 9,143 個。順序很清楚：第一週主要是關，一週到四週主要是開。關掉的那一批大多是一個分化因子的結合位點，後來打開的那一批對應兩類別的訊號因子。',
      rules: ['a_shift', 'a_once'], supports: ['a_prog'],
      src: 'A', where: 'Results — 第十六、十七段；Figure 4b, 4c' },

    { sample: 's_drug2', assay: 'a_col', arm: 'c_when',
      shows: '同一個抑制劑，兩個時機各做一次：在加藥後的重編程期間給，影響了抗藥的結果；在加藥前那個暫時狀態給，沒有影響。時機決定有沒有用。',
      rules: ['a_once', 'a_sel'], supports: ['a_prog'],
      src: 'A', where: 'Results — 第十七段' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_cell', assay: 'a_seq', arm: 'c_none',
      shows: '一群細胞的平均表現：抗藥相關基因的平均值很低。拿穩定抗藥的細胞來比，定出了一千四百五十六個特徵基因的清單（另一株是一千三百一十六個），裡面包括好幾個早就有人報告過的抗藥標記。',
      rules: [], supports: ['w_rare'],
      why: '這張清單是後面每一步的依據，沒有它你不知道該數哪些基因。可是族群的平均會把少數細胞蓋掉——這一欄正好說明為什麼必須做到單細胞。',
      src: 'A', where: 'Results — 第五段；Figure 1d' },

    { sample: 's_other', assay: 'a_gini', arm: 'c_house',
      shows: '把同一套量法搬到另外三株黑色素瘤、四種別的癌，還有從正常組織取的黑色素細胞：每一種都有幾個基因的不均度係數很高。也就是說，這種少數細胞偶發高表現不是癌症獨有的，也不是黑色素瘤獨有的。',
      rules: [], supports: ['w_rare'],
      why: '這一欄把現象的範圍放大了，是論文最後一段推論的基礎。可是它不處理「這些細胞會不會變抗藥」，所以分不開你手上任何一組講法。',
      src: 'A', where: 'Results — 第九段' },

    { sample: 's_cell', assay: 'a_fish', arm: 'c_none',
      shows: '同一批細胞量兩個基因，看它們高表現的時候會不會湊在一起：兩兩之間的勝算比從 4 到 142，共同表現的程度很高。基因分成兩群——家務基因與分化因子一群、抗藥標記一群。八千多個細胞裡有十三個同時高表現六個標記，兩個同時高表現八個。',
      rules: [], supports: ['w_rare'],
      why: '這一欄解釋了為什麼挑兩個標記都陽性的細胞最有效，而且同時高表現的細胞頻率接近抗藥本身的頻率。可是它只講共同表現，分不開遺傳或暫時那幾個講法。',
      src: 'A', where: 'Results — 第十、十二段；Figure 3a, 3b' },

    { sample: 's_cell', assay: 'a_col', arm: 'c_none',
      shows: '加藥之後大多數細胞停止生長，零星長出幾個抗藥群落。',
      rules: [], supports: [],
      why: '這一欄確認抗藥會發生，是前提。沒有分選、也沒有分裝，它分不出活下來的細胞本來有什麼不一樣。' },

    { sample: 's_split', assay: 'a_col', arm: 'c_none',
      shows: '幾十皿各自長出一些群落，數字高高低低。',
      rules: [], supports: [],
      why: '只有數字不夠。波動分析的力量在拿兩種模型的模擬去比分布，第三欄要填「對照兩種模型的模擬結果」。' },

    { sample: 's_sorted', assay: 'a_col', arm: 'c_none',
      shows: '分選出來的細胞加藥後長出一些群落。',
      rules: [], supports: [],
      why: '沒有混合族群在旁邊同時加藥，一個群落數說不出「比較容易抗藥」。第三欄要填「標記高的對混合族群」。' },

    { sample: 's_live', assay: 'a_atac', arm: 'c_none',
      shows: '連續拍二十八天的培養皿已經固定過，做不了染色質開放性定序。',
      rules: [], supports: [],
      why: '染色質要新鮮細胞。這皿的用處是看單一細胞在加藥前分不分裂。' },

    { sample: 's_drug2', assay: 'a_fish', arm: 'c_none',
      shows: '抑制劑是化合物，不是細胞，數不出 mRNA。',
      rules: [], supports: [],
      why: '這個抑制劑的用處是比「加藥前給」和「加藥後給」兩個時機。' },

    { sample: 's_other', assay: 'a_fluct', arm: 'c_sim',
      shows: '這些細胞株沒有從單一細胞長起來，原有的基因差異分不掉，波動分析的前提不成立。',
      rules: [], supports: [],
      why: '波動分析要先從單一細胞展開，把既有的基因異質性壓到最低。這些細胞的用處是問現象有多普遍。' },

    /* ── 另外四組人馬：那個狀態到底傳幾代 ── */
    { sample: 's_clones', assay: 'a_memory', arm: 'c_sim',
      shows: '把一九四三年那個設計整個搬到定序上。同一株細胞分成四十幾個單株，各自養到約十萬個細胞，然後每一株做一次定序；另外把一批先長大的細胞分裝成四十八孔、每孔十萬個，當技術對照。道理是這樣：一個基因如果開關得比分裂還快，每一株裡高表現的比例就會差不多；如果那個高表現的狀態活得比一次分裂久，偶然在族譜很早就開起來的那一株，後代就整片都是高的，於是株間變異會很大。抗藥標記基因在株間的變異遠大於技術對照；家務基因的變異和技術對照幾乎一樣。',
      rules: ['w_same'], supports: ['k_trans'],
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_clones', assay: 'a_memory', arm: 'c_house',
      shows: '同一批資料裡兩個重要的反例。一個是常被當成異質性代表的原癌基因：單細胞之間的變異很大，可是株間變異只比技術對照高一點，所以它的轉錄記憶低得多。另一個是細胞週期基因，同樣是細胞之間差很多、株間不差——因為週期本來就會失同步。表現量越高的基因，株間變異系統性地越低；照這個關係配適之後，取殘差在第九十八百分位以上、而且至少有一點五個每百萬轉錄本的基因，得到兩百二十七個。',
      rules: ['w_same'], supports: [],
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_cell', assay: 'a_lineage', arm: 'c_sib',
      shows: '把其中一個標記用分裂式螢光蛋白接到基因上，連續拍八點七五天，追了兩百二十二條譜系。絕大多數細胞幾乎沒有訊號，偶爾有細胞開起來，一開起來就能傳過好幾次分裂。也看得到從高掉回低的：停在高狀態的平均時間是四十小時，少數細胞撐四點二五到五點二五天。姊妹細胞之間的表現相關性是 0.58，表姊妹是 0.43，無關細胞是 0.04。',
      rules: ['k_heri', 'w_mut'], supports: ['k_trans'],
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_cell', assay: 'a_lineage', arm: 'c_hm',
      shows: '同一組影像裡的另一個讀數：加藥的那一刻標記高的細胞，後來繼續分裂下去的機率高得多。另外兩個標記不好接基因，改用抗體分選再連續拍、結束後固定染回頭對同一顆：追到的二十九顆裡，起始時其中一個標記最高的十五顆全部在八點六七天內掉下來，另一個標記十四顆裡有六顆掉下來。',
      rules: ['w_sleep', 'k_heri'], supports: ['w_rare'],
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_breast', assay: 'a_memory', arm: 'c_cross',
      shows: '換一種癌、換一種機制完全不同的藥。三陰性乳癌的單株做同一套，得到兩百三十個有記憶的基因，和黑色素瘤那一組的交集很小——沒有通用的記憶基因清單。其中一個是已知和乳癌化學治療敏感度負相關的表面標記，但沒有理由預期它在單細胞層次能指出誰活得下來。用抗體分選出那百分之二到四，加上微莫耳的千分之一濃度的紫杉醇養五天：分選出來的那一群比低的那一群和混合的那一群都更容易活下來，而且分選過的族群後來都回到族群平均值。',
      rules: ['w_same'], supports: ['w_rare'],
      src: 'E', where: 'Results — MemorySeq' },

    /* ── 另外兩組人馬：那不是基因突變 ── */
    { sample: 's_lung', assay: 'a_dna', arm: 'c_parent',
      shows: '肺癌那一組的紀錄。對標的藥極敏感的細胞，用一百倍半抑制濃度的藥處理，絕大多數幾天內死掉，可是九天後還有一小群活著，約佔起始族群的千分之三。這一群在藥裡繼續養、長出來的亞株對藥的敏感度低了約五百倍，可是定序回來：活化突變還在，臨床上常見的那個把關位置突變沒有出現，另一個受體基因也沒有擴增。藥在這些細胞裡依然把那個激酶的活性壓住了，所以不是把藥打出去。',
      rules: ['w_mut'], supports: ['k_trans'],
      src: 'B', where: 'Results — Detection of a drug-tolerant cancer cell subpopulation' },

    { sample: 's_lung', assay: 'a_col', arm: 'c_wait',
      shows: '低密度種下去，單株形成效率約五到七成五；每一個測過的單細胞來源單株，長出耐受細胞和耐受亞株的比例都和沒分株的母族群差不多。把那一小群放回沒有藥的培養液，它們恢復生長，而且在大約九次倍增之內就重新變回對藥敏感。可是已經在藥裡長起來的亞株不一樣：要大約九十次倍增、二、三十次傳代才恢復敏感，而且恢復得很突然，大約在第三十代。',
      rules: ['w_mut', 'k_heri'], supports: ['k_trans'],
      src: 'B', where: 'Results — The drug-tolerant phenotype can emerge de novo and is reversible' },

    /* ── 能拿來做什麼 ── */
    { sample: 's_lung', assay: 'a_screen', arm: 'c_parent',
      shows: '十三個候選化合物各自和主藥一起給，看還長不長得出耐受亞株。四個組蛋白去乙醯酶抑制劑，加上一個專一的 IGF-1 受體抑制劑，幾乎完全消掉了亞株；另外八個完全沒效。這五個單獨拿去處理母細胞，對生長和存活都沒有明顯影響。母細胞那邊也驗了：敲掉那個去甲基酵素不影響母細胞增生，卻明顯減少耐受細胞和亞株的數目。',
      rules: ['u_none'], supports: ['u_window'],
      src: 'B', where: 'Results — Inhibition of HDAC activity prevents the development of drug resistance' },

    { sample: 's_lung', assay: 'a_screen', arm: 'c_when',
      shows: '時機的實驗。組蛋白去乙醯酶抑制劑必須一直給：先單獨給九天再換主藥，抑制劑一撤掉，耐受亞株照樣長出來——那一群細胞是一直在被補充的。更關鍵的是，把主藥和 IGF-1 受體抑制劑一起給幾個星期之後，終於還是長出極少數亞株，而這些亞株帶的是臨床上那個把關位置的突變，對去乙醯酶抑制劑不敏感，核酸酶敏感度也看不到染色質的改變。',
      rules: ['u_block'], supports: ['u_window'],
      src: 'B', where: 'Results — IGF-1R signaling is required for the emergence of reversible drug tolerance' },

    { sample: 's_persist', assay: 'a_screen', arm: 'c_cross',
      shows: '第三組人從四種癌、四種藥各做一批活下來的細胞：乳癌配標的藥、黑色素瘤配兩種標的藥、肺癌配標的藥、卵巢癌配兩種化學治療。拿一批化合物篩下去，最專一殺它們的是兩個脂質過氧化酶抑制劑，對母細胞和非癌化的乳腺上皮細胞影響都很小。每一種癌的母細胞都明顯不敏感。把那個酵素基因直接剔除也一樣：剔除的那一群在撤掉保護藥之後死掉，沒剔除的不會，而母細胞剔不剔除都活得好。那個抑制劑和主藥併用對母細胞沒有加成——這個依賴只屬於活下來的那個狀態。',
      rules: ['u_none'], supports: ['u_window'],
      src: 'D', where: 'Main — Persister cells are vulnerable to GPX4 inhibition' },

    { sample: 's_persist', assay: 'a_redox', arm: 'c_parent',
      shows: '為什麼是這個酵素。活下來的細胞整組抗氧化基因被壓低，麩胱甘肽和 NADPH 兩個還原輔因子都明顯減少，合成這兩者的基因也被壓低。抑制那個酵素一小時、還沒有任何細胞死掉的時候，活下來的細胞脂質過氧化的染色就明顯上升，母細胞沒有。可是這不是一般的氧化壓力：兩種常用抗氧化劑救不回來，對另一個不相關的抗氧化酵素的抑制也相對不敏感，外源活性氧只讓它們稍微更敏感一點。救得回來的是親脂性抗氧化劑、鐵螯合劑、脂氧合酶抑制劑和脂質運輸蛋白抑制劑，泛半胱天冬酶抑制劑救不回來。',
      rules: ['u_slow'], supports: ['u_window'],
      src: 'D', where: 'Main — Persister cells have a disabled antioxidant program' },

    { sample: 's_mouse', assay: 'a_relapse', arm: 'c_parent',
      shows: '小鼠身上做一次。同一隻的兩側各種一顆腫瘤，一顆剔除了那個酵素、一顆沒有，全程給保護藥把剔除的效果遮住；先用兩種標的藥把腫瘤縮到最小，然後撤掉保護藥、繼續給標的藥。沒剔除的那一側復發了，剔除的那一側沒有。母細胞在沒有保護藥的情況下，剔除與否都一樣長得出腫瘤。',
      rules: ['u_none'], supports: ['u_window'],
      src: 'D', where: 'Main — Persister cells have a disabled antioxidant program and depend on GPX4 in vivo' },

    { sample: 's_persist', assay: 'a_screen', arm: 'c_when',
      shows: '時機在這裡也成立，而且方向反過來有用。單獨拿那個抑制劑先處理母細胞二十四小時，再換主藥，後來剩下的耐受細胞就變少了——和「這群細胞在加藥之前就存在」一致。另一邊，撤掉主藥讓它們重新長起來之後，對那個抑制劑的敏感度至少保留了兩週，但撐不到兩個月。所以不一定要併用，前後錯開給就夠了。',
      rules: ['u_slow'], supports: ['u_window'],
      src: 'D', where: 'Main — Persister cells have a disabled antioxidant program and depend on GPX4 in vivo' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_slow', assay: 'a_dye', arm: 'c_hm',
      shows: '第四組人用完全不同的標記和方法看同一件事。未分選的細胞倍增時間約四十八小時，可是染上膜染料養四週後，只有約百分之二的細胞還留著最多的染料——那些細胞沒有分裂過。這一群的一個組蛋白去甲基酵素表現明顯較高，而且在培養細胞和病人腫瘤裡，這個酵素高的細胞大多測不到增生標記。側族群分析也看到同一個酵素上調。這一群的倍增時間超過四週。',
      rules: [], supports: [],
      why: '這一組人量到的是「慢週期」那個性質，用的是染料留存和增生標記；前一組量到的是「加藥前就把一群基因開起來」那個性質，用的是單分子計數和加藥那一刻的連續影像。兩邊的細胞是不是同一群，沒有人在同一個系統裡用同一套標記驗過。所以這一管不能用來排除任何一個講法——它是一個還沒接上的獨立觀察。',
      src: 'C', where: 'Results — Identification of JARID1B as a marker for slow-cycling melanoma cells' },

    { sample: 's_slow', assay: 'a_col', arm: 'c_wait',
      shows: '同一組人的後續。分選出來的那一群，前幾天的增生和另一群沒有顯著差別；第十天以後高表現那一群的後代才明顯衝上來。軟瓊脂上，低表現那一群先長出可見的群落，一到兩週後長勢就耗盡，而高表現那一群的群落反而加速。移植到小鼠身上，一百顆、十顆、單顆各打，兩群的成瘤率幾乎一樣，而且每一個稀釋階都是低表現那一群先長起來。把那個酵素敲掉，前十天增生加快，之後趨平；連續移植四代，第一代敲掉的長得比較快，接下來三代逐漸失去擴張能力。',
      rules: [], supports: [],
      why: '這一串講的是「誰撐得久」，不是「誰在加藥時活下來」。成瘤率一樣、而且低表現那一群還先長，正好說明這個標記分出來的不是一個單向的階層。要回答這一關的問題，得把藥加進去。',
      src: 'C', where: 'Results — The slow-cycling JARID1B-positive subpopulation shows increased self-renewal in vitro' },

    { sample: 's_slow', assay: 'a_fish', arm: 'c_house',
      shows: '第四組人也量到這個標記是動態的。分選後十四天，高表現那一群的後代變成高、低混合；可是低表現那一群的後代也會出現高表現的細胞，連從單一顆低表現細胞長起來的也一樣，兩邊最後都回到平衡。換成另一種培養條件，這個互相轉換會慢很多，一百二十天後從低表現長起來的培養裡只找到少數高表現細胞。氧氣也會影響：低氧三天表現就明顯上升，回到常氧十到十四天又慢慢退回去。',
      rules: [], supports: [],
      why: '這一管獨立證實了「這個狀態會來回」這件事，所以它是很有價值的旁證。可是它用的是另一個標記、另一套培養條件，而且沒有加藥，所以它不能擋掉這一關任何一個對手。',
      src: 'C', where: 'Results — The JARID1B phenotype is dynamic' },

    { sample: 's_cell', assay: 'a_atac', arm: 'c_house',
      shows: '第二組人問那些有記憶的基因為什麼會這樣。染色質開放性定序找出它們附近開放的區域，再比對結合位點，發現有幾個轉錄因子家族的位點明顯富集；挑了六個做剔除，四個對這些基因的轉錄有強的影響、兩個只有小的影響。這些基因周圍的組蛋白修飾也不一樣：和活躍轉錄相關的那個乙醯化被耗損，和抑制相關的那個三甲基化增加。另外，標記新生轉錄的位置也成片出現，而且同一顆細胞裡常常同時有好幾個位置在轉錄；等位基因專一的分析顯示兩條等位基因是同時波動的。',
      rules: [], supports: [],
      why: '兩條等位基因同時波動、而且是成片的持續轉錄，說明維持記憶的不是某一條等位基因上一次很大的爆發。這很重要，可是它講的是機制怎麼維持，不是這一關問的那四件事。',
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_clones', assay: 'a_gini', arm: 'c_none',
      shows: '兩個相關性。單株間的偏態和用空間鄰近當親緣代理的「成片程度」對得上（校正後 R 平方 0.6193）；單株間的變異和不均度係數也相關（校正後 R 平方 0.4898），也就是有記憶的基因更傾向只在少數細胞表現。另外用一個隨機模型推算，在合理的參數範圍內預測的記憶長度大多落在五到十次分裂。',
      rules: [], supports: [],
      why: '這些是方法本身的交叉驗證，告訴你那個清單可信。清單可信之後，你還是得去問清單上的細胞會怎麼樣。',
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_clones', assay: 'a_seq', arm: 'c_none',
      shows: '那兩百二十七個有記憶的基因裡，一百六十二個同時也是抗藥標記。可是不是全部：其中一群基因和第一型干擾素訊息有關，同時雜交四個基因去看，這一群和抗藥那一群在單細胞層次幾乎不相關，兩群都有記憶，而這一群和抗藥的表型沒有關聯。另一群裡有一個基因記憶很強，可是在單細胞層次和抗藥基因不相關，也和抗藥表型無關。',
      rules: [], supports: [],
      why: '這一管是最容易看錯的一張。有記憶、只在少數細胞開、而且成片——三個性質都符合，卻和抗藥完全無關。所以「稀少又有記憶」本身不是抗藥的證據，要有加藥之後的結果才算。',
      src: 'E', where: 'Results — MemorySeq' },

    { sample: 's_res', assay: 'a_col', arm: 'c_long',
      shows: '停藥停很久會怎麼樣，三組人各量了一個不同的東西。第二組人量藥物敏感度：已經在藥裡長起來的亞株要二、三十次傳代才恢復敏感。第三組人量那個抗氧化缺陷：重新長起來的細胞對那個抑制劑的敏感度至少保留兩週，但撐不到兩個月。第一組人量的是轉錄體和抗藥表型本身，在他們的停藥時間裡沒有回去。',
      rules: [], supports: [],
      why: '三個數字看起來互相矛盾，其實量的是三件不同的事——藥物敏感度、抗氧化缺陷、轉錄體——而且停藥時間差了一兩個數量級。寫答案的時候要說清楚是哪一個性質、停了多久，不能把三個混成一句「會回去」或「不會回去」。',
      src: 'B', where: 'Results — The drug-tolerant phenotype can emerge de novo and is reversible' },

    { sample: 's_normal', assay: 'a_col', arm: 'c_parent',
      shows: '非癌化的乳腺上皮細胞對那兩個脂質過氧化酶抑制劑影響很小；正常的黑色素細胞在敲掉那個去甲基酵素之後，增生和色素都沒有變化。',
      rules: [], supports: [],
      why: '這是該做的安全性對照，它讓前面那些下手點值得往下走。可是正常細胞不抗藥，所以它分不開這一關任何一個講法。',
      src: 'C', where: 'Results — Knockdown of JARID1B leads to exhaustion of melanoma cells in vitro' },

    { sample: 's_breast', assay: 'a_col', arm: 'c_none',
      shows: '乳癌那一株直接加藥就好，長出來的群落數記下來了。',
      rules: [], supports: [],
      why: '沒有分選、沒有對照，只有一個數字。它的用處是換癌別驗前面的話，那要先把細胞依標記分開。' }
  ],

  items: [
    { id: 'board2', name: '一面還在閃的招牌', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'cyto', dense: false, tag: '幾十根裡兩三根', axes: ['此刻亮度'] },
      look: '一面側放的霓虹招牌，大部分燈管暗著，兩三根忽明忽暗。龔明珠指著其中一根：「你盯著它看十分鐘，它會暗掉，換另一根亮。沒有哪一根是固定的。」',
      opens: { samples: ['s_cell'], assays: ['a_fish', 'a_seq'], arms: ['c_house'] } },

    { id: 'ledger', name: '四十幾本各自記的帳', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '一九四三年那個設計', rows: [['各自長大的', '四十幾株'], ['先長大再分的', '當技術對照'], ['差別', '就是記憶'] ] },
      look: '一疊薄薄的帳本，每一本記一株。龔明珠翻著說：這跟我盤點不一樣的地方是，你不能把貨混在一起盤——要一攤一攤分開算，才看得出哪一攤是從早上就這樣。',
      opens: { samples: ['s_clones'], assays: ['a_memory', 'a_lineage'], arms: ['c_sib', 'c_long'] } },

    { id: 'otherst', name: '隔幾條街的三家店', at: [2.6, -2.6], is: 'card',
      art: { kind: 'rows', title: '別家也這樣', rows: [['肺癌配標的藥', '活下來一小群'], ['乳癌配化療', '也一小群'], ['卵巢癌', '一樣'] ] },
      look: '三張別家店的名片用迴紋針夾著，背面各寫了一行字。龔明珠說：同一條街上三家都這樣，那就不是我家的招牌有問題。',
      opens: { samples: ['s_lung', 's_breast', 's_persist', 's_normal'], assays: ['a_screen', 'a_redox'], arms: ['c_parent', 'c_cross'] } },

    { id: 'dyebox', name: '一盒染料和一本動物紀錄', at: [-6.8, 1.0], is: 'card',
      art: { kind: 'rows', title: '另一種看法', rows: [['染上膜染料', '養四週'], ['還留著的', '沒分裂過'], ['兩側腫瘤', '一邊剔除'] ] },
      look: '盒子裡幾小瓶染料，壓著一本動物室的紀錄。龔明珠說：這是另一個師傅的做法。他量的是哪一根燈管一直沒換過——跟我量哪一根現在亮，不是同一件事。',
      opens: { samples: ['s_slow', 's_mouse'], assays: ['a_dye', 'a_relapse'], arms: ['c_when'] } },

    { id: 'trays', name: '幾十個分裝的小盒', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'forest', rows: [['遺傳模型', 0.74, 0.18, 1.0], ['暫時模型', 0.11, 0.06, 0.18], ['實際量到', 0.1, 0.05, 0.17] ] },
      look: '幾十個一模一樣的小盒排成方陣，每盒裡幾根燈管。龔明珠說她驗一批貨就是這樣分盒：「如果毛病是出廠帶的，一定有幾盒爛得特別多。每盒都差不多，那就不是出廠帶的。」',
      opens: { samples: ['s_split'], assays: ['a_fluct', 'a_col'], arms: ['c_sim'] } },

    { id: 'picked', name: '挑出來的那幾根', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'curve', title: '挑出來之後先放著', pts: [[0, 13.4], [2, 6.1], [4, 2.8], [7, 1.17]], open: false, xlab: '放了幾天' },
      look: '一個標了記號的盒子，裡面幾根此刻亮著的燈管。旁邊壓著一張手寫的紙，記著放了幾天之後還剩多少優勢。龔明珠說：「放一個禮拜再衝，就跟沒挑一樣了。」',
      opens: { samples: ['s_sorted'], arms: ['c_hm', 'c_wait'] } },

    { id: 'burnt', name: '衝過電之後固定亮著的那幾根', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'bracket', cap: '衝過之後', fine: '拔下來放多久都還是亮的——而且亮的樣子變了' },
      look: '一根通著微弱電流、始終穩定發亮的燈管。龔明珠把它拔下來放了一個月再裝回去，還是亮的：「這跟當初閃那一下不一樣。它變成另一種東西了。」',
      opens: { samples: ['s_res', 's_time'], assays: ['a_atac', 'a_dna'], arms: ['c_holiday', 'c_stage'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'funnel',
             steps: [['加藥前開著的', 0.05], ['一週後', 0.41], ['四週後', 0.66], ['穩定抗藥', 1.0]],
             mid: [['只是被挑出來', '基因數不會變'], ['被改過', '基因數一路增加']], hidden: false },
      look: '螢幕上停著一組隨時間往上長的柱狀圖。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_live', 's_other', 's_drug2'], assays: ['a_film', 'a_gini'], arms: ['c_when'] } }
  ],

  cast: [
    { id: 'client', name: '龔明珠', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '衝一下之後固定亮著的那幾根，是那一刻剛好亮著的。三件事我想確定：它們本來是不是真的不一樣、那個不一樣留不留得住、還有衝過電以後它們變了什麼。',
        mid: '你查。別跟我說那幾根是比較好的燈管——我拿去放一個禮拜再衝，就不是它們了。',
        done: '本來不一樣，可是留不住；衝過電才固定下來，而且固定下來的樣子和當初那一下不一樣。這就是我四十年來一直講不清楚的事。'
      },
      asks: [
        { id: 'q_watch', cost: 0, q: '您怎麼知道沒有哪一根是固定的？',
          a: '盯著看十分鐘。它會暗掉，換另一根亮。要是有一根固定，那我早就換掉它了。' },
        { id: 'q_boxes', cost: 0, q: '您驗一批貨為什麼要分盒？',
          a: '毛病如果是出廠帶的，一定有幾盒爛得特別多。每盒都差不多，那就不是出廠帶的，是後來才出的事。' },
        { id: 'q_month', cost: 1, q: '衝過電那幾根，拔下來放一個月會怎樣？', needs: 'burnt',
          a: '還是亮的。奇怪就在這裡——衝之前放一個禮拜就回去了，衝之後放一個月都不回去。' }
      ] },

    { id: 'mentor', name: '裴允真', role: '單細胞影像與抗藥研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：活下來那群細胞本來是不是不一樣、那個不一樣會不會遺傳、還有加藥之後發生了什麼。',
        mid: '第三題有一個很會騙人的解釋。論文自己想到了，而且做了一個實驗去排除它——你去找。',
        done: '這三行站得住。而且第三行你用的是論文自己那個反駁的實驗。'
      },
      asks: [
        { id: 'q_luria', cost: 1, q: '怎麼分「會遺傳」和「暫時的」？',
          a: '一九四三年就有的設計。先從單一細胞展開、分裝成幾十皿，每皿各自加藥數群落。會遺傳的話，早期的轉變會被複製很多份，少數幾皿會冒出極端值。沒有極端值就不是遺傳——而且要拿兩種模型的模擬去比，不能只看數字。',
          opens: { samples: ['s_split'], assays: ['a_fluct'], arms: ['c_sim'] } },
        { id: 'q_single', cost: 1, q: '為什麼族群的平均不夠？',
          a: '因為少數細胞會被多數蓋掉。五百個裡一個開得很高，平均起來還是低的。要看到它，得一個一個細胞數分子數。',
          opens: { assays: ['a_fish'] } },
        { id: 'q_norm', cost: 1, q: '那些極端值會不會是技術假象？',
          a: '要排掉兩件事。用家務基因校正一次，看極端值還在不在；再把不該散的基因也量一遍，用不均度係數跟它們比。',
          opens: { assays: ['a_gini'], arms: ['c_house'] } },
        { id: 'q_revert', cost: 1, q: '怎麼知道那個狀態是暫時的？',
          a: '把標記高的挑出來，先不加藥養一段時間再加藥。差距如果縮掉，那個狀態就不遺傳。反過來，穩定抗藥的細胞要停藥看會不會回去——兩個方向都要問。',
          opens: { samples: ['s_sorted', 's_res'], arms: ['c_wait', 'c_holiday'] } },
        { id: 'q_trick', cost: 1, q: '那個會騙人的解釋是什麼？',
          a: '分選本身加上後來的選擇，就能做出「表現變了」的假象。要排除它，得找一個「是抗藥的標記、但不是加藥前那個狀態的標記」的基因——加藥前沒有任何細胞表現它，抗藥之後卻很高，那就不是挑出來的，是被改出來的。',
          opens: { samples: ['s_time'], arms: ['c_stage'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '穆則行', role: '影像與定序技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一皿細胞自己站著，什麼都說不出來。' },
        { id: 'q_iter', cost: 1, q: '同一批細胞能量幾個基因？',
          a: '反覆雜交。洗掉再上下一輪，同一批細胞可以量十九個基因，最多做到四萬個細胞。這樣才看得出哪些基因會一起開。',
          opens: { assays: ['a_fish'] } },
        { id: 'q_atac', cost: 1, q: '怎麼看染色質有沒有被改過？',
          a: '掃全基因體的開放位點，再比對是哪一類結合位點被關掉或打開。要三個時間點都掃，才看得出先關後開的順序。',
          opens: { samples: ['s_time'], assays: ['a_atac'], arms: ['c_stage'] } },
        { id: 'q_film', cost: 1, q: '怎麼確定活下來的不是休眠細胞？',
          a: '加藥前就開始拍，每兩小時一張，拍到群落長出來。看那個起點細胞在加藥前分不分裂。',
          opens: { samples: ['s_live'], assays: ['a_film'] } }
      ] }
  ],

  board: {
    title: '給龔明珠的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'which', family: 'which', label: '活下來的本來是不是不一樣',
        options: [
          { id: 'A', text: '是，但不是基因上的：少數細胞（五十到五百個裡一個）加藥前就把一群抗藥基因開得很高，挑出來加藥後群落多八倍' },
          { id: 'B', text: '是基因突變，而且會遺傳給子代' },
          { id: 'C', text: '加藥前都一樣，活下來純粹靠運氣' },
          { id: 'D', text: '活下來的是休眠、不分裂的那一群' }
        ] },
      { id: 'keep', family: 'keep', label: '那個不一樣會遺傳下去嗎',
        options: [
          { id: 'A', text: '不會：挑出來先養一週，優勢從十三倍掉到接近一倍；可是穩定抗藥之後停藥不會回去' },
          { id: 'B', text: '會遺傳，挑出來養多久都一樣' },
          { id: 'C', text: '連穩定抗藥之後停藥也會回去' },
          { id: 'D', text: '養那一週就完全回到和混合族群一模一樣' }
        ] },
      { id: 'use', family: 'use', label: '知道有這一群細胞能拿來做什麼',
        options: [
          { id: 'A', text: '分兩段：被藥燒定之前有窗口，而活下來的細胞獲得了母細胞沒有的新弱點。三組人各找到一個不殺母細胞的下手點。但把其中一條堵住，抗藥會改走基因突變那一條路' },
          { id: 'B', text: '這群細胞沒有可以下手的弱點' },
          { id: 'C', text: '它們只是長得慢，任何抑制生長的藥都殺得掉' },
          { id: 'D', text: '把這條非基因的路堵住，就不會有抗藥了' }
        ] },
      { id: 'after', family: 'after', label: '加藥之後發生了什麼',
        options: [
          { id: 'A', text: '藥把短暫狀態燒成固定的：開著的基因從七十二個到六百個到九百六十六個，染色質先大量關再大量開' },
          { id: 'B', text: '藥只是把本來就抗藥的選出來，細胞本身沒有變' },
          { id: 'C', text: '一步就變成抗藥，沒有先後順序' },
          { id: 'D', text: '加藥前那些細胞的染色質已經和抗藥細胞一樣了' }
        ] }
    ],
    reply: {
      which: '本來就不一樣，可是不是出廠帶的。我分盒驗貨就是為了分這兩件事。',
      keep: '留不住。放一個禮拜再衝，就跟沒挑一樣——我試過很多次。',
      after: '衝過電才固定下來，而且是一步一步的。你還排掉了「只是被挑出來」那個說法，這最難。',
      use: '所以要嘛衝電之前先處理，要嘛趁它還沒定下來。可是你連「堵死這條就沒事了」也寫掉了——它會換一條路走。這句話我印在工班的單子上。'
    }
  },

  papers: [
    { key: 'A', short: 'Shaffer 2017', role: '主線：單分子計數、一九四三年那個波動設計、加藥前後的連續影像與染色質',
      authors: 'Shaffer SM, Dunagin MC, Torborg SR, et al.',
      title: 'Rare cell variability and drug-induced reprogramming as a mode of cancer drug resistance',
      journal: 'Nature', year: 2017, vol: '546', pages: '431-435', pmid: '28607484' },
    { key: 'B', short: 'Sharma 2010', role: '另一種癌、另一種藥：活下來那一群不帶新突變，而且把這條路堵住之後抗藥改走突變',
      authors: 'Sharma SV, Lee DY, Li B, et al.',
      title: 'A chromatin-mediated reversible drug-tolerant state in cancer cell subpopulations',
      journal: 'Cell', year: 2010, vol: '141', pages: '69-80', pmid: '20371346' },
    { key: 'C', short: 'Roesch 2010', role: '另一套標記與方法量到的慢週期細胞。它和主線量的不是同一個性質，這一關不替兩邊和解',
      authors: 'Roesch A, Fukunaga-Kalabis M, Schmidt EC, et al.',
      title: 'A temporarily distinct subpopulation of slow-cycling melanoma cells is required for continuous tumor growth',
      journal: 'Cell', year: 2010, vol: '141', pages: '583-594', pmid: '20478252' },
    { key: 'D', short: 'Hangauer 2017', role: '四種癌、四種藥共有的新弱點，以及小鼠身上一側復發、一側不復發的那個實驗',
      authors: 'Hangauer MJ, Viswanathan VS, Ryan MJ, et al.',
      title: 'Drug-tolerant persister cancer cells are vulnerable to GPX4 inhibition',
      journal: 'Nature', year: 2017, vol: '551', pages: '247-250', pmid: '29088702' },
    { key: 'E', short: 'Shaffer 2020', role: '那個狀態到底傳幾代：把波動設計搬到全轉錄體，再用譜系追蹤直接量時間',
      authors: 'Shaffer SM, Emert BL, Reyes Hueros RA, et al.',
      title: 'Memory sequencing reveals heritable single-cell gene expression programs associated with distinct cellular behaviors',
      journal: 'Cell', year: 2020, vol: '182', pages: '947-959', pmid: '32735851' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文來自四組互不相干的人馬。兩個地方他們沒有一致：活下來的那一群在不在分裂，以及停藥之後那個狀態會不會回去——後者其實是三組人量了三個不同的性質，停藥時間也差了一兩個數量級。這一關照各組量到的寫，不替他們和解。招牌店與龔明珠是為教學而寫。'
};
