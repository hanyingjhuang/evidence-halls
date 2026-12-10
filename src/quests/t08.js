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
  budget: { credits: 114, label: '定序與細胞實驗額度', topup: 17 },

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
    u_more:   { family: 'use', text: '打下來讓每一種細胞激素的產生都增加' },

    p_yes:    { family: 'repeat',  text: '重要，而且經得起把那位病人拿掉。另外三十九位病人的插入位點定序顯示，同一個基因在排除那位病人的純系之後仍然被篩選出來（勝算比二點七八，p 等於零點零一一五）；而被打到的基因集中在細胞訊號傳遞和染色質修飾這兩條路上' },
    p_only:   { family: 'repeat',  text: '只有那一位病人身上有意義，別人身上找不到同一個基因' },
    p_car:    { family: 'repeat',  text: '插入位置重要，是因為它決定受體表現得多少' },
    p_onco:   { family: 'repeat',  text: '插入位置重要，是因為它打到了致癌基因，細胞因此失控長起來' },
    p_random: { family: 'repeat',  text: '插入位置和結果完全無關，那只是病毒插進去的隨機落點' },

    q_subset: { family: 'predict', text: '看得出來，可是看的不是常規的那些東西。年齡、治療史、腫瘤負荷、p53 狀態、標的抗原密度、細胞劑量、端粒長度，全部不預測；預測得到的是採血當時 CD8 細胞裡一個早期記憶亞群的比例（界值兩成八點六，陽性預測值七成三、陰性預測值九成三），而且在另一組獨立的病人身上驗證過' },
    q_none:   { family: 'predict', text: '看不出來，只能等打進去之後看細胞擴增多少' },
    q_dose:   { family: 'predict', text: '看得出來，看細胞劑量打得多不多' },
    q_target: { family: 'predict', text: '看得出來，看腫瘤上標的抗原的密度' },
    q_telo:   { family: 'predict', text: '看得出來，看細胞的端粒長度' }
  },
  families: {
    who: { truth: 'w_one',  ask: '把白血病清掉的，是哪些細胞？' },
    how: { truth: 'h_both', ask: '那個細胞為什麼能擴增得那麼厲害？' },
    use: { truth: 'u_kd',   ask: '這能不能拿來改良治療？' },
    repeat:  { truth: 'p_yes',    ask: '那位病人的插入位置，在別的病人身上也重要嗎？' },
    predict: { truth: 'q_subset', ask: '在打進去之前，看得出哪一位病人會有反應嗎？' }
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
    { id: 's_int40', name: '四十位病人的插入位點資料庫', what: 'cells', cost: 4,
      note: '輸注前的製品和輸注後第二十八天的血，一百八十四份檢體、十四萬多個獨立位點。' },
    { id: 's_pre41', name: '四十一位病人採血當時還沒改造的 T 細胞', what: 'cells', cost: 4,
      note: '在送進製程之前先留下來的那一份。' },
    { id: 's_prod41', name: '那四十一位病人的輸注製品', what: 'cells', cost: 4,
      note: '依臨床反應分成完全反應、轉型後復發的部分反應、部分反應、無反應四組。' },
    { id: 's_mouse', name: '帶白血病的小鼠', what: 'cells', cost: 3,
      note: '每一隻都植入同一株白血病細胞，再打進不同病人的製品。' },
    { id: 's_cll14', name: '最早十四位病人的臨床紀錄', what: 'records', cost: 2,
      note: '同一個中心的第一輪試驗，中位追蹤十九個月。' },
    { id: 's_cll14c', name: '那十四位病人的製品與腫瘤細胞', what: 'cells', cost: 3,
      note: '製品做了功能測試，腫瘤細胞也拿去試過好不好殺。' },
    { id: 's_ten', name: '兩位十年前治療、至今仍緩解的病人', what: 'cells', cost: 3,
      note: '二〇一〇年輸注，從第一個月到第九、第十年都留了檢體。' },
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
    { id: 'a_tx', name: '轉錄體與路徑富集分析', needs: ['cells'], cost: 4,
      note: '整個表現圖譜，再問哪幾條路被打開或關掉。', blank: '這個方法要細胞檢體。' },
    { id: 'a_telo', name: '端粒長度與端粒酶活性', needs: ['cells'], cost: 3,
      note: '細胞分裂過幾次的間接指標，兩種方法互相對照。', blank: '這個方法要細胞檢體。' },
    { id: 'a_car', name: '受體表面表現量', needs: ['cells'], cost: 2,
      note: '每個細胞表面掛了多少受體，算螢光強度。', blank: '這個方法要細胞檢體。' },
    { id: 'a_dep', name: '去除特定亞群後的功效測定', needs: ['cells'], cost: 4,
      note: '把一群細胞挑掉，再看剩下的還有沒有用。', blank: '這個方法要細胞檢體。' },
    { id: 'a_lysis', name: '體外殺傷敏感性測定', needs: ['cells'], cost: 3,
      note: '腫瘤細胞本身好不好殺。', blank: '這個方法要細胞檢體。' },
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
    { id: 'c_anti', name: '對照不相關抗原的腫瘤細胞', note: '確認擴增是認得抗原才發生的。' },
    { id: 'c_drop', name: '把那位病人拿掉再算一次', note: '排除那個特別的純系之後，同一個基因還會不會被選出來。' },
    { id: 'c_resp', name: '依臨床反應分組', note: '有反應的和沒反應的分開算。' },
    { id: 'c_years', name: '依年數分開', note: '第一個月、第一年、第三年、第七年、第九年。' }
  ],

  runs: [
    /* ── 是哪些細胞 ── */
    { sample: 's_blood', assay: 'a_tcr', arm: 'c_time',
      shows: '把 T 細胞受體深度定序，按時間點排開：輸注前和輸注後一個月都是多純系的，各種受體都有，而且兩個時間點長得很像。第二次輸注後大約兩個月，有一個受體家族的使用率偏到五成以上。再往下看——高峰時帶受體的那群細胞裡，有九成四屬於同一個純系，而這個純系在輸注當時和輸注後一個月都測不到。那個純系在血液裡大約擴增了二十九代。',
      rules: ['w_poly', 'w_pre'], supports: ['w_one'],
      src: 'A', where: 'Results — 第四段；Figure 2a-2d' },

    { sample: 's_car', assay: 'a_int', arm: 'c_time',
      shows: '換一種完全不同的編號來看同一件事：定出載體插在基因體的哪裡。高峰時有一個純系的豐度特別高，插入點落在一個表觀遺傳酵素基因的第九個內含子裡——而這個純系在更早的時間點都沒有出現。四年多以後，帶這個插入事件的細胞在血液裡的相對豐度是一成四，也就是那個純系後來縮回去了。',
      rules: ['w_poly', 'w_pre'], supports: ['w_one'],
      src: 'A', where: 'Results — 第五段；Figure 3a' },

    { sample: 's_cohort', assay: 'a_int', arm: 'c_cohort',
      shows: '問這件事常不常見：同一個中心四十多位接受這種治療的病人，都用同一種插入位點分析看過，沒有見過這麼大程度的單一純系壓倒。在這兩種白血病裡，細胞在體內累積通常來自多純系或少數幾個純系一起擴增。',
      rules: ['w_common'], supports: ['w_one'],
      src: 'A', where: 'Results — 第五段' },

    /* ── 為什麼擴增得那麼厲害 ── */
    { sample: 's_car', assay: 'a_rna', arm: 'c_none',
      shows: '看那個被插入的基因的轉錄本：高峰時那群純系細胞裡出現了新的嵌合 RNA，從第九個外顯子接進載體裡然後終止，帶著提早出現的終止密碼，蛋白被截短。',
      rules: [], supports: ['h_both'],
      why: '這一欄把「插進去造成什麼後果」講清楚了，是整個解釋的起點。可是它只講一個等位基因——另一個等位基因的狀況要另外定序，而「插入是不是巧合」要靠別的實驗。',
      src: 'A', where: 'Results — 第七段；Figure 3b' },

    { sample: 's_car', assay: 'a_panel', arm: 'c_allele',
      shows: '把帶受體和不帶受體的細胞都用基因套組定序：兩邊都在那個酵素的催化區找到一個錯義變異。關鍵在它落在哪一條——它落在沒有插入載體的那一條，因為帶載體那一條在同一個位置是野生型的參考序列。另外六十七個基因裡沒有找到其他突變。',
      rules: ['h_one'], supports: ['h_both'],
      src: 'A', where: 'Results — 第八段；Figure 3c' },

    { sample: 's_plasmid', assay: 'a_mod', arm: 'c_wtvar',
      shows: '把野生型和那個變異型分別做成質體轉染進細胞，再量基因體上每一種修飾鹼基的比例：點墨點和液相層析串聯質譜都顯示，那個變異讓這個酵素的逐步氧化反應比野生型差，後面兩種稀有修飾的量都降低。三次獨立實驗，用雙尾配對檢定。',
      rules: ['h_one'], supports: ['h_both'],
      src: 'A', where: 'Results — 第九段；Figure 3d' },

    { sample: 's_car', assay: 'a_mod', arm: 'c_carnot',
      shows: '回到病人的細胞：帶受體的那一群，那個修飾的總量比同一管血裡不帶受體的低。這和「野生型那一條被載體插斷」說得通——因為另一條上的變異型酵素還做得出這個修飾。',
      rules: ['h_rand'], supports: ['h_both'],
      src: 'A', where: 'Results — 第十段；Figure 4a' },

    { sample: 's_follow', assay: 'a_chart', arm: 'c_time',
      shows: '把四年多的追蹤排在一起：那個純系從九成四縮到一成四，沒有插入致癌的跡象；血液裡各種免疫細胞的比例正常，沒有淋巴增生異常；骨髓和循環裡都沒有疾病。報告時完全緩解已經維持五年以上。不過論文把保留寫在同一段——因為這個基因是腫瘤抑制基因，他們還在持續小心追蹤。',
      rules: ['h_onco', 'u_safe'], supports: ['h_both', 'u_kd'],
      src: 'A', where: 'Results — 第三、五段' },

    /* ── 能不能拿來改良治療 ── */
    { sample: 's_donor', assay: 'a_flow', arm: 'c_kd',
      shows: '把那個壞掉的零件在健康捐贈者的細胞上重做一次：用短髮夾 RNA 把這個酵素打下來，和打亂順序的對照比。結果重現了病人身上看到的分化狀態改變——不只在帶受體的細胞，在總的和另一類 T 細胞上也一樣。十二個樣本，四次獨立實驗合併。病人高峰時有六成五的細胞是中央記憶型，而另外幾位有反應的病人高峰時以效應記憶型和效應型為主。',
      rules: ['u_nope'], supports: ['u_kd'],
      src: 'A', where: 'Results — 第十二段；Figure 4d-4f' },

    { sample: 's_donor', assay: 'a_restim', arm: 'c_anti',
      shows: '測功能：一輪一輪用表現標的抗原的腫瘤細胞刺激。打下來的細胞能持續依抗原擴增，沒打下來的則停止生長，而且存活率沒有受影響。用不相關抗原的腫瘤細胞當對照，確認擴增真的是認得抗原才發生的。八個樣本，三次獨立實驗。',
      rules: ['u_nope'], supports: ['u_kd'],
      src: 'A', where: 'Results — 最後一段；Figure 4g' },

    { sample: 's_donor', assay: 'a_flow', arm: 'c_anti',
      shows: '細胞激素的方向不是一致變好：把這個酵素打下來之後，用一般的活化方式刺激，兩類 T 細胞做出的干擾素和一種發炎因子都變少了。可是用認得抗原的方式刺激，另一類 T 細胞急性做出的那個發炎因子和另一個生長因子反而增加。反覆刺激之後，整批細胞的干擾素也下降，而打下來的細胞在多輪之後維持了其他好幾種細胞激素。方向要看是哪一種細胞、哪一種刺激。',
      rules: ['u_more'], supports: ['u_kd'],
      src: 'A', where: 'Results — 最後一段' },

    { sample: 's_car', assay: 'a_flow', arm: 'c_carnot',
      shows: '病人自己的細胞也看到同一件事：兩個等位基因都壞掉的那群帶受體細胞被活化時，做出干擾素和一個脫顆粒標記的能力都比較差，和「分化得比較淺」的狀態一致。',
      rules: ['u_more'], supports: ['u_kd'],
      src: 'A', where: 'Results — 第十一段；Figure 4c' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_car', assay: 'a_atac', arm: 'c_carnot',
      shows: '掃染色質的開放位點，帶受體對不帶受體：整體的差異不大。不過開得比較開的那些基因富集在細胞週期和受體訊號的路徑上；而關掉或變弱的位點裡，有好幾個是調控效應分化或耗竭的基因。',
      rules: [], supports: ['h_both', 'u_kd'],
      why: '這一欄說明那個酵素壞掉之後細胞的狀態確實被改寫了，可是「整體差異不大」這句話讓它分不開你手上任何一組講法。要分開，得用修飾鹼基的量、等位基因的定序，或在健康細胞上重做一次。',
      src: 'A', where: 'Results — 第十、十一段；Figure 4b' },

    { sample: 's_resp', assay: 'a_int', arm: 'c_cohort',
      shows: '另外六位有反應的病人裡，兩位的緩解維持了六年以上，而他們沒有這個插入事件。',
      rules: [], supports: [],
      why: '這一欄很重要，可是方向是反的——它說明不需要這個插入也能長期緩解。它分不開你手上任何一組講法，不過寫結論的時候不該忘記。',
      src: 'A', where: 'Results — 第十二段' },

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
      why: '這是預期中的。這些細胞的用處是把那個零件故意弄壞，看會不會重現。' },

    /* ── 別人身上也重要嗎 ── */
    { sample: 's_int40', assay: 'a_int', arm: 'c_drop',
      shows: '這是整個案子最關鍵的一次對照。那位病人的另一個等位基因本來就帶著功能減弱的變異，所以有人可以說他的擴增是一個極罕見的巧合。於是他們把他那個擴增的純系從資料裡整個拿掉，再重跑一次分析——同一個基因還是被選出來，理由是輸注之後獨立插入位點的出現頻率比輸注前的製品高。含那位病人時勝算比二點九七、p 等於零點零零六七；不含他時勝算比二點七八、p 等於零點零一一五。作者的結論寫得很直接：這個基因被選出來是他們這一系列試驗的共同特徵，不是那一位病人特殊基因背景的產物。',
      rules: ['p_only'], supports: ['p_yes'],
      src: 'E', where: 'Results — Therefore, identification of TET2 is a common feature of our CART19 trials and not a function of the unusual genetic background of patient 10' },

    { sample: 's_prod41', assay: 'a_car', arm: 'c_resp',
      shows: '一個很自然的解釋是：插在不同位置會讓受體表現得多或少，而表現得剛好的病人才有反應。他們直接量了輸注前製品表面受體的螢光強度，CD8 細胞上和全部帶受體的細胞上各算一次，依反應分組比較——沒有顯著差異（單因子變異數分析）。而那位特別的病人，他輸注前的細胞表面受體表現量也沒有特別高。轉導後帶受體細胞的比例也測過，同樣沒有差別。所以他們明確地不支持「插入位置透過改變受體表現量決定結果」這個模型。',
      rules: ['p_car'], supports: ['p_yes'],
      src: 'E', where: 'Results — We thus disfavor the model that integration in different chromosomal sites in preinfusion products leads to differential CART19 expression' },

    { sample: 's_int40', assay: 'a_panel', arm: 'c_resp',
      shows: '另一個擔心是：這根本就是插入造成的癌化。他們把被插到的基因拿去比對幾份癌症相關基因清單，確實有顯著的富集。可是關鍵的那一句在後面：沒有任何一群 T 細胞是因為插在「先前已知會在幹細胞基因治療裡造成不良事件」的那幾個基因附近而長起來的。而被打到的基因裡，變化最大的那一批落在磷酸肌醇調節、環腺苷單磷酸、T 細胞受體訊號，以及共價染色質修飾這幾條路上——甲基化酶、去甲基化酶、甲基化 CpG 結合蛋白、好幾個組織蛋白甲基轉移酶和去甲基酶，還有兩個雷帕黴素途徑的蛋白。',
      rules: ['p_onco'], supports: ['p_yes'],
      src: 'E', where: 'Results — There was no outgrowth of T cells harboring integration sites near genes previously identified as involved in adverse events in stem cell gene therapy' },

    { sample: 's_int40', assay: 'a_int', arm: 'c_resp',
      shows: '如果插入位置只是隨機落點，那麼在四十位病人裡，被插到的基因不該重複出現在各自擴增最厲害的那些純系上。他們就測這件事：取所有病人擴增前百分之五的純系，看被插到的基因重複出現的頻率——遠高於隨機期望值。重複出現的例子包括五個不同的基因。而且用定量聚合酶連鎖反應算載體拷貝數，有反應的病人高峰擴增明顯高過沒反應的（p 等於零點零零零四七）。',
      rules: ['p_random'], supports: ['p_yes'],
      src: 'E', where: 'Results — The finding of recurrent expansion of clones with vector integration in specific genes strengthens the idea that insertional mutagenesis can promote clonal expansion' },

    { sample: 's_ten', assay: 'a_int', arm: 'c_years',
      shows: '另外兩位二〇一〇年治療、至今仍緩解的病人提供了第二種角度。他們追蹤插入位點到第九點零年和第七點二年，分別找到七千九百三十和三千四百零六個獨立位點（製品裡分別是三千三百七十八和一千二百一十六個）。第一位從第一點九年起，整個帶受體細胞的組成就穩定下來，一路穩到最後一次追蹤；第二位有幾段穩定期。而且確實有特定的位點一直留著：第一位有三個位點從第一點六到一點九年出現之後穩定了很多年，第二位有一個位點維持超過七年。這種長期的選擇和穩定，不是隨機落點該有的樣子。',
      rules: ['p_random'], supports: ['p_yes'],
      src: 'D', where: 'Results — Clonal stabilization of CAR T cells' },

    /* ── 打進去之前看得出來嗎 ── */
    { sample: 's_pre41', assay: 'a_flow', arm: 'c_resp',
      shows: '這一管是整個領域想要的東西：一個在製造之前就量得到的指標。他們比較採血當時 CD8 細胞裡各個分化亞群的比例，發現一個早期記憶的表型在有反應的病人身上顯著較高。界值取在兩成八點六，能把高功能的十位和低功能的二十八位分開：陽性預測值七成二點七三、陰性預測值九成二點五九。更重要的是兩件事。第一，他們用兩種完全不同的無監督計算方法重做一次——一種完全不預設圈選範圍、用所有標記去找有預後意義的細胞群，另一種把所有可能的標記組合都抽出來比——兩種都獨立找到同一個表型。第二，另一組八位病人的獨立世代拿同一個界值去驗證，把完全反應的那四位分出來了。同樣的方法在 CD4 細胞上找不到任何能分開的分化表型。',
      rules: ['q_none'], supports: ['q_subset'],
      src: 'B', where: 'Results — A cutoff value of 28.6% optimally segregated patients with highly functional or poorly functional CAR T cells' },

    { sample: 's_cll14', assay: 'a_chart', arm: 'c_resp',
      shows: '最早那十四位病人的紀錄裡，常規的指標一個都不管用。反應和年齡、先前治療的次數、收案時的分期、第十七號染色體短臂缺失、免疫球蛋白重鏈可變區突變狀態、以及輸注的細胞劑量，全部沒有統計上的關聯（每一項的 p 值都大於零點零五）。因為所有病人的疾病都很廣泛，腫瘤負荷和反應的關係反而沒辦法判斷。',
      rules: ['q_dose'], supports: ['q_subset'],
      src: 'C', where: 'Results — There was no statistically significant association between response and patient age, number of previous therapies, stage at enrollment' },

    { sample: 's_cll14c', assay: 'a_flow', arm: 'c_resp',
      shows: '另一個很直覺的猜法是看腫瘤上標的抗原有多少。他們量了輸注前腫瘤細胞上那個抗原的平均螢光強度，有反應和沒反應的病人之間沒有差別——標的密度不預測反應。',
      rules: ['q_target'], supports: ['q_subset'],
      src: 'C', where: 'Results — there was no difference in CD19 mean fluorescence intensity between responders and nonresponders, suggesting that target density did not predict response' },

    { sample: 's_prod41', assay: 'a_telo', arm: 'c_resp',
      shows: '端粒長度是細胞分裂過幾次的指標，看起來很適合當「這批細胞還剩多少擴增潛力」的量尺。他們回頭測了輸注前製品的端粒長度：完全反應、轉型後復發的部分反應、部分反應、無反應，四組之間沒有顯著差異；用南方墨點法測出來的結果和定量聚合酶連鎖反應一致。經由受體或內生受體刺激之後的端粒酶活性，對預測細胞在體內的複製能力同樣沒有幫助。這裡有一個真正的分歧，而論文自己把它寫出來：他們的結果和另一項腫瘤浸潤淋巴球的評估一致，卻和另一個試驗相反——那個試驗發現腫瘤浸潤淋巴球的端粒長度可以預測有臨床意義的腫瘤縮小。他們認為差異來自各研究之間轉移細胞的異質性，以及在混合細胞族群裡測端粒長度本身的困難。',
      rules: ['q_telo'], supports: ['q_subset'],
      src: 'B', where: 'Results — but were in contrast to results from a different trial in which telomere length in tumor-infiltrating lymphocytes was found to be a predictor' },

    { sample: 's_mouse', assay: 'a_dep', arm: 'c_resp',
      shows: '要確定差別真的在製品本身、而不在病人的疾病，他們把臨床做好的製品打進帶同一株白血病的小鼠。完全反應病人的製品顯著減緩腫瘤進展、減少體重流失、在體內大幅擴增、並顯著延長存活；無反應病人的製品做不到。然後是更進一步的一步：把完全反應病人的製品先去掉那一個早期記憶亞群再打進完全長滿白血病的小鼠，和整批未處理的製品相比——去掉之後效果就沒了。所以那一群細胞不只是標記，它就是負責控制腫瘤的那一群。',
      rules: ['q_none'], supports: ['q_subset'],
      src: 'B', where: 'Fig. 1f-i；Fig. 4f-h — transfer of retrospective CR CAR T cell infusion products with (bulk) or without CD8+CD27+PD-1- lymphocytes' },

    /* ── 支持答案，但分不開對手 ── */
    { sample: 's_ten', assay: 'a_flow', arm: 'c_years',
      shows: '那兩位病人提供了目前最長的安全與功能追蹤。十年和九年之後，帶受體的細胞還驗得到，分別佔所有 T 細胞的百分之零點八和百分之零點一；定量聚合酶連鎖反應在每一個時間點都確認得到。CD19 陽性的 B 細胞和白血病細胞從第三年之後就一直驗不到或被壓在百分之一以下，而白血病純系從第六個月起就再也沒出現過。留下來的細胞沒有耗竭：帶高量增殖標記的 CD4 細胞從第一位病人第一點八個月的一成五點九，升到第九點三年的九成七；第二位從第二點四個月的百分之零點二升到第七點二年的八成七點二。而那個增殖的樣子只出現在帶受體的細胞上，同一個人不帶受體的 CD4 細胞沒有——所以推著它們增殖的，很可能是受體一直在接收抗原訊號。',
      rules: [], supports: ['u_kd'],
      src: 'D', where: 'Results — CLL remissions and CAR T cell persistence；CyTOF reveals CD8+, γδ and CD4+ CAR T cells' },

    { sample: 's_prod41', assay: 'a_tx', arm: 'c_resp',
      shows: '製品的轉錄體把方向指得很清楚。完全反應那兩組的表現圖譜富集在早期記憶分化，包括兩個關鍵的轉錄因子；部分反應和無反應那兩組則升高了晚期記憶與效應分化、細胞凋亡、缺氧，以及效應細胞賴以產能的有氧糖解。而且這不只是相關：用受體專一刺激之後，部分反應和無反應的細胞真的攝取更多葡萄糖類似物；而用藥物抑制糖解之後，效應分化下降、中央記憶表型的細胞比例上升，而且在用表現標的抗原的腫瘤細胞再次刺激之後有更強的增殖能力。另外，受體專一刺激會讓完全反應那兩組的活化基因平均誘導四十九倍，部分反應和無反應只有十六倍。',
      rules: [], supports: ['u_kd'],
      src: 'B', where: 'Results — Transcriptional profiles of CAR T cellular products reveal T cell-intrinsic quality attributes associated with clinical response' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_ten', assay: 'a_flow', arm: 'c_carnot',
      shows: '那兩位病人身上出現了一群誰也沒預期到的細胞。用四十種抗體的質譜流式分型，在第二位病人身上有一群既不帶 CD4 也不帶 CD8 的帶受體細胞，第二點五個月佔三成三點四、第一點六年佔四成六點五，然後一路降到第七點二年的百分之零點五；第一位病人第一點八個月只有百分之三點二，第一點四年之後就幾乎沒有了。它帶著一整套細胞毒殺標記，而真正把它和長得很像的 CD8 毒殺細胞分開的是一個轉錄因子。再用單細胞轉錄體加表面蛋白定序追下去，確認它們是伽瑪德爾塔型的受體細胞——帶伽瑪德爾塔受體蛋白、不帶常見的阿爾法貝他受體蛋白、表現兩個對應的基因片段，而且偵測不到阿爾法貝他的純系序列。回頭重看一次功能實驗的流式資料，這一群和 CD4、CD8 那兩群一樣，受到標的抗原刺激時都會上調兩個活化標記。',
      rules: [], supports: [],
      why: '一群誰也沒預期到的細胞，而且它在兩位病人身上的消長完全不同——非常值得記住。可是它出現在另外兩位病人身上，回答的也不是這個房間問的任何一題。',
      src: 'D', where: 'Results — CyTOF reveals CD8+, γδ and CD4+ CAR T cells' },

    { sample: 's_cll14', assay: 'a_chart', arm: 'c_time',
      shows: '最早那十四位病人裡，九位出現細胞激素釋放症候群，從輸注後第一天到第十四天（中位第七天），其中四位是第四級。嚴重的那幾位血中 IL-6 的高峰明顯較高（中位二百六十九對三十四 pg/ml，p 等於零點零一四），可溶性 IL-2 受體也較高（一萬零九百六十二對四千一百七十七 pg/ml，p 等於零點零零八），而干擾素 γ 和 IL-2 沒有統計上的差異。五位需要抗細胞激素治療，四位需要加護病房照護。可是沒有任何病人或疾病的特徵——年齡、先前治療、遺傳風險、細胞劑量——預測得到誰會發生。',
      rules: [], supports: [],
      why: '嚴重度和 IL-6 對得上，這對照護很要緊。可是最後那一句正好說明它不是你要的東西：沒有任何事前的特徵預測得到它。它既不回答插入位置，也不回答事前能不能挑病人。',
      src: 'C', where: 'Results — There was no disease or patient-specific characteristics that predicted the development of CRS' },

    { sample: 's_cll14c', assay: 'a_lysis', arm: 'c_resp',
      shows: '兩個最自然的解釋都被排除了。第一，沒反應那六位病人的腫瘤細胞在體外並不比較難殺。第二，十二位病人的製品都拿去做過功能測試，全部對表現標的抗原的靶細胞有殺傷活性、也產生大量多數種類的細胞激素——製品沒有做壞。真正的差別在體內：沒反應的病人六位全部在一到九個月內惡化，而他們的細胞擴增都很有限，中位四百二十個拷貝、約佔 CD3 細胞的百分之零點二。',
      rules: [], supports: [],
      why: '這一張排除了兩個很自然的解釋，把問題推回到細胞在體內長不長得起來——很有價值。可是它自己不指出任何一個可以在輸注前量到的指標，所以它分不開「看不出來」和「看得出來，看那個亞群」。',
      src: 'C', where: 'Results — CLL cells from these patients were not resistant to lysis in vitro' },

    { sample: 's_int40', assay: 'a_int', arm: 'c_none',
      shows: '四十位病人的插入位點有很強的全域偏好：八成一點五落在有註解的轉錄單位裡，而且偏好靠近去氧核糖核酸酶敏感位置、CpG 島、以及基因密度高的區域。兩個染色質結合蛋白和插入正相關，一個組織蛋白變體負相關；活性相關的表觀遺傳標記正相關，異染色質的標記負相關。',
      rules: [], supports: [],
      why: '病毒載體插在哪裡確實有很強的偏好，可是這些偏好在有反應和沒反應的病人身上都一樣。要讓插入位置說出和結果有關的話，第三欄得填「依臨床反應分組」，或者填「把那位病人拿掉再算一次」。',
      src: 'E', where: 'Results — Distributions of vector-integration sites relative to mapped features in the human genome' },

    { sample: 's_mouse', assay: 'a_flow', arm: 'c_none',
      shows: '小鼠身上帶受體細胞的高峰數量量得出來。',
      rules: [], supports: [],
      why: '只有一組數字。沒有把有反應和沒反應的病人製品擺在一起比，就說不出製品本身帶著差別——第三欄得填「依臨床反應分組」。' },

    { sample: 's_ten', assay: 'a_panel', arm: 'c_none',
      shows: '那兩位病人各自高豐度插入位點旁邊的基因名字列得很詳細。第一位早期出現四個基因、第一點六到一點九年出現三個並穩定多年、第八點二和第九點零年又出現兩個；第二位前兩年有三個最顯眼、一個維持超過七年，之後又有四個變得突出。而兩位病人之間，這些基因完全不重疊。',
      rules: [], supports: [],
      why: '一長串基因名字，看起來很有內容，可是兩位病人完全不重疊，而且沒有對照。要問「插入位置在別人身上也重要嗎」，得把四十位病人一起算，而且得把那位特別的病人拿掉再算一次。',
      src: 'D', where: 'Results — The nearest genes of the integration sites with more than 10% abundance in at least one time point did not overlap between patients' }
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

    { id: 'allmachines', name: '全廠四十台機的編號總表', at: [2.6, -6.0], is: 'chart',
      art: { kind: 'forest', rows: [['含那一台', 2.97, 1.4, 6.3], ['拿掉那一台', 2.78, 1.3, 6.0], ['不相干的那幾個', 1.0, 0.7, 1.4]] },
      look: '一本厚總表，四十台機、一百八十四次抽樣。時碧雲翻到最後一欄：「我把那台特別的整個劃掉，重算一次——數字還在。這才算話。」',
      opens: { samples: ['s_int40'], assays: ['a_car'], arms: ['c_drop', 'c_resp'] } },

    { id: 'beforeweave', name: '上機前的原絲檢驗單', at: [2.6, -2.6], is: 'card',
      art: { kind: 'bracket', cap: '兩成八點六', fine: '界值' },
      look: '一疊原絲檢驗單，蓋的是「上機前」。時碧雲說她後來學會看這個：「布織壞了再挑就晚了。要看就得在上機之前看，而且得看對那一項。」',
      opens: { samples: ['s_pre41', 's_prod41', 's_mouse'],
               assays: ['a_telo', 'a_tx', 'a_dep'] } },

    { id: 'tenyears', name: '最早那一批布的十年樣', at: [-2.6, -2.6], is: 'cloth',
      art: { kind: 'curve', title: '十年', pts: [[0, 0.3], [1, 0.97], [3, 0.996], [9, 0.997]], open: true, xlab: '年' },
      look: '櫃子最底層壓著兩塊布，是最早那一批留的樣。十年了，顏色沒退。旁邊還有一疊更舊的卷宗，記的是同一批十四個客人。',
      opens: { samples: ['s_ten', 's_cll14', 's_cll14c'],
               assays: ['a_lysis'], arms: ['c_years'] } },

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
      { id: 'repeat', family: 'repeat', label: '插入位置在別人身上也重要嗎',
        options: [
          { id: 'A', text: '重要，而且經得起把那位病人拿掉：另外三十九位的定序顯示同一個基因仍被選出來（勝算比二點七八，p 等於零點零一一五），而被打到的基因集中在細胞訊號傳遞和染色質修飾' },
          { id: 'B', text: '只有那一位病人身上有意義，別人身上找不到同一個基因' },
          { id: 'C', text: '重要，是因為它決定受體表現得多少' },
          { id: 'D', text: '重要，是因為它打到了致癌基因，細胞因此失控長起來' },
          { id: 'E', text: '和結果完全無關，那只是病毒插進去的隨機落點' }
        ] },
      { id: 'predict', family: 'predict', label: '打進去之前看得出哪位會有反應嗎',
        options: [
          { id: 'A', text: '看得出來，可是年齡、治療史、腫瘤負荷、腫瘤抑制蛋白狀態、標的密度、細胞劑量、端粒長度全都不預測；預測得到的是採血當時毒殺型 T 細胞裡一個早期記憶亞群的比例，而且在獨立世代驗證過' },
          { id: 'B', text: '看不出來，只能等打進去之後看細胞擴增多少' },
          { id: 'C', text: '看得出來，看細胞劑量打得多不多' },
          { id: 'D', text: '看得出來，看腫瘤上標的抗原的密度' },
          { id: 'E', text: '看得出來，看細胞的端粒長度' }
        ] },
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
      repeat: '四十台機都算過，而且把那台特別的劃掉再算一次。數字還在，那就不是那年運氣好。',
      predict: '要看就在上機之前看——而且不是看紗有多粗、也不是看機器開多快。看對那一項，才看得出來。',
      who: '一台機，而且追得到。編號不蓋，這一整件事就只剩「那年運氣好」。',
      how: '兩個地方都鬆了。只鬆一個，織出來還是普通的布——這我試過。',
      use: '照它的樣子另外做一個，可以裝也可以拆。可是壞零件我不留——你也沒說可以留。'
    }
  },

  papers: [
    { key: 'A', short: 'Fraietta 2018a', role: '主線：一位病人身上，載體插進一個表觀遺傳酵素的基因，而另一個等位基因本來就帶著功能減弱的變異',
      authors: 'Fraietta JA, Nobles CL, Sammons MA, et al.',
      title: 'Disruption of TET2 promotes the therapeutic efficacy of CD19-targeted T cells',
      journal: 'Nature', year: 2018, vol: '558', pages: '307-312', pmid: '29849141' },
    { key: 'B', short: 'Fraietta 2018b', role: '事前看得出來嗎：四十一位病人，常規指標全不預測，而採血當時一個早期記憶亞群的比例預測得到，並在獨立世代驗證',
      authors: 'Fraietta JA, Lacey SF, Orlando EJ, et al.',
      title: 'Determinants of response and resistance to CD19 chimeric antigen receptor (CAR) T cell therapy of chronic lymphocytic leukemia',
      journal: 'Nat Med', year: 2018, vol: '24', pages: '563-571', pmid: '29713085' },
    { key: 'C', short: 'Porter 2015', role: '同一個中心最早的十四位病人：八位有反應，而製品的功能和腫瘤的好不好殺都不解釋差別',
      authors: 'Porter DL, Hwang WT, Frey NV, et al.',
      title: 'Chimeric antigen receptor T cells persist and induce sustained remissions in relapsed refractory chronic lymphocytic leukemia',
      journal: 'Sci Transl Med', year: 2015, vol: '7', pages: '303ra139', pmid: '26333935' },
    { key: 'D', short: 'Melenhorst 2022', role: '十年之後：兩位二〇一〇年治療的病人仍在緩解，留下來的幾乎全是會增殖的 CD4 細胞，而插入位點兩人完全不重疊',
      authors: 'Melenhorst JJ, Chen GM, Wang M, et al.',
      title: 'Decade-long leukaemia remissions with persistence of CD4+ CAR T cells',
      journal: 'Nature', year: 2022, vol: '602', pages: '503-509', pmid: '35110735' },
    { key: 'E', short: 'Nobles 2020', role: '把那位病人拿掉再算一次：四十位病人的插入位點定序，同一個基因還是被選出來，而且不是插在致癌基因上',
      authors: 'Nobles CL, Sherrill-Mix S, Everett JK, et al.',
      title: 'CD19-targeting CAR T cell immunotherapy outcomes correlate with genomic modification by vector integration',
      journal: 'J Clin Invest', year: 2020, vol: '130', pages: '673-685', pmid: '31845905' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文裡最值得學生看見的是第五篇那一次對照：主線的病人另一個等位基因本來就帶著功能減弱的變異，所以他的擴增完全可以被說成一個極罕見的巧合。於是那個團隊把他那個擴增的純系從四十位病人的資料裡整個拿掉，再重跑一次分析——同一個基因還是被選出來（勝算比從二點九七變成二點七八，p 從零點零零六七變成零點零一一五）。一位病人的幸運意外，就這樣變成一個可以寫下來的結論。第二篇和第三篇之間則藏著另一課：同一個中心、同一個療法，先前那一輪明說「製品沒有任何明顯特徵預測得到反應」，而更深的分析在同一批病人身上找到了一個——在改造之前就量得到的早期記憶亞群比例。學生要學會分辨「找不到」和「不存在」。第二篇還誠實記下一個真正的分歧：他們測不到端粒長度和反應的關聯，而另一個試驗在腫瘤浸潤淋巴球上測到了；他們把差異歸給各研究間轉移細胞的異質性，以及在混合族群裡測端粒的困難。時碧雲與那家布行是為教學而寫。'
};
