/* M03　河岸錄音室的雙峰
   錄音室的老師傅看波形圖。兩個峰長得一樣高，可是他說那是兩種聲音。

   科學依據：Dang L 等人，癌症相關的 IDH1 突變產生 2-羥基戊二酸
   （Nature 2009;462:739-744，PMID 19935646）。全文已讀。每一個帶數字的結果都
   註明論文的哪一段。錄音室的師傅是為教學而寫。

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
  budget: { credits: 40, label: '試劑與機台額度', topup: 8 },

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
    t_some:     { family: 'cell',  text: '只有一部分帶突變的腫瘤會升高' }
  },
  families: {
    kind:  { truth: 'k_both', ask: '這個突變到底是壞掉，還是多出了新功能？' },
    which: { truth: 'w_r',    ask: '新做出來的是哪一個鏡像異構物？',
             sole: '要分開鏡像只有一條路：先衍生化，再用逆相層析把兩個峰拉開，然後拿標準品比位置。質譜本身的質量數對兩個鏡像完全一樣，所以這一題的證據鏈就是那一次分離。' },
    cell:  { truth: 't_2hg',  ask: '這個產物只在實驗室的細胞裡，還是真的腫瘤裡也有？',
             sole: '三個對手各只有一份證據能擋掉：換一株細胞要看 LN-18、會不會分泌要看培養液、腫瘤是不是每一顆都升高要看那 12 對 10 的檢體系列。這篇論文沒有第二個獨立的序列。' }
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
      note: '用全標記的碳-13 麩醯胺酸餵細胞。' }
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
      note: '碳原子從哪裡來、經過哪些中間產物。', blank: '這個方法要標記過的培養。' }
  ],

  arms: [
    { id: 'c_none', name: '不設對照', note: '只看這一管自己的結果。' },
    { id: 'c_wt', name: '突變型對野生型', note: '同一株細胞、同一批蛋白，兩種版本。' },
    { id: 'c_both', name: '單獨表現對兩者併存', note: '看野生型在旁邊會不會壓住突變型。' },
    { id: 'c_dir', name: '兩個反應方向分開測', note: '異檸檬酸往前，還是 αKG 往回。' },
    { id: 'c_std', name: '對照純標準品', note: '拿已知的東西比位置。' },
    { id: 'c_mut', name: '不同的 R132 突變分開', note: 'H、C、L、S 各測一次。' }
  ],

  runs: [
    /* ── 壞掉，還是多出新功能 ── */
    { sample: 's_protein', assay: 'a_enzyme', arm: 'c_dir',
      shows: '純化的蛋白，兩個方向各測一次。往前的方向（把異檸檬酸氧化脫羧成 αKG）：R132H 對異檸檬酸和鎂離子的結合力都掉了，催化轉換率降為千分之一。往回的方向（用 NADPH 把 αKG 還原）：只有 R132H 做得到，野生型完全不行，而且 R132H 對 NADPH 和 αKG 的親和力反而更好。',
      rules: ['k_loss', 'k_normal'], supports: ['k_both'],
      where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_lysate', assay: 'a_nadph', arm: 'c_both',
      shows: '裂解液裡：表現 R132H 完全測不到從異檸檬酸來的 NADPH 生成，野生型的量則隨表現量增加——而且兩者一起表現時，野生型造出 NADPH 的能力還會被突變型稍微拉低。反過來測 αKG 造成的 NADPH 消耗，野生型看不到，R132H 有；把野生型放在旁邊並沒有壓住這個消耗，反而還促進了它。作者的解讀是：如果兩個次單元組成一個雙體，野生型那一邊就地做出的 αKG 和 NADPH 正好給突變型那一邊當原料用。',
      rules: ['k_loss', 'k_dominant'], supports: ['k_both'],
      where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_u87', assay: 'a_scan', arm: 'c_wt',
      shows: '不預設找什麼，掃了大約 850 個離子。表現野生型的細胞和親代細胞沒有顯著差別；大多數離子在野生型和 R132H 之間也差不多，六種典型的 TCA 代謝物（檸檬酸、異檸檬酸、αKG、琥珀酸、延胡索酸、蘋果酸）全都 P 大於 0.05。只有三個離子在 R132H 細胞裡明顯增加，每一個都 P 小於 0.001；其中一個的質量和 2HG 完全對上（理論 147.0299，實測 147.0299）。',
      rules: ['k_normal', 't_akg'], supports: ['t_2hg'],
      where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    /* ── 哪一個鏡像 ── */
    { sample: 's_protein', assay: 'a_chiral', arm: 'c_std',
      shows: '把 R132H 的反應產物用二乙醯-L-酒石酸酐衍生化，就能用逆相層析把 (S) 和 (R) 兩個鏡像拉成兩個峰；先用消旋標準品和 R(−) 標準品確認哪個峰是哪個。R132H 的產物和 R(−)-2HG 那個峰同時出來。',
      rules: ['w_s', 'w_bothiso', 'w_cant'], supports: ['w_r'],
      where: 'Results — Mutant IDH1 directly converts αKG to 2HG；Figure 3b' },

    { sample: 's_tumors', assay: 'a_chiral', arm: 'c_std',
      shows: '腫瘤檢體裡測到的也是 (R)-2HG 這個鏡像。',
      rules: ['w_s'], supports: ['w_r'],
      where: 'Results — 2HG levels are elevated in human glioma samples' },

    /* ── 細胞和腫瘤裡真正改變了什麼 ── */
    { sample: 's_tumors', assay: 'a_targeted', arm: 'c_wt',
      shows: '12 顆帶 R132 突變的腫瘤對 10 顆野生型腫瘤。αKG 的平均值突變組稍低，但沒有統計意義，而且兩組的 αKG 都散佈在一個範圍裡；其他近端的 TCA 代謝物也一樣看不出顯著差別。2HG 則是每一顆帶突變的腫瘤都升高——每公克腫瘤 5 到 35 微莫耳，野生型低一百倍以上，P 小於 0.0001。',
      rules: ['t_akg', 't_some'], supports: ['t_2hg'],
      where: 'Results — 2HG levels are elevated in human glioma samples；Figure 5' },

    /* ── 做得出來，可是分不開東西 ── */
    { sample: 's_u87', assay: 'a_targeted', arm: 'c_wt',
      shows: '用標定式質譜把 R132H 細胞裡累積的 2HG 定量出來。',
      rules: [], supports: ['t_2hg'],
      why: '這確認了細胞裡那個東西是 2HG，可是它分不開「壞掉」和「多出新功能」，也不說是哪一個鏡像。',
      where: 'Results — Metabolite profiling identifies elevated 2HG levels；Figure 1c' },

    { sample: 's_medium', assay: 'a_targeted', arm: 'c_wt',
      shows: '2HG 不只留在細胞裡：表現 R132H 的細胞，培養液裡的 2HG 很快累積起來。野生型細胞和裝了野生型 IDH1 的細胞，培養液裡測不到可觀的量。',
      rules: ['t_inside'], supports: ['t_2hg'],
      where: 'Results — Metabolite profiling identifies elevated 2HG levels；Figure 1d' },

    { sample: 's_ln18', assay: 'a_scan', arm: 'c_wt',
      shows: '換成另一株 LN-18 膠質瘤細胞，結果一樣：表現 R132H 之後，代謝物裡最主要的差別還是 2HG 升高。',
      rules: ['t_cellline'], supports: ['t_2hg'],
      where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    { sample: 's_label', assay: 'a_flux', arm: 'c_none',
      shows: '用碳-13 標記的麩醯胺酸餵細胞：2HG 裡的碳來自麩醯胺酸，而且從麩醯胺酸經麩胺酸、αKG 到 2HG 這條路的通量相當高。中心碳代謝沒有看到其他重大改變。',
      rules: [], supports: [],
      why: '這說的是碳從哪裡來，不說酵素是壞掉還是多出新功能，也不說是哪一個鏡像。',
      where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

    { sample: 's_crystal', assay: 'a_xtal', arm: 'c_wt',
      shows: 'R132H 和 αKG、NADPH、鈣離子一起的結晶，解到 2.1 埃。整體四級結構和野生型一樣是閉合的催化構型；R132 這個位置原本像個門閂，換成組胺酸之後活性中心重排，兩個高度保留的殘基 Y139 和 K212′ 位置明顯移位，Y139 的羥基甚至佔住了原本異檸檬酸 β-羧基的位置。',
      rules: [], supports: ['k_both'],
      why: '結構解釋了為什麼會這樣，很漂亮——但要證明「同時失去又獲得」，得靠兩個方向各測一次的酵素活性，不是靠結構。',
      where: 'Results — Structural studies revealed a distinct active site' },

    { sample: 's_protein', assay: 'a_enzyme', arm: 'c_mut',
      shows: '把人類膠質瘤裡其他的 R132 突變也做出來：R132C、R132L、R132S 都同樣獲得了用 NADPH 還原 αKG 的新能力。',
      rules: [], supports: ['k_both'],
      why: '這說明這個性質是這一群突變共有的，不只是 R132H 的個案。它鞏固結論，但本身分不開「壞掉」和「多出新功能」——那還是要兩個方向都測。',
      where: 'Results — Mutant IDH1 directly converts αKG to 2HG' },

    { sample: 's_protein', assay: 'a_targeted', arm: 'c_none',
      shows: '純化的 R132H 加上 αKG 和 NADPH，反應產物經質譜確認就是 2HG；沒有看到 αKG 變成異檸檬酸。',
      rules: [], supports: ['k_both'],
      why: '這證明產物是 2HG，不過質譜對兩個鏡像的質量數完全一樣，所以它分不出是 R 還是 S。要分，得先衍生化。',
      where: 'Results — Mutant IDH1 directly converts αKG to 2HG；Figure 3a' },

    { sample: 's_u87', assay: 'a_scan', arm: 'c_none',
      shows: '一管細胞萃取液掃出大約 850 個離子的相對量。',
      rules: [], supports: [],
      why: '沒有野生型那一管可以比，一整張圖譜說不出哪一個是因為突變才變的。',
      where: 'Results — Metabolite profiling identifies elevated 2HG levels' },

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
      why: '做得出來，但沒有標準品比位置，兩個峰你還是不知道哪個是哪個。第三欄要填「對照純標準品」。' }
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
      opens: { samples: ['s_tumors', 's_crystal', 's_label'], assays: ['a_xtal', 'a_flux'] } }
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
      cell: '不只在你們的培養皿裡——真的腫瘤裡也有，而且還會漏出來。這我聽得懂。'
    }
  },

  paper: {
    authors: 'Dang L, White DW, Gross S, et al.',
    title: 'Cancer-associated IDH1 mutations produce 2-hydroxyglutarate',
    journal: 'Nature', year: 2009, vol: '462', pages: '739-744', pmid: '19935646',
    note: '這一關的每一個數字都出自這篇論文。辛國棟與河岸錄音室是為教學寫的。'
  }
};
