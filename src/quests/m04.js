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
  budget: { credits: 46, label: '試劑與動物房額度', topup: 8 },

  hypotheses: {
    d_kinase:  { family: 'drive', text: '會致癌，而且要靠它的激酶活性：把 ATP 結合位改掉一個胺基酸，群落不長、腫瘤不長、細胞也不能獨立生長' },
    d_pass:    { family: 'drive', text: '只是碰巧跟著出現的，不會致癌' },
    d_nokin:   { family: 'drive', text: '會致癌，但跟激酶活性無關' },
    d_lab:     { family: 'drive', text: '這個融合只在實驗室的構築裡存在，真的病人檢體裡驗不到' },

    r_inv:     { family: 'join', text: '兩個基因在同一條染色體短臂上、方向相反，所以是倒轉接起來的；第二型的一位病人身上同時驗到兩個方向的接點，但最早那一位病人的反向接點找不到，所以他那一例還沒有定論' },
    r_trans:   { family: 'join', text: '是兩條不同染色體之間的轉位' },
    r_dup:     { family: 'join', text: '是基因重複造成的' },
    r_settled: { family: 'join', text: '每一位病人都已經證明是單純的倒轉' },

    u_both:    { family: 'use',  text: '它和已知的那個受器突變完全不重疊，是一個新的亞群；而且擋掉它的激酶就能殺死靠它活的細胞——不過那支抑制劑原本是為另一個激酶開發的' },
    u_overlap: { family: 'use',  text: '它和那個受器突變出現在同一群病人身上' },
    u_allcan:  { family: 'use',  text: '其他癌症也有，不是肺癌專屬' },
    u_blind:   { family: 'use',  text: '檢體裡驗不出來，臨床上用不上' }
  },
  families: {
    drive: { truth: 'd_kinase', ask: '這個融合基因真的會致癌嗎？' },
    join:  { truth: 'r_inv',    ask: '這兩半是怎麼接起來的？' },
    use:   { truth: 'u_both',   ask: '這能拿來做什麼？' }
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
      note: '皮下打進細胞，看長不長得出腫瘤。' }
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
      note: '數細胞，也可以加抑制劑做濃度梯度。', blank: '這個方法要會長的細胞。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_cons', name: '一整組構築一起比', note: '兩個野生型親代、融合、激酶改掉的那一個，全部一起跑。' },
    { id: 'c_healthy', name: '對照健康人的 DNA', note: '同一組引子，換成沒有病的人。' },
    { id: 'c_recip', name: '同時找反向的接點', note: '正向的接點之外，也去找倒過來那一邊。' },
    { id: 'c_other', name: '對照其他癌症', note: '同一組引子，換成別的癌別。' },
    { id: 'c_spike', name: '摻入已知數目的細胞', note: '零、十、一百、一千、一萬，各做一次。' },
    { id: 'c_factor', name: '有生長因子對沒有', note: '同一批細胞，抽掉生長因子那一組另外算。' },
    { id: 'c_dose', name: '依抑制劑濃度分開', note: '濃度一路拉上去，每一階都數。' }
  ],

  runs: [
    /* ── 真的會致癌嗎 ── */
    { sample: 's_cons', assay: 'a_focus', arm: 'c_cons',
      shows: '一整組構築分別裝進纖維母細胞養三週：融合基因、另一種已知的融合、還有陽性對照都長出轉形的群落。兩個野生型親代基因都沒有，把 ATP 結合位那個胺基酸改掉的那一個也沒有。同一批細胞打進小鼠皮下，二十天後只有那三組長出腫瘤。',
      rules: ['d_pass', 'd_nokin'], supports: ['d_kinase'],
      where: 'Results — Transforming activity；Figure 2a' },

    { sample: 's_dep', assay: 'a_grow', arm: 'c_factor',
      shows: '這些細胞本來非得有生長因子才長。有生長因子的時候，每一組都呈指數生長；抽掉之後，只有裝進融合基因的那一組還以差不多的速度長。裝野生型的、裝激酶改掉的那一個，都不長。',
      rules: ['d_pass', 'd_nokin'], supports: ['d_kinase'],
      where: 'Results — as a potential therapeutic target；Figure 4a' },

    { sample: 's_panel', assay: 'a_rtpcr', arm: 'c_healthy',
      shows: '同一家醫院連續收進來的 33 份肺癌檢體：反轉錄 PCR 驗到一條 247 個鹼基對的產物，出現在 3 位病人身上（9.1%），包括做表現庫的那一位。三位的產物都定序確認過。健康人的周邊血細胞驗不到。另外那一批 42 份裡又找到 2 位，合起來 75 位裡有 5 位，6.7%。',
      rules: ['d_lab', 'u_blind'], supports: ['d_kinase', 'u_both'],
      where: 'Results — Detection in clinical specimens；Figure 3a；Discussion' },

    { sample: 's_dep', assay: 'a_grow', arm: 'c_dose',
      shows: '加一支 ALK 的化學抑制劑做濃度梯度：靠融合基因獨立生長的那一組被明顯壓住，到 10 微莫耳很快就死掉，而蛋白的磷酸化也隨濃度下降。要注意的是，對照那一組靠生長因子長的細胞，在 5 微莫耳以上也有輕微的影響——這支藥原本是為另一個激酶開發的，作者推測它對相關的激酶有弱的交叉反應。',
      rules: ['d_nokin'], supports: ['d_kinase', 'u_both'],
      where: 'Results — as a potential therapeutic target；Figure 4b, 4c' },

    /* ── 兩半是怎麼接起來的 ── */
    { sample: 's_dna', assay: 'a_exon', arm: 'c_none',
      shows: '兩個基因都落在第二號染色體的短臂上，一個在 2p21、一個在 2p23，相隔大約 1200 萬個鹼基對——而且方向相反。',
      rules: ['r_trans'], supports: ['r_inv'],
      where: 'Results — Identification；Figure 1c' },

    { sample: 's_dna', assay: 'a_gpcr', arm: 'c_healthy',
      shows: '直接在那位病人的基因體 DNA 上找接點：PCR 長出一條大約 4000 個鹼基對的產物，健康女性的對照 DNA 驗不到。定序顯示第一個基因的第 13 號內含子在外顯子下游大約 3600 個鹼基對的位置被切斷，然後倒轉過來，接到另一個基因第 21 號外顯子上游 297 個鹼基對的位置。',
      rules: ['r_dup'], supports: ['r_inv'],
      where: 'Results — Identification；Figure 1c' },

    { sample: 's_dna', assay: 'a_gpcr', arm: 'c_recip',
      shows: '同一位病人，再去找倒過來那一邊的接點：不管用 RNA 還是 DNA 做模板，反向的產物都沒有長出來。所以論文寫明，他的癌細胞到底是單純的倒轉、還是涉及那段染色體的複雜轉位，「還沒有定論」。',
      rules: ['r_settled'], supports: ['r_inv'],
      where: 'Results — Identification' },

    { sample: 's_panel', assay: 'a_gpcr', arm: 'c_recip',
      shows: '另一批檢體裡找到的是比較長的產物（大約 1000 個鹼基對），定序顯示斷點在第一個基因裡的位置不一樣——這是第二型。其中一位病人的基因體 PCR 同時驗到兩個方向的接點，正向和反向都在，這一例就證明了是同一條染色體短臂上的倒轉。',
      rules: ['r_trans'], supports: ['r_inv'],
      where: 'Results — Detection in clinical specimens（補充圖 4）' },

    /* ── 能拿來做什麼 ── */
    { sample: 's_panel', assay: 'a_exon', arm: 'c_none',
      shows: '同樣那 33 位病人，把另一個已知致癌基因的三個外顯子都定序：6 位帶突變（18.2%），全部落在同一個外顯子裡。關鍵是——帶這些突變的病人，和帶融合基因的病人完全沒有重疊。另有 2 位帶第三個基因的突變，這 2 位也都不在前面兩群裡。',
      rules: ['u_overlap'], supports: ['u_both'],
      where: 'Results — Detection in clinical specimens' },

    { sample: 's_other', assay: 'a_rtpcr', arm: 'c_other',
      shows: '同一組引子換到其他癌別：39 份血癌、69 份淋巴癌、93 份胃癌、60 份大腸癌，一共 261 份，一份都沒有驗到這個融合。',
      rules: ['u_allcan'], supports: ['u_both'],
      where: 'Results — Detection in clinical specimens' },

    { sample: 's_sputum', assay: 'a_rtpcr', arm: 'c_spike',
      shows: '把帶融合基因的細胞按零、十、一百、一千、一萬摻進一毫升痰液再去驗：每毫升只有十個細胞的那一管還驗得到。',
      rules: ['u_blind'], supports: ['u_both'],
      where: 'Results — Detection in clinical specimens；Figure 3b' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_lib', assay: 'a_focus', arm: 'c_none',
      shows: '把從檢體做出來的表現庫打進纖維母細胞：長出很多轉形的群落，從裡面用 PCR 把插入的片段撈回來。其中一段有 3926 個鹼基對，讀出一個 1059 個胺基酸的開放讀框——前面 496 個殘基和一個基因完全相同，後面那一段和另一個基因的細胞內區域完全相同。',
      rules: [], supports: ['d_kinase'],
      why: '這是整篇論文的起點，它告訴你有這麼一個東西——可是一個庫裡撈出來的東西會致癌，不代表這個特定的融合會。要說那句話，得把它單獨做成構築，再跟野生型和激酶改掉的那一個擺在一起。',
      where: 'Results — Identification；Figure 1a' },

    { sample: 's_del', assay: 'a_ip', arm: 'c_cons',
      shows: '把三個區段各刪掉一個，再用兩種標籤互相拉：除了刪掉鹼性區段的那一個，其他每一個都和完整的蛋白拉在一起。反過來拉也一樣。墨點確認各組的表現量相近。',
      rules: [], supports: ['d_kinase'],
      why: '這說明鹼性區段負責讓蛋白聚成對，很漂亮——不過「怎麼被活化」和「會不會致癌」是兩個問題。你手上的三個問題它都不分開。',
      where: 'Results — Transforming activity；Figure 2c' },

    { sample: 's_del', assay: 'a_kin', arm: 'c_cons',
      shows: '把拉下來的蛋白加上受質胜肽量活性：刪掉鹼性區段的那一個活性掉了大約 84%，刪掉另外兩個區段的各掉大約 50%。可是在長腫瘤的能力上，刪掉中間那個區段的反而一直比刪掉第三個區段的差——作者寫明這個不一致「原因還有待釐清」。',
      rules: [], supports: ['d_kinase'],
      why: '這是論文裡一個誠實的斷點，值得看，但它分不開你手上的講法。',
      where: 'Results — Transforming activity；Figure 2d' },

    { sample: 's_del', assay: 'a_xeno', arm: 'c_cons',
      shows: '三種刪除構築打進小鼠：刪掉第三個區段的每一個注射點都長出腫瘤，但比完整的小；刪掉中間那個區段的更小；刪掉鹼性區段的驗不到腫瘤。',
      rules: [], supports: ['d_kinase'],
      why: '這告訴你前半段的每一塊都有貢獻、鹼性區段最關鍵。它支持融合會致癌，但要排除「跟激酶無關」，你需要的是把 ATP 結合位改掉的那一個對照。',
      where: 'Results — Transforming activity；Figure 2b' },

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
      why: '在自己裝進去的細胞裡驗到自己裝的東西，不是發現。臨床意義要在病人檢體上問。' }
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
      opens: { samples: ['s_dep', 's_mice'], assays: ['a_grow', 'a_xeno'] } }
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
          { id: 'A', text: '和那個受器突變完全不重疊，是新的亞群；擋掉激酶能殺死靠它活的細胞，但那支藥本是為另一個激酶開發的' },
          { id: 'B', text: '和那個受器突變出現在同一群病人身上' },
          { id: 'C', text: '其他癌症也有，不是肺癌專屬' },
          { id: 'D', text: '檢體裡驗不出來，臨床上用不上' }
        ] }
    ],
    reply: {
      drive: '抽掉一支鉛字，整版就印不出那個字。這就是我要的證據。',
      join: '兩邊都找到的那一本才算證明，只找到一邊就寫「還沒有定論」。你很老實。',
      use: '只出現在那一個書系，而且不跟另一種錯撞在一起。這樣才查得下去。'
    }
  },

  paper: {
    authors: 'Soda M, Choi YL, Enomoto M, et al.',
    title: 'Identification of the transforming EML4-ALK fusion gene in non-small-cell lung cancer',
    journal: 'Nature', year: 2007, vol: '448', pages: '561-566', pmid: '17625570',
    note: '這一關的每一個數字都出自這篇論文。阮昌霖與印刷廠是為教學寫的。'
  }
};
