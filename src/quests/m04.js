/* M04　被裁掉的半行字
   老校對說，最難抓的錯不是錯字，是從別頁裁來、還倒著貼上去的半行字。它文法通順，
   字也都是對的，只有讀過原稿的人會停下來。

   科學依據：Soda M 等人，在非小細胞肺癌中找到具轉形能力的 EML4-ALK 融合基因
   （Nature 2007;448:561-566，PMID 17625570）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。印刷廠和老校對是為教學而寫。

   這一關的三個問題各有一個陷阱。第一個：找到一個融合基因不等於它會致癌，要有
   激酶死掉的那個對照才說得出口。第二個：兩個基因在同一條染色體上、方向相反，
   看起來就是倒轉——可是在最早那位病人身上，反向的接點始終沒驗到，論文自己寫
   「還沒有定論」。第三個：那支抑制劑原本是為另一個激酶開發的。 */

export default {
  id: 'm04', hall: 1, door: 3,
  title: '被裁掉的半行字',
  subtitle: '半行字從別頁裁來，還是倒著貼的？',
  client: {
    name: '阮昌霖', is: '做了三十五年的印刷廠校對，兒子在做肺癌的分子診斷',
    asks: '最難抓的錯不是錯字。是從別頁裁來、倒著貼上去的半行字——文法通順，字也都對。我兒子說有種肺癌就是這樣接出來的，我想知道他們怎麼證明的。'
  },
  room: { shell: 'study', light: 'dusk', dress: 'archive' },
  budget: { credits: 60, label: '試劑與動物房額度', topup: 10 },

  hypotheses: {
    d_kinase:  { family: 'drive', text: '會致癌，而且要靠它的激酶活性：把 ATP 結合位改掉一個胺基酸，群落不長、腫瘤不長、細胞也不能獨立生長' },
    d_pass:    { family: 'drive', text: '只是碰巧跟著出現的，不會致癌' },
    d_nokin:   { family: 'drive', text: '會致癌，但跟激酶活性無關' },
    d_lab:     { family: 'drive', text: '這個融合只在實驗室的構築裡存在，真的病人檢體裡驗不到' },

    r_inv:     { family: 'join', text: '兩個基因在同一條染色體短臂上、方向相反，所以是倒轉接起來的；第二型的一位病人身上同時驗到兩個方向的接點，但最早那一位病人的反向接點找不到，所以他那一例還沒有定論' },
    r_trans:   { family: 'join', text: '是兩條不同染色體之間的轉位' },
    r_dup:     { family: 'join', text: '是基因重複造成的' },
    r_settled: { family: 'join', text: '每一位病人都已經證明是單純的倒轉' },

    u_both:    { family: 'use',  text: '它和已知的那個受器突變幾乎不重疊，是一個新的亞群；而且擋掉它的激酶就能殺死靠它活的細胞——不過那支抑制劑原本是為另一個激酶開發的' },
    u_overlap: { family: 'use',  text: '它和那個受器突變出現在同一群病人身上' },
    u_allcan:  { family: 'use',  text: '其他癌症也有，不是肺癌專屬' },
    u_blind:   { family: 'use',  text: '檢體裡驗不出來，臨床上用不上' },

    f_many:    { family: 'fail', text: '不是一個原因。約三到四成的病人在激酶口袋附近長出第二個突變，而且位置各不相同、對下一代抑制劑的反應也各不相同；有的是融合基因拷貝數增加；有的換了一個完全不同的驅動基因，連原來的融合都驗不到了；還有一部分什麼都找不到' },
    f_one:     { family: 'fail', text: '就是那個把關位置的突變，每個病人都一樣' },
    f_weak:    { family: 'fail', text: '帶抗藥突變的細胞長得比較弱，停藥就會退回去' },
    f_dose:    { family: 'fail', text: '把藥的劑量或血中濃度提高就能解決' }
  },
  families: {
    drive: { truth: 'd_kinase', ask: '這個融合基因真的會致癌嗎？' },
    join:  { truth: 'r_inv',    ask: '這兩半是怎麼接起來的？' },
    use:   { truth: 'u_both',   ask: '這能拿來做什麼？' },
    fail:  { truth: 'f_many',   ask: '這支藥後來為什麼失效？' }
  },

  samples: [
    { id: 's_tumor', name: '那一位病人的肺癌檢體', what: 'cells', cost: 2,
      note: '六十二歲男性、有抽菸史，手術切下來的肺腺癌。' },
    { id: 's_lib', name: '從檢體做出來的表現庫', what: 'cells', cost: 4,
      note: '反轉錄病毒載體，超過 140 萬個互不相同的質體。' },
    { id: 's_dna', name: '那一位病人的基因體 DNA', what: 'cells', cost: 2,
      note: '可以去找接點在哪一段。' },
    { id: 's_cons', name: '一整組表現構築', what: 'cells', cost: 3,
      note: '野生型的兩個親代基因、融合基因、把 ATP 結合位改掉的那一個、另一種已知的融合、一個陽性對照。' },
    { id: 's_del', name: '刪掉不同區段的構築', what: 'cells', cost: 3,
      note: '把融合蛋白前半段的三個區段各刪掉一個。' },
    { id: 's_dep', name: '靠生長因子才活的小鼠細胞', what: 'cells', cost: 3,
      note: '抽掉生長因子就不長，除非裝進會自己推它的東西。' },
    { id: 's_panel', name: '連續收案的肺癌檢體', what: 'cells', cost: 3,
      note: '同一家醫院連續收進來的一批，另外還有一批不同來源的。' },
    { id: 's_other', name: '其他四種癌症的檢體', what: 'cells', cost: 3,
      note: '血癌、淋巴癌、胃癌、大腸癌，一共兩百多份。' },
    { id: 's_sputum', name: '痰液', what: 'cells', cost: 2,
      note: '可以把已知數目的帶融合基因細胞摻進去。' },
    { id: 's_mice', name: '無胸腺小鼠', what: 'cells', cost: 4,
      note: '皮下打進細胞，看長不長得出腫瘤。' },

    { id: 's_tg', name: '肺部專一表現這個融合的轉殖小鼠', what: 'cells', cost: 4,
      note: '用一個只在肺泡上皮細胞開的啟動子去驅動融合基因，建了好幾條獨立的鼠系。' },
    { id: 's_trial', name: '一個早期臨床試驗的病人紀錄', what: 'records', cost: 3,
      note: '八十二位帶這個重排的晚期病人，絕大多數之前都治療過。' },
    { id: 's_screen', name: '一千五百份連續送檢的肺癌檢體', what: 'cells', cost: 2,
      note: '試驗規定不限制組織亞型，來者都收。' },
    { id: 's_ffpe', name: '試驗病人留下的蠟塊組織', what: 'cells', cost: 3,
      note: '三十一位有足夠蠟塊可以做分子分析，其中二十五位夠做抗體染色。' },
    { id: 's_relapse', name: '用藥後復發才重新取的檢體', what: 'cells', cost: 4,
      note: '兩組人各自收了一批，一組十八位、一組十四位。多數是在還在用藥時或停藥一個月內取的。' },
    { id: 's_baf', name: '把每一種抗藥突變分別裝進去的細胞', what: 'cells', cost: 3,
      note: '一種背景、一次只裝一個突變，另外留一管什麼都不裝的當對照。' },
    { id: 's_crline', name: '在藥裡慢慢養出來的抗藥細胞株', what: 'cells', cost: 3,
      note: '同一株敏感細胞養了四個月以上，獨立長出三條抗藥的。' }
  ],

  assays: [
    { id: 'a_focus', name: '群落轉形測定', needs: ['cells'], cost: 3,
      note: '把東西裝進纖維母細胞，養三週看會不會長出轉形的群落。', blank: '這個方法要細胞或構築。' },
    { id: 'a_xeno', name: '小鼠腫瘤形成', needs: ['cells'], cost: 4,
      note: '皮下注射，二十天後看腫瘤。', blank: '這個方法要帶腫瘤的動物。' },
    { id: 'a_rtpcr', name: '反轉錄 PCR 與定序', needs: ['cells'], cost: 2,
      note: '從 RNA 找融合的轉錄本，再定序確認。', blank: '這個方法要檢體的 RNA。' },
    { id: 'a_gpcr', name: '基因體 PCR 與定序', needs: ['cells'], cost: 3,
      note: '直接在 DNA 上找斷點和接點。', blank: '這個方法要基因體 DNA。' },
    { id: 'a_exon', name: '外顯子定序', needs: ['cells'], cost: 3,
      note: '把另外那幾個已知的致癌基因熱點定序。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_ip', name: '免疫沉澱與蛋白交互作用', needs: ['cells'], cost: 3,
      note: '兩個標籤互相拉，看蛋白會不會聚成對。', blank: '這個方法要表現過的細胞。' },
    { id: 'a_kin', name: '體外激酶活性測定', needs: ['cells'], cost: 3,
      note: '拉下來的蛋白加上受質胜肽，量它磷酸化的能力。', blank: '這個方法要表現過的細胞。' },
    { id: 'a_grow', name: '生長曲線與抑制劑測試', needs: ['cells'], cost: 3,
      note: '數細胞，也可以加抑制劑做濃度梯度。', blank: '這個方法要會長的細胞。' },

    { id: 'a_ct', name: '連續電腦斷層', needs: ['cells', 'records'], cost: 3,
      note: '固定在第零天、第十一天、第二十五天各掃一次，同一個切面比。', blank: '這個方法要活體或影像紀錄。' },
    { id: 'a_resp', name: '治療反應判定', needs: ['records'], cost: 2,
      note: '依標準判定部分緩解、完全緩解或疾病穩定，再算比例。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_kdseq', name: '激酶區定序', needs: ['cells'], cost: 3,
      note: '只定激酶區那幾個外顯子，必要時再做等位基因專一的 PCR。', blank: '這個方法要檢體的核酸。' },
    { id: 'a_fish', name: '螢光原位雜交與拷貝數', needs: ['cells'], cost: 3,
      note: '看重排在不在，也數每個細胞有幾份。', blank: '這個方法要組織切片或細胞。' },
    { id: 'a_rtk', name: '受體激酶磷酸化陣列', needs: ['cells'], cost: 4,
      note: '一次看四十幾個受體激酶的磷酸化，再用免疫墨點確認。', blank: '這個方法要會長的細胞。' },
    { id: 'a_panel', name: '多重基因型判定', needs: ['cells'], cost: 3,
      note: '一次判十四個癌症相關基因的熱點，靈敏度高。', blank: '這個方法要檢體的核酸。' },
    { id: 'a_fit', name: '相對適應度測定', needs: ['cells'], cost: 3,
      note: '不加藥的情況下，帶突變和不帶突變的各自長多快。', blank: '這個方法要會長的細胞。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_cons', name: '一整組構築一起比', note: '兩個野生型親代、融合、激酶改掉的那一個，全部一起跑。' },
    { id: 'c_healthy', name: '對照健康人的 DNA', note: '同一組引子，換成沒有病的人。' },
    { id: 'c_recip', name: '同時找反向的接點', note: '正向的接點之外，也去找倒過來那一邊。' },
    { id: 'c_other', name: '對照其他癌症', note: '同一組引子，換成別的癌別。' },
    { id: 'c_spike', name: '摻入已知數目的細胞', note: '零、十、一百、一千、一萬，各做一次。' },
    { id: 'c_factor', name: '有生長因子對沒有', note: '同一批細胞，抽掉生長因子那一組另外算。' },
    { id: 'c_dose', name: '依抑制劑濃度分開', note: '濃度一路拉上去，每一階都數。' },

    { id: 'c_vehicle', name: '對照只給溶媒的那一組', note: '同樣的餵食方式，只是不含藥。' },
    { id: 'c_pre2', name: '對照同一位病人用藥前的檢體', note: '復發那一份之外，把最初診斷那一份也驗一次。' },
    { id: 'c_mut', name: '每一種抗藥突變分別比', note: '一次一個突變，加上野生型和空載對照。' },
    { id: 'c_gen', name: '換下一代的抑制劑', note: '同一批細胞，換成結構不同的幾支新藥各做一次。' },
    { id: 'c_lig', name: '加與不加配體', note: '同一批細胞，外源配體加與不加各一組。' }
  ],

  runs: [
    /* ── 真的會致癌嗎 ── */
    { sample: 's_cons', assay: 'a_focus', arm: 'c_cons',
      shows: '一整組構築分別裝進纖維母細胞養三週：融合基因、另一種已知的融合、還有陽性對照都長出轉形的群落。兩個野生型親代基因都沒有，把 ATP 結合位那個胺基酸改掉的那一個也沒有。同一批細胞打進小鼠皮下，二十天後只有那三組長出腫瘤。',
      rules: ['d_pass', 'd_nokin'], supports: ['d_kinase'],
      src: 'A', where: 'Results — Transforming activity；Figure 2a' },

    { sample: 's_dep', assay: 'a_grow', arm: 'c_factor',
      shows: '這些細胞本來非得有生長因子才長。有生長因子的時候，每一組都呈指數生長；抽掉之後，只有裝進融合基因的那一組還以差不多的速度長。裝野生型的、裝激酶改掉的那一個，都不長。',
      rules: ['d_pass', 'd_nokin'], supports: ['d_kinase'],
      src: 'A', where: 'Results — as a potential therapeutic target；Figure 4a' },

    { sample: 's_panel', assay: 'a_rtpcr', arm: 'c_healthy',
      shows: '同一家醫院連續收進來的 33 份肺癌檢體：反轉錄 PCR 驗到一條 247 個鹼基對的產物，出現在 3 位病人身上（9.1%），包括做表現庫的那一位。三位的產物都定序確認過。健康人的周邊血細胞驗不到。另外那一批 42 份裡又找到 2 位，合起來 75 位裡有 5 位，6.7%。',
      rules: ['d_lab', 'u_blind'], supports: ['d_kinase', 'u_both'],
      src: 'A', where: 'Results — Detection in clinical specimens；Figure 3a；Discussion' },

    { sample: 's_dep', assay: 'a_grow', arm: 'c_dose',
      shows: '加一支 ALK 的化學抑制劑做濃度梯度：靠融合基因獨立生長的那一組被明顯壓住，到 10 微莫耳很快就死掉，而蛋白的磷酸化也隨濃度下降。要注意的是，對照那一組靠生長因子長的細胞，在 5 微莫耳以上也有輕微的影響——這支藥原本是為另一個激酶開發的，作者推測它對相關的激酶有弱的交叉反應。',
      rules: ['d_nokin'], supports: ['d_kinase', 'u_both'],
      src: 'A', where: 'Results — as a potential therapeutic target；Figure 4b, 4c' },

    /* ── 兩半是怎麼接起來的 ── */
    { sample: 's_dna', assay: 'a_exon', arm: 'c_none',
      shows: '兩個基因都落在第二號染色體的短臂上，一個在 2p21、一個在 2p23，相隔大約 1200 萬個鹼基對——而且方向相反。',
      rules: ['r_trans'], supports: ['r_inv'],
      src: 'A', where: 'Results — Identification；Figure 1c' },

    { sample: 's_dna', assay: 'a_gpcr', arm: 'c_healthy',
      shows: '直接在那位病人的基因體 DNA 上找接點：PCR 長出一條大約 4000 個鹼基對的產物，健康女性的對照 DNA 驗不到。定序顯示第一個基因的第 13 號內含子在外顯子下游大約 3600 個鹼基對的位置被切斷，然後倒轉過來，接到另一個基因第 21 號外顯子上游 297 個鹼基對的位置。',
      rules: ['r_dup'], supports: ['r_inv'],
      src: 'A', where: 'Results — Identification；Figure 1c' },

    { sample: 's_dna', assay: 'a_gpcr', arm: 'c_recip',
      shows: '同一位病人，再去找倒過來那一邊的接點：不管用 RNA 還是 DNA 做模板，反向的產物都沒有長出來。所以論文寫明，他的癌細胞到底是單純的倒轉、還是涉及那段染色體的複雜轉位，「還沒有定論」。',
      rules: ['r_settled'], supports: ['r_inv'],
      src: 'A', where: 'Results — Identification' },

    { sample: 's_panel', assay: 'a_gpcr', arm: 'c_recip',
      shows: '另一批檢體裡找到的是比較長的產物（大約 1000 個鹼基對），定序顯示斷點在第一個基因裡的位置不一樣——這是第二型。其中一位病人的基因體 PCR 同時驗到兩個方向的接點，正向和反向都在，這一例就證明了是同一條染色體短臂上的倒轉。',
      rules: ['r_trans'], supports: ['r_inv'],
      src: 'A', where: 'Results — Detection in clinical specimens（補充圖 4）' },

    /* ── 能拿來做什麼 ── */
    { sample: 's_panel', assay: 'a_exon', arm: 'c_none',
      shows: '同樣那 33 位病人，把另一個已知致癌基因的三個外顯子都定序：6 位帶突變（18.2%），全部落在同一個外顯子裡。關鍵是——帶這些突變的病人，和帶融合基因的病人完全沒有重疊。另有 2 位帶第三個基因的突變，這 2 位也都不在前面兩群裡。',
      rules: ['u_overlap'], supports: ['u_both'],
      src: 'A', where: 'Results — Detection in clinical specimens' },

    { sample: 's_other', assay: 'a_rtpcr', arm: 'c_other',
      shows: '同一組引子換到其他癌別：39 份血癌、69 份淋巴癌、93 份胃癌、60 份大腸癌，一共 261 份，一份都沒有驗到這個融合。',
      rules: ['u_allcan'], supports: ['u_both'],
      src: 'A', where: 'Results — Detection in clinical specimens' },

    { sample: 's_sputum', assay: 'a_rtpcr', arm: 'c_spike',
      shows: '把帶融合基因的細胞按零、十、一百、一千、一萬摻進一毫升痰液再去驗：每毫升只有十個細胞的那一管還驗得到。',
      rules: ['u_blind'], supports: ['u_both'],
      src: 'A', where: 'Results — Detection in clinical specimens；Figure 3b' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_lib', assay: 'a_focus', arm: 'c_none',
      shows: '把從檢體做出來的表現庫打進纖維母細胞：長出很多轉形的群落，從裡面用 PCR 把插入的片段撈回來。其中一段有 3926 個鹼基對，讀出一個 1059 個胺基酸的開放讀框——前面 496 個殘基和一個基因完全相同，後面那一段和另一個基因的細胞內區域完全相同。',
      rules: [], supports: ['d_kinase'],
      why: '這是整篇論文的起點，它告訴你有這麼一個東西——可是一個庫裡撈出來的東西會致癌，不代表這個特定的融合會。要說那句話，得把它單獨做成構築，再跟野生型和激酶改掉的那一個擺在一起。',
      src: 'A', where: 'Results — Identification；Figure 1a' },

    { sample: 's_del', assay: 'a_ip', arm: 'c_cons',
      shows: '把三個區段各刪掉一個，再用兩種標籤互相拉：除了刪掉鹼性區段的那一個，其他每一個都和完整的蛋白拉在一起。反過來拉也一樣。墨點確認各組的表現量相近。',
      rules: [], supports: ['d_kinase'],
      why: '這說明鹼性區段負責讓蛋白聚成對，很漂亮——不過「怎麼被活化」和「會不會致癌」是兩個問題。你手上的三個問題它都不分開。',
      src: 'A', where: 'Results — Transforming activity；Figure 2c' },

    { sample: 's_del', assay: 'a_kin', arm: 'c_cons',
      shows: '把拉下來的蛋白加上受質胜肽量活性：刪掉鹼性區段的那一個活性掉了大約 84%，刪掉另外兩個區段的各掉大約 50%。可是在長腫瘤的能力上，刪掉中間那個區段的反而一直比刪掉第三個區段的差——作者寫明這個不一致「原因還有待釐清」。',
      rules: [], supports: ['d_kinase'],
      why: '這是論文裡一個誠實的斷點，值得看，但它分不開你手上的講法。',
      src: 'A', where: 'Results — Transforming activity；Figure 2d' },

    { sample: 's_del', assay: 'a_xeno', arm: 'c_cons',
      shows: '三種刪除構築打進小鼠：刪掉第三個區段的每一個注射點都長出腫瘤，但比完整的小；刪掉中間那個區段的更小；刪掉鹼性區段的驗不到腫瘤。',
      rules: [], supports: ['d_kinase'],
      why: '這告訴你前半段的每一塊都有貢獻、鹼性區段最關鍵。它支持融合會致癌，但要排除「跟激酶無關」，你需要的是把 ATP 結合位改掉的那一個對照。',
      src: 'A', where: 'Results — Transforming activity；Figure 2b' },

    { sample: 's_cons', assay: 'a_focus', arm: 'c_none',
      shows: '裝了融合基因的纖維母細胞長出轉形的群落。',
      rules: [], supports: [],
      why: '沒有野生型和激酶改掉的那兩組擺在旁邊，一盤長出來的群落什麼都不能證明。第三欄要填「一整組構築一起比」。' },

    { sample: 's_tumor', assay: 'a_focus', arm: 'c_none',
      shows: '原始的腫瘤檢體不能直接做轉形測定，要先做成表現庫或構築。',
      rules: [], supports: [],
      why: '轉形測定要能表現的載體。檢體本身回答的是「驗不驗得到」。' },

    { sample: 's_panel', assay: 'a_rtpcr', arm: 'c_none',
      shows: '這批檢體驗得出融合的轉錄本。',
      rules: [], supports: [],
      why: '沒有健康人的對照，一條 PCR 帶子說不出它是真的還是引子亂長。第三欄要填「對照健康人的 DNA」。' },

    { sample: 's_other', assay: 'a_exon', arm: 'c_none',
      shows: '其他癌別的檢體也定得出那幾個外顯子的序列。',
      rules: [], supports: [],
      why: '這一題問的是融合在不在，不是別的基因有沒有突變。要比癌別，就用那組融合的引子。' },

    { sample: 's_sputum', assay: 'a_focus', arm: 'c_none',
      shows: '痰液做不了轉形測定。',
      rules: [], supports: [],
      why: '痰液是用來驗得不得到的。轉形要培養的細胞和構築。' },

    { sample: 's_mice', assay: 'a_rtpcr', arm: 'c_none',
      shows: '小鼠腫瘤驗得到那個轉錄本——那是我們自己裝進去的。',
      rules: [], supports: [],
      why: '在自己裝進去的細胞裡驗到自己裝的東西，不是發現。臨床意義要在病人檢體上問。' },

    /* ── 第二組人：把它裝回活體 ── */
    { sample: 's_tg', assay: 'a_ct', arm: 'c_vehicle',
      shows: '同一組人隔年把融合基因裝進小鼠。用一個只在第二型肺泡上皮細胞開的啟動子驅動，構築打進單細胞期胚胎，七隻帶原的親代鼠拷貝數從一到三十份。其中一隻出生三週就死了，解剖發現兩側肺部有數百個結節，裡面全是腺癌細胞。另外兩條維持下來的鼠系，出生幾週後也都長出多個結節。反轉錄 PCR 顯示這個基因只在肺表現，肝、食道、胃、大腸、腦、腎、子宮都沒有。只給溶媒那一組，十隻的腫瘤在二十五天內持續長大，新的結節一個個冒出來。',
      rules: ['d_pass'], supports: ['d_kinase'],
      src: 'B', where: 'Results — Generation of EML4-ALK transgenic mice' },

    { sample: 's_tg', assay: 'a_ct', arm: 'c_dose',
      shows: '同一組人給藥。用的是一支對這個激酶的半抑制濃度低於十奈莫耳、專一性高的化合物，每天口服十毫克每公斤。治療組和對照組各十隻，在第零天、第十一天、第二十五天各掃一次電腦斷層。治療組十隻的腫瘤負荷全部明顯減少：有一隻右下肺的大腫瘤在十一天後縮到原來約三成，二十五天後斷層上幾乎找不到。兩個月後解剖，對照組肺裡到處是大結節，治療組只偶爾看得到。',
      rules: ['d_nokin', 'd_pass'], supports: ['d_kinase'],
      src: 'B', where: 'Results — Treatment of NSCLC-positive transgenic mice with an ALK-specific inhibitor' },

    { sample: 's_tg', assay: 'a_ip', arm: 'c_none',
      shows: '同一組人量了表現量。免疫墨點確認這個蛋白只在肺表現，而且量很低。免疫組織化學的染色型態和人的帶融合腫瘤一致——細胞質瀰漫、帶顆粒狀加重——可是訊號強度明顯低於人的檢體。另外，十份拷貝和三十份拷貝的兩條鼠系，長腫瘤的能力看不出差別。',
      rules: [], supports: [],
      why: '這個模型在比人低的表現量下就長出腫瘤了，所以它證明了致癌能力，卻沒有告訴你劑量關係。兩條拷貝數差三倍的鼠系長得一樣多，也等於說這個系統在這個範圍內已經飽和。',
      src: 'B', where: 'Results — Detection of Multiple Lung Adenocarcinoma Nodules in the Transgenic Mice' },

    { sample: 's_tg', assay: 'a_grow', arm: 'c_vehicle',
      shows: '兩個月後的病理還有一件事：治療組雖然大結節幾乎消失，但仍然驗出幾個小結節。兩組都沒有在肺以外的器官發現轉移，觀察期內所有動物都活著。',
      rules: [], supports: [],
      why: '幾乎消失不是消失。這個模型沒有設停藥組，也沒有長期追蹤，所以它不能告訴你那幾個小結節後來會不會長回來——那是另外一組人在病人身上才回答得了的問題。',
      src: 'B', where: 'Results — Treatment of NSCLC-positive transgenic mice with an ALK-specific inhibitor' },

    /* ── 第三組人：真的給人吃 ── */
    { sample: 's_screen', assay: 'a_fish', arm: 'c_none',
      shows: '第三組人做了大規模前瞻篩檢。起因是劑量爬升階段有兩位帶這個重排的病人症狀戲劇性改善。從二〇〇八年八月到二〇一〇年二月，篩了約一千五百位肺癌病人，用分離式螢光探針，而且試驗規定不限制送檢的組織亞型。找出八十二位帶重排的晚期病人。這些人比一般肺癌病人年輕，多數從不抽菸或只輕度抽過——不過有五位抽超過十包年，其中三位至少三十五包年。組織上以腺癌為主，常看得到印戒細胞。',
      rules: ['d_lab', 'u_blind'], supports: ['u_both'],
      src: 'C', where: 'RESULTS — CLINICOPATHOLOGICAL CHARACTERISTICS' },

    { sample: 's_trial', assay: 'a_resp', arm: 'c_none',
      shows: '八十二位病人的反應。四十六位確認部分緩解、一位完全緩解，整體反應率五成七（信賴區間四成六到六成八）；另外二十七位（三成三）達到疾病穩定。第八週的疾病控制率是八成七。資料截止時八十二位裡有六十三位（七成七）還在服藥，平均治療時間六點四個月，六個月無惡化存活的機率估計為七成二。不過有六位（百分之七）在第一次重新分期時就已經惡化。',
      rules: ['d_nokin'], supports: ['d_kinase', 'u_both'],
      src: 'C', where: 'RESULTS — RESPONSE TO ALK INHIBITION' },

    { sample: 's_ffpe', assay: 'a_rtpcr', arm: 'c_recip',
      shows: '第三組人回頭問接點。分離式探針只能看出那個基因座被打斷了，不能確認接的是哪一個夥伴，所以對三十一位有足夠蠟塊的病人做反轉錄 PCR。最常見的是其中一個基因的第十三個外顯子接到另一個的第二十個：二十九位裡十三位。另外七位是第六、替代第六、第十八、第二十個外顯子的斷點。有九位驗不到融合轉錄本，兩位分析失敗。作者自己寫下的話是：這套反轉錄 PCR 無法偵測所有已知的重排。',
      rules: ['u_blind', 'r_settled'], supports: ['u_both'],
      src: 'C', where: 'RESULTS — MOLECULAR ANALYSIS OF EML4-ALK BREAKPOINTS' },

    { sample: 's_ffpe', assay: 'a_exon', arm: 'c_other',
      shows: '第三組人的兩個排除實驗。一是這支藥同時抑制另一個激酶，所以把三十三位有組織的病人都驗了那個基因的擴增：全部陰性，所以反應不是來自那條活性。二是帶這個重排的病人裡，沒有一位同時帶已知的那個受器突變——這點值得記，因為這兩群病人臨床特徵很像，都是腺癌、都多半不抽菸。',
      rules: ['u_overlap'], supports: ['u_both'],
      src: 'C', where: 'RESULTS — MOLECULAR ANALYSIS OF EML4-ALK BREAKPOINTS' },

    /* ── 第四與第五組人：藥為什麼失效 ── */
    { sample: 's_relapse', assay: 'a_kdseq', arm: 'c_pre2',
      shows: '第四組人收了十八位用藥後惡化的病人重新取檢體。十八位全部一開始都有反應，用藥時間從四個月到三十四個月，中位數十個半月。定序激酶區之後，四位（兩成二）帶抗藥突變，而且是四個不同的突變：一個相當於其他激酶上那個有名的把關位置，兩個落在結合口袋暴露在溶劑那一面，一個是插入一個胺基酸、位置離結合位比較遠。有三位可以拿到用藥前的檢體，定序都沒有這些突變；其中一位再用偵測極限零點三個百分比以下的等位基因專一 PCR 去追，用藥前那一份仍然測不到。',
      rules: ['f_one'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — Secondary mutations within the ALK TK domain in a subset of crizotinib-resistant cancers' },

    { sample: 's_baf', assay: 'a_grow', arm: 'c_mut',
      shows: '第四組人把四個突變分別裝進同一種背景的細胞。四個都造成抗藥，可是程度差很多：溶劑面那兩個裡有一個抗得最少，把關位置那個、溶劑面另一個、以及那個插入突變抗得比較重。磷酸化的結果一致：這支藥對帶任何一個突變的融合蛋白，壓制能力都變差。作者自己指出，這些差異會影響未來「把血中濃度拉高來克服抗藥」這類策略能不能成功。',
      rules: ['f_dose'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — Secondary mutations within the ALK TK domain' },

    { sample: 's_baf', assay: 'a_grow', arm: 'c_gen',
      shows: '第四組人換下一代的抑制劑。三支結構和原來那支不同的藥，對四個突變的選擇性完全不一樣：一支工具化合物對把關位置和一個溶劑面突變有效，對另外兩個差得多；一支臨床試驗中的藥對一個溶劑面突變比較有效，對其他三個相對差；另一支對那個溶劑面突變的效價只掉四倍，可是它對野生型本來就不如前兩支。那個插入突變對所有試過的抑制劑都高度抗藥。',
      rules: ['f_one', 'f_dose'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — Sensitivity of wild-type and mutant EML4-ALK to next-generation ALK inhibitors' },

    { sample: 's_relapse', assay: 'a_fish', arm: 'c_pre2',
      shows: '第四組人在十五位驗得到的病人裡，有一位看到這個融合基因高度擴增，而那一份完全沒有抗藥突變——所以單純把野生型融合基因擴增，就足以造成抗藥。第五組人在另外十一位可分析的病人身上也看到：兩位的拷貝數比用藥前增加超過兩倍（一位五倍、一位四倍以上），而且既是每個細胞的份數變多，也是帶重排的細胞變多。',
      rules: ['f_one'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — Secondary mutations within the ALK TK domain' },

    { sample: 's_crline', assay: 'a_rtk', arm: 'c_gen',
      shows: '第四組人在培養皿裡重做一次。同一株敏感細胞在逐漸升高的藥濃度裡養了四個月以上，獨立長出三條抗藥細胞株。第一條帶把關位置突變加上那個突變等位基因的擴增；第二條帶的是病人身上那個插入突變；第三條完全沒有激酶區突變，而藥在它裡面照樣把激酶磷酸化壓住了——可是下游兩條路徑的活性都維持著。用一次看四十幾個受體激酶的陣列去找，第三條在用藥前後都有比較高的另一個受器和它的夥伴受器的磷酸化，而那個基因既沒有突變也沒有擴增，是受器本身和兩個配體的訊息量上升。',
      rules: ['f_one'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — EGFR-mediated resistance to crizotinib in cell lines and patient samples' },

    { sample: 's_crline', assay: 'a_grow', arm: 'c_lig',
      shows: '第四組人另一個病人的檢體。那一份腫瘤在組織上分成兩塊：實體生長的那一塊有另一個受體激酶的明顯基因擴增（每個細胞超過五份）和蛋白上升，而且周圍支持組織的細胞表現它的配體；另一塊和用藥前的檢體都沒有。同一份裡，沒有擴增的那一塊反而是前面那個受器的磷酸化上升。把那個受器大量裝進敏感細胞：不外加配體的話，細胞對原來的藥依然敏感；加了配體才變得高度抗藥，而且另一支抑制那個受器的藥可以把抗藥完全逆轉。',
      rules: ['f_one'], supports: ['f_many'],
      src: 'D', where: 'RESULTS — Crizotinib resistance mediated by KIT amplification and stromal SCF' },

    { sample: 's_relapse', assay: 'a_panel', arm: 'c_pre2',
      shows: '第五組人在另一批病人身上做同一件事，十四位重新取檢體、十一位有可分析的材料。四位（三成六）帶激酶區點突變，其中兩位是一個以前沒有報告過的位置。一位在用藥後的檢體裡驗不到原來的融合，而驗到一個受器基因的活化突變，那在最初的診斷檢體裡沒有。兩位帶另一條訊號路徑的突變，其中一位同樣已經驗不到融合。一位完全失去了融合，而且用十四個癌症相關基因的多重判定也找不到任何替代的驅動基因。還有兩位融合仍在，卻找不到任何機制。',
      rules: ['f_one'], supports: ['f_many'],
      src: 'E', where: 'Results — Re-biopsy of patients following progression on crizotinib' },

    { sample: 's_baf', assay: 'a_fit', arm: 'c_mut',
      shows: '第五組人專門去測那個「帶抗藥突變的細胞會不會比較弱」的想法。另一個受器上那個有名的把關突變，臨床前和臨床證據都指出它帶來生長劣勢，所以他們在同一種背景細胞裡比了三個抗藥突變和野生型的相對適應度。結果是：三個突變都沒有生長劣勢，而且在沒有藥的情況下，帶抗藥突變的構築反而比沒有突變的長得更快。',
      rules: ['f_weak'], supports: ['f_many'],
      src: 'E', where: 'Results — We therefore examined the relative fitness of the G1269A, C1156Y, and L1196M mutations' },

    { sample: 's_relapse', assay: 'a_panel', arm: 'c_none',
      shows: '第五組人的兩個細節。一位病人只用了二十七天就惡化，重新取的檢體融合還驗得到，但從那份組織養出來的細胞株完全沒有融合、帶的是另一條路徑的突變；回頭去定序用藥前那一份微切割的檢體，那個突變本來就在。另一位病人部分緩解後七個月惡化，融合仍在、同時帶同一條路徑另一個位置的突變，而診斷檢體上兩個基因都沒有突變。',
      rules: ['f_one', 'f_weak'], supports: ['f_many'],
      src: 'E', where: 'Results — KRAS mutations as a mechanism for crizotinib resistance' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_baf', assay: 'a_grow', arm: 'c_none',
      shows: '第五組人把那條訊號路徑的突變直接裝進敏感細胞，看能不能造成抗藥。半抑制濃度和空載對照沒有顯著差別。',
      rules: [], supports: [],
      why: '病人身上看到的關聯，在細胞裡沒有重現。這張單子本身不能排除任何講法，可是它告訴你為什麼第五組人只能說那是一個「分開的驅動基因」，不能說它直接造成抗藥——病人身上那兩件事可能根本不在同一顆細胞裡。',
      src: 'E', where: 'Results — KRAS mutations as a mechanism for crizotinib resistance' },

    { sample: 's_relapse', assay: 'a_rtk', arm: 'c_none',
      shows: '第四組人用免疫染色看那個受器的磷酸化。十八位復發檢體裡，除了一位之外全部驗得到。可是用藥前的檢體也一樣——除了一位之外全部驗得到，而且沒有一位帶那個受器的活化突變。能拿兩個時間點對照的九位裡，有四位復發時訊號比用藥前強。',
      rules: [], supports: [],
      why: '用藥前就有的訊號，本身不能解釋用藥後才出現的抗藥。真正有資訊的只有那四位「變強了」的，而九位裡四位說不出比例。這是整關最容易過度解讀的一張。',
      src: 'D', where: 'RESULTS — EGFR-mediated resistance to crizotinib in cell lines and patient samples' },

    { sample: 's_relapse', assay: 'a_exon', arm: 'c_other',
      shows: '兩組人在「這個融合和那個受器突變會不會同時出現」上給了不同的答案。第四組人說他們在一百零三位帶重排和兩百一十四位帶受器突變的病人裡，找不到任何重疊的個案，並且特別指出這和另一份報告「五十位裡有三位重疊」的結果不同。第五組人則有一位病人在最初的診斷檢體上，同時驗到一個受器基因的突變和這個重排——那位病人先用那個受器的抑制劑九個多月，才換成這支藥。',
      rules: [], supports: [],
      why: '這是文獻裡一個真實的分歧，而且兩邊都不是錯的：在上千人的世代裡重疊趨近於零，可是零不等於不可能。這一關的問題問的是「這能拿來做什麼」，答案仍然是「幾乎不重疊，所以是一個新的亞群」；可是你不能把「幾乎」寫成「絕對」。',
      src: 'E', where: 'Results — EGFR mutations as a mechanism of crizotinib resistance' },

    { sample: 's_crline', assay: 'a_grow', arm: 'c_dose',
      shows: '第四組人另外試了一支抑制伴護蛋白的藥。它對四個抗藥突變都很有效，效力和對野生型差不多。可是同樣的濃度範圍也壓住了完全不表現這個激酶的親代細胞的生長，而且對那條沒有激酶區突變的抗藥細胞株無效。',
      rules: [], supports: [],
      why: '對所有突變都有效聽起來最好，可是它連不靠這個激酶活的細胞也一起壓——那不是專一性，而是毒性。這條線索值得往下走，但它回答不了這一關的任何一個問題。',
      src: 'D', where: 'RESULTS — Sensitivity of wild-type and mutant EML4-ALK to next-generation ALK inhibitors and hsp90 inhibition' },

    { sample: 's_trial', assay: 'a_resp', arm: 'c_dose',
      shows: '第三組人把這個試驗的限制寫得很清楚：這個設計本來就不是為了回答無惡化存活而做的，帶這個重排的病人會有反應在寫計畫書時完全沒有預期到，所以沒有事先設定收案人數目標，而這些病人過去接受過的治療也各不相同。安全性方面，最常見的是輕微的噁心和腹瀉；四十一位（四成一）報告輕微的視覺異常，多半描述成物體移動時拖著光尾，常在明暗轉換時出現，而且隨治療時間拉長而改善；三位做了詳細眼科檢查都沒有發現異常。',
      rules: [], supports: [],
      why: '這一張不是壞消息，是誠實的消息：一個單臂、沒有預設人數、病人治療史不一的早期試驗，反應率算得出來，存活曲線算不準。要回答「活得比較久嗎」，得是隨機分組的試驗。',
      src: 'C', where: 'RESULTS — DURATION OF TREATMENT' },

    { sample: 's_ffpe', assay: 'a_rtpcr', arm: 'c_none',
      shows: '第三組人也問過斷點和臨床特徵的關係。在分析成功的二十九份檢體裡，資料不足以把斷點的位置和抽菸史或反應率連起來。另外，二十五份有足夠組織的檢體用抗體染色，全部驗到這個蛋白表現；螢光探針陰性的檢體和正常肺組織都不表現。',
      rules: [], supports: [],
      why: '前半句是誠實的「問了但答不出來」，後半句是方法學上很有用的對照——可是這一關問的不是用哪一種檢驗法最好。' },

    { sample: 's_tg', assay: 'a_focus', arm: 'c_none',
      shows: '轉殖小鼠的肺組織沒有做成纖維母細胞培養，群落轉形測定做不了。',
      rules: [], supports: [],
      why: '活體長出來的腫瘤已經回答了致癌能力，不需要再回去做培養皿裡的轉形。這些小鼠的用處是活體，不是體外。' },

    { sample: 's_screen', assay: 'a_kdseq', arm: 'c_none',
      shows: '連續送檢的這一千五百份裡，激酶區定序跑得出來，沒有人帶後來才被認出的那些抗藥位置。',
      rules: [], supports: [],
      why: '這些人都還沒用過這支藥，所以本來就不該有抗藥突變。篩檢回答的是「有多少人帶這個融合」；抗藥要在用藥後重新取的檢體上找。' },

    { sample: 's_crline', assay: 'a_fit', arm: 'c_none',
      shows: '三條抗藥細胞株各自長出來的時間不一樣，不加藥時的生長速率記下來了。',
      rules: [], supports: [],
      why: '這三條是獨立演化出來的，背景不一致，比起來說不出適應度。要問適應度，得在同一種背景裡一次只裝一個突變。' }
  ],

  items: [
    { id: 'proof', name: '一張夾滿紅籤的校樣', at: [-5.6, -6.0], is: 'paper',
      art: { kind: 'quote', title: '那一頁',
             lines: ['文法通順', '字也都對', '可是不是原稿'], pencil: true },
      look: '校樣上有一行被紅筆圈起來。阮昌霖說那一行每個字都對、讀起來也順，「可是我讀過原稿，我知道那半行不是這裡的」。',
      opens: { samples: ['s_tumor', 's_lib'], assays: ['a_rtpcr'] } },

    { id: 'cut', name: '裁下來的半行鉛字', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '那半行', rows: [['從哪一頁', '查得出來'], ['正著還倒著', '要看版'], ['另外半行', '去哪了'] ] },
      look: '一小條鉛字排在絨布上，字是反的。阮昌霖說要證明它是從哪一頁裁來的，「你得找到那一頁上少掉的那半行——找不到，你就只能說大概」。',
      opens: { samples: ['s_dna'], assays: ['a_gpcr'], asks: ['q_recip'] } },

    { id: 'blank', name: '抽掉一支鉛字的版', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'bracket', cap: '抽掉一支', fine: '整版就印不出那個字' },
      look: '一塊排好的版，中間空了一格。阮昌霖說學徒最常問為什麼要留那一版：「因為抽掉一支，你才知道那一支在做什麼。」',
      opens: { samples: ['s_cons', 's_del'], assays: ['a_focus', 'a_ip', 'a_kin'], arms: ['c_cons'] } },

    { id: 'index', name: '全年份的勘誤索引', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'forest', rows: [['這一家的', 0.09, 0.02, 0.24], ['另一批的', 0.05, 0.01, 0.16], ['別的書系', 0.0, 0.0, 0.03] ] },
      look: '一本索引，按書系分頁。阮昌霖翻給你看：同一種錯只出現在某一個書系裡，別的書系一次都沒有，「所以那是那家排版房的習慣」。',
      opens: { samples: ['s_panel', 's_other', 's_sputum'], assays: ['a_exon'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '抽掉生長因子', pts: [[0, 0.08], [2, 0.3], [4, 0.66], [6, 0.95]], open: false, xlab: '天' },
      look: '螢幕上停著兩條生長曲線，一條往上爬、一條貼著底。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_dep', 's_mice'], assays: ['a_grow', 'a_xeno'] } },

    { id: 'pressrun', name: '整批重印的紀錄', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '抽掉那支字之後', rows: [['沒抽的那批', '錯字越印越多'], ['抽掉的那批', '乾淨了'], ['還是有幾本', '夾在裡面'] ] },
      look: '一疊重印紀錄，左右兩欄並排。阮昌霖翻到中間：「抽掉之後這一批乾淨了——可是你看這幾本，還是夾著幾個。我不會說全清了。」',
      opens: { samples: ['s_tg', 's_screen'], assays: ['a_ct', 'a_fish'], arms: ['c_vehicle'] } },

    { id: 'orders', name: '一千五百張訂單的回收紀錄', at: [2.6, -2.6], is: 'chart',
      art: { kind: 'funnel',
             steps: [['全部送檢', 1], ['探針判陽性', 0.055], ['接點驗得出來', 0.038], ['兩種方法都通', 0.025]],
             mid: [['探針', '看得出斷了'], ['接點定序', '九份驗不到'] ], hidden: false },
      look: '一面釘滿訂單回收單的板子，右邊用紅筆圈了一小撮。阮昌霖說：「用放大鏡挑，挑得出來；要指出到底接在哪一行，有九張就是看不清。」',
      opens: { samples: ['s_trial', 's_ffpe'], assays: ['a_resp', 'a_panel'], arms: ['c_other'] } },

    { id: 'wornplate', name: '用壞的那幾塊版', at: [-2.6, -6.0], is: 'cloth',
      art: { kind: 'rows', title: '為什麼後來又印壞了', rows: [['同一處磨損', '四分之一'], ['整塊多壓了幾份', '兩個'], ['換成另一塊版', '三個'], ['查不出原因', '兩個'] ] },
      look: '一排報廢的鉛版靠牆立著，每一塊都壞在不同地方。阮昌霖一塊塊敲過去：「這塊是那個角磨平了，這塊是整個複製了好幾份，這塊根本不是原來那套字。壞法不一樣，修法也不一樣。」',
      opens: { samples: ['s_relapse', 's_baf', 's_crline'], assays: ['a_kdseq', 'a_rtk', 'a_panel', 'a_fit'], arms: ['c_pre2', 'c_mut', 'c_gen', 'c_lig'] } }
  ],

  cast: [
    { id: 'client', name: '阮昌霖', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '從別頁裁來、倒著貼的半行字。文法通順，字也都對。他們怎麼證明的？',
        mid: '你查。我想知道兩件事：那半行真的會壞事嗎，還有另外半行去哪了。',
        done: '倒著貼的，而且那半行真的會壞事。另外半行只有一本書找到了——這話說得剛好。'
      },
      asks: [
        { id: 'q_read', cost: 0, q: '您怎麼知道那半行不是原稿的？',
          a: '我讀過原稿。不然你也只能說它讀起來很順——順不代表對。' },
        { id: 'q_recip', cost: 1, q: '另外半行要去哪裡找？', needs: 'cut',
          a: '去找那一頁上少掉的半行。兩邊都找到，你才能說它是裁下來倒貼的；只找到一邊，你就只能說大概。' },
        { id: 'q_pull', cost: 1, q: '為什麼要留那塊抽掉一支鉛字的版？', needs: 'blank',
          a: '因為抽掉一支，你才知道那一支在做什麼。學徒都嫌麻煩，可是那一版才是證據。' }
      ] },

    { id: 'mentor', name: '韓亦珊', role: '分子病理研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這個融合真的會致癌嗎、兩半是怎麼接起來的、還有這能拿來做什麼。',
        mid: '第一題有一個很常見的錯：從一個庫裡撈出來會長群落，不等於你手上這個融合會。那是兩件事。',
        done: '這三行站得住。而且第二行你沒有說過頭。'
      },
      asks: [
        { id: 'q_dead', cost: 1, q: '怎麼證明是靠激酶活性？',
          a: '把 ATP 結合位那個胺基酸改掉，再跟完整的擺在一起跑。如果改掉的那個什麼都不長，你就說得出口了。',
          opens: { samples: ['s_cons'], arms: ['c_cons'] } },
        { id: 'q_lib', cost: 1, q: '表現庫撈出來的還不夠嗎？',
          a: '不夠。庫裡有一百四十萬個東西，長出群落只告訴你「裡面有個致癌基因」。要指名道姓，得把它單獨做成構築。',
          opens: { samples: ['s_lib'] } },
        { id: 'q_orient', cost: 1, q: '怎麼分倒轉和轉位？',
          a: '先看兩個基因在不在同一條染色體上、方向是不是相反。然後去找反向的接點——兩邊都驗到才算證明。',
          opens: { assays: ['a_gpcr'], arms: ['c_recip'] } },
        { id: 'q_overlap', cost: 1, q: '為什麼要查另一個基因的突變？',
          a: '因為如果兩種突變出現在同一群人身上，這就不是新的亞群，只是伴隨現象。重疊不重疊，決定它有沒有臨床意義。',
          opens: { assays: ['a_exon'] } },
        { id: 'q_drug', cost: 1, q: '那支抑制劑算證據嗎？',
          a: '算，但要帶著保留。它原本是為另一個激酶開發的，而對照組在高濃度也有一點影響。你的答案裡要有這一句。',
          opens: { arms: ['c_dose'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '褚立言', role: '分子診斷技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一條 PCR 帶子沒有健康人的對照，我自己都不敢發報告。' },
        { id: 'q_spec', cost: 1, q: '怎麼知道這只在肺癌裡出現？',
          a: '同一組引子換到別的癌別去跑。我們跑了兩百多份，一份都沒有。',
          opens: { samples: ['s_other'], arms: ['c_other'] } },
        { id: 'q_sens', cost: 1, q: '靈敏度要怎麼量？',
          a: '把已知數目的細胞摻進去，一階一階往下摻，看哪一階還驗得到。',
          opens: { samples: ['s_sputum'], arms: ['c_spike'] } },
        { id: 'q_dep', cost: 1, q: '那批靠生長因子的細胞怎麼用？',
          a: '抽掉生長因子。本來不長的細胞如果因為裝了那個東西就長起來，那個東西就是在推它。',
          opens: { samples: ['s_dep'], arms: ['c_factor'] } }
      ] }
  ],

  board: {
    title: '給阮昌霖的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'drive', family: 'drive', label: '這個融合會致癌嗎',
        options: [
          { id: 'A', text: '會，而且要靠它的激酶活性；把結合位改掉就什麼都不長' },
          { id: 'B', text: '只是碰巧跟著出現的，不會致癌' },
          { id: 'C', text: '會致癌，但跟激酶活性無關' },
          { id: 'D', text: '只在實驗室的構築裡存在，病人檢體裡驗不到' }
        ] },
      { id: 'join', family: 'join', label: '兩半是怎麼接起來的',
        options: [
          { id: 'A', text: '同一條染色體短臂上方向相反，是倒轉；一位病人兩個方向都驗到，最早那一位還沒有定論' },
          { id: 'B', text: '兩條不同染色體之間的轉位' },
          { id: 'C', text: '基因重複造成的' },
          { id: 'D', text: '每一位病人都已經證明是單純的倒轉' }
        ] },
      { id: 'use', family: 'use', label: '這能拿來做什麼',
        options: [
          { id: 'A', text: '和那個受器突變幾乎不重疊，是新的亞群；擋掉激酶能殺死靠它活的細胞，但那支藥本是為另一個激酶開發的' },
          { id: 'B', text: '和那個受器突變出現在同一群病人身上' },
          { id: 'C', text: '其他癌症也有，不是肺癌專屬' },
          { id: 'D', text: '檢體裡驗不出來，臨床上用不上' }
        ] },
      { id: 'fail', family: 'fail', label: '這支藥後來為什麼失效',
        options: [
          { id: 'A', text: '不是一個原因：有的在口袋附近長出第二個突變、位置各不相同、對下一代的藥反應也各不相同；有的是整個融合基因份數變多；有的換了一個完全不同的驅動基因，連原來的融合都驗不到；還有一部分什麼都找不到' },
          { id: 'B', text: '就是那個把關位置的突變，每位病人都一樣' },
          { id: 'C', text: '帶抗藥突變的細胞長得比較弱，停藥就會退回去' },
          { id: 'D', text: '把劑量或血中濃度提高就能解決' }
        ] }
    ],
    reply: {
      drive: '抽掉一支鉛字，整版就印不出那個字。這就是我要的證據。',
      join: '兩邊都找到的那一本才算證明，只找到一邊就寫「還沒有定論」。你很老實。',
      use: '只出現在那一個書系，而且不跟另一種錯撞在一起。這樣才查得下去。',
      fail: '壞法不一樣，修法也不一樣——你沒有把四塊版寫成同一種壞。你還排掉了「壓重一點就好」那個說法，那是我年輕時最常犯的錯。'
    }
  },

  papers: [
    { key: 'A', short: 'Soda 2007', role: '主線：從表現庫裡釣出這個融合、刪除與激酶失活構築、以及第一批病人檢體的頻率',
      authors: 'Soda M, Choi YL, Enomoto M, et al.',
      title: 'Identification of the transforming EML4-ALK fusion gene in non-small-cell lung cancer',
      journal: 'Nature', year: 2007, vol: '448', pages: '561-566', pmid: '17625570' },
    { key: 'B', short: 'Soda 2008', role: '同一組人隔年把它裝進小鼠肺部：數百個腺癌結節，而抑制劑讓它們在斷層上消失',
      authors: 'Soda M, Takada S, Takeuchi K, et al.',
      title: 'A mouse model for EML4-ALK-positive lung cancer',
      journal: 'Proc Natl Acad Sci U S A', year: 2008, vol: '105', pages: '19893-19897', pmid: '19064915' },
    { key: 'C', short: 'Kwak 2010', role: '真的給人吃：一千五百人的篩檢、八十二位病人的反應，以及這個試驗自己承認的限制',
      authors: 'Kwak EL, Bang YJ, Camidge DR, et al.',
      title: 'Anaplastic lymphoma kinase inhibition in non-small-cell lung cancer',
      journal: 'N Engl J Med', year: 2010, vol: '363', pages: '1693-1703', pmid: '20979469' },
    { key: 'D', short: 'Katayama 2012', role: '十八位復發病人：四個不同的突變、拷貝數擴增、兩條繞道，以及下一代藥各有各的盲區',
      authors: 'Katayama R, Shaw AT, Khan TM, et al.',
      title: 'Mechanisms of acquired crizotinib resistance in ALK-rearranged lung cancers',
      journal: 'Sci Transl Med', year: 2012, vol: '4', pages: '120ra17', pmid: '22277784' },
    { key: 'E', short: 'Doebele 2012', role: '另一批十四位病人：不同的比例、一個新位置，而且專門測掉了「抗藥細胞比較弱」這個想法',
      authors: 'Doebele RC, Pilling AB, Aisner DL, et al.',
      title: 'Mechanisms of resistance to crizotinib in patients with ALK gene rearranged non-small cell lung cancer',
      journal: 'Clin Cancer Res', year: 2012, vol: '18', pages: '1472-1482', pmid: '22235099' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文走完一條完整的路：發現、在小鼠身上證明它會致癌、給病人吃、然後兩組人各自去問藥為什麼失效。最後那兩組人在一件事上不一致：這個融合和那個受器突變會不會同時出現在同一位病人身上。一組人在上千人裡找不到一例，另一組人有一例。兩邊都照各自量到的寫。阮昌霖與印刷廠是為教學而寫。'
};
