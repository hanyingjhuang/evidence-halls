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
  budget: { credits: 50, label: '定序與細胞實驗額度', topup: 8 },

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
    n_corr:    { family: 'next',   text: '這些分子只是跟著變高，不是抗藥的原因' }
  },
  families: {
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
    { id: 'c_put', name: '裝進原本敏感的細胞', note: '把它裝進沒碰過藥的母株，看母株會不會變抗藥。' }
  ],

  runs: [
    /* ── 標的本身變了嗎 ── */
    { sample: 's_sub', assay: 'a_sang', arm: 'c_parsub',
      shows: '十八個外顯子、兩個方向都定：十五株抗藥亞株加另外三株，沒有一株出現第二個突變，而原本那個突變全部還在。病人的檢體也一樣——十六份抗藥腫瘤（來自十二位病人）十六份都沒有，五個短期培養五個都沒有。原本那個突變還在這件事很重要：它說明長期用藥並不是把一小群原本不帶突變的細胞選出來。',
      rules: ['t_second', 't_lost'], supports: ['t_intact'],
      where: 'Results — 第二段；Supplementary Table 1, 2' },

    { sample: 's_biop', assay: 'a_deep', arm: 'c_gate',
      shows: '怕少數族群被一般定序漏掉，就把外顯子二到十八做超深度定序：五份抗藥腫瘤每一個鹼基的覆蓋中位數 127 次。放那個把關殘基的外顯子獨立擴增兩次、各自加條碼，兩次測到的稀有變異彼此不重疊——用這個方式把真訊號的門檻定在 4.81% 以上。那個把關位置的密碼子一個變異也沒有。另外一批做全外顯體的檢體裡，2,396 個鹼基對覆蓋十次以上，過濾後除了原本那個突變，沒有任何位置的變異超過門檻。',
      rules: ['t_shallow', 't_second'], supports: ['t_intact'],
      where: 'Results — 第三段；Supplementary Fig. 6, 7' },

    { sample: 's_prot', assay: 'a_kin', arm: 'c_parsub',
      shows: '把標的酵素從抗藥細胞和短期培養裡拉出來，在試管裡加藥測活性：和從母株拉出來的一樣敏感。也就是說那個帶突變的酵素還在、還被表現、而且照樣受這個藥的制。',
      rules: ['t_second', 't_lost'], supports: ['t_intact'],
      where: 'Results — 第二段；Supplementary Fig. 3b' },

    /* ── 怎麼繞過去的 ── */
    { sample: 's_sub', assay: 'a_phos', arm: 'c_dose',
      shows: '藥從零加到最高，看下游兩個分子的磷酸化：母株全部隨劑量乾淨地掉下去。抗藥亞株卻分成兩種——有一株對藥造成的下游抑制強烈抗拒（下游又回來了），另外兩株的下游卻和母株一樣乾淨地掉下去。同一個抗藥表型，下游的行為完全相反。',
      rules: ['r_one'], supports: ['r_two'],
      where: 'Results — 第四段；Figure 1a' },

    { sample: 's_sub', assay: 'a_prof', arm: 'c_split',
      shows: '先用母株對藥的反應定出一組特徵基因，再看抗藥株：下游會回來的那一株，特徵基因呈現持續活化的樣子；下游不會回來的那兩株，特徵基因仍然是對藥有反應的樣子。另外，受體訊號相關的基因集只在後面那兩株富集，在前面那一株沒有。兩株的受體基因表現一起跑離母株，而拉高的是其中一個表面受體。',
      rules: ['r_one'], supports: ['r_two'],
      where: 'Results — 第四、五段；Figure 1b' },

    { sample: 's_sub', assay: 'a_pull', arm: 'c_split',
      shows: '用下游蛋白的結合區把活化型上游蛋白拉下來秤：受體拉高的那一群，活化量很低；帶上游活化突變的那一群，活化量明顯增加。而且在所有檢體裡，上游突變和受體過量表現從來沒有同時出現。',
      rules: ['r_one'], supports: ['r_two'],
      where: 'Results — 第七、八段；Figure 3b；Supplementary Table 2' },

    { sample: 's_sub', assay: 'a_cn', arm: 'c_parsub',
      shows: '四個 RNA 被拉高的受體基因，一個一個去看 DNA 的套數：都沒有增加。RNA 變多不是因為基因被複製。',
      rules: ['r_amp'], supports: ['r_two'],
      where: 'Results — 第五段；Supplementary Fig. 10b' },

    { sample: 's_stc', assay: 'a_sang', arm: 'c_none',
      shows: '把那個被拉高的受體的 cDNA 從兩株抗藥亞株和一個病人的短期培養裡定出來：三份都是野生型。磷酸化變高不是因為它自己帶了活化突變。',
      rules: ['r_recept'], supports: ['r_two'],
      where: 'Results — 第五段；Supplementary Table 1' },

    { sample: 's_biop', assay: 'a_prof', arm: 'c_prepost',
      shows: '回到病人身上驗：十一組有配對檢體的病人裡，四組的抗藥腫瘤比自己治療前的檢體明顯多了那個受體。而上游蛋白的突變在十六份抗藥檢體裡找到兩份（都來自同一位病人，兩個進展部位帶的還是同一個密碼子的兩種不同替換）。這兩群加起來解釋了這個研究十二位病人裡的五位；論文明說其餘的機制還不知道。',
      rules: ['r_one'], supports: ['r_two'],
      where: 'Results — 第六至八段；最後一段' },

    /* ── 第二個塞子塞哪裡 ── */
    { sample: 's_drug2', assay: 'a_grow', arm: 'c_split',
      shows: '換下游抑制劑，兩群分開算：下游會回來的那一群（一株亞株加一個病人的培養）有反應，不管有沒有同時給原來的藥都一樣。下游不會回來的那一群（兩株亞株加一個病人的培養）一致地高度抗藥，換另一個下游抑制劑也一樣；而且針對那個受體的抑制劑也沒有用——論文說至少部分是因為訊號反彈補償。',
      rules: ['n_all', 'n_none'], supports: ['n_split'],
      where: 'Results — 倒數第二段；Figure 4c' },

    { sample: 's_sh', assay: 'a_grow', arm: 'c_kd',
      shows: '把各自那個分子敲掉：打掉受體的那一群停在生長週期的第一關、還有細胞凋亡；同樣打掉受體，在另外那一群身上卻不會停。反過來打掉上游蛋白，另外那一群主要是凋亡，而受體那一群沒有反應。更關鍵的是，打掉上游蛋白讓那一群重新對原來的藥敏感，對受體那一群卻一點用也沒有。',
      rules: ['n_corr', 'n_none'], supports: ['n_split'],
      where: 'Results — 第九段；Figure 4a, 4b；Supplementary Fig. 18a' },

    { sample: 's_over', assay: 'a_grow', arm: 'c_put',
      shows: '反方向做一次：把帶突變的上游蛋白裝進原本敏感的母株，母株變抗藥了；把那個受體裝進另外兩株原本敏感的母株，對藥的敏感度也下降。這一步把「跟著變高」和「造成抗藥」分開。',
      rules: ['n_corr'], supports: ['n_split'],
      where: 'Results — 第九段；Supplementary Fig. 18b, 19' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_sub', assay: 'a_grow', arm: 'c_dose',
      shows: '抗藥亞株的存活曲線：藥加到最高也壓不下一半的生長。還有一個有意思的現象——低濃度的藥反而讓它們長得比不加藥更好，母株沒有這種事。另外有兩株抗藥亞株的外形變得比較扁、比較像纖維母細胞，第三株卻沒有這個變化。',
      rules: [], supports: [],
      why: '這一欄確認了抗藥是真的，是後面每一個實驗的前提。可是它分不開任何一組講法——抗藥的原因有好幾種，一條存活曲線長得一樣。',
      where: 'Results — 第一段；Supplementary Fig. 1a, 2a' },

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
      why: '沉降要細胞裂解液。這些抑制劑的用處是分開兩群的治療反應。' }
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
      next: '第二個塞子得看是哪一條街。拿同一個塞子去堵兩條街，一定有一條還在淹。'
    }
  },

  paper: {
    authors: 'Nazarian R, Shi H, Wang Q, et al.',
    title: 'Melanomas acquire resistance to B-RAF(V600E) inhibition by RTK or N-RAS upregulation',
    journal: 'Nature', year: 2010, vol: '468', pages: '973-977', pmid: '21107323',
    note: '這一關的每一個數字都出自這篇論文。詹德福與下水道是為教學寫的。'
  }
};
