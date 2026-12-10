/* M06　塞子還在，水還是來
   疏濬工把那個淹街的涵洞塞住，一年沒事。今年水又上來了，而他爬下去看過——塞子
   還在，而且塞得很緊。兩條街都淹，可是來路不一樣：一條是沒畫在圖上的舊管，
   一條是上游有人把閘門開了。第二個塞子要塞哪裡，得先知道是哪一條。

   科學依據：Nazarian R 等人，黑色素瘤對 B-RAF 抑制劑產生抗藥性的兩種機制
   （Nature 2010;468:973-977，PMID 21107323）。全文已讀。每一個帶數字的結果都註明
   論文的哪一段。下水道與疏濬工是為教學而寫。

   這一關的陷阱是最直覺的那個答案。藥失效了，最先想到的是標的長出第二個突變把
   藥擋在外面——這篇論文把那個可能性用兩種深度的定序、加上一個蛋白層次的實驗
   釘死了：標的沒變，而且從抗藥細胞拉下來的酵素對藥照樣敏感。

   第二課是「兩群不一樣」。下游在加藥後會回來的那一群，換下游抑制劑有用；下游
   沒有回來的那一群，換同一個抑制劑一致地沒有用。把兩群混在一起算，兩個發現都
   會不見。選項裡有一個寫著「所有抗藥的病人都該換下游抑制劑」。 */

export default {
  id: 'm06', hall: 3, door: 0,
  title: '塞子還在，水還是來',
  subtitle: '兩條街都淹，可是來路不一樣',
  client: {
    name: '詹德福', is: '做了三十年的下水道疏濬工，兒子在做癌症藥物試驗',
    asks: '那個涵洞是我塞的，我爬下去看過，塞子還在，塞得很緊。可是兩條街又淹了。我兒子說他們的藥也是這樣——塞子沒鬆，水還是來。'
  },
  room: { shell: 'study', light: 'morning', dress: 'station' },
  budget: { credits: 72, label: '定序、病理與臨床資料額度', topup: 11 },

  hypotheses: {
    t_intact:  { family: 'target', text: '標的沒有變：十八個外顯子雙向定序，抗藥亞株、抗藥腫瘤檢體和短期培養都沒有第二個突變，原本那個突變還在；超深度定序到那個把關位置也沒找到；而且從抗藥細胞拉下來的酵素對藥照樣敏感' },
    t_second:  { family: 'target', text: '標的上長出了第二個突變，把藥擋在外面' },
    t_lost:    { family: 'target', text: '是原本帶突變的細胞被淘汰，剩下不帶突變的那一群長出來' },
    t_shallow: { family: 'target', text: '一般定序看不到的少數族群可能帶第二個突變，而這一點沒有驗過' },

    r_two:     { family: 'route',  text: '兩條完全不同的路，而且彼此互斥：一群把一個表面受體的量和磷酸化拉高、活化的上游蛋白卻很低、加藥後下游也沒有明顯回來；另一群帶上游蛋白的活化突變、活化量很高、加藥後下游明顯回來。所有檢體裡這兩件事從沒同時出現' },
    r_one:     { family: 'route',  text: '所有抗藥的細胞都走同一條路' },
    r_amp:     { family: 'route',  text: '受體的量變高是因為那個基因的套數增加了' },
    r_recept:  { family: 'route',  text: '那個受體本身也帶了活化突變' },

    n_split:   { family: 'next',   text: '要看是哪一條路：加藥後下游會回來的那一群，對下游抑制劑有反應；下游沒有回來的那一群一致地抗藥，連針對那個受體的抑制劑也抗藥。而且把各自那個分子敲掉，才壓得住各自的生長；裝進原本敏感的細胞，就讓它們變抗藥' },
    n_all:     { family: 'next',   text: '所有抗藥的病人都該換成下游抑制劑' },
    n_none:    { family: 'next',   text: '換什麼藥都沒有用' },
    n_corr:    { family: 'next',   text: '這些分子只是跟著變高，不是抗藥的原因' },

    m_many:   { family: 'many', text: '很多條，而且不只那兩條：另一個激酶、下游那一步的點突變、標的基因自己放大、標的轉錄本換接合、一個譜系轉錄因子放大都算。同一位病人身上常常同時有好幾條，所以只取一處切片會把其他幾條全部漏掉' },
    m_two:    { family: 'many', text: '就是那兩條，後來的研究只是把它們講得更細' },
    m_one:    { family: 'many', text: '有一條是主流，其餘罕見到可以不必考慮' },
    m_single: { family: 'many', text: '一位病人身上只會有一條，所以取一處切片就夠了' }
  },
  families: {
    many:   { truth: 'm_many',  ask: '這樣的來路總共有幾條？' },
    target: { truth: 't_intact', ask: '藥的標的本身變了嗎？' },
    route:  { truth: 'r_two',    ask: '細胞是怎麼繞過去的？' },
    next:   { truth: 'n_split',  ask: '第二個塞子要塞哪裡？' }
  },

  samples: [
    { id: 's_sub', name: '自己養出來的抗藥亞株', what: 'cells', cost: 3,
      note: '三株原本對藥極敏感的細胞，長期泡著藥養出來的十幾株亞株。' },
    { id: 's_par', name: '沒有泡過藥的母株', what: 'cells', cost: 2,
      note: '同一批細胞，沒碰過藥。比對的基準。' },
    { id: 's_biop', name: '病人的抗藥腫瘤檢體', what: 'cells', cost: 4,
      note: '先縮小、後來又長大的病灶，十六份，來自十二位病人；其中十一份有治療前的配對檢體。' },
    { id: 's_stc', name: '從抗藥腫瘤建立的短期培養', what: 'cells', cost: 4,
      note: '五個，來自四位病人。可以直接做實驗。' },
    { id: 's_prot', name: '從細胞拉下來的標的酵素', what: 'cells', cost: 3,
      note: '抗藥的和母株的各拉一份，在試管裡加藥測活性。' },
    { id: 's_sh', name: '一組短髮夾 RNA 載體', what: 'cells', cost: 3,
      note: '分別打掉那個受體或那個上游蛋白。' },
    { id: 's_over', name: '一組過量表現構築', what: 'cells', cost: 3,
      note: '把那個受體或帶突變的上游蛋白裝進原本敏感的細胞。' },
    { id: 's_orf', name: '約六百個激酶的過表現載體庫', what: 'cells', cost: 5,
      note: '把人類大約四分之三的激酶一個一個裝進敏感細胞，再泡藥，看哪一個救得了細胞。' },
    { id: 's_mekmut', name: '把病人身上找到的下游突變裝進敏感細胞', what: 'cells', cost: 4,
      note: '用可誘導的載體一個一個裝，再和野生型並排比。' },
    { id: 's_chron', name: '長期泡在藥裡養出來的抗藥株', what: 'cells', cost: 3,
      note: '原本極敏感的兩株，藥濃度一點一點加上去，養了幾個月。' },
    { id: 's_cohort', name: '四十四位病人的配對腫瘤檢體', what: 'banked', cost: 4,
      note: '治療前二十九處、疾病進展時七十一處。十六位病人捐了多處進展病灶。' },
    { id: 's_exome', name: '另外四十五位病人的治療前後切片', what: 'banked', cost: 4,
      note: '另一個國家的世代，單用那個藥，石蠟包埋切片。' },
    { id: 's_multi', name: '同一位病人的十一處病灶', what: 'banked', cost: 5,
      note: '兩處治療前、兩處殘餘、九處進展，橫跨七百二十六天。' },
    { id: 's_trialmel', name: '第三期隨機試驗的臨床紀錄', what: 'records', cost: 3,
      note: '那個藥剛上場時的反應率和存活，抗藥性就是從這裡開始磨損的。' },
    { id: 's_drug2', name: '另外兩種抑制劑', what: 'cells', cost: 3,
      note: '一個打下游、一個打那個受體。濃度梯度都備好了。' }
  ],

  assays: [
    { id: 'a_sang', name: '全外顯子雙向定序', needs: ['cells'], cost: 3,
      note: '十八個外顯子一個不漏，兩個方向各定一次。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_deep', name: '超深度定序', needs: ['cells'], cost: 4,
      note: '每一個鹼基讀上百次，看得到少數族群；重點的外顯子獨立擴增兩次、各自加條碼。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_cn', name: '基因套數分析', needs: ['cells'], cost: 2,
      note: '看 RNA 變多是不是因為 DNA 的套數增加。', blank: '這個方法要檢體的 DNA。' },
    { id: 'a_phos', name: '磷酸化專一性墨點', needs: ['cells'], cost: 3,
      note: '藥的濃度梯度，看下游兩個分子的磷酸化掉不掉。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_prof', name: '全基因表現分析', needs: ['cells'], cost: 4,
      note: '先用母株對藥的反應定出一組特徵基因，再拿抗藥株來比。', blank: '這個方法要細胞的 RNA。' },
    { id: 'a_pull', name: '活化型上游蛋白沉降', needs: ['cells'], cost: 3,
      note: '用下游蛋白的結合區把活化型拉下來秤。', blank: '這個方法要細胞裂解液。' },
    { id: 'a_kin', name: '試管內激酶活性測定', needs: ['cells'], cost: 3,
      note: '把酵素拉出細胞，在試管裡加藥看它還受不受制。', blank: '這個方法要拉下來的蛋白。' },
    { id: 'a_orf', name: '過表現篩選', needs: ['cells'], cost: 5,
      note: '一次篩幾百個基因，看裝上哪一個會讓藥失效。', blank: '這個方法要載體庫。' },
    { id: 'a_wes', name: '全外顯子定序', needs: ['banked'], cost: 5,
      note: '把編碼區全部定一遍，治療前後配對比。', blank: '這個方法要組織檢體。' },
    { id: 'a_rna', name: '轉錄本定序看接合', needs: ['banked'], cost: 4,
      note: '看標的的轉錄本有沒有換了接合點，這是定序 DNA 看不到的。', blank: '這個方法要組織檢體的 RNA。' },
    { id: 'a_ihc2', name: '增生與下游活化染色', needs: ['banked'], cost: 3,
      note: '染增生指標和下游活化，一處一處比。', blank: '這個方法要組織切片。' },
    { id: 'a_resp', name: '反應率與存活評估', needs: ['records'], cost: 3,
      note: '算反應率、無惡化存活和整體存活。', blank: '這個方法要臨床紀錄。' },
    { id: 'a_grow', name: '生長與細胞週期測定', needs: ['cells'], cost: 3,
      note: '算存活、看停在哪一期、看有沒有凋亡。', blank: '這個方法要會長的細胞。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一組自己的結果。' },
    { id: 'c_parsub', name: '母株對抗藥株', note: '同一批細胞，碰過藥的和沒碰過的。' },
    { id: 'c_prepost', name: '治療前對抗藥後', note: '同一位病人兩個時間點的檢體。' },
    { id: 'c_dose', name: '藥物濃度梯度', note: '從零到最高，一階一階加上去。' },
    { id: 'c_gate', name: '把關位置獨立驗兩次', note: '那個外顯子獨立擴增兩次、各自加條碼，用來定出真訊號的門檻。' },
    { id: 'c_split', name: '依下游有沒有回來分成兩群', note: '加藥後下游磷酸化回來的和沒回來的分開算。' },
    { id: 'c_kd', name: '敲掉之後對敲掉之前', note: '把那個分子打掉，再看生長。' },
    { id: 'c_erk', name: '換成更下游的抑制劑', note: '不擋標的、也不擋下游那一步，改擋最後那一棒。' },
    { id: 'c_multi', name: '同一位病人多處病灶分開算', note: '不把一位病人算成一個數字，每一處病灶各算一次。' },
    { id: 'c_iso', name: '三個同源蛋白逐一、兩兩、三個一起敲掉', note: '先一個，再兩個，再三個全敲，看哪一步才壓得住。' },
    { id: 'c_put', name: '裝進原本敏感的細胞', note: '把它裝進沒碰過藥的母株，看母株會不會變抗藥。' }
  ],

  runs: [
    /* ── 標的本身變了嗎 ── */
    { sample: 's_sub', assay: 'a_sang', arm: 'c_parsub',
      shows: '十八個外顯子、兩個方向都定：十五株抗藥亞株加另外三株，沒有一株出現第二個突變，而原本那個突變全部還在。病人的檢體也一樣——十六份抗藥腫瘤（來自十二位病人）十六份都沒有，五個短期培養五個都沒有。原本那個突變還在這件事很重要：它說明長期用藥並不是把一小群原本不帶突變的細胞選出來。',
      rules: ['t_second', 't_lost'], supports: ['t_intact'],
      src: 'A', where: 'Results — 第二段；Supplementary Table 1, 2' },

    { sample: 's_biop', assay: 'a_deep', arm: 'c_gate',
      shows: '怕少數族群被一般定序漏掉，就把外顯子二到十八做超深度定序：五份抗藥腫瘤每一個鹼基的覆蓋中位數 127 次。放那個把關殘基的外顯子獨立擴增兩次、各自加條碼，兩次測到的稀有變異彼此不重疊——用這個方式把真訊號的門檻定在 4.81% 以上。那個把關位置的密碼子一個變異也沒有。另外一批做全外顯體的檢體裡，2,396 個鹼基對覆蓋十次以上，過濾後除了原本那個突變，沒有任何位置的變異超過門檻。',
      rules: ['t_shallow', 't_second'], supports: ['t_intact'],
      src: 'A', where: 'Results — 第三段；Supplementary Fig. 6, 7' },

    { sample: 's_prot', assay: 'a_kin', arm: 'c_parsub',
      shows: '把標的酵素從抗藥細胞和短期培養裡拉出來，在試管裡加藥測活性：和從母株拉出來的一樣敏感。也就是說那個帶突變的酵素還在、還被表現、而且照樣受這個藥的制。',
      rules: ['t_second', 't_lost'], supports: ['t_intact'],
      src: 'A', where: 'Results — 第二段；Supplementary Fig. 3b' },

    /* ── 怎麼繞過去的 ── */
    { sample: 's_sub', assay: 'a_phos', arm: 'c_dose',
      shows: '藥從零加到最高，看下游兩個分子的磷酸化：母株全部隨劑量乾淨地掉下去。抗藥亞株卻分成兩種——有一株對藥造成的下游抑制強烈抗拒（下游又回來了），另外兩株的下游卻和母株一樣乾淨地掉下去。同一個抗藥表型，下游的行為完全相反。',
      rules: ['r_one'], supports: ['r_two'],
      src: 'A', where: 'Results — 第四段；Figure 1a' },

    { sample: 's_sub', assay: 'a_prof', arm: 'c_split',
      shows: '先用母株對藥的反應定出一組特徵基因，再看抗藥株：下游會回來的那一株，特徵基因呈現持續活化的樣子；下游不會回來的那兩株，特徵基因仍然是對藥有反應的樣子。另外，受體訊號相關的基因集只在後面那兩株富集，在前面那一株沒有。兩株的受體基因表現一起跑離母株，而拉高的是其中一個表面受體。',
      rules: ['r_one'], supports: ['r_two'],
      src: 'A', where: 'Results — 第四、五段；Figure 1b' },

    { sample: 's_sub', assay: 'a_pull', arm: 'c_split',
      shows: '用下游蛋白的結合區把活化型上游蛋白拉下來秤：受體拉高的那一群，活化量很低；帶上游活化突變的那一群，活化量明顯增加。而且在所有檢體裡，上游突變和受體過量表現從來沒有同時出現。',
      rules: ['r_one'], supports: ['r_two'],
      src: 'A', where: 'Results — 第七、八段；Figure 3b；Supplementary Table 2' },

    { sample: 's_sub', assay: 'a_cn', arm: 'c_parsub',
      shows: '四個 RNA 被拉高的受體基因，一個一個去看 DNA 的套數：都沒有增加。RNA 變多不是因為基因被複製。',
      rules: ['r_amp'], supports: ['r_two'],
      src: 'A', where: 'Results — 第五段；Supplementary Fig. 10b' },

    { sample: 's_stc', assay: 'a_sang', arm: 'c_none',
      shows: '把那個被拉高的受體的 cDNA 從兩株抗藥亞株和一個病人的短期培養裡定出來：三份都是野生型。磷酸化變高不是因為它自己帶了活化突變。',
      rules: ['r_recept'], supports: ['r_two'],
      src: 'A', where: 'Results — 第五段；Supplementary Table 1' },

    { sample: 's_biop', assay: 'a_prof', arm: 'c_prepost',
      shows: '回到病人身上驗：十一組有配對檢體的病人裡，四組的抗藥腫瘤比自己治療前的檢體明顯多了那個受體。而上游蛋白的突變在十六份抗藥檢體裡找到兩份（都來自同一位病人，兩個進展部位帶的還是同一個密碼子的兩種不同替換）。這兩群加起來解釋了這個研究十二位病人裡的五位；論文明說其餘的機制還不知道。',
      rules: ['r_one'], supports: ['r_two'],
      src: 'A', where: 'Results — 第六至八段；最後一段' },

    /* ── 第二個塞子塞哪裡 ── */
    { sample: 's_drug2', assay: 'a_grow', arm: 'c_split',
      shows: '換下游抑制劑，兩群分開算：下游會回來的那一群（一株亞株加一個病人的培養）有反應，不管有沒有同時給原來的藥都一樣。下游不會回來的那一群（兩株亞株加一個病人的培養）一致地高度抗藥，換另一個下游抑制劑也一樣；而且針對那個受體的抑制劑也沒有用——論文說至少部分是因為訊號反彈補償。',
      rules: ['n_all', 'n_none'], supports: ['n_split'],
      src: 'A', where: 'Results — 倒數第二段；Figure 4c' },

    { sample: 's_sh', assay: 'a_grow', arm: 'c_kd',
      shows: '把各自那個分子敲掉：打掉受體的那一群停在生長週期的第一關、還有細胞凋亡；同樣打掉受體，在另外那一群身上卻不會停。反過來打掉上游蛋白，另外那一群主要是凋亡，而受體那一群沒有反應。更關鍵的是，打掉上游蛋白讓那一群重新對原來的藥敏感，對受體那一群卻一點用也沒有。',
      rules: ['n_corr', 'n_none'], supports: ['n_split'],
      src: 'A', where: 'Results — 第九段；Figure 4a, 4b；Supplementary Fig. 18a' },

    { sample: 's_over', assay: 'a_grow', arm: 'c_put',
      shows: '反方向做一次：把帶突變的上游蛋白裝進原本敏感的母株，母株變抗藥了；把那個受體裝進另外兩株原本敏感的母株，對藥的敏感度也下降。這一步把「跟著變高」和「造成抗藥」分開。',
      rules: ['n_corr'], supports: ['n_split'],
      src: 'A', where: 'Results — 第九段；Supplementary Fig. 18b, 19' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_sub', assay: 'a_grow', arm: 'c_dose',
      shows: '抗藥亞株的存活曲線：藥加到最高也壓不下一半的生長。還有一個有意思的現象——低濃度的藥反而讓它們長得比不加藥更好，母株沒有這種事。另外有兩株抗藥亞株的外形變得比較扁、比較像纖維母細胞，第三株卻沒有這個變化。',
      rules: [], supports: [],
      why: '這一欄確認了抗藥是真的，是後面每一個實驗的前提。可是它分不開任何一組講法——抗藥的原因有好幾種，一條存活曲線長得一樣。',
      src: 'A', where: 'Results — 第一段；Supplementary Fig. 1a, 2a' },

    { sample: 's_par', assay: 'a_sang', arm: 'c_none',
      shows: '母株定得出序列，原本那個突變在。',
      rules: [], supports: [],
      why: '這是基準，不是結果。要說抗藥株「沒有長出第二個突變」，得把抗藥株定出來跟它比。第一欄要換。' },

    { sample: 's_sub', assay: 'a_sang', arm: 'c_none',
      shows: '抗藥株定得出序列。',
      rules: [], supports: [],
      why: '沒有母株擺在旁邊，你分不出哪個變異是本來就有的。第三欄要填「母株對抗藥株」。' },

    { sample: 's_sub', assay: 'a_phos', arm: 'c_none',
      shows: '不加藥的時候，抗藥株和母株的下游磷酸化看起來差不多。',
      rules: [], supports: [],
      why: '這一題要問的是「加了藥以後下游有沒有回來」。不給濃度梯度，問題就沒被問到。第三欄要填「藥物濃度梯度」。' },

    { sample: 's_biop', assay: 'a_kin', arm: 'c_prepost',
      shows: '福馬林固定的檢體拉不出有活性的酵素，試管內的活性測不出來。',
      rules: [], supports: [],
      why: '活性測定要新鮮細胞或短期培養。病人的固定檢體回答的是「這個分子的量有沒有變」。' },

    { sample: 's_over', assay: 'a_phos', arm: 'c_none',
      shows: '裝進去的構築表現得出來，下游也看得到訊號。',
      rules: [], supports: [],
      why: '要證明「裝進去就讓它變抗藥」，看的是生長，不是磷酸化。而且要跟沒裝的母株比。第二欄和第三欄都要換。' },

    { sample: 's_sh', assay: 'a_cn', arm: 'c_none',
      shows: '載體本身的套數量得出來，跟細胞的抗藥沒有關係。',
      rules: [], supports: [],
      why: '套數分析要問的是病人或抗藥株的那個受體基因有沒有被複製。' },

    { sample: 's_drug2', assay: 'a_pull', arm: 'c_none',
      shows: '抑制劑是化合物，不是細胞，沉降不出活化型蛋白。',
      rules: [], supports: [],
      why: '沉降要細胞裂解液。這些抑制劑的用處是分開兩群的治療反應。' },

    /* ── 第三條路，用篩選找出來的（B） ── */
    { sample: 's_orf', assay: 'a_orf', arm: 'c_none',
      shows: '五百九十七個激酶，大約是人類全部激酶的四分之三，一個一個裝進敏感細胞再泡一微莫耳的藥。九個讓細胞活下來，超過全體平均兩個標準差（平均 44.26%，門檻 58.64%），其中三個是表面受體。拉出來逐劑量驗，兩株細胞都指向同兩個：一個叫 COT 的激酶，和標的的一個同源蛋白，把半抑制濃度推高十到六百倍，而且不影響細胞本身的活性。九個裡有三個加藥後下游並沒有持續活化，所以它們是用別的方式改變藥效。',
      rules: ['m_two', 'r_one'], supports: ['m_many'],
      src: 'B', where: 'Main — 第一、第二段；Figure 1b, Figure 1c, Supplementary Figure 8' },

    { sample: 's_orf', assay: 'a_phos', arm: 'c_erk',
      shows: '帶 COT 的細胞對下游那一步的抑制劑也不敏感：兩株天然高表現 COT 的細胞對一個下游抑制劑完全不反應，一微莫耳下游仍然活化；把 COT 裝進敏感細胞，對兩種不同的下游抑制劑都變得不敏感；把下游那一步敲掉也只有輕微效果。純化的 COT 在試管裡可以直接把最後那一棒磷酸化，不需要經過下游那一步。',
      rules: ['n_all'], supports: [],
      src: 'B', where: 'Main — 第八、第九段；Figure 4a, Figure 4b, Figure 4c, Supplementary Figure 18' },

    { sample: 's_orf', assay: 'a_grow', arm: 'c_kd',
      shows: '把 COT 敲掉，那株天然高表現的細胞活性下降、下游活化也下降；換成一個小分子 COT 抑制劑，下游兩段的活化隨劑量下降。接著把藥和下游抑制劑一起給，一微莫耳各一，比單給十微莫耳的藥還有效。',
      rules: ['n_corr', 'n_none'], supports: ['n_split'],
      src: 'B', where: 'Main — 第七、第十段；Figure 3h, Figure 3i, Figure 4e, Figure 4f' },

    { sample: 's_cohort', assay: 'a_rna', arm: 'c_prepost',
      shows: '治療前後配對的 RNA：七十一處進展病灶裡有四十八處拿得到配對 RNA，其中六處（13%）的標的轉錄本換了接合點，出現 1/9、1/11、3/9 這些新的外顯子接口。這一條路定序 DNA 完全看不到——同一批檢體的外顯子定序對它一片空白。',
      rules: ['m_two', 'r_one'], supports: ['m_many'],
      src: 'D', where: 'Results — 第二段；Supplementary Table S2' },

    /* ── 把兩個世代擺在一起數（D、E） ── */
    { sample: 's_cohort', assay: 'a_wes', arm: 'c_prepost',
      shows: '四十四位病人、一百處檢體。十八個外顯子深度定序：五十六處可分析的進展病灶裡，標的的第二個突變是零處（0%）；而原本那個突變在七十一處進展病灶裡全部還在（100%），所以治療並沒有把不帶突變的少數族群篩出來。同一次定序的深度足以看見只佔很小比例的變異——下游那一步的一個突變就是只有外顯子定序抓到、傳統定序抓不到的。',
      rules: ['t_second', 't_lost', 't_shallow'], supports: ['t_intact'],
      src: 'D', where: 'Results — 第一、第二段；Supplementary Table S2, Supplementary Table S3' },

    { sample: 's_cohort', assay: 'a_wes', arm: 'c_none',
      shows: '把頻率列出來，沒有哪一條算得上主流：上游蛋白的突變 13/71（18%）和另一個同家族的 5/71（7%），標的基因放大 11/57（19%），標的轉錄本換接合 6/48（13%），下游那一步的突變 2/71（3%），一個細胞週期抑制基因缺失 3/44（7%）。這一條條加起來，下游重新活化出現在 70% 的進展病灶；另一條平行的存活路徑出現在 22%，而且和前面那一群重疊。',
      rules: ['m_one'], supports: ['m_many'],
      src: 'D', where: 'Results — 第二、第三段；Figure 1B, Figure 1C, Figure 1D' },

    { sample: 's_cohort', assay: 'a_wes', arm: 'c_multi',
      shows: '不把一位病人算成一個數字：四十四位裡有九位（20%）身上驗出至少兩種機制，而那九位裡有八位同時踩在兩條不同的路上。只看捐了多處進展病灶的那十六位，十三位（81%）身上有多於一種機制。',
      rules: ['m_single'], supports: ['m_many'],
      src: 'D', where: 'Results — Tumor heterogeneity 那一節第一段；Supplementary Table S2, Figure 4A' },

    { sample: 's_multi', assay: 'a_wes', arm: 'c_multi',
      shows: '一位病人，兩處治療前、兩處殘餘、九處進展，橫跨七百二十六天。進展病灶各自私有的變異共三百六十個單點和五個插入缺失，拉出來的演化樹是分枝的，不是一條直線。治療前病灶離共同祖先平均 5.3 個變異，進展病灶離 39.3 個。這一位身上至少有五個不同的抗藥驅動，所以只切一處病灶，只會看到五分之一。',
      rules: ['m_single', 'm_two'], supports: ['m_many'],
      src: 'D', where: 'Results — Tumor heterogeneity 那一節第二到第四段；Figure 4C, Figure 4D' },

    { sample: 's_multi', assay: 'a_ihc2', arm: 'c_multi',
      shows: '一處一處染：殘餘病灶幾乎染不到增生指標，像是停在那裡不長；進展病灶的增生指標遠高於治療前。下游活化最強的是帶上游蛋白突變的那幾處，而驅動還不知道是什麼的那兩處，下游活化反而幾乎染不到。',
      rules: ['r_one'], supports: [],
      src: 'D', where: 'Results — Disease progressive melanomas 那一節；Figure 5B, Figure 5C' },

    { sample: 's_exome', assay: 'a_wes', arm: 'c_prepost',
      shows: '另一個國家的四十五位病人，獨立的世代。四十五位裡有二十三位（51%）驗出已知或疑似的抗藥變異。上游蛋白突變 17.8%，標的基因放大 8.9%，下游那一步的突變 15.6%。還有一長串低頻率的新路：下游那一步的另一個同源基因、一個譜系轉錄因子的放大、一個同源盒基因的失能。治療前的切片每一處都帶著原本那個突變，四十五處裡四十四處就落在同一個密碼子。',
      rules: ['m_two', 't_lost'], supports: ['m_many'],
      src: 'E', where: 'Results — A spectrum of genetic alterations 那一節；MITF amplification 那一節；Figure 1A, Figure 1B, Figure 4D' },

    { sample: 's_mekmut', assay: 'a_grow', arm: 'c_erk',
      shows: '把病人身上找到的下游突變裝進敏感細胞：對標的抑制劑的半抑制濃度推高十到八十倍，對下游抑制劑推高三到二十倍，其中一個推高超過一百倍——也就是說，換下游抑制劑救不了這一群。可是同一批細胞對更下游那一棒的抑制劑全部仍然敏感。另外那個譜系轉錄因子放大的，三種抑制劑都抗。',
      rules: ['n_all', 'n_none'], supports: ['n_split'],
      src: 'E', where: 'Results — MEK2 mutations 與 MEK1 mutations 兩節；MITF amplification 那一節；Figure 2C, Figure 2D, Figure 2E, Figure 3C, Figure 3D, Figure 4B' },

    { sample: 's_exome', assay: 'a_wes', arm: 'c_multi',
      shows: '三位病人的同一塊進展切片裡同時驗出兩種以上的抗藥變異：一位同時帶上游蛋白突變和下游那一步的突變，而且那兩個上游突變落在互斥的讀序上；一位帶上游突變加標的基因放大；一位帶下游突變加標的基因放大。作者自己寫明，這個世代量不到轉錄本換接合，也量不到那個激酶的過表現，所以真正的比例只會更高。',
      rules: ['m_single'], supports: ['m_many'],
      src: 'E', where: 'Results — Intra-tumor heterogeneity 那一節；Figure 5A, Figure 5B, Figure 5C' },

    /* ── 慢慢養出來的抗藥株（C） ── */
    { sample: 's_chron', assay: 'a_sang', arm: 'c_parsub',
      shows: '原本半抑制濃度在 0.01 到 0.1 微莫耳的兩株，養成抗藥之後要 5 到 10 微莫耳，而且對另外三種不同的標的抑制劑一起交叉抗藥。回頭定序標的的第六和第十一到十七個外顯子：除了原本那個突變，什麼都沒有。上游蛋白、另一個受體基因、一個抑癌基因也都定了，沒有新的突變，標的的套數也沒有變。',
      rules: ['t_second', 'r_amp', 'r_recept'], supports: ['t_intact'],
      src: 'C', where: 'Results — 第一、第三段；Table S1' },

    { sample: 's_chron', assay: 'a_phos', arm: 'c_iso',
      shows: '抗藥株裡下游一路到十微莫耳都還是活化的，把標的敲掉也不動。於是一個一個試三個同源蛋白：敲掉第二個，下游不動；敲掉第三個，下游不動；兩個一起敲，還是不動；可是這時候再加藥，下游就掉下來了。也就是說，這些細胞只要三個裡有一個是通的就夠，要壓住得同時斷掉三個。',
      rules: ['r_one'], supports: [],
      src: 'C', where: 'Results — RAF kinase switch 那一節第三到第五段；Figure 3C, Figure 3D, Figure 3E' },

    { sample: 's_chron', assay: 'a_grow', arm: 'c_split',
      shows: '三種作用方式不同的下游抑制劑，在抗藥株上都壓得住下游活化、也都造成細胞週期停滯——可是停住不等於死掉：親代細胞在下游抑制劑下凋亡族群顯著上升，抗藥株沒有（p 大於 0.05）。其中一株還要十倍的劑量才壓得住。表面受體陣列指出只有一個生長因子受體的抑制劑能降低抗藥株活性；那個受體的表面量上升、加藥後仍維持磷酸化，而它既沒有突變也沒有套數變化。擋掉它不影響下游，但會關掉那條平行的存活訊號；兩條一起擋，抗藥株才真正凋亡。',
      rules: ['n_all', 'n_none', 'r_recept'], supports: ['n_split'],
      src: 'C', where: 'Results — MEK 那一節第六段；IGF-1R 那兩節；Figure 4B, Figure 5C, Figure 5D, Figure 6A, Figure 7B' },

    { sample: 's_chron', assay: 'a_kin', arm: 'c_prepost',
      shows: '五位用那個藥、都先有反應再在四到十五個月後復發的病人，治療前與復發後配對切片，由病理醫師盲評。五位裡有一位在復發後同時出現那個受體和平行存活路徑的活化，而這一位沒有標的的第二個突變、沒有上游蛋白突變、那個抑癌基因也沒有變。另一位只有受體上升。再一位復發後出現抑癌基因的同合子缺失，平行路徑活化但受體沒有上升。',
      rules: ['t_second'], supports: [],
      src: 'C', where: 'Results — Increased IGF-1R expression 那一節；Figure 8, Table S5' },

    /* ── 抗藥性磨損掉的是什麼（F），以及三個查不出東西的做法 ── */
    { sample: 's_trialmel', assay: 'a_resp', arm: 'c_none',
      shows: '那個藥剛上場時的第三期隨機試驗：帶這個突變的黑色素瘤，確認反應率 48%，對照的化療組 5%，整體存活和無惡化存活都顯著勝出。',
      rules: [], supports: [],
      why: '這份結果說明這件事為什麼值得追，但它只到治療前。要知道抗藥是怎麼來的，得看治療後的檢體。',
      src: 'F', where: 'Results — Response Rate 與 Survival 那兩節；Figure 1, Figure 2' },

    { sample: 's_exome', assay: 'a_ihc2', arm: 'c_none',
      shows: '只染進展後的切片，不配對治療前的。增生指標和下游活化都很高。',
      rules: [], supports: [],
      why: '沒有治療前那一半，高下游活化說不出是治療造成的、還是本來就高。配對才答得出來。',
      src: 'E', where: 'Results — A spectrum of genetic alterations 那一節；Figure 1B' },

    { sample: 's_chron', assay: 'a_cn', arm: 'c_none',
      shows: '不和親代並排，單算抗藥株裡標的基因的套數。數得出一個值。',
      rules: [], supports: [],
      why: '放大是和自己的親代比才算放大。沒有並排的基線，一個套數說不出是變多了還是本來就是這樣。',
      src: 'C', where: 'Results — 第三段；Table S1' },

    { sample: 's_cohort', assay: 'a_ihc2', arm: 'c_none',
      shows: '只染進展病灶，不配對治療前的。增生指標普遍很高。',
      rules: [], supports: [],
      why: '腫瘤長起來的時候增生指標高，這本來就會發生。要分出是哪一條來路，得看分子，而且要配對。',
      src: 'D', where: 'Results — Disease progressive melanomas 那一節；Figure 5B' },

    { sample: 's_exome', assay: 'a_rna', arm: 'c_prepost',
      shows: '這個世代只留了石蠟包埋的 DNA，沒有保存 RNA。作者自己寫明：轉錄本換接合和那個激酶的過表現在這一批檢體上量不到。',
      rules: [], supports: [],
      why: '一個量不到的機制在這一批裡會顯示為「沒有」，而那不是「不存在」。要看接合，得找有保存配對 RNA 的世代。',
      src: 'E', where: 'Results — Intra-tumor heterogeneity 那一節最後一句' },

    { sample: 's_cohort', assay: 'a_rna', arm: 'c_none',
      shows: '不配對治療前，單定進展病灶的轉錄本。看得到各式各樣的接合型。',
      rules: [], supports: [],
      why: '正常組織本來就有多種接合型。要說某一種是治療後新出現的，得有同一位病人治療前的那一半。',
      src: 'D', where: 'Results — 第二段；Supplementary Table S2' },

    { sample: 's_trialmel', assay: 'a_resp', arm: 'c_prepost',
      shows: '這一份是臨床紀錄，沒有配對的治療前後檢體。反應率和存活算得出來，分子的部分一片空白。',
      rules: [], supports: [],
      why: '試驗紀錄回答「這個藥有多好」，不回答「失效之後身體裡發生了什麼」。後面那個問題要組織。',
      src: 'F', where: 'Results — Response Rate 那一節' },

    { sample: 's_mekmut', assay: 'a_phos', arm: 'c_none',
      shows: '把裝了突變的細胞直接上墨點，不給藥、也不和野生型並排。下游是活化的。',
      rules: [], supports: [],
      why: '這些細胞本來就帶著一個活化突變，下游活化是預期的。要證明它造成抗藥，得加藥、並排野生型。',
      src: 'E', where: 'Results — MEK2 mutations 那一節；Figure 2F' },

    { sample: 's_orf', assay: 'a_cn', arm: 'c_none',
      shows: '算載體庫細胞裡那些基因的套數。每一個都偏高。',
      rules: [], supports: [],
      why: '套數偏高是因為我們自己把基因裝進去的，不是細胞長出來的。這個數字只反映實驗設計。',
      src: 'B', where: 'Methods — High throughput ORF screening' }
  ],

  items: [
    { id: 'map', name: '一張畫了兩條來路的街道圖', at: [-5.6, -6.0], is: 'poster',
      art: { kind: 'rows', title: '兩條街', rows: [['西街', '舊管'], ['東街', '上游閘門'], ['同一個塞子', '都還在'] ] },
      look: '一張用鉛筆改過很多次的街道圖。詹德福點著兩個不同的箭頭：「兩條街都淹，可是水從不一樣的地方來。我第一年就是把兩條街當成一回事，白做了半年。」',
      opens: { samples: ['s_sub', 's_par'], assays: ['a_phos'], arms: ['c_parsub', 'c_dose'] } },

    { id: 'plug', name: '那個還塞得很緊的塞子', at: [-2.6, -6.0], is: 'card',
      art: { kind: 'badge', ring: '塞子還在', gone: false },
      look: '一個沾滿泥的橡膠塞，邊緣完好。詹德福把它轉了半圈：「我爬下去摸過。緊的。所以問題不在這裡——這句話我講了三次，沒人相信。」',
      opens: { samples: ['s_prot'], assays: ['a_sang', 'a_kin'] } },

    { id: 'probe', name: '一支量到底的探測桿', at: [-6.8, -2.6], is: 'screen',
      art: { kind: 'funnel',
             steps: [['表面看', 1], ['量一半', 0.45], ['量到底', 0.12], ['重複量兩次', 0.05]],
             mid: [['量一次', '不敢說'], ['獨立兩次', '定得出門檻']], hidden: false },
      look: '一支很長的探測桿，桿身上有重複的刻度。詹德福說同一個洞他一定量兩次，「兩次量到的雜訊不會一樣，不一樣的我就知道是雜訊」。',
      opens: { samples: ['s_biop'], assays: ['a_deep', 'a_cn'], arms: ['c_gate', 'c_prepost'] } },

    { id: 'dye', name: '一罐染色劑', at: [-6.8, 1.0], is: 'paper',
      art: { kind: 'bracket', cap: '堵一個，看另一個', fine: '堵住哪一條會退水，那一條就是來路' },
      look: '一罐亮綠色的染色劑和幾個臨時堵頭。詹德福說光看圖沒用：「你得一條一條堵。堵住哪一條水就退，那一條才是來路。」',
      opens: { samples: ['s_sh', 's_over'], arms: ['c_kd', 'c_put'] } },

    { id: 'screen', name: '一整面標了編號的閘門清單', at: [2.6, -6.0], is: 'card',
      art: { kind: 'rows', title: '閘門清單', rows: [['五百九十七個', '一個一個試'], ['九個救得了', '其中三個是受體'], ['有三個', '下游並沒有回來'] ] },
      look: '疏濬隊把全市閘門編號貼成一面牆。婁思涵說，研究室也有這種清單——把能想到的開關一個一個打開，看哪一個會讓水又上來。',
      opens: { samples: ['s_orf', 's_chron', 's_mekmut'], assays: ['a_orf'] } },

    { id: 'files', name: '兩個城市的淹水檔案櫃', at: [-6.8, -6.0], is: 'paper',
      art: { kind: 'rows', title: '檔案櫃', rows: [['四十四位', '一百處檢體'], ['另外四十五位', '另一個國家'], ['有人', '同時淹了好幾條'] ] },
      look: '兩排檔案夾，分別來自兩個城市。每一夾都配對著淹水前後的照片。詹德福翻到其中一夾，裡面有同一戶人家九處不同的淹水點。',
      opens: { samples: ['s_cohort', 's_exome', 's_multi', 's_trialmel'], assays: ['a_wes', 'a_rna', 'a_ihc2', 'a_resp'] } },

    { id: 'bench', name: '研究室的工作檯', at: [7.0, -1.0], is: 'screen', bench: true,
      art: { kind: 'scatter', xlab: '加藥後下游有沒有回來', ylab: '換下游抑制劑的反應', note: '兩群分開，各自一條線' },
      look: '螢幕上停著兩條分得很開的存活曲線。鍵盤旁邊壓著一張空白申請單：檢體、方法、跟什麼比，三欄都要填。',
      opens: { samples: ['s_stc', 's_drug2'], assays: ['a_prof', 'a_pull', 'a_grow'], arms: ['c_split'] } }
  ],

  cast: [
    { id: 'client', name: '詹德福', role: '委託人', at: [-2.2, 4.4], body: 'elder-man',
      says: {
        open: '塞子還在，水還是來。三件事我想弄清楚：塞子是不是真的沒鬆、水從哪裡來、還有第二個塞子要塞哪裡。',
        mid: '你查。別跟我講「大概就是塞子鬆了」——我摸過。',
        done: '塞子沒鬆，兩條街的來路不一樣，而且第二個塞子得看是哪一條街。這就是我爬下去三趟想講的事。'
      },
      asks: [
        { id: 'q_touch', cost: 0, q: '您怎麼確定塞子沒鬆？',
          a: '摸過，還轉過半圈。這種事不能從地面上看水位猜，得下去。' },
        { id: 'q_twice', cost: 0, q: '為什麼同一個洞要量兩次？',
          a: '兩次量到的雜訊不會一樣。不一樣的那些我就當雜訊，剩下兩次都有的才算。' },
        { id: 'q_block', cost: 1, q: '光看圖不行嗎？', needs: 'dye',
          a: '不行。圖是人畫的，舊管常常沒畫上去。你得一條一條堵——堵住哪一條水就退，那一條才是來路。' }
      ] },

    { id: 'mentor', name: '婁思涵', role: '黑色素瘤標靶治療研究員', at: [2.6, -4.0], body: 'scientist-woman',
      says: {
        open: '三件事：標的本身變了沒有、細胞怎麼繞過去的、還有第二個藥該換什麼。',
        mid: '第一題最容易答錯，因為最直覺的答案是錯的。第三題最容易答過頭。',
        done: '這三行站得住。而且你沒有把兩群混在一起算。'
      },
      asks: [
        { id: 'q_gate', cost: 1, q: '怎麼確定標的沒有長出第二個突變？',
          a: '兩層。先把十八個外顯子雙向定序，再做超深度定序去找一般定序看不到的少數族群——而且把關那個位置要獨立驗兩次，才定得出真訊號的門檻。',
          opens: { assays: ['a_deep'], arms: ['c_gate'] } },
        { id: 'q_protein', cost: 1, q: '定序沒看到，有沒有可能序列正常但功能變了？',
          a: '這個問題很好，而且有辦法答：把酵素從抗藥細胞裡拉出來，在試管裡加藥測活性。它照樣受制，你才真的排除掉標的。',
          opens: { samples: ['s_prot'], assays: ['a_kin'] } },
        { id: 'q_split', cost: 1, q: '為什麼要把抗藥株分成兩群？',
          a: '因為加藥以後下游的行為相反。一群的下游會回來，一群不會。混在一起算，兩個發現都會不見，而這正好決定第二個藥。',
          opens: { arms: ['c_split'] } },
        { id: 'q_cause', cost: 1, q: '這些分子變多，怎麼知道是原因不是結果？',
          a: '兩個方向都要做。敲掉它，看抗藥會不會解除；裝進原本敏感的細胞，看會不會變抗藥。只有相關性是不夠的。',
          opens: { samples: ['s_sh', 's_over'], arms: ['c_kd', 'c_put'] } },
        { id: 'q_limit', cost: 1, q: '這兩個機制解釋了多少病人？',
          a: '十二位裡的五位。論文自己寫其餘的機制還不知道——這一點要寫進結論，不能說「抗藥的原因找到了」。' },
        { id: 'q_topup', cost: 0, topup: true, repeat: true, q: '我的額度不夠了。',
          a: '主任簽了。他要我問你：前面那幾張單子，你本來想分開的是什麼？' }
      ] },

    { id: 'lab', name: '聶允中', role: '細胞與定序技術員', at: [5.3, 1.0], body: 'lab-man',
      says: {
        open: '申請單三欄都要填。第三欄空著的，我照跑，但你多半用不上。',
        mid: '下一張要填什麼？',
        done: '這幾張湊得起來。'
      },
      asks: [
        { id: 'q_arm', cost: 0, q: '第三欄到底要填什麼？',
          a: '填你要拿什麼跟它比。一管抗藥細胞自己站著，什麼都說不出來。' },
        { id: 'q_rna', cost: 1, q: 'RNA 變多，要怎麼知道是不是基因被複製？',
          a: '量 DNA 的套數。RNA 高、套數沒變，那就是表現被調上去的，不是多了幾份基因。',
          opens: { assays: ['a_cn'] } },
        { id: 'q_pull', cost: 1, q: '怎麼量「活化型」的上游蛋白？',
          a: '用它下游那個蛋白的結合區去拉。只有活化型會被拉下來，總量要另外用墨點看。',
          opens: { assays: ['a_pull'] } },
        { id: 'q_stc', cost: 1, q: '病人的檢體能做功能實驗嗎？',
          a: '固定過的不行。要功能實驗，得用從抗藥腫瘤建立起來的短期培養。',
          opens: { samples: ['s_stc'] } }
      ] }
  ],

  board: {
    title: '給詹德福的說明單',
    intro: '三行話。每一行要有你自己跑出來的結果撐著。',
    mentor: 'mentor',
    voice: 'client',
    slots: [
      { id: 'many', family: 'many', label: '這樣的來路總共有幾條',
        options: [
          { id: 'A', text: '很多條，而且同一位病人身上常常同時有好幾條；只取一處切片會漏掉其他幾條' },
          { id: 'B', text: '就是那兩條，後來的研究只是講得更細' },
          { id: 'C', text: '有一條是主流，其餘罕見到可以不必考慮' },
          { id: 'D', text: '一位病人身上只會有一條，所以取一處切片就夠了' }
        ] },
      { id: 'target', family: 'target', label: '藥的標的本身變了嗎',
        options: [
          { id: 'A', text: '沒有變：雙向定序和超深度定序都沒有第二個突變，原本那個還在，而拉下來的酵素對藥照樣敏感' },
          { id: 'B', text: '標的上長出了第二個突變，把藥擋在外面' },
          { id: 'C', text: '是原本帶突變的細胞被淘汰，剩下不帶突變的長出來' },
          { id: 'D', text: '少數族群可能帶第二個突變，而這一點沒有驗過' }
        ] },
      { id: 'route', family: 'route', label: '細胞怎麼繞過去的',
        options: [
          { id: 'A', text: '兩條互斥的路：一群拉高表面受體、下游不回來；另一群帶上游活化突變、下游明顯回來' },
          { id: 'B', text: '所有抗藥的細胞都走同一條路' },
          { id: 'C', text: '受體變多是因為那個基因的套數增加了' },
          { id: 'D', text: '那個受體本身也帶了活化突變' }
        ] },
      { id: 'next', family: 'next', label: '第二個塞子要塞哪裡',
        options: [
          { id: 'A', text: '看是哪一條路：下游會回來的那一群對下游抑制劑有反應，不會回來的那一群一致地抗藥' },
          { id: 'B', text: '所有抗藥的病人都該換成下游抑制劑' },
          { id: 'C', text: '換什麼藥都沒有用' },
          { id: 'D', text: '這些分子只是跟著變高，不是抗藥的原因' }
        ] }
    ],
    reply: {
      target: '塞子沒鬆。我摸過，也轉過——你用兩種方式驗出同一件事，這我信。',
      route: '兩條街，兩條來路。我第一年把它們當成一回事，白做了半年。',
      next: '第二個塞子得看是哪一條街。拿同一個塞子去堵兩條街，一定有一條還在淹。',
      many: '我這輩子沒遇過只有一條來路的淹水。你只挖一個洞下去看，看到的就是你挖的那一條。'
    }
  },

  papers: [
    { key: 'A', short: 'Nazarian 2010', role: '案子的主軸：兩條互斥的抗藥來路，而標的本身沒有變',
      authors: 'Nazarian R, Shi H, Wang Q, et al.',
      title: 'Melanomas acquire resistance to B-RAF(V600E) inhibition by RTK or N-RAS upregulation',
      journal: 'Nature', year: 2010, vol: '468', pages: '973-977', pmid: '21107323' },
    { key: 'B', short: 'Johannessen 2010', role: '同一期的另一篇，用幾百個基因的過表現篩選找出第三條路，而且那一條連下游抑制劑也擋不住',
      authors: 'Johannessen CM, Boehm JS, Kim SY, et al.',
      title: 'COT drives resistance to RAF inhibition through MAP kinase pathway reactivation',
      journal: 'Nature', year: 2010, vol: '468', pages: '968-972', pmid: '21107320' },
    { key: 'C', short: 'Villanueva 2010', role: '把細胞慢慢養成抗藥，發現三個同源蛋白可以互相頂替，而壓住下游只能讓細胞停住、不能殺死',
      authors: 'Villanueva J, Vultur A, Lee JT, et al.',
      title: 'Acquired resistance to BRAF inhibitors mediated by a RAF kinase switch in melanoma can be overcome by cotargeting MEK and IGF-1R/PI3K',
      journal: 'Cancer Cell', year: 2010, vol: '18', pages: '683-695', pmid: '21156289' },
    { key: 'D', short: 'Shi 2014', role: '四十四位病人、一百處檢體：把來路數清楚，並且證明同一位病人身上常常有好幾條',
      authors: 'Shi H, Hugo W, Kong X, et al.',
      title: 'Acquired resistance and clonal evolution in melanoma during BRAF inhibitor therapy',
      journal: 'Cancer Discov', year: 2014, vol: '4', pages: '80-93', pmid: '24265155' },
    { key: 'E', short: 'Van Allen 2014', role: '另一個國家四十五位病人的獨立世代，補上一長串低頻率的新來路，並指出哪一群換下游抑制劑沒有用',
      authors: 'Van Allen EM, Wagle N, Sucker A, et al.',
      title: 'The genetic landscape of clinical resistance to RAF inhibition in metastatic melanoma',
      journal: 'Cancer Discov', year: 2014, vol: '4', pages: '94-109', pmid: '24265153' },
    { key: 'F', short: 'Chapman 2011', role: '那個藥剛上場時的第三期試驗，說明抗藥性磨損掉的是什麼',
      authors: 'Chapman PB, Hauschild A, Robert C, et al.',
      title: 'Improved survival with vemurafenib in melanoma with BRAF V600E mutation',
      journal: 'N Engl J Med', year: 2011, vol: '364', pages: '2507-2516', pmid: '21639808' }
  ],
  note: '這一關的每一個數字都標了出處的代號和段落。詹德福與下水道是為教學而寫。'
};
