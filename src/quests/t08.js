/* T08　布樣背面的編號
   布行老闆娘說，每一卷布背面都蓋著一個編號，記著是哪一台織機、哪一批。有一年來了
   一卷特別好的布，她照編號追回去，發現那台織機有個零件壞了，壞出一種意外的織法。
   可是她沒有因此就留著那個壞零件——她先在另外幾台上照樣弄壞同一個零件，看是不是
   又織出那樣的布。

   科學依據：Fraietta JA 等人，TET2 失能提升 CD19 標靶 T 細胞的治療效果
   （Nature 2018;558:307-312，PMID 29849141）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。布行與老闆娘是為教學而寫。

   這一關要教的第一件事是「可追溯性」：改造細胞用的載體插在基因體的哪裡，本身就是
   一個編號。有了它，才能把反應高峰時壓倒性擴增的那一群細胞追回到單一個細胞。

   第二件事是一個病例報告能走到多遠。這篇論文沒有停在「有一位病人反應很好」——它
   把那個壞掉的零件在健康捐贈者的細胞上重做了一次，而且用反覆刺激去測功能。這是
   把觀察變成證據的那一步。

   第三件事是分寸。那個基因是腫瘤抑制基因，而這是一位病人。論文自己寫了還在持續
   追蹤，選項裡卻有一個寫著「已經證明這樣改是安全的」。 */

export default {
  id: 't08', hall: 4, door: 2,
  title: '布樣背面的編號',
  subtitle: '那一卷特別好的布，追得回它是哪一台織機',
  client: {
    name: '時碧雲', is: '開布行五十年的老闆娘，外孫在做細胞治療的定序分析',
    asks: '每一卷布背面都有編號，記著哪一台機、哪一批。有一年來了一卷特別好的，我照編號追回去才知道是機器壞了一個零件。我外孫說他們的細胞也有編號，我想知道追起來是不是一樣的事。'
  },
  room: { shell: 'study', light: 'dusk', dress: 'market' },
  budget: { credits: 54, label: '定序與細胞實驗額度', topup: 8 },

  hypotheses: {
    w_one:    { family: 'who', text: '主要是一個細胞的後代：反應高峰時，帶受體的那群細胞裡有九成四屬於同一個純系，而這個純系在輸注當時和輸注後一個月都測不到。它在血液裡大約擴增了二十九代' },
    w_poly:   { family: 'who', text: '是輸進去那一整群細胞一起作用的' },
    w_pre:    { family: 'who', text: '那個純系在輸注之前就已經是主要的族群' },
    w_common: { family: 'who', text: '這種單一純系壓倒性擴增，在接受這種治療的病人裡很常見' },

    h_both:   { family: 'how', text: '兩個等位基因都壞了：載體插進一個表觀遺傳酵素基因的第九個內含子，使轉錄本接進載體後提早終止；而另一個等位基因帶一個位在催化區的錯義變異，用質體表現出來測，那個變異讓這個酵素的逐步氧化反應變差。帶受體的細胞裡那個修飾的總量也比不帶的低' },
    h_rand:   { family: 'how', text: '插入的位置只是巧合，和擴增無關' },
    h_one:    { family: 'how', text: '只要一個等位基因壞掉就夠了' },
    h_onco:   { family: 'how', text: '那是插入造成的癌化，細胞已經失控增生' },

    u_kd:     { family: 'use', text: '可以試，而且有直接證據：在健康捐贈者的細胞裡把這個酵素打下來，重現了病人身上那種分化狀態的改變；反覆用抗原刺激時，打下來的細胞能持續依抗原擴增，沒打下來的停止生長。不過這個酵素是腫瘤抑制基因，而這是一位病人，作者明說還在持續追蹤' },
    u_nope:   { family: 'use', text: '一位病人的巧合，沒有任何實驗支持' },
    u_safe:   { family: 'use', text: '已經證明這樣改是安全的' },
    u_more:   { family: 'use', text: '打下來讓每一種細胞激素的產生都增加' }
  },
  families: {
    who: { truth: 'w_one',  ask: '把白血病清掉的，是哪些細胞？' },
    how: { truth: 'h_both', ask: '那個細胞為什麼能擴增得那麼厲害？' },
    use: { truth: 'u_kd',   ask: '這能不能拿來改良治療？' }
  },

  samples: [
    { id: 's_blood', name: '病人不同時間點的血液', what: 'cells', cost: 3,
      note: '輸注前、輸注後一個月、兩個月（反應高峰），還有四年多以後各一管。' },
    { id: 's_car', name: '分選出來的帶受體細胞', what: 'cells', cost: 3,
      note: '高峰時分選出來的，也有從病人身上培養起來的。' },
    { id: 's_nocar', name: '同一位病人不帶受體的細胞', what: 'cells', cost: 2,
      note: '同一管血裡沒有被改造到的那一群。最乾淨的對照。' },
    { id: 's_cohort', name: '另外四十多位病人的檢體', what: 'cells', cost: 4,
      note: '同一個中心、同一種治療，載體插入位點都分析過。' },
    { id: 's_resp', name: '另外六位有反應病人的細胞', what: 'cells', cost: 3,
      note: '其中兩位的緩解維持了六年以上，而且沒有這個插入事件。' },
    { id: 's_plasmid', name: '帶野生型與變異型的質體', what: 'cells', cost: 3,
      note: '轉染進一株常用的細胞，可以單獨測那個變異的酵素活性。' },
    { id: 's_donor', name: '健康捐贈者的 T 細胞', what: 'cells', cost: 3,
      note: '可以裝打下來的短髮夾 RNA，或裝一段打亂順序的對照。' },
    { id: 's_target', name: '表現標的抗原的腫瘤細胞', what: 'cells', cost: 3,
      note: '另外還有一株表現不相關抗原的，當陰性對照。' },
    { id: 's_follow', name: '四年多的追蹤資料', what: 'records', cost: 2,
      note: '血球分類、骨髓、影像、純系的相對豐度都在裡面。' }
  ],

  assays: [
    { id: 'a_tcr', name: 'T 細胞受體深度定序', needs: ['cells'], cost: 4,
      note: '看一群 T 細胞裡有幾種受體、各占多少。', blank: '這個方法要 T 細胞的 DNA。' },
    { id: 'a_int', name: '載體插入位點分析', needs: ['cells'], cost: 4,
      note: '定出載體插在基因體的哪一個位置，每個位置就是一個純系的編號。', blank: '這個方法要被改造過的細胞。' },
    { id: 'a_rna', name: '聚腺苷酸 RNA 分析', needs: ['cells'], cost: 3,
      note: '看那個基因的轉錄本有沒有接到載體上去、在哪裡終止。', blank: '這個方法要細胞的 RNA。' },
    { id: 'a_panel', name: '血液惡性腫瘤基因套組定序', needs: ['cells'], cost: 3,
      note: '幾十個相關基因一次定完，還能分辨變異落在哪一個等位基因上。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_mod', name: '修飾鹼基定量', needs: ['cells'], cost: 4,
      note: '點墨點加液相層析串聯質譜，把每一種修飾的量分開算。', blank: '這個方法要基因體 DNA 或細胞。' },
    { id: 'a_atac', name: '染色質開放性定序', needs: ['cells'], cost: 4,
      note: '全基因體掃哪些位點是開的，再看富集在哪些路徑。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_flow', name: '流式分化表型與細胞激素', needs: ['cells'], cost: 3,
      note: '分化到哪一階段、活化之後做出哪些細胞激素。', blank: '這個方法要活細胞。' },
    { id: 'a_restim', name: '反覆刺激擴增測定', needs: ['cells'], cost: 4,
      note: '一輪一輪用腫瘤細胞刺激，看還長不長得起來、活性掉不掉。', blank: '這個方法要會長的細胞和刺激用的細胞。' },
    { id: 'a_chart', name: '病歷與影像回顧', needs: ['records'], cost: 2,
      note: '把時間軸、劑量、不良事件和追蹤結果排在一起。', blank: '這個方法要紀錄。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_time', name: '依時間點分開', note: '輸注前、一個月、兩個月、四年多，各算一次。' },
    { id: 'c_carnot', name: '帶受體對不帶受體', note: '同一管血裡的兩群細胞一起比。' },
    { id: 'c_cohort', name: '對照同中心其他病人', note: '四十多位接受同一治療的病人，用同一種方法分析過。' },
    { id: 'c_wtvar', name: '野生型對變異型', note: '兩種質體分別轉染，酵素活性各測一次。' },
    { id: 'c_allele', name: '分辨落在哪一個等位基因', note: '看那個變異在帶載體的還是不帶載體的那一條上。' },
    { id: 'c_kd', name: '打下來對打亂順序的對照', note: '健康捐贈者的細胞，兩種載體各裝一批。' },
    { id: 'c_anti', name: '對照不相關抗原的腫瘤細胞', note: '確認擴增是認得抗原才發生的。' }
  ],

  runs: [
    /* ── 是哪些細胞 ── */
    { sample: 's_blood', assay: 'a_tcr', arm: 'c_time',
      shows: '把 T 細胞受體深度定序，按時間點排開：輸注前和輸注後一個月都是多純系的，各種受體都有，而且兩個時間點長得很像。第二次輸注後大約兩個月，有一個受體家族的使用率偏到五成以上。再往下看——高峰時帶受體的那群細胞裡，有九成四屬於同一個純系，而這個純系在輸注當時和輸注後一個月都測不到。那個純系在血液裡大約擴增了二十九代。',
      rules: ['w_poly', 'w_pre'], supports: ['w_one'],
      where: 'Results — 第四段；Figure 2a-2d' },

    { sample: 's_car', assay: 'a_int', arm: 'c_time',
      shows: '換一種完全不同的編號來看同一件事：定出載體插在基因體的哪裡。高峰時有一個純系的豐度特別高，插入點落在一個表觀遺傳酵素基因的第九個內含子裡——而這個純系在更早的時間點都沒有出現。四年多以後，帶這個插入事件的細胞在血液裡的相對豐度是一成四，也就是那個純系後來縮回去了。',
      rules: ['w_poly', 'w_pre'], supports: ['w_one'],
      where: 'Results — 第五段；Figure 3a' },

    { sample: 's_cohort', assay: 'a_int', arm: 'c_cohort',
      shows: '問這件事常不常見：同一個中心四十多位接受這種治療的病人，都用同一種插入位點分析看過，沒有見過這麼大程度的單一純系壓倒。在這兩種白血病裡，細胞在體內累積通常來自多純系或少數幾個純系一起擴增。',
      rules: ['w_common'], supports: ['w_one'],
      where: 'Results — 第五段' },

    /* ── 為什麼擴增得那麼厲害 ── */
    { sample: 's_car', assay: 'a_rna', arm: 'c_none',
      shows: '看那個被插入的基因的轉錄本：高峰時那群純系細胞裡出現了新的嵌合 RNA，從第九個外顯子接進載體裡然後終止，帶著提早出現的終止密碼，蛋白被截短。',
      rules: [], supports: ['h_both'],
      why: '這一欄把「插進去造成什麼後果」講清楚了，是整個解釋的起點。可是它只講一個等位基因——另一個等位基因的狀況要另外定序，而「插入是不是巧合」要靠別的實驗。',
      where: 'Results — 第七段；Figure 3b' },

    { sample: 's_car', assay: 'a_panel', arm: 'c_allele',
      shows: '把帶受體和不帶受體的細胞都用基因套組定序：兩邊都在那個酵素的催化區找到一個錯義變異。關鍵在它落在哪一條——它落在沒有插入載體的那一條，因為帶載體那一條在同一個位置是野生型的參考序列。另外六十七個基因裡沒有找到其他突變。',
      rules: ['h_one'], supports: ['h_both'],
      where: 'Results — 第八段；Figure 3c' },

    { sample: 's_plasmid', assay: 'a_mod', arm: 'c_wtvar',
      shows: '把野生型和那個變異型分別做成質體轉染進細胞，再量基因體上每一種修飾鹼基的比例：點墨點和液相層析串聯質譜都顯示，那個變異讓這個酵素的逐步氧化反應比野生型差，後面兩種稀有修飾的量都降低。三次獨立實驗，用雙尾配對檢定。',
      rules: ['h_one'], supports: ['h_both'],
      where: 'Results — 第九段；Figure 3d' },

    { sample: 's_car', assay: 'a_mod', arm: 'c_carnot',
      shows: '回到病人的細胞：帶受體的那一群，那個修飾的總量比同一管血裡不帶受體的低。這和「野生型那一條被載體插斷」說得通——因為另一條上的變異型酵素還做得出這個修飾。',
      rules: ['h_rand'], supports: ['h_both'],
      where: 'Results — 第十段；Figure 4a' },

    { sample: 's_follow', assay: 'a_chart', arm: 'c_time',
      shows: '把四年多的追蹤排在一起：那個純系從九成四縮到一成四，沒有插入致癌的跡象；血液裡各種免疫細胞的比例正常，沒有淋巴增生異常；骨髓和循環裡都沒有疾病。報告時完全緩解已經維持五年以上。不過論文把保留寫在同一段——因為這個基因是腫瘤抑制基因，他們還在持續小心追蹤。',
      rules: ['h_onco', 'u_safe'], supports: ['h_both', 'u_kd'],
      where: 'Results — 第三、五段' },

    /* ── 能不能拿來改良治療 ── */
    { sample: 's_donor', assay: 'a_flow', arm: 'c_kd',
      shows: '把那個壞掉的零件在健康捐贈者的細胞上重做一次：用短髮夾 RNA 把這個酵素打下來，和打亂順序的對照比。結果重現了病人身上看到的分化狀態改變——不只在帶受體的細胞，在總的和另一類 T 細胞上也一樣。十二個樣本，四次獨立實驗合併。病人高峰時有六成五的細胞是中央記憶型，而另外幾位有反應的病人高峰時以效應記憶型和效應型為主。',
      rules: ['u_nope'], supports: ['u_kd'],
      where: 'Results — 第十二段；Figure 4d-4f' },

    { sample: 's_donor', assay: 'a_restim', arm: 'c_anti',
      shows: '測功能：一輪一輪用表現標的抗原的腫瘤細胞刺激。打下來的細胞能持續依抗原擴增，沒打下來的則停止生長，而且存活率沒有受影響。用不相關抗原的腫瘤細胞當對照，確認擴增真的是認得抗原才發生的。八個樣本，三次獨立實驗。',
      rules: ['u_nope'], supports: ['u_kd'],
      where: 'Results — 最後一段；Figure 4g' },

    { sample: 's_donor', assay: 'a_flow', arm: 'c_anti',
      shows: '細胞激素的方向不是一致變好：把這個酵素打下來之後，用一般的活化方式刺激，兩類 T 細胞做出的干擾素和一種發炎因子都變少了。可是用認得抗原的方式刺激，另一類 T 細胞急性做出的那個發炎因子和另一個生長因子反而增加。反覆刺激之後，整批細胞的干擾素也下降，而打下來的細胞在多輪之後維持了其他好幾種細胞激素。方向要看是哪一種細胞、哪一種刺激。',
      rules: ['u_more'], supports: ['u_kd'],
      where: 'Results — 最後一段' },

    { sample: 's_car', assay: 'a_flow', arm: 'c_carnot',
      shows: '病人自己的細胞也看到同一件事：兩個等位基因都壞掉的那群帶受體細胞被活化時，做出干擾素和一個脫顆粒標記的能力都比較差，和「分化得比較淺」的狀態一致。',
      rules: ['u_more'], supports: ['u_kd'],
      where: 'Results — 第十一段；Figure 4c' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_car', assay: 'a_atac', arm: 'c_carnot',
      shows: '掃染色質的開放位點，帶受體對不帶受體：整體的差異不大。不過開得比較開的那些基因富集在細胞週期和受體訊號的路徑上；而關掉或變弱的位點裡，有好幾個是調控效應分化或耗竭的基因。',
      rules: [], supports: ['h_both', 'u_kd'],
      why: '這一欄說明那個酵素壞掉之後細胞的狀態確實被改寫了，可是「整體差異不大」這句話讓它分不開你手上任何一組講法。要分開，得用修飾鹼基的量、等位基因的定序，或在健康細胞上重做一次。',
      where: 'Results — 第十、十一段；Figure 4b' },

    { sample: 's_resp', assay: 'a_int', arm: 'c_cohort',
      shows: '另外六位有反應的病人裡，兩位的緩解維持了六年以上，而他們沒有這個插入事件。',
      rules: [], supports: [],
      why: '這一欄很重要，可是方向是反的——它說明不需要這個插入也能長期緩解。它分不開你手上任何一組講法，不過寫結論的時候不該忘記。',
      where: 'Results — 第十二段' },

    { sample: 's_blood', assay: 'a_tcr', arm: 'c_none',
      shows: '這管血的 T 細胞受體定得出來，有很多種受體。',
      rules: [], supports: [],
      why: '沒有按時間點排開，你看不出哪一個純系是後來才冒出來的。第三欄要填「依時間點分開」。' },

    { sample: 's_car', assay: 'a_panel', arm: 'c_none',
      shows: '定得出那個錯義變異。',
      rules: [], supports: [],
      why: '不分辨它落在哪一條等位基因上，這個變異什麼都不能說明——落在帶載體那條就只是同一條壞兩次。第三欄要填「分辨落在哪一個等位基因」。' },

    { sample: 's_plasmid', assay: 'a_restim', arm: 'c_anti',
      shows: '質體不是會長的 T 細胞，做不了反覆刺激測定。',
      rules: [], supports: [],
      why: '質體的用處是單獨測那個變異的酵素活性。功能要在 T 細胞上測。' },

    { sample: 's_nocar', assay: 'a_int', arm: 'c_carnot',
      shows: '不帶受體的細胞沒有載體，插入位點分析抓不到任何東西。',
      rules: [], supports: [],
      why: '這一群的用處是當對照——量修飾鹼基和細胞激素的時候，它是最乾淨的比較基準。' },

    { sample: 's_target', assay: 'a_tcr', arm: 'c_none',
      shows: '這些是腫瘤細胞，不是 T 細胞，定不出 T 細胞受體。',
      rules: [], supports: [],
      why: '這些細胞的用處是當刺激源，一輪一輪去測功能撐不撐得住。' },

    { sample: 's_donor', assay: 'a_panel', arm: 'c_kd',
      shows: '健康捐贈者的細胞定序正常，那個酵素是野生型。',
      rules: [], supports: [],
      why: '這是預期中的。這些細胞的用處是把那個零件故意弄壞，看會不會重現。' }
  ],

  items: [
    { id: 'swatch', name: '一本翻舊了的布樣簿', at: [-5.6, -6.0], is: 'cloth',
      art: { kind: 'rows', title: '背面的編號', rows: [['哪一台機', '追得到'], ['哪一批', '追得到'], ['沒蓋編號的', '追不到'] ] },
      look: '一本厚布樣簿，每一塊布的背面都蓋著墨色編號。時碧雲把一塊特別細密的翻過來給你看：「編號在這裡。沒有這個，你只知道布好，不知道好在哪裡。」',
      opens: { samples: ['s_blood', 's_car'], assays: ['a_tcr', 'a_int'], arms: ['c_time'] } },

    { id: 'ledger2', name: '五十年的進貨帳', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'forest', rows: [['這一位', 0.94, 0.88, 0.98], ['另外四十多位', 0.06, 0.01, 0.14], ['一般情形', 0.08, 0.02, 0.17] ] },
      look: '一疊按年份排好的帳本。時碧雲說她一卷布好不好，要跟幾十年、幾百卷比：「只有一卷，你說不出那是運氣還是手藝。」',
      opens: { samples: ['s_cohort', 's_resp'], arms: ['c_cohort'] } },

    { id: 'loom', name: '那台壞了零件的織機', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'bracket', cap: '兩個地方都鬆了', fine: '只鬆一個，織出來還是普通的布' },
      look: '一台拆開的織機，兩個相鄰的機件都有磨損。時碧雲指著其中一個：「我後來才弄懂——只鬆這一個沒事。要兩個都鬆，那種織法才出來。」',
      opens: { samples: ['s_nocar', 's_plasmid'], assays: ['a_rna', 'a_panel', 'a_mod'], arms: ['c_carnot', 'c_wtvar', 'c_allele'] } },

    { id: 'repeat', name: '故意弄壞的另外幾台', at: [-6.8, 1.0], is: 'paper',
      art: { kind: 'funnel',
             steps: [['看到一卷好布', 1], ['追到編號', 0.7], ['在別台重做', 0.35], ['又織出來了', 0.3]],
             mid: [['只有一卷', '是故事'], ['重做出來', '是證據']], hidden: false },
      look: '一張手寫的實驗表，記著在哪幾台上照樣弄鬆了同一個零件，織出什麼。時碧雲說：「一卷好布是故事。在別台重做出來，才是證據。」',
      opens: { samples: ['s_donor', 's_target'], assays: ['a_restim'], arms: ['c_kd', 'c_anti'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '那個純系後來縮回去', pts: [[0, 0], [2, 0.94], [12, 0.42], [50, 0.14]], open: false, xlab: '輸注後幾個月' },
      look: '螢幕上停著一條先衝高、後來慢慢降下來的曲線。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_follow'], assays: ['a_atac', 'a_flow', 'a_chart'] } }
  ],

  cast: [
    { id: 'client', name: '時碧雲', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '那一卷特別好的布，我追得回它是哪一台機。三件事我想確定：好布是哪一台織的、那台機怎麼了、還有這招能不能拿來用。',
        mid: '你查。別跟我說「那年運氣好」——編號就在布背面，追就是了。',
        done: '一台機，兩個地方都鬆了。而且你在別台重做出來了——這才叫話說完。'
      },
      asks: [
        { id: 'q_stamp', cost: 0, q: '為什麼每一卷都要蓋編號？',
          a: '因為好布和壞布都要追得回去。追不回去，你學不到東西，也防不了下一次。' },
        { id: 'q_many', cost: 0, q: '一卷好布不夠嗎？',
          a: '不夠。要跟幾百卷比才知道是不是特別。只有一卷，你說不出那是運氣還是手藝。' },
        { id: 'q_keep', cost: 1, q: '那您後來把那個壞零件留著嗎？', needs: 'loom',
          a: '沒有。壞零件是壞零件——這次織出好布，下次說不定把整台機吃掉。我是照它的樣子另外做了一個，可以裝也可以拆。' }
      ] },

    { id: 'mentor', name: '常昱寧', role: '細胞治療與基因體分析研究員', at: [2.6, -4.0], body: 'scientist-man',
      says: {
        open: '三件事：把白血病清掉的是哪些細胞、那個細胞為什麼擴增得那麼厲害、還有這能不能拿來改良治療。',
        mid: '第二題有一個陷阱：那個變異落在哪一條等位基因上，決定了整個故事。',
        done: '這三行站得住。而且第三行你沒有寫成「已經證明安全」。'
      },
      asks: [
        { id: 'q_two', cost: 1, q: '怎麼追一群細胞是從哪裡來的？',
          a: '兩種編號都用。T 細胞受體的重組序列是細胞本來就有的，載體的插入位點是改造加上去的。兩種方法得到同一個答案，才叫站得住。',
          opens: { samples: ['s_car'], assays: ['a_tcr', 'a_int'], arms: ['c_time'] } },
        { id: 'q_allele', cost: 1, q: '為什麼要分辨變異落在哪一條？',
          a: '這是整題的關鍵。落在帶載體那一條，就只是同一條壞兩次，另一條還好的；落在另一條，兩個等位基因才都壞了。答案完全不同。',
          opens: { assays: ['a_panel'], arms: ['c_allele'] } },
        { id: 'q_func', cost: 1, q: '定序看到一個變異，怎麼知道它真的讓酵素變差？',
          a: '把野生型和變異型分別做成質體轉染進細胞，量基因體上每一種修飾鹼基的比例。看得到活性下降，才說得出「功能受損」。',
          opens: { samples: ['s_plasmid'], assays: ['a_mod'], arms: ['c_wtvar'] } },
        { id: 'q_redo', cost: 1, q: '一位病人的觀察要怎麼變成證據？',
          a: '在健康捐贈者的細胞上把同一個基因打下來，看會不會重現；再用反覆刺激去測功能撐不撐得住。這一步把故事變成證據。',
          opens: { samples: ['s_donor', 's_target'], assays: ['a_restim'], arms: ['c_kd'] } },
        { id: 'q_safe', cost: 1, q: '這樣改安全嗎？',
          a: '不能說已經證明安全。那個基因是腫瘤抑制基因，而這是一位病人——論文自己寫了還在持續小心追蹤。這一點要寫進結論。',
          opens: { samples: ['s_follow'], assays: ['a_chart'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '涂語嫣', role: '定序核心技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管細胞自己站著，什麼都說不出來。' },
        { id: 'q_nocar', cost: 1, q: '最好的對照是什麼？',
          a: '同一管血裡沒有被改造到的那一群。同一個人、同一個時間點、同一次處理，差別只有那個載體。',
          opens: { samples: ['s_nocar'], arms: ['c_carnot'] } },
        { id: 'q_fusion', cost: 1, q: '載體插進去以後，轉錄本會變成什麼樣？',
          a: '量聚腺苷酸的 RNA。常見的是從插入點前面的外顯子接進載體，然後在載體裡提早終止，蛋白被截短。',
          opens: { assays: ['a_rna'] } },
        { id: 'q_anti', cost: 1, q: '反覆刺激為什麼要陰性對照？',
          a: '不然你分不出細胞是認得抗原才長，還是自己亂長。用一株表現不相關抗原的腫瘤細胞跑同一輪。',
          opens: { samples: ['s_target'], arms: ['c_anti'] } }
      ] }
  ],

  board: {
    title: '給時碧雲的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'who', family: 'who', label: '把白血病清掉的是哪些細胞',
        options: [
          { id: 'A', text: '主要是一個細胞的後代：高峰時九成四屬於同一個純系，而它在輸注當時和一個月後都測不到' },
          { id: 'B', text: '是輸進去那一整群細胞一起作用的' },
          { id: 'C', text: '那個純系在輸注之前就已經是主要的族群' },
          { id: 'D', text: '這種單一純系壓倒性擴增在這類病人裡很常見' }
        ] },
      { id: 'how', family: 'how', label: '那個細胞為什麼擴增得那麼厲害',
        options: [
          { id: 'A', text: '兩個等位基因都壞了：載體插斷一條，另一條帶一個讓酵素活性變差的錯義變異' },
          { id: 'B', text: '插入的位置只是巧合，和擴增無關' },
          { id: 'C', text: '只要一個等位基因壞掉就夠了' },
          { id: 'D', text: '那是插入造成的癌化，細胞已經失控增生' }
        ] },
      { id: 'use', family: 'use', label: '這能不能拿來改良治療',
        options: [
          { id: 'A', text: '可以試：在健康細胞上打下來重現了病人的表型、反覆刺激也撐得住；但這是腫瘤抑制基因、一位病人，還在追蹤' },
          { id: 'B', text: '一位病人的巧合，沒有任何實驗支持' },
          { id: 'C', text: '已經證明這樣改是安全的' },
          { id: 'D', text: '打下來讓每一種細胞激素的產生都增加' }
        ] }
    ],
    reply: {
      who: '一台機，而且追得到。編號不蓋，這一整件事就只剩「那年運氣好」。',
      how: '兩個地方都鬆了。只鬆一個，織出來還是普通的布——這我試過。',
      use: '照它的樣子另外做一個，可以裝也可以拆。可是壞零件我不留——你也沒說可以留。'
    }
  },

  paper: {
    authors: 'Fraietta JA, Nobles CL, Sammons MA, et al.',
    title: 'Disruption of TET2 promotes the therapeutic efficacy of CD19-targeted T cells',
    journal: 'Nature', year: 2018, vol: '558', pages: '307-312', pmid: '29849141',
    note: '這一關的每一個數字都出自這篇論文。時碧雲與布行是為教學寫的。'
  }
};
