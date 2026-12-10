/* M03　河岸錄音室的雙峰
   錄音室的老師傅看波形圖。兩個峰長得一樣高，可是他說那是兩種聲音。

   科學依據：五篇論文，全文都讀過。每一個帶數字的結果都註明出自哪一篇的哪一段。
   錄音室的師傅是為教學而寫。

   這一關的雙峰是真的雙峰：把產物衍生化之後，兩個鏡像異構物在層析上分成兩個峰，
   腫瘤做出來的是哪一個，要靠標準品比對位置才知道。

   核心的一課是「壞掉」和「多出新功能」不是二選一。這個突變同時做了兩件事：
   失去原本的反應，獲得一個反向的新反應。學生很容易停在「功能喪失」，因為前人
   就是這樣報的——而前人只測了一個方向。 */

export default {
  id: 'm03', hall: 1, door: 2,
  title: '河岸錄音室的雙峰',
  subtitle: '兩個峰一樣高，哪一個才是它？',
  client: {
    name: '辛國棟', is: '河岸錄音室的老混音師，姪女是神經腫瘤科住院醫師',
    asks: '我這行最怕的就是兩個峰長得一樣。我姪女說有個酵素壞了，可是病人身上多出一種東西——壞掉的東西怎麼會多做出東西來？'
  },
  room: { shell: 'lab', light: 'night', dress: 'fairground' },
  budget: { credits: 52, label: '試劑、機台與臨床檢體額度', topup: 9 },

  hypotheses: {
    k_both:     { family: 'kind',  text: '兩件事同時發生：失去原本的反應，又獲得一個方向相反的新反應' },
    k_loss:     { family: 'kind',  text: '純粹是壞掉，就是功能喪失' },
    k_normal:   { family: 'kind',  text: '酵素活性其實沒有改變' },
    k_dominant: { family: 'kind',  text: '留著的那一份正常基因會把突變那一份的新活性壓下去，所以只帶一份突變不會有影響' },

    w_r:        { family: 'which', text: 'R(−) 那一個；衍生化之後兩個峰分得開，產物和 R(−) 標準品同時出來' },
    w_s:        { family: 'which', text: 'S(+) 那一個' },
    w_bothiso:  { family: 'which', text: '兩種鏡像都做' },
    w_cant:     { family: 'which', text: '質譜分不出鏡像，這個問題沒辦法回答' },

    t_2hg:      { family: 'cell',  text: '真的腫瘤裡也有：每一顆帶突變的腫瘤的 2HG 都升高，而 αKG 和其他 TCA 代謝物沒有顯著差別；換一株細胞也成立，而且東西會分泌到細胞外' },
    t_akg:      { family: 'cell',  text: 'αKG 明顯下降，這才是關鍵的改變' },
    t_cellline: { family: 'cell',  text: '這只是 U87MG 那一株細胞的特性' },
    t_inside:   { family: 'cell',  text: '2HG 只留在細胞裡，不會跑到細胞外' },
    t_some:     { family: 'cell',  text: '只有一部分帶突變的腫瘤會升高' },

    h_compete:  { family: 'how',   text: '它佔住 αKG 的位置：結構上和 αKG 疊在同一個空間，差別只在配位鐵的是羥基而不是酮基，所以凡是靠 αKG 工作的酵素都被擋住，而把 αKG 加回去就解除' },
    h_toxic:    { family: 'how',   text: '它就是一種毒，把細胞整體弄壞' },
    h_dna:      { family: 'how',   text: '它只影響 DNA 的甲基化，別的酵素不碰' },
    h_same:     { family: 'how',   text: '兩個鏡像一樣有效，所以做出哪一個並不重要' }
  },
  families: {
    kind:  { truth: 'k_both', ask: '這個突變到底是壞掉，還是多出了新功能？' },
    which: { truth: 'w_r',    ask: '新做出來的是哪一個鏡像異構物？' },
    cell:  { truth: 't_2hg',  ask: '這個產物只在實驗室的細胞裡，還是真的腫瘤裡也有？' },
    how:   { truth: 'h_compete', ask: '這個新做出來的東西，是怎麼起作用的？' }
  },

  samples: [
    { id: 's_u87', name: '轉染過的 U87MG 細胞', what: 'cells', cost: 2,
      note: '本身 IDH1 是野生型，分別裝進野生型和 R132H。' },
    { id: 's_ln18', name: '轉染過的 LN-18 細胞', what: 'cells', cost: 2,
      note: '另一株膠質瘤細胞，拿來看結果換株還成不成立。' },
    { id: 's_medium', name: '細胞培養液', what: 'cells', cost: 1,
      note: '細胞泡過的液體，也留了樣。' },
    { id: 's_lysate', name: '細胞裂解液', what: 'cells', cost: 2,
      note: '可以調整野生型和突變型各表現多少。' },
    { id: 's_protein', name: '純化出來的酵素', what: 'cells', cost: 2,
      note: '從大腸桿菌表現、純化，野生型和各種 R132 突變都有。' },
    { id: 's_crystal', name: '酵素的結晶', what: 'cells', cost: 3,
      note: '和 αKG、NADPH、鈣離子一起結晶。' },
    { id: 's_tumors', name: '人類膠質瘤檢體', what: 'cells', cost: 3,
      note: '帶 R132 突變的 12 顆，野生型的 10 顆。' },
    { id: 's_label', name: '同位素標記過的培養液', what: 'cells', cost: 2,
      note: '用全標記的碳-13 麩醯胺酸餵細胞。' },
    { id: 's_kdm', name: '純化的去甲基酵素', what: 'cells', cost: 3,
      note: '線蟲的雙專一性去甲基酵素，加上人的幾個 KDM。可以直接測效價。' },
    { id: 's_tet', name: '轉染過 TET 的細胞', what: 'cells', cost: 2,
      note: '把 TET1 或 TET2 的催化區裝進去，看得到 5hmC。' },
    { id: 's_aml18', name: '十八位病人的骨髓檢體', what: 'banked', cost: 3,
      note: '五十歲以上、染色體正常的急性骨髓性白血病。代謝物和 DNA 都留了。' },
    { id: 's_ecog', name: '臨床試驗留下的 385 位病人檢體', what: 'banked', cost: 4,
      note: 'ECOG E1900 試驗，序列、表現量、甲基化都做在同一批人身上。' },
    { id: 's_glioma20', name: '二十片膠質瘤切片', what: 'banked', cost: 3,
      note: '十片野生型、十片 R132H，同級別。' },
    { id: 's_939', name: '939 顆腫瘤的序列與病歷', what: 'records', cost: 2,
      note: '含 494 顆非中樞神經系統的腫瘤，另有分級、年齡與存活。' }
  ],

  assays: [
    { id: 'a_scan', name: '非標定全掃描質譜', needs: ['cells'], cost: 3,
      note: '不預設找什麼，把看得到的都掃一遍。', blank: '這個方法要代謝物萃取液。' },
    { id: 'a_targeted', name: '標定式三段四極桿質譜定量', needs: ['cells'], cost: 3,
      note: '指定幾種代謝物，精確定量。', blank: '這個方法要代謝物萃取液。' },
    { id: 'a_chiral', name: '衍生化後鏡像分離', needs: ['cells'], cost: 3,
      note: '先衍生化，再用逆相層析把兩個鏡像拉開。', blank: '這個方法要產物或萃取液。' },
    { id: 'a_enzyme', name: '純化酵素動力學', needs: ['cells'], cost: 3,
      note: '親和力和轉換率，兩個方向各測一次。', blank: '這個方法要純化的蛋白。' },
    { id: 'a_nadph', name: '裂解液 NADPH 測定', needs: ['cells'], cost: 2,
      note: 'NADPH 是被做出來還是被消耗掉。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_xtal', name: 'X 光結晶繞射', needs: ['cells'], cost: 3,
      note: '把活性中心的原子位置解出來。', blank: '這個方法要結晶。' },
    { id: 'a_flux', name: '同位素標記追蹤', needs: ['cells'], cost: 3,
      note: '碳原子從哪裡來、經過哪些中間產物。', blank: '這個方法要標記過的培養。' },
    { id: 'a_kinetic', name: '去甲基酵素效價測定', needs: ['cells'], cost: 3,
      note: '算抑制常數，也可以把 αKG 加回去看解不解除。', blank: '這個方法要細胞或純化的酵素。' },
    { id: 'a_blind', name: '盲性代謝物篩檢', needs: ['banked'], cost: 3,
      note: '先測 2HG 對麩胺酸的訊號比，測完才解序。', blank: '這個方法要庫存的檢體。' },
    { id: 'a_seq', name: 'IDH1 與 IDH2 定序', needs: ['banked', 'records'], cost: 2,
      note: '兩個基因的外顯子都讀過。', blank: '這個方法要檢體或序列資料。' },
    { id: 'a_methyl', name: '啟動子甲基化圖譜', needs: ['banked'], cost: 4,
      note: '約一萬四千個啟動子、五萬個 CpG 位，也可以同時看表現量。', blank: '這個方法要庫存的檢體。' },
    { id: 'a_stain', name: '切片染色定量', needs: ['banked', 'cells'], cost: 2,
      note: '5hmC、5mC 與組蛋白標記各染一輪。', blank: '這個方法要切片或細胞。' },
    { id: 'a_life', name: '存活與臨床對照', needs: ['records'], cost: 2,
      note: '把突變狀態對上分級、年齡、共存變異與存活期。', blank: '這個方法要病歷。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一管自己的結果。' },
    { id: 'c_wt', name: '突變型對野生型', note: '同一株細胞、同一批蛋白，兩種版本。' },
    { id: 'c_both', name: '單獨表現對兩者併存', note: '看野生型在旁邊會不會壓住突變型。' },
    { id: 'c_dir', name: '兩個反應方向分開測', note: '異檸檬酸往前，還是 αKG 往回。' },
    { id: 'c_std', name: '對照純標準品', note: '拿已知的東西比位置。' },
    { id: 'c_mut', name: '不同的 R132 突變分開', note: 'H、C、L、S 各測一次。' },
    { id: 'c_akg', name: '加回 αKG 看能不能解除', note: '用細胞吃得進去的 αKG 補回來。' },
    { id: 'c_ent', name: '兩個鏡像分開比', note: 'D 和 L 各算一次。' },
    { id: 'c_blind', name: '先測代謝物再解序', note: '解序的人不知道代謝物的結果。' },
    { id: 'c_tet2', name: '對照 TET2 突變的病人', note: '把兩種突變的病人放在一起比。' }
  ],

  runs: [
    /* ── 壞掉，還是多出新功能 ── */
    { sample: 's_protein', assay: 'a_enzyme', arm: 'c_dir',
      shows: '純化的蛋白，兩個方向各測一次。往前的方向（把異檸檬酸氧化脫羧成 αKG）：R132H 對異檸檬酸和鎂離子的結合力都掉了，催化轉換率降為千分之一。往回的方向（用 NADPH 把 αKG 還原）：只有 R132H 做得到，野生型完全不行，而且 R132H 對 NADPH 和 αKG 的親和力反而更好。',
      rules: ['k_loss', 'k_normal'], supports: ['k_both'],
      src: 'A', where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_lysate', assay: 'a_nadph', arm: 'c_both',
      shows: '裂解液裡：表現 R132H 完全測不到從異檸檬酸來的 NADPH 生成，野生型的量則隨表現量增加——而且兩者一起表現時，野生型造出 NADPH 的能力還會被突變型稍微拉低。反過來測 αKG 造成的 NADPH 消耗，野生型看不到，R132H 有；把野生型放在旁邊並沒有壓住這個消耗，反而還促進了它。作者的解讀是：如果兩個次單元組成一個雙體，野生型那一邊就地做出的 αKG 和 NADPH 正好給突變型那一邊當原料用。',
      rules: ['k_loss', 'k_dominant'], supports: ['k_both'],
      src: 'A', where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_u87', assay: 'a_scan', arm: 'c_wt',
      shows: '不預設找什麼，掃了大約 850 個離子。表現野生型的細胞和親代細胞沒有顯著差別；大多數離子在野生型和 R132H 之間也差不多，六種典型的 TCA 代謝物（檸檬酸、異檸檬酸、αKG、琥珀酸、延胡索酸、蘋果酸）全都 P 大於 0.05。只有三個離子在 R132H 細胞裡明顯增加，每一個都 P 小於 0.001；其中一個的質量和 2HG 完全對上（理論 147.0299，實測 147.0299）。',
      rules: ['k_normal', 't_akg'], supports: ['t_2hg'],
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    /* ── 哪一個鏡像 ── */
    { sample: 's_protein', assay: 'a_chiral', arm: 'c_std',
      shows: '把 R132H 的反應產物用二乙醯-L-酒石酸酐衍生化，就能用逆相層析把 (S) 和 (R) 兩個鏡像拉成兩個峰；先用消旋標準品和 R(−) 標準品確認哪個峰是哪個。R132H 的產物和 R(−)-2HG 那個峰同時出來。',
      rules: ['w_s', 'w_bothiso', 'w_cant'], supports: ['w_r'],
      src: 'A', where: 'Results — Mutant IDH1 directly converts αKG to 2HG；Figure 3b' },

    { sample: 's_tumors', assay: 'a_chiral', arm: 'c_std',
      shows: '腫瘤檢體裡測到的也是 (R)-2HG 這個鏡像。',
      rules: ['w_s'], supports: ['w_r'],
      src: 'A', where: 'Results — 2HG levels are elevated in human glioma samples' },

    /* ── 細胞和腫瘤裡真正改變了什麼 ── */
    { sample: 's_tumors', assay: 'a_targeted', arm: 'c_wt',
      shows: '12 顆帶 R132 突變的腫瘤對 10 顆野生型腫瘤。αKG 的平均值突變組稍低，但沒有統計意義，而且兩組的 αKG 都散佈在一個範圍裡；其他近端的 TCA 代謝物也一樣看不出顯著差別。2HG 則是每一顆帶突變的腫瘤都升高——每公克腫瘤 5 到 35 微莫耳，野生型低一百倍以上，P 小於 0.0001。',
      rules: ['t_akg', 't_some'], supports: ['t_2hg'],
      src: 'A', where: 'Results — 2HG levels are elevated in human glioma samples；Figure 5' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_u87', assay: 'a_targeted', arm: 'c_wt',
      shows: '用標定式質譜把 R132H 細胞裡累積的 2HG 定量出來。',
      rules: [], supports: ['t_2hg'],
      why: '這確認了細胞裡那個東西是 2HG，可是它分不開「壞掉」和「多出新功能」，也不說是哪一個鏡像。',
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels；Figure 1c' },

    { sample: 's_medium', assay: 'a_targeted', arm: 'c_wt',
      shows: '2HG 不只留在細胞裡：表現 R132H 的細胞，培養液裡的 2HG 很快累積起來。野生型細胞和裝了野生型 IDH1 的細胞，培養液裡測不到可觀的量。',
      rules: ['t_inside'], supports: ['t_2hg'],
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels；Figure 1d' },

    { sample: 's_ln18', assay: 'a_scan', arm: 'c_wt',
      shows: '換成另一株 LN-18 膠質瘤細胞，結果一樣：表現 R132H 之後，代謝物裡最主要的差別還是 2HG 升高。',
      rules: ['t_cellline'], supports: ['t_2hg'],
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    { sample: 's_label', assay: 'a_flux', arm: 'c_none',
      shows: '用碳-13 標記的麩醯胺酸餵細胞：2HG 裡的碳來自麩醯胺酸，而且從麩醯胺酸經麩胺酸、αKG 到 2HG 這條路的通量相當高。中心碳代謝沒有看到其他重大改變。',
      rules: [], supports: [],
      why: '這說的是碳從哪裡來，不說酵素是壞掉還是多出新功能，也不說是哪一個鏡像。',
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    { sample: 's_crystal', assay: 'a_xtal', arm: 'c_wt',
      shows: 'R132H 和 αKG、NADPH、鈣離子一起的結晶，解到 2.1 埃。整體四級結構和野生型一樣是閉合的催化構型；R132 這個位置原本像個門閂，換成組胺酸之後活性中心重排，兩個高度保留的殘基 Y139 和 K212′ 位置明顯移位，Y139 的羥基甚至佔住了原本異檸檬酸 β-羧基的位置。',
      rules: [], supports: ['k_both'],
      why: '結構解釋了為什麼會這樣，很漂亮——但要證明「同時失去又獲得」，得靠兩個方向各測一次的酵素活性，不是靠結構。',
      src: 'A', where: 'Results — Structural studies revealed a distinct active site' },

    { sample: 's_protein', assay: 'a_enzyme', arm: 'c_mut',
      shows: '把人類膠質瘤裡其他的 R132 突變也做出來：R132C、R132L、R132S 都同樣獲得了用 NADPH 還原 αKG 的新能力。',
      rules: [], supports: ['k_both'],
      why: '這說明這個性質是這一群突變共有的，不只是 R132H 的個案。它鞏固結論，但本身分不開「壞掉」和「多出新功能」——那還是要兩個方向都測。',
      src: 'A', where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_protein', assay: 'a_targeted', arm: 'c_none',
      shows: '純化的 R132H 加上 αKG 和 NADPH，反應產物經質譜確認就是 2HG；沒有看到 αKG 變成異檸檬酸。',
      rules: [], supports: ['k_both'],
      why: '這證明產物是 2HG，不過質譜對兩個鏡像的質量數完全一樣，所以它分不出是 R 還是 S。要分，得先衍生化。',
      src: 'A', where: 'Results — Mutant IDH1 directly converts αKG to 2HG；Figure 3a' },

    { sample: 's_u87', assay: 'a_scan', arm: 'c_none',
      shows: '一管細胞萃取液掃出大約 850 個離子的相對量。',
      rules: [], supports: [],
      why: '沒有野生型那一管可以比，一整張圖譜說不出哪一個是因為突變才變的。',
      src: 'A', where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    { sample: 's_lysate', assay: 'a_nadph', arm: 'c_none',
      shows: '裂解液裡測得到 NADPH 的變化。',
      rules: [], supports: [],
      why: '不分方向就分不出意義。第三欄要填「兩個反應方向分開測」，否則一個總量會把兩件相反的事抵銷掉。' },

    { sample: 's_tumors', assay: 'a_targeted', arm: 'c_none',
      shows: '腫瘤檢體裡測得到各種 TCA 代謝物的濃度。',
      rules: [], supports: [],
      why: '沒有野生型腫瘤那一組，一串濃度看不出什麼是突變造成的。' },

    { sample: 's_crystal', assay: 'a_enzyme', arm: 'c_none',
      shows: '結晶拿去做動力學會把它溶掉，而且結晶裡的蛋白量不足以測活性。',
      rules: [], supports: [],
      why: '結晶回答結構的問題，活性要用純化的蛋白去測。' },

    { sample: 's_medium', assay: 'a_chiral', arm: 'c_none',
      shows: '培養液裡的 2HG 量夠做衍生化分離。',
      rules: [], supports: [],
      why: '做得出來，但沒有標準品比位置，兩個峰你還是不知道哪個是哪個。第三欄要填「對照純標準品」。' },

    /* ── 另外四組人馬做的，和原本那一組獨立 ── */
    { sample: 's_939', assay: 'a_seq', arm: 'c_mut',
      shows: '939 顆腫瘤裡找到 161 個 IDH1 的體細胞突變，全部落在 R132 這一個殘基：R132H 一百四十二顆、R132C 七顆、R132L 七顆、R132S 四顆、R132G 一顆。R132 以外的外顯子沒有別的體細胞突變。沒有 IDH1 突變的腫瘤裡找到九個 IDH2 突變，全部落在 R172——那正是 IDH1 R132 的對應殘基，位在活性中心，與異檸檬酸形成氫鍵。',
      rules: ['k_normal'], supports: [],
      src: 'B', where: 'Results — Sequence analysis' },

    { sample: 's_lysate', assay: 'a_nadph', arm: 'c_dir',
      shows: '同一件事在 IDH2 上由另一組人再做一次，兩個方向分開測。裝 R172K 的裂解液測不到從異檸檬酸來的 NADPH 生成，和空載一樣；裝野生型的明顯上升。反過來測 αKG 造成的 NADPH 消耗：R172K 明顯增強，空載完全沒有；野生型過量表現也可重複地讓這個消耗稍微上升，但遠不及突變型。',
      rules: ['k_loss', 'k_normal'], supports: ['k_both'],
      src: 'C', where: 'Results — Mutation of IDH2 R172K enhances α-ketoglutarate-dependent NADPH consumption' },

    { sample: 's_ecog', assay: 'a_seq', arm: 'c_wt',
      shows: '385 位六十歲以下的急性骨髓性白血病病人：IDH1 的 R132 突變 6.2%，IDH2 突變 8.6%（R140Q 佔 6.3%、R172K 佔 2.3%）。所有 IDH1 與 IDH2 突變都是異型合子，野生型那一份全部留著；兩個基因的突變在這一批人裡互斥，沒有一位同時帶。帶突變的病人在年齡、性別、骨髓芽細胞比例上和野生型沒有差別。',
      rules: ['k_dominant'], supports: [],
      src: 'E', where: 'Results — Mutations in IDH1 and IDH2 are frequent and mutually exclusive in de novo AML' },

    { sample: 's_aml18', assay: 'a_blind', arm: 'c_blind',
      shows: '十八位五十歲以上、染色體正常的病人。先測 2HG 對麩胺酸的訊號比，測完才解序，解序的人不知道代謝物的結果。九位的 2HG 升高——比 IDH1 突變已知的盛行率高出一截。比值大於 1% 的每一位都帶 IDH1 或 IDH2 突變；比值小於等於 1% 的沒有一位帶。',
      rules: ['t_cellline', 't_some'], supports: ['t_2hg'],
      src: 'C', where: 'Results — 2HG can be used as a screening test for neomorphic IDH mutants' },

    { sample: 's_aml18', assay: 'a_seq', arm: 'c_blind',
      shows: '解序回來：升高的九位裡不到一半帶 IDH1 突變，其餘帶的是 IDH2——而且全部是同一個新位置 R140Q，不是膠質瘤裡的 R172。R140 在 IDH2 的位置對應 IDH1 的 R100，同樣與異檸檬酸的 β 羧基作用。帶 R140Q 的檢體 2HG 累積到野生型最高值的十到一百倍。另一批 78 位連續收案的病人裡，IDH2 突變 15.4% 比 IDH1 的 7.7% 多了一倍（P < 0.05）。',
      rules: ['k_normal'], supports: ['k_both'],
      src: 'C', where: 'Results — 2HG can be used as a screening test for neomorphic IDH mutants' },

    /* ── 鏡像：另外兩條獨立的路 ── */
    { sample: 's_lysate', assay: 'a_chiral', arm: 'c_std',
      shows: '另一組人用完全不同的衍生化法分鏡像：先用 S-(−)-2-丁醇的鹽酸溶液酯化，再用乙酸酐把 2 位的羥基乙醯化，然後上氣相層析質譜。拿市售的 (R) 和 (S) 標準品試這個方法，兩個峰分得很開。用這個方法測，帶 IDH1 R132H 的細胞和帶 IDH2 R172K 的細胞做出來的都只對應 (R) 那一個。',
      rules: ['w_s', 'w_bothiso', 'w_cant'], supports: ['w_r'],
      src: 'C', where: 'Results — Mutant IDH2 produces the (R) enantiomer of 2HG' },

    { sample: 's_kdm', assay: 'a_kinetic', arm: 'c_ent',
      shows: '把兩個鏡像分開算抑制常數。對 H3K4 專一的去甲基酵素 KDM5B：L-2HG 的 Ki 是 0.628 ± 0.036 mM，D-2HG 是 10.87 ± 1.85 mM，差了約十七倍；常用的 αKG 類似物 N-草醯甘胺酸是 0.653 ± 0.128 mM，和 L 那一個幾乎一樣。線蟲的雙專一性去甲基酵素和人的 KDM2A 也都是同樣順序：L 比 D 強。',
      rules: ['w_cant', 'h_same'], supports: [],
      src: 'D', where: 'Results — 2-HG Inhibits the Activity of α-KG-Dependent Histone Demethylases In Vitro' },

    { sample: 's_crystal', assay: 'a_xtal', arm: 'c_ent',
      shows: '把去甲基酵素和 D-2HG 一起結晶，解到 2.1 Å；同一個酵素和 αKG 的結構解到 2.25 Å。兩個疊起來看，D-2HG 的方向和 αKG 幾乎一模一樣，只有一處不同：αKG 用酮基那一端的兩個氧配位二價鐵，D-2HG 用一個氧加一個羥基。鐵由 JmjC 區裡三個高度保守的殘基固定。',
      rules: ['h_toxic', 'w_cant'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Occupies the Same Space as α-KG Does in the Active Site of CeKDM7A' },

    /* ── 它是怎麼起作用的 ── */
    { sample: 's_kdm', assay: 'a_kinetic', arm: 'c_akg',
      shows: '把去甲基酵素、固定量的 D-2HG 和逐步增加的 αKG 放在一起。單看抑制：50 mM 的 D-2HG 是部分抑制，100 mM 幾乎完全抑制。加上 100 μM 的 αKG 仍是部分抑制，把 αKG 加到 300 μM，抑制就解除了。作者說 2HG 的親和力比 αKG 低，原因是羥基對二價鐵的配位比酮基弱。',
      rules: ['h_toxic'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Inhibits the Activity of α-KG-Dependent Histone Demethylases In Vitro' },

    { sample: 's_u87', assay: 'a_kinetic', arm: 'c_akg',
      shows: '換到細胞裡。給 U87MG 細胞穿得過膜的 2HG，細胞內 2HG 明顯累積，H3K9 的雙甲基化上升五倍、H3K79 的雙甲基化上升十倍；再給穿得過膜的 αKG，兩個都退回去。把 R132H 裝進同一株細胞：野生型讓 αKG 升高 20%，R132H 讓 αKG 掉掉將近 60%、D-2HG 升高，H3K4 單甲基、H3K4 三甲基、H3K9 雙甲基、H3K27 雙甲基、H3K79 雙甲基全部上升，加回 αKG 同樣退回去。',
      rules: ['h_toxic', 'h_dna'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Inhibits the Activity of Multiple Histone Demethylases In Vivo' },

    { sample: 's_u87', assay: 'a_kinetic', arm: 'c_none',
      shows: '再看兩個和甲基化無關的 αKG 酵素。把 IDH1 敲低，HIF-1α 升高、血管抑素下降；用草醯蘋果酸抑制也一樣；過量表現野生型 IDH1 則反過來。裝 R132H 進 U87MG，HIF-1α 隨劑量升高、血管抑素下降，連 R132H 的表現量只跟細胞自己的野生型差不多時就看得到，而第十八型膠原蛋白的 mRNA 沒有變。',
      rules: ['h_dna'], supports: ['h_compete'],
      src: 'D', where: 'Results — α-KG-dependent prolyl hydroxylases and collagen prolyl-4-hydroxylases are inhibited by reduced IDH1 activity or R132H' },

    { sample: 's_tet', assay: 'a_kinetic', arm: 'c_none',
      shows: '加了穿膜的 D-2HG，再加上 DMOG（另一個 αKG 類似物）或把 PHD2 敲低，HIF-1α 並沒有再往上。用氯化鈷處理則累積到比這兩者高得多，所以不是已經到頂。反過來，在缺氧的細胞裡——那裡限制 PHD 的是氧氣而不是 αKG 的結合——加 2HG 就讓 HIF-1α 再往上一截。',
      rules: ['h_toxic'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Treatment Inhibits PHD and C-P4H' },

    { sample: 's_tet', assay: 'a_kinetic', arm: 'c_ent',
      shows: '體外直接測 TET。不給 αKG，5mC 轉成 5hmC 的反應完全停掉。給 0.1 mM 的 αKG 再加 10 mM 的 D-2HG，TET2 被抑制三成；加到 50 mM 抑制八成三。TET1 比較不敏感，同樣兩個濃度各掉 28% 和 47%。L-2HG 強得多，10 mM 就把 TET1 和 TET2 的活性大半壓掉。',
      rules: ['h_same'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Inhibits the Activity of TET 5-Methylcytosine Hydroxylases' },

    { sample: 's_tet', assay: 'a_stain', arm: 'c_wt',
      shows: '把 TET1 或 TET2 的催化區裝進細胞，5hmC 的訊號明顯出來。再加一份野生型的 IDH1 或 IDH2，TET2 做出來的 5hmC 又增加 149% 和 166%——αKG 是限速的。換成腫瘤身上的突變：R132H 讓 TET2 的 5hmC 掉七成，IDH2 的 R140Q 和 R172K 各掉 66%。TET1 那一組一樣，野生型加成 222% 和 203%，三個突變各掉 60%、69%、68%。',
      rules: ['h_toxic'], supports: ['h_compete'],
      src: 'D', where: 'Results — Ectopic Expression of Tumor-Derived IDH1 and IDH2 Mutants Reduces TET-Catalyzed 5hmC Production' },

    { sample: 's_kdm', assay: 'a_kinetic', arm: 'c_none',
      shows: '用草醯蘋果酸——IDH1 和 IDH2 的競爭性抑制劑——處理細胞，H3K4 三甲基、H3K9 雙甲基、H3K27 雙甲基、H3K79 雙甲基都隨劑量上升，H3K4 單甲基也小幅上升；把 IDH1 敲低也一樣。這兩種處理都是把 αKG 壓低，而完全沒有 2HG 累積。',
      rules: [], supports: ['h_compete'],
      src: 'D', where: 'Results — Reduction of IDH Results in an Inhibition of Histone Demethylases' },

    /* ── 真的腫瘤裡：另外兩批病人 ── */
    { sample: 's_glioma20', assay: 'a_stain', arm: 'c_wt',
      shows: '二十片同級別的膠質瘤切片，十片野生型、十片 R132H。帶突變的 5hmC 明顯低：相對強度 4.27 ± 1.62 對 8.04 ± 3.97（P = 0.013）。5mC 反過來明顯高：6.33 ± 3.02 對 3.75 ± 1.49（P = 0.017）。H3K79 的雙甲基化在帶突變的切片裡也明顯升高，血管抑素則明顯較少。',
      rules: ['t_cellline'], supports: ['h_compete'],
      src: 'D', where: 'Results — 2-HG Inhibits the Activity of TET 5-Methylcytosine Hydroxylases' },

    { sample: 's_ecog', assay: 'a_methyl', arm: 'c_wt',
      shows: '385 位病人的啟動子甲基化圖譜，約一萬四千個啟動子、五萬個 CpG 位。不預設分組做分群，帶 IDH1 或 IDH2 突變的病人自己聚成一起。和野生型比，45 個區域有差異，全部都是高甲基化，沒有一個是低甲基化；能查到表現量的三十個基因裡二十三個（77%）被壓低。和十一位健康人的正常骨髓 CD34 細胞比，154 個基因穩定有差異，同樣全部是高甲基化。這個特徵在另一批 344 位病人（68 位帶突變）身上重現。',
      rules: ['t_cellline'], supports: ['h_compete'],
      src: 'E', where: 'Results — Hypermethylation is the dominant feature of IDH1/2 mutant AMLs' },

    { sample: 's_ecog', assay: 'a_seq', arm: 'c_tet2',
      shows: '把十一個已知常見的突變基因一起查。IDH1、IDH2 和 TET2 在這一批人裡都有相當比例，可是沒有一位同時帶 IDH 突變和 TET2 突變：57 位 IDH 突變病人裡 0 位帶 TET2 突變，300 位 IDH 野生型裡有 28 位帶（左尾 Fisher P = 0.009）。TET2 本身是依賴 αKG 和二價鐵的雙氧酵素。TET2 突變病人的高甲基化特徵有 79 個基因（61%）和 IDH 突變的重疊。',
      rules: ['h_toxic'], supports: ['h_compete'],
      src: 'E', where: 'Results — Mutations in IDH1/2 are mutually exclusive with mutations in TET2' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_lysate', assay: 'a_nadph', arm: 'c_wt',
      shows: '換一組人、換一株細胞（寡樹突細胞瘤的細胞株）再測一次 NADPH 的生成：裝野生型的 IDH1 或 IDH2 都讓 NADPH 明顯上升，裝突變型的只看得到細胞自己本來的活性。測過的突變涵蓋病人身上 88% 的 IDH1 突變和 100% 的 IDH2 突變。這組人在討論裡親手寫下一句話：測到活性消失不等於這個突變是失能的——擋住異檸檬酸的突變蛋白，有可能改用別的、還不知道的受質，那就是獲得而不是失去。',
      rules: [], supports: [],
      why: '這一管只量了一個方向，所以分不開「純粹壞掉」和「壞掉又多出新功能」——這正是這組人自己點出來的缺口。要分開，得把反方向也量一次。',
      src: 'B', where: 'Results — Sequence analysis；Discussion' },

    { sample: 's_939', assay: 'a_life', arm: 'c_wt',
      shows: '帶 IDH 突變的膠質瘤病人活得比較久：第四級的中位總存活 31 個月對 15 個月（log-rank P = 0.002），退化性星狀細胞瘤 65 個月對 20 個月（P < 0.001）。帶突變的病人也年輕得多，第四級的中位年齡 32 歲對 59 歲。',
      rules: [], supports: [],
      why: '這些數字講的是「帶這個突變的病人後來怎麼了」，不是「這個酵素做了什麼」。活得久也可以是因為那一類腫瘤本來就長得慢。這幾題問的是酵素。',
      src: 'B', where: 'Results — Sequence analysis' },

    { sample: 's_939', assay: 'a_seq', arm: 'c_none',
      shows: '21 顆第一級的毛細胞型星狀細胞瘤、2 顆第一級的巢下巨細胞型星狀細胞瘤、30 顆第二級的室管膜瘤、55 顆髓母細胞瘤，還有 494 顆非中樞神經系統的腫瘤，一個 R132 突變都沒有。',
      rules: [], supports: [],
      why: '這是「哪些腫瘤沒有這個突變」。知道它專屬於某幾種腫瘤很有用，可是它不告訴你這個酵素在帶突變的腫瘤裡做了什麼。',
      src: 'B', where: 'Results — Sequence analysis' },

    { sample: 's_939', assay: 'a_life', arm: 'c_mut',
      shows: '帶突變的退化性星狀細胞瘤和第四級腫瘤裡，八成同時帶 TP53 突變，只有 3% 帶 PTEN、EGFR 或 CDKN2A/B 的變異；野生型反過來，TP53 只有 18%，那四個基因有 74%（兩個比較都 P < 0.001）。帶突變的寡樹突腫瘤有 45/53（85%）掉了 1p 和 19q，野生型一顆都沒有。另外，七顆有低級別和高級別配對檢體的腫瘤，兩邊都驗到同一個 IDH1 突變，七顆全部如此。',
      rules: [], supports: [],
      why: '這張表講的是這個突變和哪些別的變異一起出現、發生得多早。同時出現不等於因果，發生得早也不等於機制。',
      src: 'B', where: 'Results — Sequence analysis' },

    { sample: 's_ecog', assay: 'a_methyl', arm: 'c_tet2',
      shows: '同一批人改做表現量分群：不預設分組的話，IDH 突變的病人並沒有聚成自己的群，和甲基化那一邊的結果不一樣。九成三在 IDH 突變病人身上異常表現的基因，在 TET2 突變病人身上也異常。',
      rules: [], supports: [],
      why: '這是一個漂亮的陰性結果：這個化學的影響落在甲基體上比落在轉錄體上更專一。可是它沒有排除任何一個可能——沒有分群也可以只是別的突變把訊號蓋掉了。',
      src: 'E', where: 'Results — Integrative analysis reveals gene networks perturbed in IDH1/2 mutant AMLs' },

    { sample: 's_ecog', assay: 'a_stain', arm: 'c_none',
      shows: '拿帶 AML1-ETO 融合基因的病人做同樣的分析當對照：和健康人的 CD34 細胞比，他們也有一組明顯的高甲基化特徵；但和其他病人比，就看不到整體的高甲基化。',
      rules: [], supports: [],
      why: '這個對照說明「整體高甲基化」是 IDH 和 TET2 專屬的，不是每一種白血病都有。它讓前面那個結果更可信，但它自己沒有排除這幾題的任何一個對手。',
      src: 'E', where: 'Results — TET2 mutant AMLs display an overlapping hypermethylation signature with IDH1/2 mutant AMLs' },

    { sample: 's_label', assay: 'a_flux', arm: 'c_wt',
      shows: '用全標記的碳-13 麩醯胺酸餵細胞，再測檸檬酸。帶五個碳-13 的檸檬酸來自 αKG 的還原羧化，帶四個的來自正常的循環方向。用兩支獨立的 siRNA 把 IDH2 打掉，帶五個的明顯減少，帶四個的完全沒變；打掉 IDH3 則反過來，帶五個的增加，帶四個的沒變。',
      rules: [], supports: [],
      why: '這解釋了為什麼每一顆腫瘤都留著一份野生型——野生型那一份有它自己的工作。這一題問的是突變那一份做了什麼，兩者是不同的問題。',
      src: 'C', where: 'Results — IDH2 is critical for proliferating cells' },

    { sample: 's_glioma20', assay: 'a_seq', arm: 'c_none',
      shows: '二十片切片的 IDH1 定序回來，十片 R132H、十片野生型，和原本的分組一致。',
      rules: [], supports: [],
      why: '這是在確認分組沒有標錯，是該做的功課。確認完了，你還是得去測那些切片上的東西。',
      src: 'D', where: 'Results — R132H Mutation of IDH1 Alters Histone Methylation in Human Glioma Cells and Tumor Samples' },

    { sample: 's_glioma20', assay: 'a_blind', arm: 'c_none',
      shows: '二十片切片做 2HG 的訊號比，帶突變的那十片都比較高。',
      rules: [], supports: [],
      why: '這十片本來就是照 IDH1 基因型挑出來的，所以帶突變的 2HG 高是預期中的事，沒有加上新東西。要分開可能，得看沒有先照基因型挑過的檢體。',
      src: 'D', where: 'Results — R132H Mutation of IDH1 Alters Histone Methylation in Human Glioma Cells and Tumor Samples' },

    { sample: 's_crystal', assay: 'a_kinetic', arm: 'c_none',
      shows: '結晶拿去測效價，數字和純化蛋白那一管差不多。',
      rules: [], supports: [],
      why: '結晶是用來看原子位置的。拿它測活性只是把同一件事再做一次。' },

    { sample: 's_ecog', assay: 'a_blind', arm: 'c_none',
      shows: '這一批檢體留的是 DNA 和 RNA，不是代謝物萃取液，做不出可靠的 2HG 對麩胺酸比值。',
      rules: [], supports: [],
      why: '這一批檢體回答不了代謝物的問題。先看手上的檢體留了什麼，再決定要做什麼。' }
  ],

  items: [
    { id: 'waveform', name: '牆上的波形圖', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'curve', title: '兩個峰', pts: [[0, 0.1], [2, 0.9], [3, 0.2], [5, 0.88], [7, 0.1]], open: false, xlab: '時間' },
      look: '一張放大的波形圖釘在牆上，兩個峰高度幾乎一樣。辛國棟說這是他訓練新人的第一張圖：「高度一樣不代表是同一個聲音。你要去看它什麼時候出來。」',
      opens: { samples: ['s_protein'], assays: ['a_chiral'] } },

    { id: 'reference', name: '一盒標準音源帶', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '標準音源', rows: [['已知的', '先放一次'], ['未知的', '再放一次'], ['對位置', '才算認出'] ] },
      look: '盒子裡是一排標好頻率的音源帶。辛國棟說遇到認不出的聲音，他會先放已知的那一卷：「你要有一個對得上的東西，不然你永遠只是在猜。」',
      opens: { assays: ['a_chiral'] } },

    { id: 'faders', name: '兩軌推桿', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'rows', title: '兩軌', rows: [['只推左軌', '一種結果'], ['只推右軌', '另一種'], ['一起推', '會抵銷'] ] },
      look: '混音台上兩軌的推桿一高一低。辛國棟說有一次他把兩軌一起推，總音量沒變，他差點以為什麼都沒發生——「其實一邊變大一邊變小，剛好抵銷。要分開聽。」',
      opens: { samples: ['s_lysate', 's_protein'], assays: ['a_nadph', 'a_enzyme'] } },

    { id: 'survey', name: '一疊全頻掃描紙', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'scatter', xlab: '質量', ylab: '相對量', note: '大約 850 個離子' },
      look: '一疊列印出來的全頻掃描，密密麻麻。辛國棟說這種圖他只看一件事：「哪幾個地方跟上一張不一樣。其他的看了也沒用。」',
      opens: { samples: ['s_u87', 's_ln18', 's_medium'], assays: ['a_scan', 'a_targeted'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'cyto', dense: true, tag: '2HG', axes: ['相對量'] },
      look: '螢幕上停著一張層析圖，兩個峰靠得很近。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_tumors', 's_crystal', 's_label'], assays: ['a_xtal', 'a_flux'] } },

    { id: 'niece', name: '姪女留下的病歷夾', at: [2.6, -6.0], is: 'chart',
      art: { kind: 'rows', title: '手上有哪幾批人', rows: [['939 顆腫瘤', '序列與病歷'], ['385 位病人', '序列、表現、甲基化'], ['18 位病人', '先代謝物，後序列'] ] },
      look: '一只牛皮紙夾，裡面是姪女從神經腫瘤科和血液科借來的幾批資料。她在封面寫了一行：三批人互不相干，所以同一句話如果三批都成立，就不是某一批的巧合。',
      opens: { samples: ['s_939', 's_ecog', 's_aml18'], assays: ['a_seq', 'a_life', 'a_blind', 'a_methyl'] } },

    { id: 'slidebox', name: '病理科借來的切片盒', at: [2.6, -2.6], is: 'card',
      art: { kind: 'rows', title: '盒裡的東西', rows: [['二十片切片', '十片對十片'], ['純化的酵素', '可以直接測'], ['裝了 TET 的細胞', '看得到 5hmC'] ] },
      look: '扁扁的木盒，一格一格排著玻片，旁邊兩管冰著的東西貼了手寫標籤。辛國棟說這盒子讓他想起他的音源帶盒：要分出兩種聲音，你得先有兩種都在手上。',
      opens: { samples: ['s_glioma20', 's_kdm', 's_tet'], assays: ['a_stain', 'a_kinetic'] } }
  ],

  cast: [
    { id: 'client', name: '辛國棟', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '壞掉的東西怎麼會多做出東西來？我這行沒見過這種事——壞掉的機器只會少東西。',
        mid: '你查。我只想知道一件事：那個酵素到底是少了什麼，還是多了什麼。',
        done: '原來是兩件事一起。少了一個方向，多了一個反方向——這台機器我懂了。'
      },
      asks: [
        { id: 'q_peaks', cost: 0, q: '兩個峰一樣高，您怎麼分？',
          a: '看它什麼時候出來。高度會騙人，時間不會——前提是你先放過一次已知的。' },
        { id: 'q_fader', cost: 0, q: '那次兩軌一起推呢？',
          a: '總音量沒變，我差點以為什麼都沒發生。一邊變大一邊變小，剛好抵銷。要分開聽。' },
        { id: 'q_std', cost: 1, q: '沒有標準音源帶會怎樣？', needs: 'reference',
          a: '你會指著一個峰說「這應該是」。應該不算認出來。' }
      ] },

    { id: 'mentor', name: '佘佩琳', role: '癌症代謝研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這個突變是壞掉還是多出新功能、新做出來的是哪一個鏡像、還有細胞和腫瘤裡真正改變的是什麼。',
        mid: '前人說這是功能喪失。他們只測了一個方向——這句話你要自己去驗。',
        done: '這三行，站得住。'
      },
      asks: [
        { id: 'q_dir', cost: 1, q: '為什麼要兩個方向都測？',
          a: '因為一個酵素可以同時少一個反應、多一個反方向的反應。只測一個方向，你看到的就只有「少」。',
          opens: { samples: ['s_protein'], assays: ['a_enzyme'] } },
        { id: 'q_single', cost: 1, q: '腫瘤裡只有一份基因突變，這有什麼意義？',
          a: '意義很大。如果純粹是壞掉，留著的那一份正常基因應該還能做事。所以你要測「兩份併存」的時候會發生什麼。',
          opens: { samples: ['s_lysate'], assays: ['a_nadph'] } },
        { id: 'q_chiral', cost: 1, q: '質譜為什麼分不出鏡像？',
          a: '因為兩個鏡像的質量數一模一樣。要分開，得先用衍生化讓它們在管柱上跑出不同的時間，再拿標準品比位置。',
          opens: { assays: ['a_chiral'] } },
        { id: 'q_untarget', cost: 1, q: '為什麼要用不預設目標的掃描？',
          a: '因為如果只去找你想到的那幾種代謝物，你永遠不會發現一個沒有人想到的東西。',
          opens: { assays: ['a_scan'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '阮柏睿', role: '質譜核心技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一張圖譜自己站著，說不出哪一個峰是因為突變才出現的。' },
        { id: 'q_mass', cost: 1, q: '質量對上就算認出來了嗎？',
          a: '不算。質量對上只是第一步，你還要滯留時間也對上，而且要拿純標準品打一次確認。',
          opens: { assays: ['a_targeted'] } },
        { id: 'q_tumor', cost: 1, q: '腫瘤檢體要怎麼比？',
          a: '帶突變的和野生型的要分成兩組一起測。我們手上是 12 顆對 10 顆。',
          opens: { samples: ['s_tumors'] } }
      ] }
  ],

  board: {
    title: '給辛國棟的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'kind', family: 'kind', label: '這個突變做了什麼',
        options: [
          { id: 'A', text: '同時失去原本的反應，又獲得一個方向相反的新反應' },
          { id: 'B', text: '純粹是壞掉，功能喪失' },
          { id: 'C', text: '酵素活性其實沒有改變' },
          { id: 'D', text: '正常那一份會把突變的新活性壓下去，所以單帶一份不會有影響' }
        ] },
      { id: 'which', family: 'which', label: '新做出來的是哪一個鏡像',
        options: [
          { id: 'A', text: 'R(−) 那一個，和標準品同時出來' },
          { id: 'B', text: 'S(+) 那一個' },
          { id: 'C', text: '兩種都做' },
          { id: 'D', text: '質譜分不出來，沒辦法回答' }
        ] },
      { id: 'how', family: 'how', label: '它是怎麼起作用的',
        options: [
          { id: 'A', text: '它佔住 αKG 的位置：結構上疊在同一個空間，配位鐵的從酮基換成羥基；凡是靠 αKG 工作的酵素都被擋，加回 αKG 就解除' },
          { id: 'B', text: '它就是一種毒，把細胞整體弄壞' },
          { id: 'C', text: '它只影響 DNA 的甲基化，別的酵素不碰' },
          { id: 'D', text: '兩個鏡像一樣有效，做出哪一個不重要' }
        ] },
      { id: 'cell', family: 'cell', label: '這個產物只在細胞裡，還是腫瘤裡也有',
        options: [
          { id: 'A', text: '真的腫瘤裡也有，每一顆帶突變的都升高；換一株細胞也成立，而且會分泌到細胞外' },
          { id: 'B', text: 'αKG 明顯下降才是關鍵' },
          { id: 'C', text: '這只是 U87MG 那一株的特性' },
          { id: 'D', text: '只有一部分帶突變的腫瘤會升高' },
          { id: 'E', text: '只留在細胞裡，不會跑到細胞外' }
        ] }
    ],
    reply: {
      kind: '少了一個方向，多了一個反方向。兩軌一起推，總量看不出來——我就說要分開聽。',
      which: '和標準品同時出來，那才算認出來。我教新人就是教這個。',
      cell: '不只在你們的培養皿裡——真的腫瘤裡也有，而且還會漏出來。這我聽得懂。',
      how: '它不是把機器砸了，它是插在同一個插孔上。我那行叫搶軌——把原本該插的插回去，聲音就回來了。你說加回去就解除，那我完全懂。'
    }
  },

  papers: [
    { key: 'A', short: 'Dang 2009', role: '把 2HG 找出來的那一篇：全掃描質譜、純化酵素的兩個方向、鏡像分離',
      authors: 'Dang L, White DW, Gross S, et al.',
      title: 'Cancer-associated IDH1 mutations produce 2-hydroxyglutarate',
      journal: 'Nature', year: 2009, vol: '462', pages: '739-744', pmid: '19935646' },
    { key: 'B', short: 'Yan 2009', role: '939 顆腫瘤的序列與酵素活性。它量到的是活性消失，而且在討論裡親手寫下另一個可能',
      authors: 'Yan H, Parsons DW, Jin G, et al.',
      title: 'IDH1 and IDH2 mutations in gliomas',
      journal: 'N Engl J Med', year: 2009, vol: '360', pages: '765-773', pmid: '19228619' },
    { key: 'C', short: 'Ward 2010', role: '另一組人、另一種衍生化法：IDH2 的突變也做同一件事，而且 2HG 可以反過來當篩檢',
      authors: 'Ward PS, Patel J, Wise DR, et al.',
      title: 'The common feature of leukemia-associated IDH1 and IDH2 mutations is a neomorphic enzyme activity converting alpha-ketoglutarate to 2-hydroxyglutarate',
      journal: 'Cancer Cell', year: 2010, vol: '17', pages: '225-234', pmid: '20171147' },
    { key: 'D', short: 'Xu 2011', role: '它怎麼起作用：結構、競爭、加回 αKG 就解除，以及兩個鏡像的效價差了十七倍',
      authors: 'Xu W, Yang H, Liu Y, et al.',
      title: 'Oncometabolite 2-hydroxyglutarate is a competitive inhibitor of alpha-ketoglutarate-dependent dioxygenases',
      journal: 'Cancer Cell', year: 2011, vol: '19', pages: '17-30', pmid: '21251613' },
    { key: 'E', short: 'Figueroa 2010', role: '385 位病人的甲基化圖譜與 TET2 的互斥，把細胞裡的化學接到病人身上',
      authors: 'Figueroa ME, Abdel-Wahab O, Lu C, et al.',
      title: 'Leukemic IDH1 and IDH2 mutations result in a hypermethylation phenotype, disrupt TET2 function, and impair hematopoietic differentiation',
      journal: 'Cancer Cell', year: 2010, vol: '18', pages: '553-567', pmid: '21130701' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文來自四組互不相干的人馬，所以同一句話在幾批檢體上都成立時，它就不是某一批的巧合。辛國棟與河岸錄音室是為教學而寫。'
};
