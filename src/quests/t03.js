/* T03　市場磅秤的零刻度
   周秀蘭的骨髓「驗不到」了。她想知道這三個字能不能當成「好了」。

   科學依據：Munshi NC 等人，idecabtagene vicleucel 治療復發難治多發性骨髓瘤的
   KarMMa 第二期試驗（N Engl J Med 2021;384:705-716，PMID 33626253）。全文已讀。
   每一個帶數字的結果都附上原文句子。周秀蘭和那台磅秤是為教學而寫。

   這一關和 T01 刻意相反：在 T01 裡劑量和擴增看不出關係，在這裡劑量確實有關係。
   在 T01 裡復發多半是標靶掉了，在這裡標靶多半還在。同一種療法，不同的癌，答案
   不一樣——這正是學生要自己驗出來的事。 */

export default {
  id: 't03', hall: 2, door: 2,
  title: '市場磅秤的零刻度',
  subtitle: '驗不到，是不是就等於沒有了？',
  client: {
    name: '周秀蘭', is: '市場賣菜三十年的攤商，骨髓瘤治療後回診',
    asks: '醫生說我骨髓裡「驗不到」了。那我是不是好了？我那台老磅秤歸零的時候，盤子上還是有東西的。'
  },
  room: { shell: 'clinic', light: 'morning', dress: 'market' },
  budget: { credits: 58, label: '調閱與檢驗額度', topup: 10 },

  hypotheses: {
    l_threshold: { family: 'limit',  text: '驗不到是指在這個靈敏度以下找不到，不是沒有' },
    l_cured:     { family: 'limit',  text: '驗不到就是治好了，不會再回來' },
    l_allcr:     { family: 'limit',  text: '只要達到完全緩解，就一定驗不到' },
    l_everyone:  { family: 'limit',  text: '所有接受治療的人都驗到這個程度' },

    e_keeps:     { family: 'escape', text: '癌細胞多半還帶著那個標靶，失效另有原因' },
    e_loss:      { family: 'escape', text: '癌細胞把 BCMA 這個標靶丟掉了' },
    e_anti:      { family: 'escape', text: '病人產生抗體，把打進去的細胞中和掉了' },
    e_gone:      { family: 'escape', text: '打進去的細胞早就從體內消失了' },

    d_yes:       { family: 'dose',   text: '有差：劑量高的那一組反應比較深，也比較久' },
    d_no:        { family: 'dose',   text: '沒有差別，打多打少一樣' },
    d_worse:     { family: 'dose',   text: '劑量越高越危險，所以不該加' },
    d_safety:    { family: 'dose',   text: '劑量只影響副作用，不影響效果' },

    g_no:        { family: 'target', text: '不決定。四個試驗用四種方式量過治療前的標靶，多寡和擴增、反應、存活都沒有關係；可是標靶整個不見是另一回事，那很罕見，而且要定序才證明得了' },
    g_more:      { family: 'target', text: '標靶越多效果越好，所以該挑標靶多的人治' },
    g_cut:       { family: 'target', text: '該訂一個門檻，低於門檻就不要治' },
    g_soluble:   { family: 'target', text: '看血裡漂的那一段就夠了，不必穿骨髓' },

    s_depends:   { family: 'second', text: '看第一次之後標靶還在不在：第一次劑量本來不夠的人，加量再打會有反應；而標靶兩條基因都壞掉的人，劑量提到三倍也完全沒有反應' },
    s_always:    { family: 'second', text: '加量再打一次就會有反應' },
    s_never:     { family: 'second', text: '再打一次沒有用' },
    s_immune:    { family: 'second', text: '第二次沒有用，是因為身體產生了抗體' }
  },
  families: {
    limit:  { truth: 'l_threshold', ask: '「驗不到」這三個字，到底在說什麼？' },
    escape: { truth: 'e_keeps',     ask: '如果病再回來，最可能是怎麼躲掉的？' },
    dose:   { truth: 'd_yes',       ask: '打多一點，結果會不會比較好？' },
    target: { truth: 'g_no',        ask: '治療前標靶多不多，決定得了結果嗎？' },
    second: { truth: 's_depends',   ask: '如果第一次沒好，再打一次會不會有用？' }
  },

  samples: [
    { id: 's_enrolled', name: '試驗全部報名者的紀錄', what: 'records', cost: 1,
      note: '從採血分離那一刻算起的每一個人。' },
    { id: 's_treated', name: '試驗已輸注者的紀錄', what: 'records', cost: 1,
      note: '真的把細胞打進去的那一群。' },
    { id: 's_cr', name: '完全緩解者的骨髓抽吸', what: 'marrow', cost: 2,
      note: '達到完全緩解那一刻留下來的骨髓。' },
    { id: 's_relapse', name: '惡化當時的骨髓與血清', what: 'marrow', cost: 2,
      note: '病再起來的時候重抽的那一份。' },
    { id: 's_baseline', name: '治療前的腫瘤檢體', what: 'marrow', cost: 2,
      note: '輸注之前留下來的那一份。' },
    { id: 's_kinetics', name: '細胞動力學與抗體資料', what: 'records', cost: 1,
      note: '血裡的細胞量、存留時間、抗藥抗體，逐次記錄。' },
    { id: 's_doses', name: '三個劑量組的分組紀錄', what: 'records', cost: 1,
      note: '一百五十萬、三百萬、四百五十萬，三組分開。' },

    { id: 's_first', name: '第一個同類試驗的四個劑量層', what: 'records', cost: 2,
      note: '更早的那個試驗，每公斤體重從最低到最高差三十倍。' },
    { id: 's_nolymph', name: '沒有做淋巴清除那一組的紀錄', what: 'records', cost: 2,
      note: '另一個中心的試驗，第一組只打細胞，前面什麼化療都沒給。' },
    { id: 's_apher', name: '製造之前採集下來的血球', what: 'cells', cost: 3,
      note: '還沒進製造流程、病人自己的 T 細胞。' },
    { id: 's_product', name: '做完的細胞產品', what: 'cells', cost: 3,
      note: '要打進去的那一袋，打之前先留一管。' },
    { id: 's_screen', name: '收案前預先篩檢的骨髓切片', what: 'marrow', cost: 2,
      note: '那個試驗為了訂門檻，先染了八十幾份。' },
    { id: 's_retreat', name: '同一位病人兩次輸注前後的骨髓', what: 'marrow', cost: 3,
      note: '八個時間點，從第一次輸注前排到第二次輸注後一個月。' },
    { id: 's_cohort300', name: '三百位新診斷病人的染色體資料', what: 'records', cost: 2,
      note: '沒有接受過這種療法的人，拿來當背景比較。' }
  ],

  assays: [
    { id: 'a_ngs', name: '次世代定序測微量殘留病灶', needs: ['marrow'], cost: 3,
      note: '在很低的比例下還找不找得到癌細胞。', blank: '這個方法要骨髓檢體。' },
    { id: 'a_rate', name: '算反應率', needs: ['records'], cost: 2,
      note: '分子是誰、分母是誰，由你決定。', blank: '這要有一份名單才算得出來。' },
    { id: 'a_bcma', name: '腫瘤 BCMA 表現', needs: ['marrow'], cost: 3,
      note: '癌細胞表面還有沒有那個標靶。', blank: '這個方法要骨髓檢體。' },
    { id: 'a_sbcma', name: '血清可溶性 BCMA', needs: ['marrow', 'records'], cost: 2,
      note: '血裡漂著的那一段，跟著腫瘤量走。', blank: '這要有血清或追蹤紀錄。' },
    { id: 'a_ada', name: '抗藥抗體', needs: ['records'], cost: 2,
      note: '病人有沒有對打進去的細胞產生抗體。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_persist', name: 'CAR-T 存留時間', needs: ['records'], cost: 2,
      note: '打進去的細胞還在不在。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_ae', name: '不良事件統計', needs: ['records'], cost: 2,
      note: '誰出了什麼事、第幾級。', blank: '這要有追蹤紀錄。' },
    { id: 'a_depth', name: '反應深度與持續時間', needs: ['records'], cost: 2,
      note: '反應有多深，撐了多久。', blank: '這要有追蹤紀錄。' },

    { id: 'a_flow', name: '流式細胞儀定量表面標靶', needs: ['marrow'], cost: 3,
      note: '一顆一顆量，連亮度一起記。', blank: '這個方法要新鮮的骨髓抽吸。' },
    { id: 'a_ihc', name: '免疫組織化學染色', needs: ['marrow'], cost: 2,
      note: '切片上染色，判讀陽性細胞的比例。', blank: '這個方法要骨髓切片。' },
    { id: 'a_wes', name: '全外顯子定序與等位基因專一拷貝數', needs: ['marrow'], cost: 5,
      note: '點突變、缺失，以及兩條染色體各自的狀況。', blank: '這個方法要純化過的癌細胞。' },
    { id: 'a_sc', name: '單細胞轉錄體與拷貝數推估', needs: ['marrow'], cost: 5,
      note: '一顆一顆定序，順便推每一顆的染色體增減。', blank: '這個方法要新鮮的骨髓細胞。' },
    { id: 'a_pheno', name: '採集產品的分化表型', needs: ['cells'], cost: 3,
      note: '兩個表面分子分群，看偏年輕還是偏終末分化。', blank: '這個方法要細胞。' },
    { id: 'a_grow', name: '製造期間的增殖倍數', needs: ['cells'], cost: 2,
      note: '播下去的細胞在製造期間長了幾倍。', blank: '這要有培養期間的計數。' },
    { id: 'a_cyto', name: '血清細胞激素組合', needs: ['records'], cost: 3,
      note: '一次量幾十種，比對治療前的倍數。', blank: '這要有逐次的血液紀錄。' },
    { id: 'a_karyo', name: '染色體缺失的共現分析', needs: ['records'], cost: 2,
      note: '兩段缺失在同一群人裡會不會一起出現。', blank: '這要有一整群人的染色體資料。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的數字。' },
    { id: 'c_dose', name: '依劑量分組', note: '三個劑量分開看。' },
    { id: 'c_depth', name: '依反應深度分組', note: '部分、很好的部分、完全緩解分開。' },
    { id: 'c_progress', name: '治療前對惡化時', note: '同一批病人，兩個時間點。' },
    { id: 'c_denom', name: '已輸注對全部報名', note: '換一個分母，看同一件事。' },

    { id: 'c_method', name: '兩種偵測方法並列', note: '同一批檢體，染色法對流式法。' },
    { id: 'c_second', name: '第一次對第二次輸注', note: '同一位病人，兩次治療。' },
    { id: 'c_lymph', name: '依有沒有做淋巴清除分組', note: '同樣的細胞量，前面給化療和不給。' },
    { id: 'c_intensity', name: '依標靶亮度分組', note: '治療前標靶的量，由高到低排。' },
    { id: 'c_construct', name: '兩種共刺激設計並列', note: '同一個標靶，兩種不同的受體。' }
  ],

  runs: [
    /* ── 驗不到是什麼意思 ── */
    { sample: 's_cr', assay: 'a_ngs', arm: 'c_none',
      shows: '42 位達到完全緩解的病人裡，33 位在 10⁻⁵ 這個靈敏度下驗不到殘留病灶；其餘 9 位因為技術因素無法判讀。',
      rules: ['l_allcr'], supports: ['l_threshold'],
      src: 'A', where: 'Results — Efficacy（微量殘存病灶）' },

    { sample: 's_cr', assay: 'a_ngs', arm: 'c_depth',
      shows: '把那 42 位拆開看：33 位在完全緩解前三個月內驗不到，8 位因技術問題無法判讀，1 位在那個時間窗內沒有資料。',
      rules: ['l_allcr'], supports: ['l_threshold'],
      src: 'A', where: 'Results — Efficacy（微量殘存病灶）' },

    { sample: 's_treated', assay: 'a_rate', arm: 'c_denom',
      shows: '同樣是那 33 個人：放回 42 位完全緩解者裡算是 79%，放回 128 位已輸注者裡算是 26%。兩個數字，同一批人。',
      rules: ['l_everyone'], supports: ['l_threshold'],
      src: 'A', where: 'Results — Efficacy（微量殘存病灶）' },

    { sample: 's_relapse', assay: 'a_sbcma', arm: 'c_progress',
      shows: '惡化的時候可以評估的 71 位病人裡，69 位（97%）血清 BCMA 回升，和帶著 BCMA 的骨髓瘤重新長起來一致。',
      rules: ['l_cured', 'e_loss'], supports: ['e_keeps'],
      src: 'A', where: 'Results — Biomarkers（可溶性 BCMA）' },

    { sample: 's_treated', assay: 'a_depth', arm: 'c_depth',
      shows: '達到完全緩解的那一群，中位無惡化存活 20.2 個月——比別人長，但不是沒有惡化。',
      rules: ['l_cured'], supports: [],
      src: 'A', where: 'Results — Efficacy（無惡化存活）' },

    /* ── 病再回來的時候 ── */
    { sample: 's_relapse', assay: 'a_bcma', arm: 'c_progress',
      shows: '惡化時可以評估的 71 位裡，只有 3 位（4%）懷疑失去 BCMA。曾經有反應而又可評估的 16 位裡，15 位（94%）骨髓裡的癌細胞仍然帶著 BCMA。',
      rules: ['e_loss'], supports: ['e_keeps'],
      src: 'A', where: 'Results — Biomarkers（腫瘤 BCMA 表現）' },

    { sample: 's_kinetics', assay: 'a_ada', arm: 'c_none',
      shows: '抗藥抗體陽性的比例隨時間上升，3 個月 21%（102 人中 21 位），12 個月 65%（52 人中 34 位）。可是暴露量、反應率和無惡化存活都沒有因此改變。',
      rules: ['e_anti'], supports: [],
      src: 'A', where: 'Results — Pharmacokinetics（抗藥抗體）' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_none',
      shows: '6 個月時，49 位可評估的病人裡 29 位（59%）血中仍驗得到 CAR-T；12 個月時，11 位裡 4 位（36%）。',
      rules: ['e_gone'], supports: [],
      src: 'A', where: 'Results — Pharmacokinetics（細胞持續）' },

    /* ── 劑量 ── */
    { sample: 's_doses', assay: 'a_rate', arm: 'c_dose',
      shows: '三個劑量由低到高，反應率是 4 人中 2 位（50%）、70 人中 48 位（69%）、54 人中 44 位（81%）；完全緩解以上是 25%、29%、39%。',
      rules: ['d_no'], supports: ['d_yes'],
      src: 'A', where: 'Results — Efficacy（依劑量）' },

    { sample: 's_doses', assay: 'a_ae', arm: 'c_dose',
      shows: '第三級以上的細胞激素釋放症候群，三組分別是 0 位、70 人中 4 位（6%）、54 人中 3 位（6%）。最高劑量那一組並沒有更多重度事件。',
      rules: ['d_worse'], supports: [],
      src: 'A', where: 'Results — Safety（依劑量）' },

    { sample: 's_kinetics', assay: 'a_depth', arm: 'c_depth',
      shows: '把暴露量分成四分位來看：暴露量越高的人，反應越深，無惡化存活也越長。',
      rules: ['d_safety'], supports: ['d_yes'],
      src: 'A', where: 'Results — Pharmacokinetics（暴露量與反應）' },

    { sample: 's_doses', assay: 'a_depth', arm: 'c_dose',
      shows: '最高劑量那一組，中位反應持續 11.3 個月、中位無惡化存活 12.1 個月；整體則是 10.7 個月和 8.8 個月。',
      rules: ['d_safety'], supports: ['d_yes'],
      src: 'A', where: 'Results — Efficacy（依劑量的反應持續）' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_treated', assay: 'a_rate', arm: 'c_none',
      shows: '128 位已輸注的病人裡，94 位（73%）有反應。',
      rules: [], supports: [],
      why: '一個總反應率不說「驗不到」是什麼意思，也不說病為什麼會回來。',
      src: 'A', where: 'Results — Efficacy（總反應率）' },

    { sample: 's_enrolled', assay: 'a_rate', arm: 'c_none',
      shows: '140 人報名並完成採血分離，其中 12 人在輸注前就離開了試驗。',
      rules: [], supports: [],
      why: '人數本身不回答你問的三件事裡的任何一件。',
      src: 'A', where: 'Results — Patients（收案）' },

    { sample: 's_baseline', assay: 'a_bcma', arm: 'c_none',
      shows: '治療前的 112 份腫瘤檢體裡，110 份（98%）表現 BCMA，其中 109 份有一半以上的漿細胞是 BCMA 陽性。',
      rules: [], supports: [],
      why: '治療前都有，不等於惡化時還在。要有惡化當時那一份放在旁邊才比得出來。',
      src: 'A', where: 'Results — Biomarkers（基礎 BCMA 表現）' },

    { sample: 's_relapse', assay: 'a_ngs', arm: 'c_none',
      shows: '惡化當時的骨髓驗得到癌細胞。',
      rules: [], supports: [],
      why: '「惡化」的定義本來就包含驗得到。這一張沒有帶來新的東西。' },

    { sample: 's_kinetics', assay: 'a_persist', arm: 'c_progress',
      shows: '有些人在病再起來的時候，血裡仍然驗得到 CAR-T。',
      rules: [], supports: [],
      why: '細胞還在，不代表它還有用。這個設計分不開「細胞不見了」和「細胞還在但失去功能」。' },

    { sample: 's_treated', assay: 'a_ae', arm: 'c_none',
      shows: '84% 出現細胞激素釋放症候群，其中第三級以上 5%；神經方面的事件 18%，第三級 3%，沒有第四級以上。',
      rules: [], supports: [],
      why: '安全性數字不回答深度、逃脫或劑量這三件事。',
      src: 'A', where: 'Results — Safety（細胞激素釋放症候群）' },

    { sample: 's_treated', assay: 'a_depth', arm: 'c_none',
      shows: '整體的中位無惡化存活是 8.8 個月。',
      rules: [], supports: [],
      why: '一個沒有分組的總中位數，分不開你要分的任何一種講法。',
      src: 'A', where: 'Results — Efficacy（無惡化存活）' },

    /* ── 治療前標靶多不多 ── */
    { sample: 's_baseline', assay: 'a_flow', arm: 'c_intensity',
      shows: '另一個中心用流式細胞儀量，二十位可評估的病人全部驗得到那個標靶，可是亮度差了一百倍以上（中位數三七四一，最低二○六，最高二四八四二）。把亮度由高到低排開來看：和細胞在體內擴增多少沒有關係，和有沒有反應也沒有關係，和無惡化存活、總存活都沒有關係。那個試驗本來就沒有設任何標靶門檻。',
      rules: ['g_more'], supports: ['g_no'],
      src: 'C', where: 'Results — Twenty subjects were evaluable for BCMA surface expression' },

    { sample: 's_screen', assay: 'a_ihc', arm: 'c_method',
      shows: '更早那個試驗為了訂門檻，先用染色法篩了八十五份骨髓切片，只有五十二份（百分之六十二）達到它預設的收案門檻——也就是說，超過三分之一本來符合條件的病人會被排除在外。而同一群人改用流式細胞儀量，每一位都驗得到標靶。兩種方法量的是同一個東西，靈敏度不一樣。',
      rules: ['g_cut'], supports: ['g_no'],
      src: 'C', where: 'Discussion — In the previously reported NCI trial, 52 of 85 (62%) prescreened bone marrow biopsies' },

    { sample: 's_baseline', assay: 'a_flow', arm: 'c_construct',
      shows: '第一個做這件事的試驗，把標靶表現列為收案的必要條件，而且真的有一位報名的病人因為癌細胞上沒有那個標靶而沒有接受輸注。可是治療前的標靶亮度在病人之間差距很大，而且有反應的人和沒反應的人之間，只是一個沒有達到統計顯著的趨勢。',
      rules: ['g_more'], supports: ['g_no'],
      src: 'D', where: 'Results — We assessed pretreatment cell-surface BCMA expression by flow cytometry' },

    { sample: 's_retreat', assay: 'a_sbcma', arm: 'c_second',
      shows: '這一位病人的血清標靶濃度，治療前很高，隨著反應掉到很低——然後在骨髓瘤重新長回來、量明顯增加的時候，仍然維持在很低。那不是腫瘤少，是那一群癌細胞不再做這個蛋白了。平常跟著腫瘤量走的那個指標，剛好在你最需要它的時候失效。',
      rules: ['g_soluble'], supports: ['g_no'],
      src: 'E', where: 'Results — Role of tumor intrinsic factors in resistance' },

    { sample: 's_doses', assay: 'a_rate', arm: 'c_intensity',
      shows: '同一個產品的第一期試驗，劑量遞增階段要求骨髓漿細胞有一半以上帶標靶，擴增階段就不要求了。結果：在最高那個劑量，標靶低於一半的人反應率是十成，高於一半的是九成一。反應率沒有被治療前血清或腫瘤的標靶量顯著影響。',
      rules: ['g_cut', 'g_more'], supports: ['g_no'],
      src: 'B', where: 'Results — Efficacy / Discussion — Response appeared to be independent of tumor BCMA expression' },

    /* ── 再打一次 ── */
    { sample: 's_retreat', assay: 'a_wes', arm: 'c_second',
      shows: '第二次輸注兩週後，把癌細胞純化出來深度定序。那個標靶所在的染色體短臂整段缺失，在第一次輸注前只佔百分之四的細胞，第二次之後變成全株都有；而剩下那一條上面，有一個約七成細胞帶著的無義突變，把蛋白提早截斷。兩條都壞了。第二次用的是同一個產品、同樣的淋巴清除，劑量從一百五十萬提高到四百五十萬，完全沒有反應：第一次細胞在血裡擴增了六個數量級，第二次只有兩個。',
      rules: ['s_always'], supports: ['s_depends'],
      src: 'E', where: 'Results — Role of tumor intrinsic factors in resistance' },

    { sample: 's_first', assay: 'a_depth', arm: 'c_second',
      shows: '第一個試驗裡有一位病人打過兩次。第一次是最低劑量，得到一個只撐了兩週的部分反應；二十九個月後用最高劑量再打一次，這次是嚴格完全反應，到報告時已經持續三十七週，骨髓切片上染不到癌細胞，輕鏈兩週就驗不到了。',
      rules: ['s_never'], supports: ['s_depends'],
      src: 'D', where: 'Results — Patient 1 had been treated with 0.3 × 10⁶ CAR-BCMA T cells/kg' },

    { sample: 's_first', assay: 'a_rate', arm: 'c_second',
      shows: '同一個試驗裡還有第二位打過兩次的病人：第一次一百萬，第二次三十四個月後提高到九百萬——兩次的結果都只是疾病穩定。另外三位報名的病人沒有接受輸注，一位因為骨髓瘤進展太快，一位因為癌細胞上沒有那個標靶，一位因為細胞產品疑似有細菌污染。',
      rules: ['s_always'], supports: ['s_depends'],
      src: 'D', where: 'Results — Patient 4 received a first treatment with 1 × 10⁶ CAR-BCMA T cells/kg' },

    { sample: 's_kinetics', assay: 'a_ada', arm: 'c_second',
      shows: '那一位重打的病人，第一次輸注後六個月驗到低量的抗藥抗體，而且一直持續到重新治療的時候。作者寫下兩句話：這些抗體有可能影響第二次的擴增，但標靶不表現很可能才是沒有反應的主因；而抗體到底扮演多大的角色，要在更大的世代裡才問得清楚。',
      rules: ['s_immune'], supports: ['s_depends'],
      src: 'E', where: 'Discussion — We did observe low level anti-drug antibodies (ADAs) at 6 months post first infusion' },

    { sample: 's_retreat', assay: 'a_sc', arm: 'c_second',
      shows: '八個時間點的骨髓，三萬七千多顆細胞一顆一顆定序。改造過的細胞只在第一次輸注後兩週的骨髓裡找得到，其他時間點都沒有，第二次輸注後也沒有。接著他們一個一個檢查骨髓環境的解釋：調節型 T 細胞在第一次輸注後兩週確實變多，可是第二次輸注時的比例和之前一樣——所以它不是第二次擴增不起來的原因。四個抑制性受體從頭查到尾，沒有一個時間點的比例高過治療前。',
      rules: ['s_immune'], supports: ['s_depends'],
      src: 'E', where: 'Results — Changes in BM microenvironment post-CAR T-cell therapy' },

    { sample: 's_cohort300', assay: 'a_karyo', arm: 'c_none',
      shows: '三百位還沒治療過的病人裡，那段缺失出現在百分之六（其中四成四只是部分細胞）。它和另一段大家熟悉的高風險缺失高度共現：帶前者的人有百分之七十七同時帶後者，富集六倍；反過來帶後者的人也有百分之三十六同時帶前者。而一千三百位新診斷病人的全外顯子資料裡，那個標靶基因上一個錯義或無義突變都沒有找到——所以那個提早截斷的突變是被治療選出來的，不是本來就在。',
      rules: [], supports: ['s_depends'],
      src: 'E', where: 'Discussion — We analyzed our data from 300 newly diagnosed MM patients' },

    /* ── 劑量與「驗不到」的補充 ── */
    { sample: 's_nolymph', assay: 'a_depth', arm: 'c_lymph',
      shows: '那個試驗把淋巴清除拆開來問。第一組只打細胞，前面什麼化療都沒給，用的是高劑量：九位裡四位（百分之四十四）有反應，其中一位到資料截止時已經嚴格完全反應兩年半，血裡還驗得到那些細胞。第二組給了化療但劑量低了一個數量級：五位裡只有一位（百分之二十）有反應。第三組化療加高劑量：十一位裡七位（百分之六十四）。給化療的那一組擴增比較一致，可是三組的高峰差異沒有達到統計顯著。',
      rules: ['d_no'], supports: ['d_yes'],
      src: 'C', where: 'Results — Objective responses (partial response [PR] or better) were confirmed' },

    { sample: 's_first', assay: 'a_rate', arm: 'c_dose',
      shows: '第一個試驗的劑量範圍更寬，每公斤體重從最低到最高差了三十倍。低的三個劑量層：十位裡只有兩位達到部分反應以上。最高那一層：十六位裡十三位，總反應率百分之八十一。',
      rules: ['d_no'], supports: ['d_yes'],
      src: 'D', where: 'Results — Anti-BCMA CAR T Cells Induce Remissions in Patients With Heavily Pretreated MM' },

    { sample: 's_doses', assay: 'a_depth', arm: 'c_denom',
      shows: '同一個產品的第一期試驗，有十八位可以評估殘留病灶。十六位有反應的人全部在十的負四次方這個靈敏度下驗不到，其中十五位到負五次方還是驗不到，三位到負六次方；兩位沒有反應的人在第一個月是陽性。值得注意的是：驗不到常常比正式判定的最佳反應更早出現，有病人在「疾病穩定」的狀態下就已經驗不到，後來才慢慢變成完全反應。而十七位後來惡化的人裡，有六位曾經是驗不到的。',
      rules: ['l_cured'], supports: ['l_threshold'],
      src: 'B', where: 'Results — A total of 18 patients could be evaluated for MRD status in the bone marrow' },

    /* ── 做得出來，可是分不開任何東西 ── */
    { sample: 's_product', assay: 'a_pheno', arm: 'c_none',
      shows: '做完的產品裡，中位九成七是 T 細胞，CD4 對 CD8 的中位比值一點七。可是這個比值——量在做完的產品上——和細胞在體內擴增多少、和有沒有反應，都沒有關係。',
      rules: [], supports: [],
      why: '有關係的是同一個比值量在製造之前的採集品上。同一個數字，量在流程的哪一端，結論完全不同；這一張量錯了那一端。',
      src: 'C', where: 'Results — Final products comprised a median of 97% CD3+ T cells' },

    { sample: 's_apher', assay: 'a_grow', arm: 'c_none',
      shows: '播下去的細胞在製造期間長了幾倍，這個數字和細胞在體內擴增多少確實相關——可是和病人有沒有反應沒有關係（p 等於零點五四）。',
      rules: [], supports: [],
      why: '這一張停在因果鍊的中間：它預測得到下一步，卻預測不到最後那一步。能量到的指標和你想知道的事之間，常常就差這一段。',
      src: 'C', where: 'Results — Fold expansion of seeded cells during manufacturing also correlated' },

    { sample: 's_apher', assay: 'a_pheno', arm: 'c_intensity',
      shows: '採集那天血球裡偏年輕的那一群 CD8 細胞比例越高，細胞在體內擴增得越好，臨床反應也越可能——這重現了同一個中心在另一種血液癌症上的發現。而採集品裡 CD4 對 CD8 的比值越高，擴增也越好。',
      rules: [], supports: [],
      why: '這一張告訴你什麼樣的人做得出好產品，而那是一個真的發現。可是這個房間問的五件事，沒有一件是它回答得了的。',
      src: 'C', where: 'Results — subjects with higher frequencies of CD27+CD45RO–CD8+ T cells' },

    { sample: 's_treated', assay: 'a_cyto', arm: 'c_depth',
      shows: '第一個試驗量了十九種細胞激素治療後的最高倍數。升最多的是干擾素γ和三個介白素家族的成員；而和第三、四級細胞激素釋放症候群關係最密切的三個，在做了多重比較校正之後仍然站得住。',
      rules: [], supports: [],
      why: '這些數字講的是副作用有多重，不是「驗不到」是什麼意思、病怎麼回來的、劑量有沒有差、標靶多寡算不算、再打一次有不有用。',
      src: 'D', where: 'Results — Association of Serum Cytokines With CRS' },

    { sample: 's_nolymph', assay: 'a_cyto', arm: 'c_lymph',
      shows: '另一個試驗量了三十種。它發現一件很值得記住的事：和重度症候群關係最強的那個介白素，正好是用來治療這個症候群的藥所阻斷的那一個——而那個藥會讓血裡的濃度人為升高。只用給藥之前的數值重算，關係還在，但統計上弱了不少。這篇也寫明：分析屬探索性，沒有做多重比較校正。另外同樣劑量、有化療和沒化療的兩組，細胞激素升幅沒有顯著差別。',
      rules: [], supports: [],
      why: '治療副作用的藥，會改掉你用來衡量那個副作用的數字——這件事值得記一輩子，可是它不分開這個房間的任何兩種講法。',
      src: 'C', where: 'Results — We quantified 30 cytokines in peripheral blood serum' },

    { sample: 's_kinetics', assay: 'a_cyto', arm: 'c_none',
      shows: '第一個試驗裡，血中細胞高峰在有反應和沒反應的人之間有顯著差別（p 等於零點零一三），可是在第三、四級症候群和低於第三級的人之間沒有差別。這和主線試驗的說法看起來相反——不過要注意兩邊比的不是同一件事：主線比的是「有症候群」對「沒有症候群」，這裡比的是「第三級以上」對「第三級以下」。',
      rules: [], supports: [],
      why: '兩個結論看起來衝突，其實是兩個不同的比較。下次看到兩篇不一樣，先問它們的分組線畫在哪裡——而這一張無論怎麼讀，都不分開你要分的東西。',
      src: 'D', where: 'Results — Notably, peak CAR T-cell levels were not different between patients experiencing grade 3 to 4 CRS' },

    { sample: 's_product', assay: 'a_grow', arm: 'c_construct',
      shows: '第一個試驗的產品裡，中位只有四成的 T 細胞真的帶著那個受體。而打進去之後六到九天，血裡的細胞樣子就變了：CD4 對 CD8 的比值大幅下降，三個老化與耗竭的標記全部上升，偏年輕的兩群縮小、終末分化的兩群擴大。',
      rules: [], supports: [],
      why: '細胞老得很快，這是大家想改良製造流程的理由。可是這一張不分開這個房間的任何一種講法。',
      src: 'D', where: 'Results — CAR-BCMA T Cells Became More Differentiated After Infusion' },

    { sample: 's_baseline', assay: 'a_sbcma', arm: 'c_none',
      shows: '和一組健康捐血者比，病人治療前血清裡那一段標靶顯著較高（p 等於零點零一七），而它的其中一個配體顯著較低（p 小於零點零零一），另一個配體沒有差別。病人之間差異很大。',
      rules: [], supports: [],
      why: '對照組只有六個人。而且這一張描述的是這個病本身，不是這個治療——它不回答你要填的任何一行。',
      src: 'C', where: 'Results — Compared with a panel of healthy donors (HDs)' },

    { sample: 's_treated', assay: 'a_sbcma', arm: 'c_depth',
      shows: '用兩段折線接在第二十八天的混合效應模型去配：第二十八天之前，有反應的人血清標靶掉得顯著比沒反應的人快（p 小於零點零零一）；第二十八天之後，兩群的斜率沒有顯著差別（p 等於零點四二九）。',
      rules: [], supports: [],
      why: '這個指標只在最初四週分得開兩群人。知道一個指標什麼時候有用、什麼時候失效，比知道它「有用」重要——不過它仍然不分開這個房間的任何對手。',
      src: 'C', where: 'Results — Serial sBCMA concentrations decline after CART-BCMA infusions' },

    { sample: 's_relapse', assay: 'a_flow', arm: 'c_intensity',
      shows: '十八位有連續骨髓檢體的病人裡，十二位（三分之二）在某一個治療後時間點標靶變暗了——而且有反應的九位裡八位如此，沒反應的九位裡也有四位。有反應那一群治療前對第二十八天的中位亮度是四千對九百四十四（p 等於零點零二），可是治療前對第九十天是四千對二○二二，已經不顯著了（p 等於零點二六）。標靶在一個月的時候最暗，之後在多數人身上回升到接近治療前。作者給了兩個可能：轉錄或轉譯後的調節（例如從表面脫落得更多），或者免疫選出了標靶暗的次株，後來又被剩下的標靶陽性細胞蓋過去。',
      rules: [], supports: ['e_keeps'],
      src: 'C', where: 'Results — Of 18 subjects with evaluable serial BCMA expression' },

    { sample: 's_nolymph', assay: 'a_ae', arm: 'c_lymph',
      shows: '那個試驗有一位死亡。七十一歲，輸注的時候已經在橋接治療中快速惡化，腎功能變差、全血球下降、骨髓外病灶廣泛。第四天輕度症候群加輕度躁動，穩定了；第十四天變成第四級，缺氧、血壓撐不住、腎衰竭要洗腎、意識需要插管；給藥後第十九天拔管、停洗腎；第二十一到二十二天又惡化，重新插管。血液培養長出念珠菌。同時重新驗的腫瘤指標從二點五升到五點一，輕鏈從八百八十二升到二五四四，血裡還有百分之十三的漿細胞。家屬選擇安寧，第二十四天過世。',
      rules: [], supports: [],
      why: '一個死亡由兩個原因共同造成——感染和骨髓瘤本身都在惡化，分不開誰是主因。它劃出你能把這個療法說得多安全的邊界，但不回答這個房間的五個問題。',
      src: 'C', where: 'Results — There was one grade 5 event during the study' },

    { sample: 's_cohort300', assay: 'a_depth', arm: 'c_none',
      shows: '那位兩次都做過的病人，到論文發表時距離第一次治療已經存活三年。作者也提到，有零星的報告說這類病人在治療後對其他藥物重新變得敏感。',
      rules: [], supports: [],
      why: '一個人，而且作者自己用了「零星」這個詞。它是一個值得追的線索，不是一個可以拿來填說明單的結果。',
      src: 'E', where: 'Discussion — Anecdotal instances of post-CAR T-cell sensitivity' },

    { sample: 's_doses', assay: 'a_persist', arm: 'c_construct',
      shows: '同一個產品的第一期試驗，細胞在一個月、三個月、六個月、十二個月還驗得到的比例是百分之九十六、八十六、五十七、二十——作者指出這比用另一種共刺激設計的細胞所報告的三個月要長。另外產品裡 CD4 對 CD8 的比值和體內高峰時的比值只是中等相關（相關係數零點四五，p 等於零點零二），而產品裡中位有八成五是 CD4，兩群在體內都擴增了。',
      rules: [], supports: [],
      why: '這一張描述細胞的動力學，寫得很清楚，可是它不分開這個房間的任何一種講法。',
      src: 'B', where: 'Results — Expansion and Persistence' }
  ],

  items: [
    { id: 'scale', name: '秀蘭帶來的老磅秤', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'big', eyebrow: '歸零', big: '0', cap: '指針停在這裡', fine: '盤子上還有半把蔥' },
      look: '一台用了三十年的彈簧磅秤。指針停在零，可是盤子上明明還躺著半把蔥——輕到這台秤認不出來而已。秀蘭說，她想到這個就睡不著。',
      opens: { samples: ['s_cr', 's_treated'], assays: ['a_ngs'] } },

    { id: 'report', name: '秀蘭的骨髓報告', at: [-2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '骨髓微量殘留病灶', rows: [['方法', '次世代定序'], ['靈敏度', '10⁻⁵'], ['結果', '未偵測到']] },
      look: '報告上寫「未偵測到」，旁邊一行小字註明靈敏度是 10⁻⁵。護理師用鉛筆在空白處寫了一句：「這一行小字很重要。」',
      opens: { assays: ['a_rate', 'a_depth'] } },

    { id: 'ledger', name: '攤位上的進貨簿', at: [-6.8, -2.6], is: 'chart',
      art: { kind: 'rows', title: '本月進貨', rows: [['一樣的菜', '三種價'], ['少量', '試水溫'], ['大量', '壓成本']] },
      look: '同一種菜，秀蘭進三種量，因為她想知道進多少才划算。她說：「你們做研究的，難道不也該這樣試？」',
      opens: { samples: ['s_doses'], assays: ['a_ae'] } },

    { id: 'photo', name: '貼在牆上的合照', at: [-6.8, 1.0], is: 'cloth',
      art: { kind: 'badge', ring: '#c98f5a', gone: false },
      look: '市場自治會的合照。秀蘭指著第二排一個人說，那位大哥也打過同樣的療法，好了一年多，後來又回來了。「他的癌細胞，是不是學會躲了？」',
      opens: { samples: ['s_relapse', 's_baseline'], assays: ['a_bcma', 'a_sbcma'] } },

    { id: 'bench', name: '檢驗室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'scatter', xlab: '劑量', ylab: '擴增', note: '每一點是一位病人' },
      look: '螢幕上停著一張沒有標題的散布圖。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_kinetics', 's_enrolled'], assays: ['a_persist', 'a_ada'] } },

    { id: 'threebinders', name: '並排的三本別家試驗紀錄', at: [2.6, -6.0], is: 'paper',
      art: { kind: 'rows', title: '同一個標靶，三種做法', rows: [['最早那個', '要求標靶達門檻'], ['另一中心', '完全不設門檻'], ['第一組', '前面不給化療'] ] },
      look: '三本活頁夾並排立著，封面都寫著同一個標靶的名字。江宥庭說：「同一個標靶，三組人用三種做法。你要的答案在它們不一致的地方。」',
      opens: { samples: ['s_first', 's_nolymph', 's_screen'],
               assays: ['a_ihc', 'a_cyto'],
               arms: ['c_method', 'c_lymph', 'c_construct'] } },

    { id: 'twobags', name: '留在冰箱裡的兩管細胞', at: [2.6, -2.6], is: 'cloth',
      art: { kind: 'funnel', steps: [['採集當天', 100], ['製造後', 97]], mid: [['有受體的', '四成']], hidden: false },
      look: '冰箱裡貼著兩張標籤：一管是採集當天抽的，一管是做完要打之前留的。何士杰說：「同一個病人，兩個時間點。量錯了時間點，結論會整個反過來。」',
      opens: { samples: ['s_apher', 's_product'], assays: ['a_pheno', 'a_grow'], arms: ['c_intensity'] } },

    { id: 'eightvials', name: '按時間排好的八管骨髓', at: [-2.6, -2.6], is: 'card',
      art: { kind: 'curve', title: '同一位病人，兩次輸注', pts: [[0, 0.02], [1, 0.95], [3, 0.1], [9, 0.75], [10, 0.12]], open: true, xlab: '第一次輸注後月數' },
      look: '一個標本架上插著八管骨髓，標籤從「第一次輸注前」一路排到「第二次輸注後一個月」。架子旁邊壓著一張紙條：這位病人第二次用的劑量比第一次高三倍。',
      opens: { samples: ['s_retreat', 's_cohort300'],
               assays: ['a_flow', 'a_wes', 'a_sc', 'a_karyo'],
               arms: ['c_second'] } }
  ],

  cast: [
    { id: 'client', name: '周秀蘭', role: '委託人', at: [-2.2, 4.4], body: 'elder-woman',
      says: {
        open: '我這台秤，歸零的時候盤子上還有東西。醫生講「驗不到」，我就一直想到這件事。',
        mid: '你慢慢查。我做生意三十年，最怕的就是人家給我一個漂亮的數字，背後我看不懂。',
        done: '這樣我聽懂了。我會記住那一行小字。'
      },
      asks: [
        { id: 'q_words', cost: 0, q: '醫生當時是怎麼講的？',
          a: '他說「目前驗不到了」。他有加「目前」兩個字，我回家才想起來。' },
        { id: 'q_scale', cost: 0, q: '您為什麼把磅秤帶來？',
          a: '因為我信我的秤，也知道它的極限。輕的東西它認不出來，不是東西不在。' },
        { id: 'q_friend', cost: 1, q: '合照裡那位大哥後來怎麼了？', needs: 'photo',
          a: '好了一年多，後來又住院。我不敢問他細節，只知道他說「以為清乾淨了」。' }
      ] },

    { id: 'mentor', name: '江宥庭', role: '細胞免疫研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '你要回答三件事：驗不到是什麼意思、病怎麼回來的、劑量有沒有差。三件事要分開查。',
        mid: '想清楚你這一張單子要分開的是哪兩種講法。分不開的就先不要送。',
        done: '這三行話，站得住。'
      },
      asks: [
        { id: 'q_limit', cost: 1, q: '任何檢驗都有驗不到的時候嗎？',
          a: '都有。所以報告上一定要寫靈敏度。沒有靈敏度的「陰性」，是一句沒有邊界的話。',
          opens: { assays: ['a_ngs'] } },
        { id: 'q_cd19', cost: 1, q: '別的 CAR-T 復發是因為標靶掉了，這裡也一樣嗎？',
          a: '不要把上一個病的答案搬過來。你要自己驗一次——而且記得把治療前那一份一起調出來。',
          opens: { samples: ['s_relapse'], assays: ['a_bcma'] } },
        { id: 'q_dose', cost: 1, q: '劑量這件事，我該怎麼問？',
          a: '把三組分開看，效果和安全各看一次。只看一組的平均，你什麼都分不出來。',
          opens: { samples: ['s_doses'] } },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '何士杰', role: '醫檢師', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '單子三欄都要填。第三欄空著的單子，我照做，但做出來你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張單子湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一個數字自己站著，證明不了任何事。' },
        { id: 'q_sbcma', cost: 1, q: '血清裡那一段 BCMA 有什麼用？',
          a: '腫瘤多它就多。抽血就驗得到，不用每次都穿骨髓。',
          opens: { assays: ['a_sbcma'] } },
        { id: 'q_ada', cost: 1, q: '病人會不會對打進去的細胞產生抗體？',
          a: '會，而且比例隨時間上升。至於那些抗體有沒有影響結果，是另一個問題——你要分開查。',
          opens: { assays: ['a_ada'], samples: ['s_kinetics'] } }
      ] }
  ],

  board: {
    title: '給周秀蘭的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'limit', family: 'limit', label: '「驗不到」的意思',
        options: [
          { id: 'A', text: '是在某個靈敏度以下找不到，那一行小字要一起看' },
          { id: 'B', text: '是治好了，不會再回來' },
          { id: 'C', text: '只要完全緩解，就一定會驗不到' },
          { id: 'D', text: '治療過的人都會到這個程度' }
        ] },
      { id: 'escape', family: 'escape', label: '如果病再回來',
        options: [
          { id: 'A', text: '癌細胞多半還帶著那個標靶，問題出在別的地方' },
          { id: 'B', text: '癌細胞把標靶丟掉了' },
          { id: 'C', text: '身體產生抗體把細胞中和掉了' },
          { id: 'D', text: '打進去的細胞早就不見了' }
        ] },
      { id: 'dose', family: 'dose', label: '劑量多一點',
        options: [
          { id: 'A', text: '有差，高的那一組反應比較深也比較久' },
          { id: 'B', text: '沒有差別' },
          { id: 'C', text: '越高越危險，不該加' },
          { id: 'D', text: '只影響副作用，不影響效果' }
        ] },
      { id: 'target', family: 'target', label: '治療前標靶多不多',
        options: [
          { id: 'A', text: '不決定結果：量過的人全部都有，而多寡和擴增、反應、存活都沒有關係。可是標靶整個不見是另一回事，那很罕見，而且要定序才證明得了' },
          { id: 'B', text: '越多越好，該挑標靶多的人治' },
          { id: 'C', text: '該訂一個門檻，低於門檻就不要治' },
          { id: 'D', text: '看血裡漂的那一段就夠了，不必穿骨髓' }
        ] },
      { id: 'second', family: 'second', label: '再打一次',
        options: [
          { id: 'A', text: '看標靶還在不在：第一次劑量本來不夠的人，加量再打會有反應；標靶兩條基因都壞掉的人，劑量提到三倍也完全沒反應' },
          { id: 'B', text: '加量再打一次就會有反應' },
          { id: 'C', text: '再打一次沒有用' },
          { id: 'D', text: '沒有用，是因為身體產生了抗體' }
        ] }
    ],
    reply: {
      limit: '所以那是秤的極限，不是盤子空了。醫生講「目前」兩個字，是有道理的。',
      escape: '原來不是它學會躲。東西還在，是我們這邊的力氣用完了——這我反而比較放心。',
      dose: '那就跟進貨一樣，量是要算的。我會把這句話記下來，下次門診問清楚。',
      target: '原來不是看它上面有多少。我秤菜也是這樣——重要的是盤子上還有沒有東西，不是它有多新鮮。那個「整個不見」的，你說要定序才看得出來，我會記住。',
      second: '所以要先看東西還在不在，再決定要不要加量。不是一律加，也不是一律不加。這句話我拿去門診問，問得出來。'
    }
  },

  papers: [
    { key: 'A', short: 'Munshi 2021', role: '主線：「驗不到」出自這個第二期試驗——靈敏度、分母、劑量分組、惡化時的標靶',
      authors: 'Munshi NC, Anderson LD Jr, Shah N, et al.',
      title: 'Idecabtagene Vicleucel in Relapsed and Refractory Multiple Myeloma',
      journal: 'N Engl J Med', year: 2021, vol: '384', pages: '705-716', pmid: '33626253' },
    { key: 'B', short: 'Raje 2019', role: '同一個產品更早的第一期試驗：劑量遞增、標靶門檻放寬之後的反應、殘留病灶的時序',
      authors: 'Raje N, Berdeja J, Lin Y, et al.',
      title: 'Anti-BCMA CAR T-Cell Therapy bb2121 in Relapsed or Refractory Multiple Myeloma',
      journal: 'N Engl J Med', year: 2019, vol: '380', pages: '1726-1737', pmid: '31042825' },
    { key: 'C', short: 'Cohen 2019', role: '另一個中心、不設標靶門檻、第一組不做淋巴清除：標靶亮度與結果無關，以及門檻會排除多少人',
      authors: 'Cohen AD, Garfall AL, Stadtmauer EA, et al.',
      title: 'B cell maturation antigen-specific CAR T cells are clinically active in multiple myeloma',
      journal: 'J Clin Invest', year: 2019, vol: '129', pages: '2210-2221', pmid: '30896447' },
    { key: 'D', short: 'Brudno 2018', role: '第一個做這件事的試驗：三十倍劑量範圍、兩位打過兩次的病人、細胞六到九天就老了',
      authors: 'Brudno JN, Maric I, Hartman SD, et al.',
      title: 'T Cells Genetically Modified to Express an Anti-B-Cell Maturation Antigen Chimeric Antigen Receptor Cause Remissions of Poor-Prognosis Relapsed Multiple Myeloma',
      journal: 'J Clin Oncol', year: 2018, vol: '36', pages: '2267-2280', pmid: '29812997' },
    { key: 'E', short: 'Samur 2021', role: '那個罕見的例外：一位病人的標靶兩條基因都壞了，加三倍劑量再打完全無效',
      authors: 'Samur MK, Fulciniti M, Aktas Samur A, et al.',
      title: 'Biallelic loss of BCMA as a resistance mechanism to CAR T cell therapy in a patient with multiple myeloma',
      journal: 'Nat Commun', year: 2021, vol: '12', pages: '868', pmid: '33558511' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。五篇論文串起來是同一個問題的五個切面：主線說「驗不到」只是靈敏度以下，而惡化時標靶多半還在；兩個更早的試驗把劑量和標靶門檻拆開來問，發現門檻會排除超過三分之一的病人，而標靶的亮度預測不了任何結果；最後一篇報告那個罕見的例外——有一位病人的標靶兩條基因都壞了，而平常跟著腫瘤走的血清指標，剛好在那時候失效。周秀蘭和那台磅秤是為教學而寫。'
};
