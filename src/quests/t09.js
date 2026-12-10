/* T09　兩盤一爐，配錯就不發
   麵包坊的爐子是兩盤一爐，每一盤都得有個搭檔才進得去。師傅說他那陣子麵團發不起來，
   先去查麵粉、查酵母、查水溫，全都正常——問題是店裡多了一批不對的搭檔盤，把對的
   那幾盤都卡住了。他的解法不是換麵粉，是多做一批對的搭檔盤進去搶位子。而那批搭檔
   盤有一件事很有意思：把它們的烤面磨掉，照樣有用。它們的工作是占住不對的那些，
   不是自己烤東西。

   科學依據：Lynn RC 等人，在 CAR T 細胞中過量表現 c-Jun 可誘導抗耗竭能力
   （Nature 2019;576:293-300，PMID 31802004）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。麵包坊與師傅是為教學而寫。

   這一關要教的第一件事是「不是缺，是比例」。耗竭的細胞裡那個主要的活化因子其實
   也變多了——變得更多的是會抑制的那幾個。選項裡有一個寫著「那個活化因子不見了」，
   而墨點上它明明在。

   第二件事是這篇論文最漂亮的設計：怎麼證明一個轉錄因子起作用靠的是「配對」而不是
   「自己活化基因」。答案是一整排突變體——把活化區改掉照樣有用，把配對的那一段
   刪掉就完全沒用。

   第三件事是代價。這篇論文自己報了兩個不好的結果：無腫瘤小鼠裡一種設計引發了加速
   的移植物抗宿主病，而部分實驗裡腫瘤還是靠抗原消失長回來。選項裡有一個寫著「沒有
   任何代價」。 */

export default {
  id: 't09', hall: 4, door: 3,
  title: '兩盤一爐，配錯就不發',
  subtitle: '少的不是材料，是對的搭檔——而那個搭檔不必自己會烤',
  client: {
    name: '范昇田', is: '開麵包坊三十五年的師傅，女兒在做細胞治療的工程設計',
    asks: '那陣子麵團發不起來，麵粉、酵母、水溫我全查過，都正常。後來才發現是店裡多了一批不對的搭檔盤，把對的那幾盤卡住了。我女兒說她們的細胞也有這種事。'
  },
  room: { shell: 'lab', light: 'morning', dress: 'plain' },
  budget: { credits: 108, label: '細胞工程與動物實驗額度', topup: 14 },

  hypotheses: {
    f_imb:  { family: 'what',  text: '不是材料不夠，是搭檔配錯了：耗竭的細胞裡那幾個會抑制的轉錄因子，mRNA 和蛋白量都升高，而且和共同搭檔結合成複合體的量也變多。它們和那個主要的活化因子競爭同一個 DNA 結合位置' },
    f_lack: { family: 'what',  text: '是那個主要的活化因子本身不見了' },
    f_sup:  { family: 'what',  text: '是腫瘤周圍的環境壓住了它們，細胞本身沒有問題' },
    f_cd19: { family: 'what',  text: '那是那個特定受體和它的標的抗原結合不良造成的，不是耗竭' },

    x_dim:  { family: 'fix',   text: '有用，而且靠的是「配對」不是「自己會烤」：把轉錄活化區改掉的版本救回細胞激素的效果和原版一樣（整段刪掉的只部分救回），而把 C 端負責結合 DNA 或負責配對的那幾段刪掉就完全救不回來。多加它之後那幾個抑制因子的總量和結合在染色質上的量都下降，而這個排除效應需要它配得上對' },
    x_no:   { family: 'fix',   text: '沒有用' },
    x_tad:  { family: 'fix',   text: '靠的是它自己活化基因的能力' },
    x_all:  { family: 'fix',   text: '不管細胞有沒有耗竭，加了都一樣有幫助' },

    t_five: { family: 'tumor', text: '能：五種小鼠腫瘤模型都看到抗腫瘤效果變好，包括抗原量很低的白血病和實體腫瘤。腫瘤裡的細胞變多、耗竭標記變少、重新刺激後做出更多細胞激素。代價有兩個：無腫瘤小鼠裡其中一種設計的擴增過強，引發了加速的移植物抗宿主病；而部分實驗裡腫瘤還是靠抗原消失長回來' },
    t_none: { family: 'tumor', text: '動物身上看不到差別' },
    t_free: { family: 'tumor', text: '這樣改沒有任何代價' },
    t_anti: { family: 'tumor', text: '這樣改解決了抗原消失的問題' },

    c_cluster: { family: 'cause',   text: '受體在沒有抗原的情況下自己聚成一團，持續發出訊號。證據是一整串排除：它靜置時就有基底的訊號磷酸化；把訊號區突變掉就不耗竭；把抗原結合位突變掉、完全不認得抗原，照樣耗竭；用螢光融合蛋白直接看，它在細胞膜上聚成一個一個的點，連訊號死的版本也聚。問題落在抗體片段的骨架區——把那一段換到另一個原本不耗竭的受體上，那個受體就開始耗竭' },
    c_antigen: { family: 'cause',   text: '是培養系統裡有抗原、或有交叉反應的分子在刺激它' },
    c_spacer:  { family: 'cause',   text: '是受體那一段間隔區的設計造成的' },
    c_tumor:   { family: 'cause',   text: '是腫瘤周圍的環境造成的，細胞自己不會耗竭' },
    c_bad:     { family: 'cause',   text: '那不是耗竭，是那個受體認抗原的能力本來就比較差' },

    r_rest:    { family: 'reverse', text: '救得回來，而且只要讓受體的訊號暫停一陣子。等細胞已經帶上耗竭的功能、轉錄和表觀遺傳特徵之後再讓它休息四天，抑制受體下降、幹細胞記憶樣的細胞增加、耗竭相關的轉錄本完全回到基礎值，殺傷和細胞激素都回來，在動物身上也重新控制住腫瘤。這挑戰了「耗竭是表觀遺傳上已經固定的狀態」這個看法' },
    r_fixed:   { family: 'reverse', text: '救不回來，耗竭是表觀遺傳上已經固定的狀態' },
    r_pd1:     { family: 'reverse', text: '救得回來，用檢查點抗體阻斷就可以' },
    r_subset:  { family: 'reverse', text: '看起來救回來了，其實是少數還沒耗竭的細胞長出來取代了整群' },
    r_before:  { family: 'reverse', text: '只有在耗竭發生之前把訊號切掉才有用' }
  },
  families: {
    what:  { truth: 'f_imb',  ask: '這些細胞為什麼不行了？' },
    fix:   { truth: 'x_dim',  ask: '多加那個活化因子有用嗎，而且靠什麼起作用？' },
    tumor: { truth: 't_five', ask: '在動物身上能不能看到好處，有什麼代價？' },
    cause:   { truth: 'c_cluster', ask: '這種耗竭最初是從哪裡來的？' },
    reverse: { truth: 'r_rest',    ask: '已經耗竭的細胞還救得回來嗎？' }
  },

  samples: [
    { id: 's_tonic', name: '裝了會持續自我訊號的受體的細胞', what: 'cells', cost: 3,
      note: '健康捐贈者的 T 細胞，裝上這個受體就會在培養皿裡走向耗竭。' },
    { id: 's_ctrl', name: '裝了不會自我訊號的受體的細胞', what: 'cells', cost: 3,
      note: '同一位捐贈者、同一批培養。最乾淨的對照。' },
    { id: 's_dual', name: '兩個受體一起裝的細胞', what: 'cells', cost: 3,
      note: '用雙順反子載體把會自我訊號的那個也裝進去，可以問耗竭是不是受體配對不良造成的。' },
    { id: 's_jun', name: '多裝一份那個活化因子的細胞', what: 'cells', cost: 3,
      note: '把活化因子和受體做在同一個載體上。' },
    { id: 's_mut', name: '一整排活化因子的突變體', what: 'cells', cost: 4,
      note: '改掉磷酸化位點的、刪掉活化區的、刪掉結合 DNA 那段的、刪掉配對那段的，各一種。' },
    { id: 's_ko', name: '把抑制因子各自剔除的細胞', what: 'cells', cost: 4,
      note: '用基因編輯把那幾個抑制的轉錄因子分別打掉。' },
    { id: 's_low', name: '抗原量很低的腫瘤細胞', what: 'cells', cost: 3,
      note: '把抗原打掉再裝回很少的量；另外有野生型和完全不表現的兩株當兩端。' },
    { id: 's_mice', name: '帶腫瘤的小鼠', what: 'cells', cost: 4,
      note: '白血病和實體腫瘤各有模型，可以追蹤發光影像和存活。' },
    { id: 's_free', name: '無腫瘤的小鼠', what: 'cells', cost: 3,
      note: '只輸細胞不種腫瘤，用來問細胞自己會不會擴增過頭。' },
    { id: 's_gd2', name: '另一個標靶、而且會持續自我訊號的受體', what: 'cells', cost: 3,
      note: '抗體片段來自一個研究得很透徹的單株抗體，訊號區和對照那個受體完全一樣。' },
    { id: 's_mut2', name: '一整排受體本身的突變與嵌合版本', what: 'cells', cost: 4,
      note: '訊號死的、認不到抗原的、換掉間隔區的、把骨架區互換的。' },
    { id: 's_same', name: '同一株腫瘤同時裝上兩個標靶', what: 'cells', cost: 3,
      note: '一株骨肉瘤，原本就帶一個標靶，再工程化表現另一個。腫瘤的變數就被鎖住了。' },
    { id: 's_dd', name: '受體可以用藥開關的細胞', what: 'cells', cost: 4,
      note: '受體尾端接了一段不穩定結構域，加藥才留在表面，撤藥半小時左右就降解掉。' },
    { id: 's_tko', name: '把三個抑制因子全部剔除的細胞', what: 'cells', cost: 4,
      note: '還有各自只剔除一個的版本，以及反過來各自過量表現一個的版本。' },
    { id: 's_endo', name: '同一顆腫瘤裡宿主自己的淋巴球', what: 'cells', cost: 4,
      note: '同一顆腫瘤裡還有一群帶正常受體、認另一個抗原的細胞，可以一起比。' },
    { id: 's_meso', name: '持續暴露在抗原下的另一個標靶受體細胞', what: 'cells', cost: 4,
      note: '胰臟癌的模型，用連續抗原暴露把功能失常做出來。' },
    { id: 's_til', name: '從腫瘤裡取出來的細胞', what: 'cells', cost: 4,
      note: '實體腫瘤裡分離出來的 T 細胞，可以離體再刺激一次。' }
  ],

  assays: [
    { id: 'a_grow', name: '培養擴增與表面標記', needs: ['cells'], cost: 3,
      note: '算細胞數，看抑制性受體和分化階段的標記。', blank: '這個方法要活細胞。' },
    { id: 'a_cyto', name: '細胞激素釋放測定', needs: ['cells'], cost: 3,
      note: '和表現抗原的腫瘤細胞共培養二十四小時，量兩種細胞激素。', blank: '這個方法要細胞和刺激源。' },
    { id: 'a_rna', name: '轉錄體定序', needs: ['cells'], cost: 4,
      note: '整群細胞的表現；也可以做到單細胞層次。', blank: '這個方法要細胞的 RNA。' },
    { id: 'a_atac', name: '染色質開放性與結合位點富集分析', needs: ['cells'], cost: 4,
      note: '掃開放位點，再算哪一類轉錄因子的結合序列最富集。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_blot', name: '蛋白墨點與分層裂解', needs: ['cells'], cost: 3,
      note: '量總量，也可以把可溶的和結合在染色質上的分開量。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_coip', name: '共沉澱', needs: ['cells'], cost: 4,
      note: '拉一個下來，驗上面黏著哪些搭檔。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_chip', name: '染色質沉澱定序', needs: ['cells'], cost: 4,
      note: '定出那個因子實際結合在基因體的哪些位置。', blank: '這個方法要新鮮細胞。' },
    { id: 'a_dose', name: '抗原量梯度刺激', needs: ['cells'], cost: 3,
      note: '把刺激的抗原量一階一階降下來，算半數有效濃度。', blank: '這個方法要細胞和可調量的刺激源。' },
    { id: 'a_img', name: '螢光融合蛋白顯影與能量轉移', needs: ['cells'], cost: 4,
      note: '受體在膜上是散開的還是聚成點的，直接看。', blank: '這個方法要細胞檢體。' },
    { id: 'a_cytof', name: '質譜流式多標記分型', needs: ['cells'], cost: 4,
      note: '二十幾個耗竭、活化和記憶的標記一起量，算成分數。', blank: '這個方法要細胞檢體。' },
    { id: 'a_tcr', name: '受體序列多樣性定序', needs: ['cells'], cost: 4,
      note: '這一群裡有幾種獨立的純系，多樣性有沒有縮小。', blank: '這個方法要細胞檢體。' },
    { id: 'a_sc', name: '單細胞轉錄體分群', needs: ['cells'], cost: 4,
      note: '把一群細胞拆開，看它分成幾種狀態。', blank: '這個方法要細胞檢體。' },
    { id: 'a_vivo', name: '腫瘤影像與存活追蹤', needs: ['cells'], cost: 4,
      note: '發光影像追腫瘤、量血中細胞數、記存活曲線。', blank: '這個方法要動物模型。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_tonic', name: '會自我訊號的對不會的', note: '兩種受體分別裝進同一位捐贈者的細胞。' },
    { id: 'c_bic', name: '把會自我訊號的那個一起裝進去', note: '雙順反子載體，受體配對不良和耗竭就分開了。' },
    { id: 'c_junctrl', name: '多裝活化因子的對沒多裝的', note: '同一種受體，一邊多一份活化因子。' },
    { id: 'c_both', name: '耗竭的和沒耗竭的細胞各做一次', note: '兩種受體都加活化因子，看好處出現在哪一邊。' },
    { id: 'c_mutpanel', name: '依突變體一個一個比', note: '原版和每一種突變體各跑一次同樣的測定。' },
    { id: 'c_frac', name: '可溶的對結合在染色質上的', note: '同一批細胞分層裂解，兩個部分各量一次。' },
    { id: 'c_antigen', name: '依抗原量高低分開', note: '野生型、很低、完全不表現，三株各跑一次。' },
    { id: 'c_notumor', name: '無腫瘤的小鼠', note: '只輸細胞不種腫瘤，單獨看細胞自己的行為。' },
    { id: 'c_mutcar', name: '依受體的版本一個一個比', note: '原版和每一種突變或嵌合的受體各跑一次同樣的測定。' },
    { id: 'c_rest', name: '一直給訊號對中途讓它休息', note: '同一批細胞，一邊持續開著，一邊到一半把受體關掉。' },
    { id: 'c_pd1', name: '休息對檢查點阻斷', note: '兩種救法擺在一起，用同一組測定比。' },
    { id: 'c_drug', name: '用激酶抑制劑暫停對不暫停', note: '不改造受體，直接用藥把訊號暫時壓下來。' },
    { id: 'c_endo', name: '工程化的細胞對宿主自己的淋巴球', note: '同一顆腫瘤裡的兩群細胞一起比。' }
  ],

  runs: [
    /* ── 為什麼不行了 ── */
    { sample: 's_tonic', assay: 'a_grow', arm: 'c_tonic',
      shows: '兩種受體分別裝進健康捐贈者的細胞，就在培養皿裡養：裝了會持續自我訊號那個的，擴增變少、抑制性受體的表現升高、分化往效應端偏，刺激後做出的干擾素變少，而另一種細胞激素降得特別明顯。十次獨立實驗。整件事從頭到尾都在培養皿裡發生，沒有任何腫瘤組織在旁邊。',
      rules: ['f_sup'], supports: ['f_imb'],
      src: 'A', where: 'Results — 第三段；Figure 1a-1d' },

    { sample: 's_dual', assay: 'a_cyto', arm: 'c_bic',
      shows: '這一欄是論文自己設的對照，用來排除「受體和抗原結合不良」這個解釋：把會自我訊號的那個受體用雙順反子載體一起裝進本來正常的細胞裡。結果同樣的功能缺損也出現了。所以問題出在那個持續的自我訊號造成的耗竭，不是哪一個受體認不認得它的抗原。',
      rules: ['f_cd19'], supports: ['f_imb'],
      src: 'A', where: 'Results — 第三段' },

    { sample: 's_tonic', assay: 'a_blot', arm: 'c_tonic',
      shows: '把那幾個轉錄因子的蛋白量用墨點量出來：耗竭的細胞裡，那個主要的活化因子本身也升高了——升得更多的是幾個會抑制的。論文的說法是那幾個抑制因子的相對量比那個活化因子高。問題是比例，不是有無。',
      rules: ['f_lack'], supports: ['f_imb'],
      src: 'A', where: 'Results — 第六段；Figure 2d' },

    { sample: 's_tonic', assay: 'a_rna', arm: 'c_tonic',
      shows: '轉錄體定序，三位捐贈者六個樣本：耗竭的細胞裡好幾個抑制類的轉錄因子 mRNA 都顯著升高。用雙尾比值檢定。單細胞層次的分析也看到同一群因子在耗竭細胞的網路裡差異最大、連結最廣。另外，一份接受免疫檢查點治療的病人單細胞資料裡，也看到類似的失衡型態。',
      rules: ['f_lack'], supports: ['f_imb'],
      src: 'A', where: 'Results — 第六段；Figure 2c, 2f' },

    { sample: 's_tonic', assay: 'a_coip', arm: 'c_tonic',
      shows: '拉下來驗搭檔：耗竭的細胞裡，那幾個抑制因子彼此以及和共同搭檔結合成複合體的量都比對照多。這些因子是靠同一個結構域配對的，而配成不同的對會競爭同一段 DNA 上的結合位置。',
      rules: [], supports: ['f_imb'],
      why: '這一欄是整個「配錯對」模型的核心證據。可是它只量到複合體變多，分不開「活化因子不見了」或「是環境壓住的」那幾個講法——前者要看蛋白量，後者要看這一切發生在哪裡。',
      src: 'A', where: 'Results — 第六段；Figure 2e' },

    /* ── 多加有用嗎，靠什麼 ── */
    { sample: 's_mut', assay: 'a_cyto', arm: 'c_mutpanel',
      shows: '一整排突變體一個一個比，這是整篇論文最漂亮的設計：把兩個磷酸化位點改掉的、和刪掉一小段的，救回細胞激素的效果和原版一樣；把整段轉錄活化區刪掉的，只部分救回其中一種。反過來，把 C 端負責結合 DNA 的那段、負責配對的那段刪掉的三種，完全救不回來——而這三種也確實結合不到染色質上。所以它起作用靠的是配對，不是自己活化基因。',
      rules: ['x_no', 'x_tad'], supports: ['x_dim'],
      src: 'A', where: 'Results — 第十一段；Figure 4a, 4b' },

    { sample: 's_jun', assay: 'a_blot', arm: 'c_frac',
      shows: '把細胞分層裂解，可溶的和結合在染色質上的各量一次：多加那個活化因子之後，幾個抑制因子的總量和結合在染色質上的量都下降，它們之間的複合體也變少。關鍵在最後一句——把配對那一段刪掉的版本做不到這件事。排除效應需要它配得上對。',
      rules: ['x_no', 'x_tad'], supports: ['x_dim'],
      src: 'A', where: 'Results — 第十一段；Figure 4c, 4d' },

    { sample: 's_jun', assay: 'a_chip', arm: 'c_junctrl',
      shows: '定出它實際結合在基因體的哪些位置：多加之後沒有出現任何新的結合位點。絕大多數被它結合的位置，同時也被那個抑制類因子結合——也就是說多加它幾乎只在那些「複合位點」上增加了結合，包括幾個耗竭相關基因和幾個跟增生與功能活化有關的基因附近。',
      rules: ['x_tad'], supports: ['x_dim'],
      src: 'A', where: 'Results — 第十一段' },

    { sample: 's_ko', assay: 'a_cyto', arm: 'c_none',
      shows: '反方向驗一次：把那幾個抑制因子分別用基因編輯打掉，耗竭細胞做出的兩種細胞激素都顯著增加，其中一個打掉的效果特別明顯。六次獨立實驗，用非參數檢定。',
      rules: ['x_no'], supports: ['x_dim'],
      src: 'A', where: 'Results — 第十一段；Figure 4e' },

    { sample: 's_jun', assay: 'a_cyto', arm: 'c_both',
      shows: '兩種受體都加一次活化因子，看好處出現在哪一邊：耗竭那一邊的細胞激素產生明顯增加，而沒有耗竭那一邊沒有顯著差異。分化階段也一樣——多加之後，耗竭細胞裡偏記憶端的比例上升，健康細胞裡沒有。好處是針對耗竭的。',
      rules: ['x_all'], supports: ['x_dim'],
      src: 'A', where: 'Results — 第八、九段；Figure 3d-3f' },

    /* ── 動物身上與代價 ── */
    { sample: 's_mice', assay: 'a_vivo', arm: 'c_junctrl',
      shows: '五種小鼠腫瘤模型都做了：白血病模型裡多加活化因子的那一組腫瘤被壓住、長期無腫瘤存活變好，而這個好處同樣需要配對、不需要轉錄活化。抗原量很低的兩種白血病模型裡，抗腫瘤活性明顯增加。兩種實體腫瘤模型裡，腫瘤被擋住、長期存活明顯改善、細胞擴增大增。',
      rules: ['t_none'], supports: ['t_five'],
      src: 'A', where: 'Results — 第十二至十四段；Figure 5, Extended Data Fig. 9' },

    { sample: 's_til', assay: 'a_rna', arm: 'c_junctrl',
      shows: '從實體腫瘤裡把細胞取出來看：多加活化因子那一組，腫瘤裡的總細胞和帶受體的細胞都變多，兩個耗竭標記的表現下降，離體再刺激後做出的細胞激素大增。單細胞定序顯示處在分裂週期的細胞比例上升、活化的程度更高、好幾個耗竭相關基因下降；還有一小群偏記憶、具自我更新潛力的細胞被保留下來，對照組裡沒有。',
      rules: ['t_none'], supports: ['t_five'],
      src: 'A', where: 'Results — 第十四段；Figure 6a-6g' },

    { sample: 's_free', assay: 'a_vivo', arm: 'c_notumor',
      shows: '不種腫瘤、只輸細胞：多加活化因子讓兩種設計的細胞在小鼠體內的恆定擴增都增加。而論文把代價寫在同一句裡——其中一種設計因此引發了加速的移植物抗宿主病。',
      rules: ['t_free'], supports: ['t_five'],
      src: 'A', where: 'Results — 第十段；Figure 3h' },

    { sample: 's_mice', assay: 'a_vivo', arm: 'c_antigen',
      shows: '依抗原量高低分開看，而且把論文自己的保留讀出來：白血病模型在三次獨立實驗裡都重複得出來，可是作者寫明「在部分實驗裡，長期存活因為不表現抗原的腫瘤純系長出來而變差」。也就是說這個改法讓細胞撐得更久、對低抗原更敏感，卻沒有解決腫瘤把抗原丟掉這條逃路。',
      rules: ['t_anti', 't_free'], supports: ['t_five'],
      src: 'A', where: 'Results — 第十二段；Figure 5b 圖說' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_tonic', assay: 'a_atac', arm: 'c_tonic',
      shows: '掃染色質的開放位點：耗竭的細胞有兩萬多個獨有的差異位點，對照只有不到三千個。主成分分析顯示受體的種類是最強的區分因素，而不管從哪一種起始細胞做起，耗竭後的表觀狀態都很像。富集分析裡，那兩類轉錄因子的結合序列最顯著。耗竭相關基因附近變得更開、記憶相關基因附近變得更關。',
      rules: [], supports: ['f_imb'],
      why: '這一欄把「哪一類因子出事」指出來了，是整個假說的來源。可是富集分析只告訴你哪一類序列變多，分不開是哪一個因子多了、哪一個少了——那要量蛋白和複合體。',
      src: 'A', where: 'Results — 第四、五段；Figure 1g-1j, 2a, 2b' },

    { sample: 's_jun', assay: 'a_atac', arm: 'c_junctrl',
      shows: '多加活化因子之後再掃一次染色質：表觀的輪廓沒有改變。改變的是轉錄體——三百多個基因表現不同，耗竭相關的下降、記憶相關的上升，而這些基因高度富集這一類因子的結合位點。',
      rules: [], supports: ['x_dim'],
      why: '這一欄很重要，因為它說明這個改法不是把染色質改掉。可是「輪廓沒變」這句話讓它分不開任何一組講法——要分開「靠配對還是靠自己活化」，得用那一整排突變體。',
      src: 'A', where: 'Results — 第十一段開頭' },

    { sample: 's_jun', assay: 'a_dose', arm: 'c_antigen',
      shows: '把刺激的抗原量一階一階降下來：多加活化因子的細胞做出的細胞激素最高值更高，而且引發反應所需的抗原量門檻更低。',
      rules: [], supports: ['t_five'],
      why: '這一欄解釋了為什麼對抗原量很低的腫瘤有幫助，是動物實驗的鋪路。可是它在培養皿裡，分不開動物身上有沒有好處、有沒有代價那幾個講法。',
      src: 'A', where: 'Results — 第十二段；Figure 5d, 5e' },

    { sample: 's_jun', assay: 'a_grow', arm: 'c_junctrl',
      shows: '多加活化因子的細胞長得久、長得多，耗竭標記較少、偏記憶端的比例較高。而且擴增仍然依賴外加的那個生長因子——把它撤掉，擴增立刻停止。',
      rules: [], supports: ['x_dim'],
      why: '最後那句話是這一欄最重要的部分：擴增還受外在訊號控制，不是自己失控長。可是它分不開你手上任何一組講法。',
      src: 'A', where: 'Results — 第十段；Figure 3g' },

    { sample: 's_ctrl', assay: 'a_cyto', arm: 'c_none',
      shows: '沒有自我訊號的那種細胞，刺激後細胞激素做得很好。',
      rules: [], supports: [],
      why: '這是基準，不是結果。要說耗竭的細胞不行，得把兩種擺在一起。第三欄要填「會自我訊號的對不會的」。' },

    { sample: 's_mut', assay: 'a_blot', arm: 'c_none',
      shows: '每一種突變體都表現得出來，大小符合預期。',
      rules: [], supports: [],
      why: '這一步必須做，否則救不回來可能只是沒表現出來。可是它本身不是結果——要分「靠配對還是靠活化」，得看每一種突變體的功能。第三欄要填「依突變體一個一個比」。' },

    { sample: 's_low', assay: 'a_grow', arm: 'c_antigen',
      shows: '三株腫瘤細胞的抗原量用流式確認過了：野生型、很低、完全不表現，差別清楚。',
      rules: [], supports: [],
      why: '這是後面每一個抗原量實驗的依據，不是結果。有了它第三欄才填得出「依抗原量高低分開」。',
      src: 'A', where: 'Results — 第十三段；Figure 5g' },

    { sample: 's_ko', assay: 'a_chip', arm: 'c_none',
      shows: '把因子剔除掉的細胞，自然就定不出那個因子的結合位點。',
      rules: [], supports: [],
      why: '這些細胞的用處是反方向驗證：打掉抑制因子，功能會不會回來。' },

    { sample: 's_free', assay: 'a_dose', arm: 'c_notumor',
      shows: '無腫瘤小鼠身上沒有抗原可以給梯度，這個測定做不起來。',
      rules: [], supports: [],
      why: '抗原量梯度要在培養皿裡用可調量的刺激源做。無腫瘤小鼠回答的是細胞自己會不會擴增過頭。' },

    { sample: 's_til', assay: 'a_dose', arm: 'c_none',
      shows: '從腫瘤裡取出來的細胞數量有限，跑不完一整條抗原量梯度。',
      rules: [], supports: [],
      why: '這些細胞的用處是離體再刺激一次，看它們在腫瘤裡待過之後還剩多少功能。' },

    /* ── 這種耗竭最初是從哪裡來的 ── */
    { sample: 's_mut2', assay: 'a_cyto', arm: 'c_mutcar',
      shows: '最直接的懷疑是培養系統裡有東西在刺激它。他們先量了合成那個標靶所需的兩個酵素：活化的 T 細胞比表現標靶的腫瘤株少三十六倍和兩百零五倍，而且細胞表面驗不到那個標靶。然後是真正定案的那一步：在抗原結合區打進七個點突變，做出一個完全認不到抗原的版本——它在細胞表面表現得很好，卻殺不掉表現標靶的腫瘤、也抓不住對應的抗獨特型抗體。可是帶著這個認不到抗原的受體的細胞，照樣早早耗竭。他們還合成了兩個受體抗體片段的可溶版本去找活化 T 細胞表面有沒有交叉反應的分子——一個都沒找到。',
      rules: ['c_antigen'], supports: ['c_cluster'],
      src: 'B', where: 'Results — Tonic GD2.28z CAR signaling is antigen independent' },

    { sample: 's_mut2', assay: 'a_grow', arm: 'c_mutcar',
      shows: '兩個受體之間有兩處結構不同：連接的那一小段，和間隔區。他們把不耗竭那個受體的連接段換進來——耗竭沒有減少；把間隔區整段移除——也沒有減少。真正有效的是反過來做：把不耗竭那個受體的抗體骨架區換成會耗竭那一個的骨架區，而抗原結合的部分保持原樣——那個原本乾淨的受體就開始早期耗竭。反方向的構築（把會耗竭那個的結合區放進乾淨的骨架裡）做不出表面表現，所以沒能評估。',
      rules: ['c_spacer'], supports: ['c_cluster'],
      src: 'B', where: 'Results — we conclude that framework regions within the 14g2a scFv are sufficient to induce tonic signaling' },

    { sample: 's_gd2', assay: 'a_cyto', arm: 'c_bic',
      shows: '另一種說法是：那個受體只是認抗原認得差，所以細胞激素才少。這個可以直接測。他們把兩個受體同時裝進同一批細胞，再把雙陽性的細胞分選出來，拿去碰兩種靶細胞——雙陽性的細胞產生的三種細胞激素都比只裝那個乾淨受體的細胞少。換句話說，會耗竭那個受體對整個細胞有一種壓倒性的抑制效果。在動物實驗裡重做一次，同樣的壓倒效果也出現。所以差的不是受體和抗原的結合，也不是碰到抗原後的訊號傳遞，而是帶著那個受體本身就帶來的耗竭。',
      rules: ['c_bad'], supports: ['c_cluster'],
      src: 'B', where: 'Results — the GD2.28z CAR exerts a dominant, inhibitory effect on the ability of T cells to produce cytokines' },

    { sample: 's_same', assay: 'a_vivo', arm: 'c_mutcar',
      shows: '要分開「受體不行」和「腫瘤不好打」，最乾淨的做法是把腫瘤鎖住。他們在同一株骨肉瘤上工程化表現另一個標靶，於是同一株腫瘤可以被兩個受體分別攻擊。體外殺傷：兩者相當。體內完全不同——乾淨那個受體讓已經長起來的腫瘤消退，會耗竭那個對腫瘤生長速度毫無影響。而且後來長出來的腫瘤說明了為什麼：乾淨那個受體治療後長回來的腫瘤失去了標靶，會耗竭那個治療後長回來的腫瘤標靶還在。輸注後第十四天，乾淨那個受體的細胞在脾臟和腫瘤裡都找得到，會耗竭那個找不到。',
      rules: ['c_tumor'], supports: ['c_cluster'],
      src: 'B', where: 'Results — To control for tumor-associated differences, we stably expressed CD19 on the 143B osteosarcoma cell line' },

    { sample: 's_dd', assay: 'a_cytof', arm: 'c_rest',
      shows: '另一組人用完全不同的方法得到同一個結論：培養皿裡根本沒有腫瘤，耗竭照樣發生。他們把一個訊號特別強的受體接上一段不穩定結構域，加藥才留在表面。一直加藥的那一組，到第十一天就帶上耗竭的功能、轉錄和表觀遺傳特徵；用二十幾個標記做質譜流式分型，一直加藥那組的耗竭分數隨時間上升，而第七天撤藥那組的記憶分數隨時間上升。整個過程裡沒有任何腫瘤細胞。',
      rules: ['c_tumor'], supports: ['c_cluster'],
      src: 'C', where: 'Results — Cessation of tonic CAR signaling augments CAR-T cell functionality and redirects CAR-T cell fate away from exhaustion' },

    /* ── 已經耗竭還救得回來嗎 ── */
    { sample: 's_dd', assay: 'a_rna', arm: 'c_rest',
      shows: '這一管回答的是最難的那個版本：等細胞已經耗竭了，還來得及嗎。他們先讓細胞一直開著到第十一天——那時候功能、轉錄和表觀遺傳的耗竭特徵都已經刻上去了——然後才撤藥，休息到第十五天。結果是抑制受體下降、幹細胞記憶樣的細胞（CD45RO 陰性、CCR7 陽性）增加、增殖能力變好；而定序顯示耗竭相關的轉錄本快速而且完整地回到從頭都沒開過那一組的水準。主成分分析上，休息過的細胞和從沒開過的細胞疊在一起，和一直開著的那組分得很開。論文自己的話是：這挑戰了「耗竭是一個表觀遺傳上固定的狀態」這個概念。',
      rules: ['r_fixed'], supports: ['r_rest'],
      src: 'C', where: 'Results — Transient rest reverses phenotypic and transcriptomic hallmarks of exhaustion' },

    { sample: 's_dd', assay: 'a_cyto', arm: 'c_drug',
      shows: '如果救回來必須靠一個基因工程的開關，那它在人身上就很難用。所以他們換一種做法：用一個可以可逆地抑制受體訊號的多激酶抑制劑，短暫地給藥，再拿掉。已經耗竭的細胞得到類似的表型和功能回復。這說明「休息」不必靠改造受體，藥物也做得到——也說明時機不是唯一的關鍵，因為這一批細胞在給藥前就已經耗竭了。',
      rules: ['r_fixed'], supports: ['r_rest'],
      src: 'C', where: 'Abstract；Results — treatment with the multi-kinase inhibitor dasatinib' },

    { sample: 's_dd', assay: 'a_cyto', arm: 'c_pd1',
      shows: '檢查點阻斷是最直覺的救法，所以他們把兩種救法擺在一起比。從第七天到第十五天給抗體阻斷的那一組：殺傷確實變好了，可是兩種細胞激素的分泌沒有顯著增加、會分泌細胞激素的細胞比例沒有增加、對低抗原量的敏感度也沒有增加。基因表現上，阻斷只造成一個很小但測得到的改變，而休息過的細胞是完整回復。相對地，能同時分泌兩種以上細胞激素的細胞，一直開著那組不到兩成，休息過和從沒開過那兩組都回到約六成。論文的結論寫得很清楚：休息帶來的功能回復，和檢查點阻斷的機制不一樣。',
      rules: ['r_pd1'], supports: ['r_rest'],
      src: 'C', where: 'Results — indicating that rest-associated functional reinvigoration is mechanistically distinct from that of checkpoint blockade' },

    { sample: 's_dd', assay: 'a_tcr', arm: 'c_rest',
      shows: '一個很強的替代解釋是：休息並沒有救回任何細胞，只是讓少數還沒耗竭的細胞長出來取代了整群。他們把這個查死了。第一，擴增倍數、增殖標記和細胞凋亡的指標，休息組和一直開著那組只有輕微差異。第二，和一個能保留抗腫瘤功能、會在檢查點阻斷後擴增的前驅耗竭族群有關的那個轉錄因子，兩組的比例幾乎一樣，都約佔帶受體細胞的一成。第三，最關鍵的——兩組的受體序列各有約一千種獨立純系，多樣性相當；到第十五天兩組都是一千到三千種，多樣性和凋亡率也都相當。如果是少數細胞長出來取代，多樣性一定會縮小。',
      rules: ['r_subset'], supports: ['r_rest'],
      src: 'C', where: 'Results — These data are consistent with rest-induced changes occurring broadly within the population under study, rather than preferential expansion of a small subset of cells' },

    { sample: 's_dd', assay: 'a_vivo', arm: 'c_rest',
      shows: '體外回復不等於能治腫瘤，所以最後一步在動物身上。一直開著那組的細胞沒能控制住腫瘤；而第七天起休息到第十五天、以及第十一天起休息到第十五天的兩組，都把腫瘤治好或壓到和從沒開過那組相當的水準。注意第二組的時間點：那是在耗竭已經刻上去之後才開始休息的。',
      rules: ['r_before'], supports: ['r_rest'],
      src: 'C', where: 'Results — Transient rest reinvigorates exhausted CAR-T cells and improves therapeutic efficacy' },

    /* ── 支持答案，但分不開對手 ── */
    { sample: 's_tko', assay: 'a_vivo', arm: 'c_junctrl',
      shows: '另一個團隊從另一組轉錄因子下手，而結果說明了同一件事：這是細胞內在的程式，而且改得動。他們把三個核受體家族的抑制因子全部剔除，再打進帶腫瘤的小鼠——腫瘤明顯消退、存活顯著延長，第二十一天就看得出腫瘤大小的差別。第九十天還活著的：對照組二十一隻裡零隻、未剔除組三十五隻裡一隻、三個都剔除那組三十九隻裡二十七隻。在免疫系統完整的小鼠身上也成立。而且剔除組腫瘤裡的細胞被重新刺激之後，做出一種或兩種細胞激素的比例顯著較高。',
      rules: [], supports: ['t_five'],
      src: 'D', where: 'Results — Nr4a-deficient CAR-TILs promote tumor regression and prolong survival' },

    { sample: 's_tko', assay: 'a_atac', arm: 'c_mutpanel',
      shows: '同一個團隊把「冗餘」這件事測得很乾淨，而這正好對上「兩盤一爐」的道理。三個都剔除的細胞，抗腫瘤效果比只剔除其中任何一個都好。反過來做也一致：用病毒讓細胞過量表現三者中的任何一個，抑制受體都上升、重新刺激後的細胞激素都下降；主成分分析顯示七成八的變異是「有表現任何一個」對「空載體」，而三者之間在轉錄體和染色質開放性上幾乎沒有差別。最後，剔除組獨有的那些開放染色質區域，富集的正好是另一個活化轉錄因子家族和一個發炎訊號家族的結合位——也就是主線那個活化因子所屬的家族。',
      rules: [], supports: ['f_imb'],
      src: 'D', where: 'Results — Thus the three Nr4a proteins induce similar changes in transcriptional and chromatin accessibility profiles；Fig. 4' },

    { sample: 's_meso', assay: 'a_sc', arm: 'c_junctrl',
      shows: '第三個團隊用另一個標靶、另一種癌、連續抗原暴露的模型，把功能失常拆開來看。單細胞轉錄體分出功能正常和功能失常兩類細胞群，而受體的表現幾乎只出現在功能失常那幾群裡——說明是持續刺激把細胞推過去的。他們從這個訊號裡找出兩個轉錄因子，把它們剔除之後，功能失常的基因特徵減弱，而殺傷腫瘤的能力變好。',
      rules: [], supports: ['f_imb'],
      src: 'E', where: 'Discussion — our finding of improved CAR T cell killing in ID3 and SOX4 KO human CAR T cells' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_gd2', assay: 'a_blot', arm: 'c_tonic',
      shows: '兩個受體的訊號狀態用磷酸化專一的抗體直接比：會耗竭那一個在靜置狀態下就有基底的訊號磷酸化，乾淨那一個只有在用抗獨特型抗體交叉連結之後才出現磷酸化。反過來，把乾淨那個受體的細胞養在交叉連結抗體裡，就在體外和體內都複製出同樣的耗竭表型。',
      rules: [], supports: ['c_cluster'],
      src: 'B', where: 'Results — CAR signaling during ex vivo expansion leads to exhaustion' },

    { sample: 's_mut2', assay: 'a_img', arm: 'c_mutcar',
      shows: '用保留功能的螢光融合蛋白直接看受體在膜上的分布：乾淨那個受體均勻鋪在整片膜上，會耗竭那個聚成一個一個的點。而且聚集不是訊號造成的後果——訊號完全死掉的版本照樣聚成點。用兩種螢光蛋白同時裝進去測能量轉移，會耗竭那個受體的訊號也明顯比較強。',
      rules: [], supports: [],
      why: '這一張直接拍到了聚集，而且證明聚集不是訊號的結果。它很漂亮，可是「受體自己聚成一團」這個答案裡的其他半邊——抗原無關、骨架區才是元凶——它說不出來，所以它一個對手都擋不掉。',
      src: 'B', where: 'Results — Tonic GD2.28z CAR signaling is due to CAR clustering' },

    { sample: 's_endo', assay: 'a_atac', arm: 'c_endo',
      shows: '同一顆腫瘤裡有三群細胞可以一起比：工程化的受體細胞、一群帶正常受體、認另一個抗原的細胞，以及宿主自己原本就在那裡的淋巴球。輸注後第八天，三群的抑制受體雙高比例相近，重新刺激後產生的兩種細胞激素都同樣低。更進一步，雙高那幾群的轉錄圖譜彼此相似，染色質開放性的圖譜也彼此相似，而都和抑制受體雙低、看起來像未活化細胞的那一群分得很開。',
      rules: [], supports: [],
      why: '這一張說明腫瘤裡的耗竭是一個共用的程式——工程化的細胞和宿主自己的細胞走的是同一條路。這對整個領域很要緊，可是它不回答耗竭最初從哪裡來（它只看腫瘤裡的細胞），也不回答已經耗竭的救不救得回來。',
      src: 'D', where: 'Results — CAR, OT-I, and endogenous CD8+ TILs isolated from B16-OVA-huCD19 tumors exhibit similar phenotypes' },

    { sample: 's_meso', assay: 'a_grow', arm: 'c_none',
      shows: '那個連續抗原暴露模型裡，功能失常的細胞走上一條沒人預期的路：它們一邊失去表面受體的再表現能力、一邊降低抗原呈現途徑相關基因的表現，同時開始表現一整套自然殺手細胞的受體，並且表現三種細胞毒殺顆粒蛋白的基因。作者在接受過這種治療的病人身上也看到同樣的轉變。他們推測，在受體訊號和抗原呈現都往下掉的情況下，自然殺手細胞的受體或許提供了細胞存活所需的訊號。',
      rules: [], supports: [],
      why: '一條完全沒人預期的路——細胞不只是變弱，它變成了別的東西。很值得記住，可是它既不回答耗竭最初從哪裡來，也不回答救不救得回來。',
      src: 'E', where: 'Discussion — a mechanism of CAR T cell dysfunction whereby cells undergo a transition from T cells to NK-like T cells' },

    { sample: 's_dd', assay: 'a_grow', arm: 'c_none',
      shows: '那個藥物開關的動態範圍測得很清楚：加藥的濃度和時間都能分級地控制受體在表面的量，撤藥之後半衰期大約一小時。而受體表面的量越高，腫瘤引發的細胞激素分泌和殺傷也越強——也就是說，受體的表現量本身就在調節細胞的功能強度。',
      rules: [], supports: [],
      why: '這是那個開關的規格書，而且「表現量調節功能強度」本身很有意思。可是沒有對照的時間安排，它說不出休息到底有沒有用——第三欄得填「一直給訊號對中途讓它休息」。',
      src: 'C', where: 'Results — CARs modified with a destabilizing domain exhibits drug-dependent, tunable control of expression and function' },

    { sample: 's_same', assay: 'a_grow', arm: 'c_none',
      shows: '那株同時帶兩個標靶的腫瘤，兩個標靶的表現量都驗得出來。',
      rules: [], supports: [],
      why: '確認腫瘤株做對了，這是必要的前置檢查，可是它本身不比較任何東西。要用這株腫瘤分開「受體不行」和「腫瘤不好打」，第三欄得填「依受體的版本一個一個比」，而且要看體內。' }
  ],

  items: [
    { id: 'trays2', name: '兩種搭檔盤', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '兩盤一爐', rows: [['對的搭檔', '會發'], ['不對的搭檔', '不發'], ['沒有搭檔', '進不去'] ] },
      look: '架上兩疊烤盤，邊緣的卡榫形狀不一樣。范昇田各拿一個比給你看：「爐子是兩盤一爐。卡榫對不上，那一盤就白佔一個位子。」',
      opens: { samples: ['s_tonic', 's_ctrl', 's_dual'], assays: ['a_grow', 'a_cyto'], arms: ['c_tonic', 'c_bic'] } },

    { id: 'flour', name: '查過三遍的麵粉與酵母', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'bracket', cap: '材料都正常', fine: '不是缺，是比例——對的那幾盤其實也變多了' },
      look: '幾袋麵粉、一罐酵母，旁邊壓著三張檢驗單。范昇田說他查了三遍：「材料都對。我後來去數盤子，才發現對的盤子也多了——只是不對的多得更快。」',
      opens: { assays: ['a_blot', 'a_rna', 'a_coip'] } },

    { id: 'ground', name: '一疊磨掉烤面的搭檔盤', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'funnel',
             steps: [['原版', 1], ['磨掉烤面', 0.96], ['整片拆掉', 0.55], ['卡榫削掉', 0.04]],
             mid: [['占住位子', '就有用'], ['卡榫削掉', '完全沒用']], hidden: false },
      look: '一疊怪盤子：烤面被磨平了，卡榫卻完好。范昇田把一個塞進爐子裡：「照樣發。它的工作是占住不對的那些，不是自己烤東西。可是卡榫削掉的那幾個——一點用都沒有。」',
      opens: { samples: ['s_jun', 's_mut', 's_ko'], assays: ['a_chip'], arms: ['c_mutpanel', 'c_frac', 'c_junctrl', 'c_both'] } },

    { id: 'thin', name: '越來越稀的那幾缸麵種', at: [-6.8, 1.0], is: 'screen',
      art: { kind: 'curve', title: '麵種越稀', pts: [[0, 1], [1, 0.74], [2, 0.41], [3, 0.14], [4, 0.03]], open: true, xlab: '稀釋幾倍' },
      look: '一排麵種缸，濃度一缸比一缸稀。范昇田說最後那兩缸才是真正的考驗：「濃的時候誰都發得起來。要看本事，得看稀到什麼程度還發得起來。」',
      opens: { samples: ['s_low'], assays: ['a_dose'], arms: ['c_antigen'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'badge', ring: '五種模型', gone: false },
      look: '螢幕上停著五組並排的腫瘤影像，旁邊兩行紅字記著兩個不好的結果。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_mice', 's_free', 's_til'], assays: ['a_atac', 'a_vivo'], arms: ['c_notumor'] } },

    { id: 'othertray', name: '隔壁店搬來的一爐盤子', at: [2.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '同一個爐，兩種盤',
             rows: [['卡榫乾淨那種', '烤得出來'], ['卡榫會互相扣住那種', '烤不出來'], ['體外試烤', '兩種都過'], ['真正進爐', '只有一種過'] ] },
      look: '隔壁店倒了，盤子搬到這裡。聞子謙翻了一疊：「這批有意思。它們在手上試的時候和好的那批一樣，進爐才看出差別。而且差別不在麵團——我們拿同一團麵給兩種盤子烤過。」',
      opens: { samples: ['s_gd2', 's_mut2', 's_same'], assays: ['a_img'], arms: ['c_mutcar'] } },

    { id: 'switch', name: '爐門上那個可以關掉的開關', at: [2.6, -2.6], is: 'screen',
      art: { kind: 'curve', title: '關掉之後', pts: [[0, 1], [1, 0.42], [2, 0.11], [3, 0.04], [4, 0.02]], open: false, xlab: '關掉幾小時' },
      look: '一個後來加裝的開關，接在爐門上。藺曼寧轉了一下：「這是我們自己改的。藥在，盤子就在爐門上；藥一撤，大概一小時就掉乾淨。重點是我們可以選什麼時候撤——撤早、撤晚、或者乾脆不撤。」',
      opens: { samples: ['s_dd'], assays: ['a_cytof', 'a_tcr'], arms: ['c_rest', 'c_pd1', 'c_drug'] } },

    { id: 'thirdbatch', name: '另外三家店的做法', at: [-2.6, -2.6], is: 'chart',
      art: { kind: 'forest',
             rows: [['只拿掉一個抑制因子', 0.4, 0.2, 0.6], ['三個全拿掉', 0.9, 0.7, 1.0], ['剔除另外兩個轉錄因子', 0.7, 0.5, 0.85] ] },
      look: '一疊別家店的筆記，聞子謙按年份排好：「這件事不只我們在做。有一家把三個抑制因子全拿掉，有一家發現細胞會變成另一種東西。你會發現他們的答案互相撐著——也會發現有些結果好看，可是答不了你表上的問題。」',
      opens: { samples: ['s_tko', 's_endo', 's_meso'], assays: ['a_sc'], arms: ['c_endo'] } }
  ],

  cast: [
    { id: 'client', name: '范昇田', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '麵粉、酵母、水溫都查過了，都正常。三件事我想弄清楚：到底是什麼卡住了、多做一批對的搭檔盤有不有用、還有這招有什麼代價。',
        mid: '你查。別跟我說「材料不夠」——我查了三遍。',
        done: '不是缺材料，是配錯對。而且搭檔盤不必自己會烤——這句話我講給學徒聽，沒人信。'
      },
      asks: [
        { id: 'q_count', cost: 0, q: '您怎麼發現不是材料的問題？',
          a: '查三遍都正常，我就去數盤子。結果對的盤子也多了——只是不對的多得更快。是比例，不是有無。' },
        { id: 'q_grind', cost: 1, q: '把烤面磨掉還有用，這怎麼說得通？', needs: 'ground',
          a: '因為它的工作是占住不對的那些。位子被它占了，不對的就進不來。可是卡榫削掉就一點用都沒有——那它連位子都占不住。' },
        { id: 'q_cost', cost: 0, q: '多做一批盤子有什麼壞處嗎？',
          a: '有。我那次多做太多，爐子排程全亂了，別的單子都延。好處和壞處要一起報，不然那不叫報告。' }
      ] },

    { id: 'mentor', name: '聞子謙', role: '細胞工程與腫瘤免疫研究員', at: [2.6, -4.0], body: 'scientist-man',
      says: {
        open: '三件事：這些細胞為什麼不行了、多加那個活化因子有不有用而且靠什麼、還有動物身上的好處和代價。',
        mid: '第二題是這篇論文最漂亮的地方。要分「靠配對還是靠自己活化」，你需要一整排突變體。',
        done: '這三行站得住。而且第三行你把論文自己報的兩個壞結果都寫進去了。'
      },
      asks: [
        { id: 'q_ratio', cost: 1, q: '怎麼知道是比例不是有無？',
          a: '量蛋白。耗竭的細胞裡那個活化因子其實也升高了，升得更多的是幾個會抑制的。只看一個因子有沒有，你會得到完全相反的結論。',
          opens: { assays: ['a_blot'] } },
        { id: 'q_env', cost: 1, q: '怎麼排除是腫瘤環境造成的？',
          a: '這個模型最漂亮的一點就是全程在培養皿裡。健康捐贈者的細胞，只因為裝了一個會持續自我訊號的受體就走向耗竭——旁邊連腫瘤組織都沒有。',
          opens: { samples: ['s_tonic'], arms: ['c_tonic'] } },
        { id: 'q_recep', cost: 1, q: '會不會只是那個受體認不好它的抗原？',
          a: '論文設了對照：用雙順反子載體把會自我訊號的受體裝進本來正常的細胞裡。缺損照樣出現，那就不是受體配對不良。',
          opens: { samples: ['s_dual'], arms: ['c_bic'] } },
        { id: 'q_mut', cost: 1, q: '怎麼證明它靠的是配對不是自己活化基因？',
          a: '一整排突變體。把活化區改掉或刪掉的，照樣救得回來；把負責結合 DNA 或負責配對的那幾段刪掉的，完全救不回來。這就是答案。',
          opens: { samples: ['s_mut'], arms: ['c_mutpanel'] } },
        { id: 'q_rev', cost: 1, q: '有沒有反方向的驗證？',
          a: '有，而且該做。把那幾個抑制因子分別打掉，看功能會不會自己回來。加一個和減一個都指向同一個模型，才站得住。',
          opens: { samples: ['s_ko'] } },
        { id: 'q_cost2', cost: 1, q: '這樣改有什麼代價？',
          a: '論文自己報了兩個。無腫瘤小鼠裡一種設計的擴增過強，引發了加速的移植物抗宿主病；而部分實驗裡腫瘤還是靠把抗原丟掉長回來。兩個都要寫。',
          opens: { samples: ['s_free'], arms: ['c_notumor', 'c_antigen'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '藺曼寧', role: '細胞工程技術員', at: [5.3, 1.0], body: 'lab-woman',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管細胞自己站著，什麼都說不出來。' },
        { id: 'q_express', cost: 1, q: '突變體救不回來，會不會只是沒表現出來？',
          a: '所以每一種都要先用墨點確認表現量和大小。這一步不做，整排突變體的結論都站不住。',
          opens: { assays: ['a_blot'] } },
        { id: 'q_frac', cost: 1, q: '怎麼知道因子被「趕離」染色質？',
          a: '分層裂解。把可溶的和結合在染色質上的分開量，才看得出是總量少了還是從染色質上掉下來了。',
          opens: { arms: ['c_frac'] } },
        { id: 'q_til', cost: 1, q: '腫瘤裡的細胞還剩多少功能，怎麼測？',
          a: '把它們從腫瘤裡分離出來，離體再刺激一次。在腫瘤裡待過之後還做不做得出細胞激素，這才是實體腫瘤的關鍵問題。',
          opens: { samples: ['s_til'] } }
      ] }
  ],

  board: {
    title: '給范昇田的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'what', family: 'what', label: '這些細胞為什麼不行了',
        options: [
          { id: 'A', text: '不是材料不夠，是搭檔配錯：幾個抑制因子的 mRNA、蛋白和複合體都升高，和活化因子競爭同一個結合位置' },
          { id: 'B', text: '是那個主要的活化因子本身不見了' },
          { id: 'C', text: '是腫瘤周圍的環境壓住了它們，細胞本身沒問題' },
          { id: 'D', text: '那是受體和它的標的抗原結合不良，不是耗竭' }
        ] },
      { id: 'fix', family: 'fix', label: '多加活化因子有用嗎，靠什麼',
        options: [
          { id: 'A', text: '有用，靠配對不靠自己活化：改掉活化區照樣救回，刪掉配對那段完全救不回；而排除抑制因子需要它配得上對' },
          { id: 'B', text: '沒有用' },
          { id: 'C', text: '靠的是它自己活化基因的能力' },
          { id: 'D', text: '不管細胞有沒有耗竭，加了都一樣有幫助' }
        ] },
      { id: 'cause', family: 'cause', label: '這種耗竭最初從哪裡來',
        options: [
          { id: 'A', text: '受體沒有抗原也自己聚成一團持續發訊號：靜置就有基底磷酸化、訊號區突變就不耗竭、認不到抗原照樣耗竭、顯影看得到聚集，而元凶是抗體片段的骨架區' },
          { id: 'B', text: '是培養系統裡有抗原或交叉反應的分子在刺激它' },
          { id: 'C', text: '是受體那一段間隔區的設計造成的' },
          { id: 'D', text: '是腫瘤周圍的環境造成的，細胞自己不會耗竭' },
          { id: 'E', text: '那不是耗竭，是那個受體認抗原的能力本來就比較差' }
        ] },
      { id: 'reverse', family: 'reverse', label: '已經耗竭的還救得回來嗎',
        options: [
          { id: 'A', text: '救得回來，讓受體的訊號暫停一陣子就夠：耗竭刻上去之後再休息，抑制受體下降、轉錄本完整回到基礎值、功能和動物療效都回來' },
          { id: 'B', text: '救不回來，耗竭是表觀遺傳上已經固定的狀態' },
          { id: 'C', text: '救得回來，用檢查點抗體阻斷就可以' },
          { id: 'D', text: '看起來救回來了，其實是少數還沒耗竭的細胞長出來取代了整群' },
          { id: 'E', text: '只有在耗竭發生之前把訊號切掉才有用' }
        ] },
      { id: 'tumor', family: 'tumor', label: '動物身上的好處與代價',
        options: [
          { id: 'A', text: '五種模型都變好；代價是一種設計的擴增過強引發加速的移植物抗宿主病，而部分實驗裡腫瘤仍靠抗原消失長回來' },
          { id: 'B', text: '動物身上看不到差別' },
          { id: 'C', text: '這樣改沒有任何代價' },
          { id: 'D', text: '這樣改解決了抗原消失的問題' }
        ] }
    ],
    reply: {
      what: '不是缺材料。我查三遍才去數盤子，你一次就想到要數——這比我快。',
      fix: '磨掉烤面照樣有用，卡榫削掉就完全沒用。這兩句話湊起來才叫證明。',
      tumor: '好處和壞處一起報。不然那不叫報告，那叫推銷。',
      cause: '你沒去怪麵團，也沒去怪爐溫。你去看盤子本身，而且看到卡榫。',
      reverse: '我以為卡住了就是卡住了。原來把那一爐停下來一下，它還回得來。'
    }
  },

  papers: [
    { key: 'A', short: 'Lynn 2019', role: '主軸：多加一份活化因子就能抗耗竭，而且靠的是配對不是自己活化基因',
      authors: 'Lynn RC, Weber EW, Sotillo E, et al.',
      title: 'c-Jun overexpression in CAR T cells induces exhaustion resistance',
      journal: 'Nature', year: 2019, vol: '576', pages: '293-300', pmid: '31802004' },
    { key: 'B', short: 'Long 2015', role: '耗竭從哪裡來：受體自己聚成一團持續發訊號，元凶在抗體片段的骨架區',
      authors: 'Long AH, Haso WM, Shern JF, et al.',
      title: '4-1BB costimulation ameliorates T cell exhaustion induced by tonic signaling of chimeric antigen receptors',
      journal: 'Nature Medicine', year: 2015, vol: '21', pages: '581-590', pmid: '25939063' },
    { key: 'C', short: 'Weber 2021', role: '已經耗竭的救不救得回來：讓訊號暫停就回得來，而且和檢查點阻斷的機制不一樣',
      authors: 'Weber EW, Parker KR, Sotillo E, et al.',
      title: 'Transient "rest" restores functionality in exhausted CAR-T cells via epigenetic remodeling',
      journal: 'Science', year: 2021, vol: '372', pages: 'eaba1786', pmid: '33795428' },
    { key: 'D', short: 'Chen 2019', role: '另一組抑制因子：三個全剔除才有效，而剔除後打開的染色質正好富集主軸那個活化因子的家族',
      authors: 'Chen J, Lopez-Moyado IF, Seo H, et al.',
      title: 'Nr4a transcription factors limit CAR T cell function in solid tumors',
      journal: 'Nature', year: 2019, vol: '567', pages: '530-534', pmid: '30814732' },
    { key: 'E', short: 'Good 2021', role: '第三個標靶、第三種癌：功能失常還伴隨一種誰都沒預期的身分轉變',
      authors: 'Good CR, Aznar MA, Kuramitsu S, et al.',
      title: 'An NK-like CAR T cell transition in CAR T cell dysfunction',
      journal: 'Cell', year: 2021, vol: '184', pages: '6081-6100', pmid: '34861191' }
  ],
  note: '這一關是從五篇論文拼起來的。每一張結果單都註明它出自哪一篇的哪一段。范昇田與麵包坊是為教學寫的。'
};
