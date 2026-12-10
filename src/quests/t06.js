/* T06　兩張相同的入場券
   兩個人拿著同一場、同一區、同一排的票。一個進去了，一個沒有。票沒有問題。

   科學依據：Leidner R 等人，胰臟癌的新抗原 T 細胞受體基因治療（N Engl J Med
   2022;386:2112-2119，PMID 35648703）。全文已讀。每一個帶數字的結果都註明論文
   的哪一段。戲院的收票員是為教學而寫。

   這一關接在 T05 後面。T05 用的那兩個受體，在這裡被裝到另一位病人的 T 細胞上；
   報告裡還有第二位病人，用的是同樣那兩個受體，結果完全相反。入場券一樣，所以
   差別不在票上。

   最重要的一課是那位失敗的病人：作者把常見的逃脫機制全查了一遍——HLA 沒掉、
   標靶沒掉、抗原處理途徑沒有突變、干擾素訊號途徑沒有突變、PD-L1 是陰性——結果
   什麼都沒找到。從 T05 走過來的學生會直接填「HLA 掉了」，而這一關要他們自己把
   那條路走到底，然後寫下「還不知道」。 */

export default {
  id: 't06', hall: 4, door: 0,
  title: '兩張相同的入場券',
  subtitle: '同一張票，兩個結果',
  client: {
    name: '龔秀卿', is: '老戲院的收票員，先生正在等這個治療',
    asks: '我收了三十年的票。有人拿一樣的票進不去，我第一個會去看驗票機，不會說票是假的。醫生說有兩位病人用一樣的東西，一個好了一個沒有——那差在哪裡？'
  },
  room: { shell: 'study', light: 'dusk', dress: 'archive' },
  budget: { credits: 68, label: '調閱與檢驗額度', topup: 11 },

  hypotheses: {
    c_pre:     { family: 'credit', text: '歸給前置化療和高劑量介白素-2；工程化 T 細胞本身沒有觀察到毒性' },
    c_tcell:   { family: 'credit', text: '歸給那些工程化的 T 細胞' },
    c_crs:     { family: 'credit', text: '這就是細胞激素釋放症候群' },
    c_none:    { family: 'credit', text: '這位病人沒有出現什麼不良反應' },

    p_make:    { family: 'same',   text: '差在製造條件和前置用藥，不在輸進去的細胞多寡' },
    p_dose:    { family: 'same',   text: '差在細胞數量，失敗那位打得比較少' },
    p_tcr:     { family: 'same',   text: '差在用的受體不一樣' },
    p_hla:     { family: 'same',   text: '差在兩個人的 HLA 型別不一樣' },

    f_open:    { family: 'fail',   text: '常見的逃脫機制查過一輪都沒有找到，原因仍然不明' },
    f_hla:     { family: 'fail',   text: '腫瘤把 HLA 丟掉了' },
    f_antigen: { family: 'fail',   text: '腫瘤把標靶丟掉了' },
    f_noT:     { family: 'fail',   text: 'T 細胞沒有在體內留下來' },

    h_four:     { family: 'harm',   text: '至少四種，而且每一種要用不同的實驗才分得開：兩條鏈配錯、對別人的 HLA 起反應、認到正常組織上一個完全不相干的蛋白、以及標靶本身（或它的家族成員）就長在正常組織上' },
    h_target:   { family: 'harm',   text: '只有一種：標靶本身就長在正常組織上' },
    h_mispair:  { family: 'harm',   text: '主要是裝進去的鏈和原本的鏈配錯，生出新的專一性' },
    h_allo:     { family: 'harm',   text: '主要是對別人的 HLA 型別起反應' },
    h_cytokine: { family: 'harm',   text: '那些傷害都是細胞激素風暴造成的，不是細胞直接去攻擊那個器官' },

    s_beating:  { family: 'screen', text: '常規的體外篩檢會全部過關。找出答案的是兩件別的事：把反應測定改用幹細胞做出來、而且正在跳動的心肌細胞重做一次；以及直接去量正常組織裡那一整個基因家族的表現量' },
    s_panel:    { family: 'screen', text: '拿一大批正常細胞株去試就夠了' },
    s_predict:  { family: 'screen', text: '用序列比對加結合預測去找相似的胜肽就夠了' },
    s_peptidome:{ family: 'screen', text: '把從正常組織表面洗下來的胜肽拿去試就夠了' },
    s_mouse:    { family: 'screen', text: '動物實驗會先看出來' }
  },
  families: {
    credit: { truth: 'c_pre',  ask: '這位病人身上的不良反應，該歸給哪一個環節？' },
    same:   { truth: 'p_make', ask: '兩位病人用一樣的受體，結果差在哪裡？',
              sole: '三種錯的講法各被一個結果擋掉：兩邊的細胞數擋「打得比較少」，報告明說兩位用的是同樣那兩個受體，擋掉「受體不一樣」和「HLA 型別不一樣」。這是兩份單一病人的紀錄，每一點就只量過一次。' },
    fail:   { truth: 'f_open', ask: '失敗那位病人，腫瘤是怎麼撐過去的？',
              sole: '定序擋掉「HLA 掉了」和「標靶掉了」，血裡的細胞比例擋掉「細胞沒留下來」。作者自己說還在查，所以這一題的證據鏈就只有這麼長。' },
    harm:   { truth: 'h_four', ask: '工程化的受體傷到正常組織，有幾種方式？' },
    screen: { truth: 's_beating', ask: '打進去之前，要怎麼才驗得出這種危險？' }
  },

  samples: [
    { id: 's_product', name: '第一位病人的輸注製品', what: 'cells', cost: 2,
      note: '打進去那一袋的留樣。' },
    { id: 's_blood', name: '第一位病人的周邊血', what: 'cells', cost: 2,
      note: '輸注前、第一個月、第三個月、第六個月。' },
    { id: 's_chart', name: '第一位病人的病歷與用藥紀錄', what: 'records', cost: 1,
      note: '前置用藥、介白素-2 的劑次、每一個副作用和它的時間。' },
    { id: 's_images', name: '第一位病人的逐次影像', what: 'records', cost: 1,
      note: '治療前、第 85 天、第 176 天。' },
    { id: 's_other', name: '第二位病人的完整紀錄', what: 'records', cost: 2,
      note: '同一個團隊、同樣那兩個受體、不一樣的製造條件。' },
    { id: 's_otherlesion', name: '第二位病人惡化病灶的檢體', what: 'cells', cost: 2,
      note: '惡化之後取下來的那一份。' },
    { id: 's_serum', name: '第一位病人的血清', what: 'cells', cost: 2,
      note: '輸注前到出院，逐日留樣。' },
    { id: 's_mage', name: '兩個中心的 MAGE-A3 受體試驗紀錄', what: 'records', cost: 2,
      note: '同一個抗原、兩個不同的 HLA 型別、兩個獨立做出來的受體。' },
    { id: 's_brain', name: '神經毒性那兩位病人的腦部、腦脊髓液與血清', what: 'cells', cost: 2,
      note: '其中一個中心的病人；兩位都做了解剖。' },
    { id: 's_heart', name: '心臟毒性那兩位病人的心臟、心包膜液與各時間點的血', what: 'cells', cost: 2,
      note: '另一個中心的病人；輸注後四到五天過世。' },
    { id: 's_ipsc', name: '幹細胞做出來、而且正在跳動的心肌細胞', what: 'cells', cost: 3,
      note: '先轉殖入那個 HLA 型別再拿來當靶。' },
    { id: 's_normal', name: '正常組織檢體與從正常組織洗下來的胜肽庫', what: 'cells', cost: 2,
      note: '包含正常人腦；胜肽是直接從細胞表面洗下來鑑定過的。' },
    { id: 's_mel', name: '三十六位黑色素瘤病人的受體基因療法紀錄', what: 'records', cost: 2,
      note: '兩個受體，一個人類來源、一個小鼠來源，標靶都長在正常黑色素細胞上。' },
    { id: 's_mel2', name: '那些病人的皮膚切片與眼內液', what: 'cells', cost: 2,
      note: '其中兩位病人治療前就有斑塊狀白斑。' },
    { id: 's_cea', name: '三位大腸癌病人的 CEA 受體紀錄', what: 'records', cost: 2,
      note: '標靶也長在整個腸道的正常上皮上。' },
    { id: 's_colon', name: '那三位病人的連續結腸切片', what: 'cells', cost: 2,
      note: '治療前、第七天、第十天、第十七天。' }
  ],

  assays: [
    { id: 'a_flow', name: '流式細胞分型', needs: ['cells'], cost: 3,
      note: '細胞是哪一種、裝了哪一個受體、佔多少。', blank: '這個方法要細胞檢體。' },
    { id: 'a_react', name: '體外反應測定', needs: ['cells'], cost: 3,
      note: '餵它突變型或野生型，看它認不認。', blank: '這個方法要細胞檢體。' },
    { id: 'a_cytokine', name: '血清細胞激素定量', needs: ['cells'], cost: 3,
      note: '哪幾種、什麼時候衝高。', blank: '這個方法要血清檢體。' },
    { id: 'a_ngs', name: '次世代定序與抗藥機制分析', needs: ['cells'], cost: 3,
      note: 'HLA、標靶、抗原處理途徑、干擾素訊號，一次查完。', blank: '這個方法要腫瘤檢體。' },
    { id: 'a_ihc', name: '免疫組織化學染色', needs: ['cells'], cost: 2,
      note: '看切片上某個分子有沒有表現。', blank: '這個方法要組織切片。' },
    { id: 'a_chart', name: '病歷回顧與不良事件歸因', needs: ['records'], cost: 2,
      note: '什麼時候發生、跟著哪一個處置來。', blank: '這要有病歷紀錄。' },
    { id: 'a_ct', name: '影像反應評估', needs: ['records'], cost: 2,
      note: '病灶總和縮小多少。', blank: '這要有影像紀錄。' },
    { id: 'a_expr', name: '正常組織基因表現量定量', needs: ['cells', 'records'], cost: 3,
      note: '那個標靶、或它的家族成員，在正常組織裡到底有沒有。', blank: '這要有組織檢體或定量紀錄。' },
    { id: 'a_pair', name: '受體配對檢定', needs: ['cells'], cost: 2,
      note: '裝進去的兩條鏈有沒有和原本的鏈配錯。', blank: '這個方法要細胞檢體。' },
    { id: 'a_allo', name: '異體反應性組套', needs: ['cells'], cost: 3,
      note: '對別人的 HLA 型別會不會起反應。', blank: '這個方法要細胞檢體。' },
    { id: 'a_pep', name: '相似胜肽與正常組織胜肽庫測試', needs: ['cells'], cost: 3,
      note: '把一批可疑的胜肽逐一餵給細胞看反應。', blank: '這個方法要細胞檢體。' },
    { id: 'a_organ', name: '專科檢查紀錄', needs: ['records', 'cells'], cost: 2,
      note: '眼科、聽力、內視鏡，治療前後各做一次。', blank: '這要有檢查紀錄或檢體。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一份檢體自己的結果。' },
    { id: 'c_two', name: '兩位病人相比', note: '同樣的受體，不同的製造與前置用藥。' },
    { id: 'c_time', name: '依時間點分開', note: '輸注前、輸注後各個時間。' },
    { id: 'c_peptide', name: '突變型對野生型', note: '只差一個胺基酸。' },
    { id: 'c_step', name: '依處置環節分開', note: '化療、介白素-2、細胞，各自什麼時候給的。' },
    { id: 'c_tcr', name: '依受體分開', note: '九肽型和十肽型分開數。' },
    { id: 'c_make', name: '依製造條件分開', note: '兩邊的製品是怎麼做出來的。' },
    { id: 'c_allele', name: '依 HLA 型別分開', note: '同一個抗原，兩個不同的呈現分子。' },
    { id: 'c_beating', name: '會跳對不會跳', note: '標準培養的心肌細胞，和正在收縮的心肌細胞。' },
    { id: 'c_pigment', name: '有色素對白斑皮膚', note: '同一個人身上兩塊皮膚，一塊有黑色素細胞，一塊沒有。' },
    { id: 'c_avidity', name: '高親和力對原本那一個', note: '同一個抗原決定部位，兩個反應強度差很多的受體。' }
  ],

  runs: [
    /* ── 不良反應該歸給誰 ── */
    { sample: 's_chart', assay: 'a_chart', arm: 'c_step',
      shows: '出現的是短暫、而且本來就預期得到的反應：環磷醯胺帶來噁心和骨髓抑制，高劑量介白素-2 帶來低血壓、轉胺酶上升、寒顫、發燒和疲倦。工程化 T 細胞本身沒有觀察到毒性。',
      rules: ['c_tcell', 'c_none'], supports: ['c_pre'],
      src: 'A', where: 'Results — Neoantigen TCR Gene Therapy' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_time',
      shows: '原本計畫六劑介白素-2，第六劑沒給——因為低血壓需要用升壓劑（phenylephrine 最高每分鐘 65 微克）。嗜中性白血球在第 21 天恢復，血小板在第 28 天恢復。',
      rules: ['c_none'], supports: ['c_pre'],
      src: 'A', where: 'Results — Neoantigen TCR Gene Therapy' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_two',
      shows: '第一位病人在輸注前五天先打了一劑 tocilizumab，目的就是預防細胞激素釋放症候群，後來沒有發生。第二位病人的前置處置裡沒有 tocilizumab，出現了第三級細胞激素釋放症候群和第二級免疫效應細胞相關神經毒性。同樣那兩個受體，差的是前面那一劑。',
      rules: ['c_crs', 'c_tcell'], supports: ['c_pre'],
      src: 'A', where: 'Results — Neoantigen TCR Gene Therapy；Discussion（另一位病人）' },

    /* ── 一樣的受體，差在哪 ── */
    { sample: 's_other', assay: 'a_chart', arm: 'c_make',
      shows: '第一位打了 16.2×10⁹ 個 T 細胞，其中約 91.5% 帶著針對 KRAS G12D 的受體，而且兩種受體都有（九肽型約 29%、十肽型約 71%）。第二位打了 29.6×10⁹ 個，其中 67.7% 帶受體，而且只表現其中一種。打得多的那位是失敗的那位。',
      rules: ['p_dose'], supports: ['p_make'],
      src: 'A', where: 'Results — Neoantigen TCR Gene Therapy；Discussion（另一位病人）' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_none',
      shows: '報告明說：第二位病人用的，就是這篇文章描述的那兩個受 HLA-C*08:02 限制、針對 KRAS G12D 的受體。兩位病人都必須帶那個 HLA 型別，這個療法才可能有用。不一樣的是體外培養條件，以及前置處置裡有沒有 tocilizumab。',
      rules: ['p_tcr', 'p_hla'], supports: ['p_make'],
      src: 'A', where: 'Discussion（另一位病人的製造條件）' },

    { sample: 's_product', assay: 'a_flow', arm: 'c_none',
      shows: '第一位病人的製品裡，85% 是 CD8 陽性、15% 是 CD4 陽性；培養時用的介白素-2、7、21 和轉化生長因子 β 讓這些細胞長成接近組織駐留記憶型的樣子，帶著 CD103、CD69 和 CD49a。',
      rules: [], supports: ['p_make'],
      src: 'A', where: 'Results — Generation of the Infusion Product；Discussion' },

    /* ── 失敗那位的腫瘤是怎麼撐過去的 ── */
    { sample: 's_otherlesion', assay: 'a_ngs', arm: 'c_none',
      shows: '把惡化的病灶拿去定序，常見的抗藥機制一個都沒找到：HLA 沒有缺失、標靶沒有缺失、抗原處理與呈現途徑沒有突變、干擾素 γ 訊號途徑也沒有突變。',
      rules: ['f_hla', 'f_antigen'], supports: ['f_open'],
      src: 'A', where: 'Discussion（另一位病人的抗藥機制分析）' },

    { sample: 's_other', assay: 'a_chart', arm: 'c_time',
      shows: '第二位病人儘管疾病持續惡化，血裡的 T 細胞比例一直很高。他在接受治療後六個月死亡。',
      rules: ['f_noT'], supports: ['f_open'],
      src: 'A', where: 'Discussion（另一位病人的臨床經過）' },

    { sample: 's_otherlesion', assay: 'a_ihc', arm: 'c_none',
      shows: '惡化病灶裡絕大多數的腫瘤細胞和免疫細胞，PD-L1 染色都是陰性。',
      rules: [], supports: ['f_open'],
      src: 'A', where: 'Discussion（另一位病人的 PD-L1 染色）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_images', assay: 'a_ct', arm: 'c_time',
      shows: '第一位病人治療後一個月，肺部病灶縮小，整體部分反應 62%；到第六個月是 72%，而且還在持續。',
      rules: [], supports: [],
      why: '這說明第一位有效，不說明兩位差在哪、也不說明第二位為什麼失敗。',
      src: 'A', where: 'Results — Clinical Evaluation' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_time',
      shows: '第一位病人輸進去的細胞，在第一個月約佔全部 T 細胞的 13%，第三個月 3.3%，第六個月 2.4%。',
      rules: [], supports: [],
      why: '一個人的細胞留了多久，分不開你手上任何一組講法。要比，第三欄得填「兩位病人相比」。',
      src: 'A', where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_blood', assay: 'a_flow', arm: 'c_tcr',
      shows: '第六個月時，留下來的細胞裡九肽型佔 34%、十肽型佔 66%，和輸注時的比例差不多。',
      rules: [], supports: [],
      why: '兩種受體一樣撐得住，這很有意思，但它不回答這三個問題。',
      src: 'A', where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_serum', assay: 'a_cytokine', arm: 'c_time',
      shows: '干擾素 γ、腫瘤壞死因子、GM-CSF 和 CCL4 在輸注前都很低，輸注後第一天衝到最高。第 11 天出院時干擾素 γ 仍比基礎值高。',
      rules: [], supports: [],
      why: '細胞激素上升代表細胞活化了。它不說這些症狀該歸給誰——要歸因，得把每一個處置的時間排出來。',
      src: 'A', where: 'Results — Analysis of Serum Cytokine Levels' },

    { sample: 's_product', assay: 'a_react', arm: 'c_peptide',
      shows: '製品只對突變型的 KRAS G12D 起反應，分泌大量干擾素 γ 和腫瘤壞死因子；餵野生型沒有反應。',
      rules: [], supports: [],
      why: '製品的專一性沒有問題——這正是為什麼答案不在票上。這一張分不開任何一種講法。',
      src: 'A', where: 'Results — Neoantigen TCR Gene Therapy；Figure 1B' },

    { sample: 's_blood', assay: 'a_react', arm: 'c_peptide',
      shows: '第三個月時血裡還留著的那些細胞，餵突變型胜肽仍然會做出干擾素 γ 和腫瘤壞死因子。',
      rules: [], supports: [],
      why: '這說的是第一位病人的細胞還能工作，不說第二位的腫瘤靠什麼撐過去。',
      src: 'A', where: 'Results — Persistence of TCR-Engineered T Cells' },

    { sample: 's_chart', assay: 'a_chart', arm: 'c_none',
      shows: '病人 71 歲，胰頭腺癌，先前做過 FOLFIRINOX、Whipple 手術、輔助化學放射治療，之後又接受過一次腫瘤浸潤淋巴球治療但六個月內惡化。腫瘤 PD-L1 比例分數小於 1%，微衛星穩定，腫瘤突變負荷每百萬鹼基 8.9 個。',
      rules: [], supports: [],
      why: '這是病史和基準線，描述收了什麼樣的病人，不回答你那三個問題。',
      src: 'A', where: 'Case Report' },

    { sample: 's_otherlesion', assay: 'a_flow', arm: 'c_none',
      shows: '惡化病灶的檢體量不足以做流式分型。',
      rules: [], supports: [],
      why: '這個檢體回答得了定序和染色的問題，回答不了流式的問題。換個方法再送一張。' },

    { sample: 's_product', assay: 'a_ngs', arm: 'c_none',
      shows: '對輸注製品定序只會驗到病人自己的基因，加上送進去的那段受體序列。',
      rules: [], supports: [],
      why: '抗藥機制要在腫瘤身上查，不是在製品上查。' },

    { sample: 's_images', assay: 'a_ct', arm: 'c_two',
      shows: '第二位病人一個月後的影像顯示肺部病灶輕微縮小、肝臟病灶穩定，之後轉為惡化。',
      rules: [], supports: [],
      why: '影像告訴你他失敗了，不告訴你腫瘤是靠什麼撐過去的。那要靠惡化病灶的檢體。',
      src: 'A', where: 'Discussion（另一位病人的影像）' },

    /* ── 傷到正常組織有幾種方式 ── */
    { sample: 's_heart', assay: 'a_pair', arm: 'c_none',
      shows: '四種可能的機制，第一種是裝進去的兩條鏈和細胞原本的鏈配錯，生出誰也沒設計過的新專一性。這個查得出來：帶那個受體 β 鏈的細胞比例，可以跟「正確配對的 αβ 雙體」染出來的比例相比——配錯會讓前者相對變多。輸注前的細胞、製品、以及兩位病人死亡當時血裡的細胞都比過，沒有任何一位出現這個情形。作者另外寫了一句：這件事在小鼠身上研究得很透徹，但至今沒有在任何一個受體基因治療的臨床試驗裡被描述過。',
      rules: ['h_mispair'], supports: ['h_four'],
      src: 'C', where: 'Results — No expansion of T cells with mispaired TCRs was detected after infusion' },

    { sample: 's_heart', assay: 'a_allo', arm: 'c_allele',
      shows: '第二種可能是對別人的 HLA 型別起反應。他們拿一個涵蓋已知 HLA 型別九成五以上的異體反應性組套去測兩位病人的製品——沒有反應。同一批測試裡也放了那個抗原家族其他成員的相似抗原決定部位，同樣沒有反應。',
      rules: ['h_allo'], supports: ['h_four'],
      src: 'C', where: 'Results — against an alloreactivity panel which covered >95% of known HLA types' },

    { sample: 's_heart', assay: 'a_expr', arm: 'c_none',
      shows: '第四種可能是標靶本身就長在正常組織上。這個也被排除了：用反轉錄聚合酶連鎖反應查兩位病人的心臟組織，以及另外五顆正常心臟的解剖檢體，都驗不到那個標靶抗原，也驗不到兩個可能交叉反應的家族成員。心臟整個被毀了，而標靶不在心臟裡。',
      rules: ['h_target'], supports: ['h_four'],
      src: 'C', where: 'Results — there was no expression of MAGE-A3, or potentially cross-reactive targets' },

    { sample: 's_brain', assay: 'a_expr', arm: 'c_none',
      shows: '另一個中心、另一個 HLA 型別、同一個抗原，答案卻是第三種以外的東西。那個受體是用抗原的一段九肽去免疫小鼠做出來的，可是同一家族另一個成員有一段只差一個胺基酸的胜肽，而且因為跟 HLA 的結合力更強，被認得更牢（計算出的結合力分別是十二點四七和二點零九奈莫耳）。然後他們在正常腦組織裡找到了這個家族：反轉錄定量發現多個神經來源的樣本帶著超過二十個拷貝的那個家族成員，而不是標靶本身；商業來源的正常全腦與小腦 RNA（分別來自二十三位和十一位捐贈者的混合樣本）驗到另外兩個家族成員，而且把產物選殖定序確認過；六位對照捐贈者的額葉皮質深度定序也看得到，雖然量很低。所以傷害來自標靶的「家族成員」長在正常組織上——既不是標靶本身，也不是一個不相干的蛋白。',
      rules: ['h_target'], supports: ['h_four'],
      src: 'B', where: 'Results — Detection of MAGE-A gene expression in human brain' },

    { sample: 's_heart', assay: 'a_ihc', arm: 'c_none',
      shows: '第三種可能是認到正常組織上一個完全不相干的蛋白，而這就是答案。解剖時最重要的發現是心肌壞死，伴隨一種不尋常的、以淋巴細胞為主的浸潤。第二位病人完全沒有冠狀動脈疾病也沒有血栓，組織學最符合免疫媒介的損傷。CD3 染色確認那些淋巴細胞是 T 細胞，而這種浸潤在其他被檢查的器官與組織裡都沒有——包括多個骨骼肌切片。整個型態像是只發生在單一器官的移植排斥。',
      rules: ['h_cytokine'], supports: ['h_four'],
      src: 'C', where: 'Results — the most significant finding was cardiac myonecrosis with an unusual lymphoid predominant infiltrate' },

    { sample: 's_brain', assay: 'a_cytokine', arm: 'c_allele',
      shows: '神經毒性那個試驗也量了血清裡的干擾素：沒有異常高，而且有神經毒性和沒有神經毒性的病人濃度相近，也不比先前用另外兩個受體治療的病人高。',
      rules: ['h_cytokine'], supports: ['h_four'],
      src: 'B', where: 'Results — Multiple immunological assays failed to demonstrate off-target reactivity' },

    { sample: 's_mel2', assay: 'a_ihc', arm: 'c_pigment',
      shows: '第四種機制可以被歸因得很漂亮，而這是最好的例子。三十六位病人裡二十九位出現大面積紅斑皮疹，切片顯示表皮海綿化、壞死的角質細胞，以及密集的 CD3 陽性（以 CD8 為主）浸潤；所有做了切片的病人——一個受體十四位、另一個十三位——表皮黑色素細胞全部被破壞，最早在第五天。真正把因果釘住的是兩位本來就有斑塊狀白斑的病人：他們只在有色素的皮膚上長疹子，白斑的皮膚上沒有；切片顯示有色素處密集的 CD8 浸潤，白斑處幾乎沒有。而這一切發生在病人自己的淋巴球還被清空的時候。',
      rules: [], supports: ['h_four'],
      src: 'D', where: 'Results — These 2 patients developed a rash only in pigmented and not in vitiliginous skin' },

    { sample: 's_colon', assay: 'a_ihc', arm: 'c_time',
      shows: '第四種機制還有一個更清楚的例子。那個標靶不只長在大腸癌上，也長在整個腸道的正常上皮，尤其是結腸腺體上三分之一那些高度分化的細胞。連續結腸鏡看得很清楚：治療前黏膜正常、腺體上皮有微弱但確實的標靶表現；一週後黏膜水腫、潰瘍、皺褶消失，腺體上皮幾乎完全剝脫、被肉芽組織取代，並有 CD3 陽性 T 細胞浸潤；第十天潰瘍、剝脫、滲出；兩三週後開始修復。而標靶的染色在剝脫的腸段幾乎完全消失，在再生的組織裡又重新表現出來。',
      rules: [], supports: ['h_four'],
      src: 'E', where: 'Results — Sequential colonoscopies revealed the development of inflammatory colitis in all three patients' },

    { sample: 's_cea', assay: 'a_chart', arm: 'c_step',
      shows: '那三位病人的腹瀉，感染被排除了：糞便培養、三次困難梭菌毒素檢定、困難梭菌培養、寄生蟲與蟲卵、隱孢子蟲、沙門氏菌、志賀氏菌、曲狀桿菌和腸道菌培養，三位病人全部陰性。一位第二級、兩位第三級腹瀉，第五到第八天開始，持續約兩週，四到六週才恢復正常；三位都在第七到第九天發燒。那兩次第三級腹瀉構成劑量限制毒性，試驗依主管機關要求停止收案。兩位病人用了局部作用的類固醇，第三位沒有用，所以類固醇幫上多少說不清楚——他們刻意選局部而非全身性的類固醇，想殺掉造成結腸炎的細胞而不殺掉可能造成腫瘤縮小的那些。',
      rules: [], supports: ['h_four'],
      src: 'E', where: 'Results — All of these tests were negative in all three patients' },

    /* ── 打進去之前要怎麼驗得出來 ── */
    { sample: 's_ipsc', assay: 'a_react', arm: 'c_beating',
      shows: '心臟那個危險只有一種做法驗得出來。一大批帶那個 HLA 型別的細胞株——包括心肌細胞和血管內皮細胞——都不能活化那些 T 細胞。可是換成用誘導型多能幹細胞做出來、而且正在跳動的心肌細胞，T 細胞就被活化了，並且把心肌細胞殺死（p 小於零點零零零一）。關鍵在這一句：標準培養的原代心肌細胞不表現那個蛋白，正在跳動的才表現。病人心臟的解剖檢體用反轉錄定量確認高度表現，而那段胜肽真的被呈現在細胞表面，是用質譜分析從細胞表面洗下來的胜肽確認的。',
      rules: ['s_panel'], supports: ['s_beating'],
      src: 'C', where: 'Results — when an HLA-A1+ beating cardiomyocyte culture derived from iPSCs' },

    { sample: 's_normal', assay: 'a_pep', arm: 'c_none',
      shows: '另一個中心也走過另一條路。他們把從帶那個 HLA 型別的正常人組織表面直接洗下來、而且經過鑑定的一百一十四個最常見的胜肽拿去測——包含從正常人腦洗下來的——沒有一個能讓那些細胞釋放細胞激素。',
      rules: ['s_peptidome'], supports: ['s_beating'],
      src: 'B', where: 'Results — None of the 114 human peptides that were tested, however, stimulated cytokine release' },

    { sample: 's_normal', assay: 'a_pep', arm: 'c_peptide',
      shows: '序列那條路也走過了。他們把那段胜肽拿去比對全人類蛋白質資料庫，再用「在正常人腦有表現」篩一次，再留下預測結合力夠強的（零點二五到七奈莫耳），合成了八個非同家族的胜肽。其中只有一個能讓細胞釋放干擾素，而且要在每毫升一百奈克以上的高濃度才行；把那個基因轉染進帶該 HLA 型別的細胞，完全不釋放干擾素——看起來那段序列在真實細胞裡根本沒有被處理或呈現出來。',
      rules: ['s_predict'], supports: ['s_beating'],
      src: 'B', where: 'Results — Transfection of this gene into HLA-A2*0201 positive cells did not cause release of IFN-γ' },

    { sample: 's_brain', assay: 'a_react', arm: 'c_none',
      shows: '還有兩個更貼近真實的測試，也都是陰性。他們把胎兒神經前驅細胞轉殖入那個 HLA 型別，再誘導成成熟的神經細胞——那些 T 細胞不認得。他們也拿病人自己的樹突細胞去餵正常人腦組織的均質液，再和製品以及從腦脊髓液分離擴增出來的反應性細胞共培養——既沒有脫顆粒標記上升，也沒有增生。',
      rules: ['s_panel'], supports: ['s_beating'],
      src: 'B', where: 'Results — the MAGE-A3 TCR-transduced T cells failed to recognize normal human neural cells' },

    { sample: 's_mage', assay: 'a_chart', arm: 'c_allele',
      shows: '心臟那兩位病人的事件，論文的用詞是「不是那些高親和力受體的臨床前研究所能預測的」。而那個受體是從一整組候選受體裡，經過大量分子、生物物理與免疫學的體外測試以及小鼠模型測試之後，挑出來的領先候選。它的改造方式是在 α 鏈的第二互補決定區做四個胺基酸取代，β 鏈保持原狀。',
      rules: ['s_mouse'], supports: ['s_beating'],
      src: 'C', where: 'Abstract — events not predicted by preclinical studies of the high-affinity TCRs' },

    { sample: 's_mel', assay: 'a_chart', arm: 'c_avidity',
      shows: '另一個例子說明動物實驗為什麼看不出來。針對其中一個標靶，高親和力的人類受體試了做不出來，所以他們改用帶人類 HLA-A2 的轉殖基因小鼠，拿一段跟小鼠序列只差一個胺基酸的人類胜肽去免疫。做出來的受體在小鼠身上沒有問題，選出來的那一個甚至不需要 CD4 或 CD8 輔助受體就能作用。用到三十六位病人身上之後，皮膚、眼睛和耳朵裡的正常黑色素細胞都被破壞了。同一個試驗裡另一個受體則是從人類的腫瘤浸潤淋巴球中篩六百多個選殖株找出來的，和先前那個低親和力受體認的是同一個抗原決定部位、來自同一位病人，差別只在反應強度——而先前那三十一位病人裡，沒有一位出現皮疹、葡萄膜炎或聽力受損。',
      rules: ['s_mouse'], supports: ['s_beating'],
      src: 'D', where: 'Results — DMF4 and DMF5 TCRs recognize the same MART-1:27-35 epitope and were derived from the same melanoma patient' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_mel', assay: 'a_chart', arm: 'c_none',
      shows: '那三十六位病人裡，用人類來源受體的有三成、用小鼠來源受體的有一成九出現客觀的腫瘤縮小。所有病人在一個月時血裡都有至少百分之一的受體陽性細胞，而人類來源和小鼠來源受體的持續程度沒有差別（各約兩成二，p 等於零點四）。有反應的病人全部在一個月時維持一成以上；可是有些沒有反應的病人也維持得很好。',
      rules: [], supports: [],
      why: '最後那一句很值得記住——持續可能是必要條件，不是充分條件。可是它回答的是「什麼樣的病人會有反應」，不是這個房間問的任何一件事。',
      src: 'D', where: 'Results — suggesting that persistence may be necessary, but not sufficient' },

    { sample: 's_mel2', assay: 'a_organ', arm: 'c_none',
      shows: '眼睛和耳朵的追蹤：先前那個低親和力受體的三十一位病人沒有一位出現葡萄膜炎。這一次，用人類受體的二十位裡有十一位（五成五）、用小鼠受體的十六位裡有四位（兩成五）出現前葡萄膜炎，兩位無症狀、十三位需要短期類固醇眼藥水，兩位出現無症狀的虹膜後黏連；所有病人的眼睛最後都恢復正常。一位病人的前房液抽出來做流式，裡面以受體陽性的 CD3 細胞為主。聽力方面，先前那三十一位沒有人受損；這一次人類受體的二十位裡有十位在治療後約一週開始聽力下降，七位接受鼓室內類固醇注射，全部改善；小鼠受體的十六位裡有五位輕微下降。三十六位裡有九位出現內耳相關的頭暈。整組症狀很像一種已知的自體免疫疾病，那種病被認為是眼睛、內耳、皮膚和毛髮裡的黑色素細胞被自體免疫破壞所致。',
      rules: [], supports: [],
      why: '這是在示範「同一個標靶、把親和力調高之後會發生什麼」，而且非常完整。可是它不分開這個房間的任何兩種講法。',
      src: 'D', where: 'Results — Clinical course of patients receiving TCR-transduced cells' },

    { sample: 's_heart', assay: 'a_flow', arm: 'c_time',
      shows: '兩位病人的工程化 T 細胞都在體內大量增生：第一位超過每微升一百個細胞，第二位在第三天超過每微升四百個。算到解剖的時候，第二位的轉殖細胞擴增了將近兩百倍，第一位十七倍。分布上，第一位最高的是脾臟、血液和心臟，三者幾乎相當；第二位最高的是血液和心包膜液，接下來是骨髓、肺、心臟和肝。第一位的腦和睪丸檢體有少量細胞，第二位這兩個部位沒有明顯的量。',
      rules: [], supports: [],
      why: '細胞長得很好，而這兩位病人都一樣——所以它分不開那四種機制裡的任何一個。另外要注意：第一位病人心臟裡的訊號一開始被歸因於出血性梗塞帶進去的血，而那個解釋後來被推翻了。一個數字本身不會告訴你它該怎麼解釋。',
      src: 'C', where: 'Results — the T-cell distribution in the heart was initially attributed to infiltration with blood' },

    { sample: 's_cea', assay: 'a_chart', arm: 'c_time',
      shows: '那三位病人治療前的血清標靶濃度在每公升二百二十六到八百六十五微克之間，治療後全部下降七成四到九成九。可是這些下降都是暫時的，治療後三到四個月就從最低點開始回升。第一位病人肺部病灶在兩個月時縮小一成七，五個月時惡化；第二位沒有反應；第三位在三個月時肝、肺和主動脈旁淋巴結縮小三成四，四個月時改善到四成九，達到依實體腫瘤反應評估標準確認的部分反應，六個月時惡化。',
      rules: [], supports: [],
      why: '一個血中標記掉下來，不等於腫瘤縮下來——這一張把兩者分開了，而且三位病人都下降、只有一位有反應。重要，可是不回答這個房間的問題。',
      src: 'E', where: 'Results — these decreases were transient' },

    { sample: 's_cea', assay: 'a_chart', arm: 'c_make',
      shows: '第一位病人的細胞比另外兩位更分化（以 CD45RA 陰性和 CD27 陰性為主），而論文把這歸因於他的細胞在體外接受了兩輪刺激，另外兩位只有一輪。一個月時，三位病人血裡帶那個受體的 T 細胞分別佔兩成三、百分之六和百分之一。另外他們提到：要看得到細胞持續，前面的清除淋巴球化療是必要的——他們在另外四十四位沒有做清除化療的黑色素瘤病人身上確認過，完全看不到轉移進去的細胞持續存在。',
      rules: [], supports: [],
      why: '製造輪數會改變細胞的分化狀態，這看起來正好對上這個房間第二行的問題——可是那是另一個試驗、另一個受體、另一個標靶、另一種癌。長得像不等於能撐起那一行。',
      src: 'E', where: 'Results — consistent with the fact that these cells underwent two rounds of in vitro stimulation' },

    { sample: 's_brain', assay: 'a_ihc', arm: 'c_none',
      shows: '兩位接受解剖的病人，腦部顯微鏡檢查顯示廣泛的白質損傷，瀰漫地影響整個腦——大腦、小腦、腦幹。海綿狀空洞化、髓鞘淡化、軸突增厚與軸突球，以及明顯壞死伴髓鞘與軸突流失和礦化。大量 CD3 陽性 CD8 陽性淋巴球浸潤到腦實質與血管周圍，常伴隨 CD68 陽性的單核與巨噬細胞系細胞；CD4 和 CD20 細胞很少。灰質保存得比較好，浸潤的淋巴球也顯著較少。兩位腦內都沒有活的腫瘤。整體最符合多發性壞死性白質腦病。',
      rules: [], supports: [],
      why: '一張極清楚的病理影像，確認了傷害是 T 細胞造成的。可是那是另一個試驗、另一個器官，而這個房間的每一行問的都是別的事。',
      src: 'B', where: 'Results — most consistent with multifocal necrotizing leukoencephalopathy' },

    { sample: 's_mage', assay: 'a_organ', arm: 'c_none',
      shows: '神經毒性那個試驗裡，第五位病人在接受細胞之前五個月內做過開顱手術切除三顆腦轉移，並接受了全腦放射治療。而第六位病人後來接受了類似的製品，完全沒有出現神經併發症。論文當時寫下：因此不清楚第五位病人的神經併發症是細胞造成的，還是介白素-2 和既有腦部病變、加上近期手術與放療交互作用的結果。第七和第八位病人是同一週治療的，兩位都出現了。',
      rules: [], supports: [],
      why: '這是一個歸因卡住的瞬間，而且卡得很有道理——第五位病人身上同時有三件事可以解釋，而第六位病人的陰性讓人更不敢下結論。這一張該讓你看出為什麼要等到第七、第八位病人才看清楚；可是它本身什麼都定不下來。',
      src: 'B', where: 'Results — It was thus unclear whether the neurological complications experienced by patient 5 were related to the cell infusion' }
  ],

  items: [
    { id: 'tickets', name: '兩張並排的票根', at: [-5.6, -6.0], is: 'card',
      art: { kind: 'badge', ring: '#c9a35c', gone: false },
      look: '玻璃壓克力下面壓著兩張票根，同一場、同一區、同一排。龔秀卿說她留著這兩張是為了提醒自己：「票一樣的時候，問題一定在別的地方。」',
      opens: { samples: ['s_other'], assays: ['a_chart'] } },

    { id: 'gate', name: '驗票機的維修紀錄', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '驗票機', rows: [['票沒問題', '還是進不去'], ['機器', '要調'], ['兩台', '設定不同'] ] },
      look: '維修簿上寫著兩台驗票機的設定不一樣，所以同樣的票在一台過、在另一台不過。龔秀卿在旁邊補了一句：「後來我們統一設定，就沒事了。」',
      opens: { samples: ['s_product'], assays: ['a_flow'] } },

    { id: 'premed', name: '入場前的廣播稿', at: [-6.8, -2.6], is: 'cloth',
      art: { kind: 'rows', title: '入場前', rows: [['先廣播', '秩序好'], ['沒廣播', '擠成一團'], ['同一群人', '兩種結果'] ] },
      look: '兩張廣播稿，一張有唸、一張漏了。龔秀卿說有唸的那場人潮很順，漏掉的那場擠成一團。「同一群人，差在前面那三十秒。」',
      opens: { samples: ['s_chart', 's_serum'], assays: ['a_cytokine'] } },

    { id: 'logbook', name: '散場後的查核表', at: [-6.8, 1.0], is: 'chart',
      art: { kind: 'rows', title: '查了一輪', rows: [['票', '沒問題'], ['機器', '沒問題'], ['那是什麼', '還沒查到'] ] },
      look: '查核表上每一項都打了勾，最後一行空著。龔秀卿說那場到現在還沒查出原因：「每一樣都正常，可是人就是沒進去。我把它留著沒結案。」',
      opens: { samples: ['s_otherlesion'], assays: ['a_ngs', 'a_ihc'] } },

    { id: 'twohalls', name: '兩家戲院的同場票', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '同一齣戲，兩家戲院', rows: [['這一家', '座位區甲'], ['那一家', '座位區乙'], ['出事的原因', '完全不同'] ] },
      look: '兩疊票根，兩家戲院，同一齣戲。龔秀卿把它們疊在一起比：「同一齣戲排在兩家，兩家都出了事——可是出的事不一樣。我想看兩家的維修紀錄。」',
      opens: { samples: ['s_mage', 's_brain', 's_heart'],
               assays: ['a_pair', 'a_allo', 'a_expr'],
               arms: ['c_allele'] } },

    { id: 'dish', name: '還在跳的那一盤', at: [2.6, -2.6], is: 'card',
      art: { kind: 'scatter', xlab: '靶細胞種類', ylab: '活化程度', note: '只有會跳的那一盤' },
      look: '工作檯邊緣一盤細胞還在規律地收縮，旁邊一盤靜止不動。兩盤是同一種細胞。「不會跳的那盤，」簡亞璇說，「少做一件事——而那件事正好是出問題的那一件。」',
      opens: { samples: ['s_ipsc', 's_normal'], assays: ['a_pep'],
               arms: ['c_beating'] } },

    { id: 'threemore', name: '另外三份舊卷宗', at: [-2.6, -2.6], is: 'chart',
      art: { kind: 'funnel', steps: [['皮膚眼睛耳朵', 36], ['腸道', 3], ['心臟與腦', 4]], mid: [['都是同一類療法', '不同的標靶']], hidden: false },
      look: '三份更舊的卷宗，紙都黃了。每一份都是同一類療法傷到正常組織，而傷到的地方都不一樣：有人是皮膚、眼睛和耳朵，有人是腸子。「這些都登記過，」龔秀卿說，「只是沒人把它們擺在一起看。」',
      opens: { samples: ['s_mel', 's_mel2', 's_cea', 's_colon'],
               assays: ['a_organ'], arms: ['c_pigment', 'c_avidity'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'curve', title: '血中比例', pts: [[0, 0.02], [30, 0.85], [90, 0.22], [176, 0.16]], open: false, xlab: '天' },
      look: '螢幕上停著一條下降的曲線，後段拉得很平。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_blood', 's_images'], assays: ['a_react', 'a_ct'] } }
  ],

  cast: [
    { id: 'client', name: '龔秀卿', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '票一樣的時候，問題一定在別的地方。我收了三十年的票，這句話我很確定。',
        mid: '你慢慢查。查不出來你就告訴我查不出來——我那張查核表也還空著一行。',
        done: '所以第二個人的那一行，到現在還是空的。那就寫空的，不要亂填。'
      },
      asks: [
        { id: 'q_same', cost: 0, q: '您為什麼留著那兩張票根？',
          a: '提醒我自己。那天我差點說客人的票是假的，後來才發現是我們兩台機器設定不一樣。' },
        { id: 'q_radio', cost: 0, q: '那個廣播稿差在哪裡？',
          a: '有唸的那場人潮很順，漏掉的那場擠成一團。同一群人，差在前面那三十秒。' },
        { id: 'q_open', cost: 1, q: '那張查核表為什麼不結案？', needs: 'logbook',
          a: '因為每一樣都正常，我還是不知道為什麼。寫「不明」不好看，可是寫一個我沒查到的原因更糟。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：這位病人的不良反應該歸給誰、兩位病人差在哪、還有失敗那位的腫瘤靠什麼撐過去。',
        mid: '最後那一題，你可能查到最後只能寫「還不知道」。那也是答案，前提是你真的查過。',
        done: '這三行，站得住——包括那個「還不知道」。'
      },
      asks: [
        { id: 'q_attr', cost: 1, q: '不良反應怎麼歸因？',
          a: '把每一個處置的時間排出來，看症狀跟著哪一個來。化療、介白素-2、細胞，三個時間不一樣。',
          opens: { samples: ['s_chart'], assays: ['a_chart'] } },
        { id: 'q_escape', cost: 1, q: '腫瘤逃脫有哪些常見機制？',
          a: 'HLA 缺失、標靶缺失、抗原處理途徑壞掉、干擾素訊號途徑壞掉。一次定序可以一起查。查完沒有，就是沒有。',
          opens: { samples: ['s_otherlesion'], assays: ['a_ngs'] } },
        { id: 'q_t05', cost: 1, q: '上一個案子是 HLA 掉了，這裡也是嗎？',
          a: '不要假設。上一個案子查出來是 HLA 掉了，這一個你得自己查。同樣的機制不會每次都成立。',
          opens: { assays: ['a_ngs'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '侯承佑', role: '細胞製備技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照做，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個病人的數字自己站著，分不開兩個人差在哪。' },
        { id: 'q_make', cost: 1, q: '製造條件會差到哪裡去？',
          a: '培養時餵什麼細胞激素，會決定長出來的細胞是哪一種狀態。同樣的受體裝在不一樣的細胞上，結果可以差很多。',
          opens: { samples: ['s_product'], assays: ['a_flow'] } },
        { id: 'q_neg', cost: 1, q: '查完什麼都沒找到，這能寫嗎？',
          a: '能，而且要寫清楚你查了哪些、每一個的結果。寫「不明」跟沒查過是兩回事——差別就在那張清單。',
          opens: { assays: ['a_ihc'] } }
      ] }
  ],

  board: {
    title: '給龔秀卿的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'credit', family: 'credit', label: '不良反應歸給哪一個環節',
        options: [
          { id: 'A', text: '前置化療和高劑量介白素-2；細胞本身沒有觀察到毒性' },
          { id: 'B', text: '那些工程化的 T 細胞' },
          { id: 'C', text: '這就是細胞激素釋放症候群' },
          { id: 'D', text: '這位病人沒有什麼不良反應' }
        ] },
      { id: 'same', family: 'same', label: '兩位病人差在哪',
        options: [
          { id: 'A', text: '製造條件和前置用藥；不是細胞打得多或少' },
          { id: 'B', text: '細胞數量，失敗那位打得比較少' },
          { id: 'C', text: '用的受體不一樣' },
          { id: 'D', text: 'HLA 型別不一樣' }
        ] },
      { id: 'fail', family: 'fail', label: '失敗那位的腫瘤靠什麼撐過去',
        options: [
          { id: 'A', text: '常見機制查過一輪都沒找到，原因仍然不明' },
          { id: 'B', text: '腫瘤把 HLA 丟掉了' },
          { id: 'C', text: '腫瘤把標靶丟掉了' },
          { id: 'D', text: 'T 細胞沒有留下來' }
        ] },
      { id: 'harm', family: 'harm', label: '傷到正常組織有幾種方式',
        options: [
          { id: 'A', text: '至少四種，而且每一種要用不同的實驗才分得開：兩條鏈配錯、對別人的 HLA 起反應、認到一個完全不相干的蛋白、以及標靶或它的家族成員本來就長在正常組織上' },
          { id: 'B', text: '只有一種：標靶本身就長在正常組織上' },
          { id: 'C', text: '主要是裝進去的鏈和原本的鏈配錯，生出新的專一性' },
          { id: 'D', text: '主要是對別人的 HLA 型別起反應' },
          { id: 'E', text: '那些傷害都是細胞激素風暴造成的，不是細胞直接去攻擊那個器官' }
        ] },
      { id: 'screen', family: 'screen', label: '打進去之前怎麼驗得出來',
        options: [
          { id: 'A', text: '常規的體外篩檢會全部過關。找出答案的是兩件別的事：改用正在跳動的心肌細胞重做反應測定，以及直接去量正常組織裡那一整個基因家族的表現量' },
          { id: 'B', text: '拿一大批正常細胞株去試就夠了' },
          { id: 'C', text: '用序列比對加結合預測去找相似的胜肽就夠了' },
          { id: 'D', text: '把從正常組織表面洗下來的胜肽拿去試就夠了' },
          { id: 'E', text: '動物實驗會先看出來' }
        ] }
    ],
    reply: {
      credit: '所以難過的那幾天是前面的藥，不是細胞。這對我先生來說差很多。',
      same: '兩台驗票機設定不一樣。票是一樣的——我當年就該先查機器。',
      fail: '查了一輪什麼都沒找到，就寫沒找到。我那張查核表也是這樣空著，我不會亂填一行。',
      harm: '四種壞法，四種查法。這個我最懂——我手上這串鑰匙，哪一把配哪一道門，不能猜。',
      screen: '那盤細胞要在跳的時候才驗得出來。檢票機也是這樣：空場測一百次都好得很，人一進來才卡。'
    }
  },

  papers: [
    { key: 'A', short: 'Leidner 2022', role: '主線：同樣那兩個受體做成基因療法用在兩位病人身上，一位還在縮小，一位惡化而四種已知機制都找不到',
      authors: 'Leidner R, Sanjuan Silva N, Huang H, et al.',
      title: 'Neoantigen T-Cell Receptor Gene Therapy in Pancreatic Cancer',
      journal: 'N Engl J Med', year: 2022, vol: '386', pages: '2112-2119', pmid: '35648703' },
    { key: 'B', short: 'Morgan 2013', role: '同一個抗原、第二型 HLA 座位：九位病人，三位嚴重神經毒性，而所有體外的脫靶測試都是陰性',
      authors: 'Morgan RA, Chinnasamy N, Abate-Daga D, et al.',
      title: 'Cancer regression and neurological toxicity following anti-MAGE-A3 TCR gene therapy',
      journal: 'J Immunother', year: 2013, vol: '36', pages: '133-151', pmid: '23377668' },
    { key: 'C', short: 'Linette 2013', role: '同一個抗原、另一個 HLA 座位、另一個中心：兩位病人死於心臟，原因是一個完全不相干的蛋白',
      authors: 'Linette GP, Stadtmauer EA, Maus MV, et al.',
      title: 'Cardiovascular toxicity and titin cross-reactivity of affinity-enhanced T cells in myeloma and melanoma',
      journal: 'Blood', year: 2013, vol: '122', pages: '863-871', pmid: '23770775' },
    { key: 'D', short: 'Johnson 2009', role: '把親和力調高之後會發生什麼：三十六位病人，皮膚、眼睛、耳朵裡的正常黑色素細胞被破壞，而白斑皮膚沒事',
      authors: 'Johnson LA, Morgan RA, Dudley ME, et al.',
      title: 'Gene therapy with human and mouse T-cell receptors mediates cancer regression and targets normal tissues expressing cognate antigen',
      journal: 'Blood', year: 2009, vol: '114', pages: '535-546', pmid: '19451549' },
    { key: 'E', short: 'Parkhurst 2011', role: '標靶本來就長在正常組織上最清楚的一次：三位病人、劑量限制的結腸炎、以及連續切片上標靶消失又長回來',
      authors: 'Parkhurst MR, Yang JC, Langan RC, et al.',
      title: 'T cells targeting carcinoembryonic antigen can mediate regression of metastatic colorectal cancer but induce severe transient colitis',
      journal: 'Mol Ther', year: 2011, vol: '19', pages: '620-626', pmid: '21157437' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文裡最值得學生看見的是第二篇和第三篇的關係：兩個獨立的團隊、同一個抗原、兩個不同的 HLA 座位，各自做出一個受體，各自死了病人——而失敗的原因完全不同。一邊是標靶的家族成員長在正常腦組織裡，另一邊是一個跟標靶毫無關係的肌肉蛋白。更要緊的是，兩邊的常規體外篩檢全部通關：異體反應性組套、配對檢定、一百一十四個從正常組織洗下來的胜肽、序列比對加結合預測、帶同樣 HLA 型別的細胞株（心肌細胞和內皮細胞都在裡面）、誘導出來的神經細胞、餵過正常腦均質液的樹突細胞——全部陰性。找到答案的是兩件不在常規清單上的事：把心肌細胞養成會跳的再測一次，以及去量正常組織裡那一整個基因家族的表現量。第四篇和第五篇是對照：那裡的傷害確實是標靶本身長在正常組織上，而且被歸因得很乾淨——有白斑的皮膚不長疹子，剝脫的腸道標靶消失、再生時又長回來。龔秀卿與那家老戲院是為教學而寫。'
};
