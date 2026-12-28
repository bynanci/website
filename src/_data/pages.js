function entries(zh) {
  const t = (en, tc) => zh ? tc : en;
  const software = [
    {
      id: 'open-film',
      title: 'OpenFilm',
      summary: t('a local-first video editor', '本機優先的影片剪輯器'),
      meta: 'v0.4.0',
      detail: 'v0.4.0 · Apache-2.0',
      intro: t(
        'I start with the story. Which shot sets the scene? Where does the pace change? In OpenFilm, I can group photos, video and sound into beats before I make a single cut on the timeline.',
        '剪片時，我先想故事。哪個鏡頭帶人進入現場？節奏在哪裡改變？用 OpenFilm，我可以先把照片、影片和聲音編成幾段情節，再到時間軸上剪第一刀。'
      ),
      heading: t('Keeping the originals close', '原始素材留在手邊'),
      paragraphs: [
        t('OpenFilm runs on the desktop with TypeScript, Vue, Tauri, SQLite and FFmpeg. From import to MP4 export, the original files stay on disk. You can finish a film without a cloud account or a remote AI service.',
          'OpenFilm 以 TypeScript、Vue、Tauri、SQLite 和 FFmpeg 打造。從匯入素材到輸出 MP4，原始檔案都留在本機。即使沒有雲端帳號，也不必連接遠端 AI 服務，就能完成剪輯。'),
        t('Edits live in a revision history. An earlier cut is always within reach, and the preview and export use the same frame grid and RGBA 4:4:4 compositing.',
          '每次編輯都會留下版本紀錄，隨時能回到先前的剪輯。預覽與輸出共用同一套影格刻度和 RGBA 4:4:4 合成方式。')
      ],
    },
    {
      id: 'storytelling',
      title: 'Storytelling',
      summary: t('a deterministic narrative engine', '協助 AI 收斂敘事方向的引擎'),
      meta: 'Rust',
      detail: 'Rust · SKILL.md',
      intro: t(
        'It takes seconds to generate twenty openings for a story. Reading them closely can take longer than writing one. Storytelling filters the near-duplicates before they reach the writer.',
        '產生二十個故事開頭只要幾秒鐘。逐一讀完，可能比親手寫一個還久。Storytelling 會先濾掉雷同的版本，讓作者專心判斷值得推敲的差異。'
      ),
      heading: t('A smaller editorial decision', '把選擇留給作者'),
      paragraphs: [
        t('A bilingual SKILL.md describes the editorial rules. Two Rust crates, storytelling-core and storytelling-engine, apply them without reading files or calling a service. The same input and constraints produce the same shortlist.',
          '雙語的 SKILL.md 記錄編輯規則。兩個 Rust 套件 storytelling-core 與 storytelling-engine 負責執行，不必讀取檔案或呼叫外部服務。相同的輸入和限制，會得到相同的候選清單。'),
        t('The useful question is whether the piece should read like a letter or a field note. Swapping one adjective for another can wait.',
          '值得先想的是，這篇文章該寫成一封信，還是一則田野筆記？至於哪個形容詞更貼切，可以晚一點再想。')
      ],
    },
    {
      id: 'atelier',
      title: 'Atelier',
      summary: t('visual direction from art history', '從藝術史學習視覺表達'),
      meta: 'Skill',
      detail: 'MIT · CC BY 4.0',
      intro: t(
        'When I ask for a quiet image, I want to say where the light falls, how much of the paper stays blank and where the eye comes to rest. Atelier helps put those decisions into words.',
        '想要一張安靜的畫面時，我想說清楚光落在哪裡、紙上要留多少空白、目光最後停在哪一處。Atelier 幫我把這些決定說成具體的句子。'
      ),
      heading: t('Two paintings, one website', '從兩幅畫到這個網站'),
      paragraphs: [
        t('Atelier draws on 36 artists from East and West. Two river paintings informed this site. The space between Ni Zan’s riverbanks carries into the homepage. The last light on the train comes from Whistler’s night sky.',
          'Atelier 收錄東西方 36 位藝術家的作品。這個網站借了兩幅畫裡的河。倪瓚兩岸之間的留白，延伸到首頁的圖與字之間。列車過橋時的最後一點光，則來自惠斯勒的夜色。')
      ],
    },
    {
      id: 'website-design-skill',
      title: 'Website Design Skill',
      summary: t('browser-based UI review', '讓 AI 在瀏覽器檢視網頁'),
      meta: 'Python',
      detail: 'Python · Playwright · Vision',
      intro: t(
        'A list of four projects looks fine in a mockup. What happens when the request is slow, there are no results, or the server stops responding? Website Design Skill renders each state in a browser and brings the screenshots back into the design process.',
        '放四個專案的清單，在設計稿上看起來很順眼。如果載入緩慢、沒有結果，或伺服器停止回應呢？Website Design Skill 會在瀏覽器裡逐一呈現這些狀態，讓截圖成為下一輪設計的依據。'
      ),
      heading: t('Reviewing the whole component', '檢視元件的每一種狀態'),
      paragraphs: [
        t('Playwright captures the component at different widths. A visual review compares alignment, wrapping and feedback, then the next pass renders the same states again. That last step catches the small regressions a single screenshot misses.',
          'Playwright 在不同寬度下擷取元件畫面，接著比對對齊方式、換行和操作回饋。修改後再用同樣的情境重拍一次，才能找出只看單張截圖容易漏掉的退步。')
      ],
    },
  ];
  const writing = [
    {
      id: 'essay-ten-cups',
      title: t('Ten more cups. Another barista?', '多賣了十杯咖啡，早班要不要多排一個人？'),
      subtitle: t('90 days with AI · 01 · The 8:59 coffee', 'AI 90 天實驗・01　八點五十九分的那杯咖啡'),
      meta: t('Dec 2026', '2026 年 12 月'),
      detail: t('28 December 2026', '2026 年 12 月 28 日'),
      intro: t(
        'You pay for a coffee at 8:59 and pick it up at 9:11. I’m drawing a bar chart of the morning rush. Which bar gets your cup?',
        '假設我趕著上班，順路買杯拿鐵。八點五十九分結帳，在店門口等到九點十一分才拿到。我大概會忍不住嘀咕：「做一杯拿鐵要十二分鐘喔？」'
      ),
      heading: t('From the till to the espresso machine', '我等了十二分鐘，店員做了多久？'),
      paragraphs: t(
        [
          'I made up a café for a piece about reviewing AI answers. Rereading my first draft, I found a problem with one of mine.',
          'The café sold 80 cups on Saturday and 90 on Sunday. The owner wants to know whether to put another person on the opening shift next Sunday. I tried spreading those 90 sales evenly over ten hours, then putting 45 in the first hour and five in each hour after that. Same total, same hourly average, two very different mornings.',
          'Then I wrote that the barista “makes five times as many drinks” in the first hour. How did I get from the time the till rang to the time the coffee was ready?',
          'I cut the example down to three tickets, one coffee each. The shop opens at eight. For now I’ll measure from payment to pickup, leaving out the time in line.'
        ],
        [
          '搞不好前面還有好幾張單，輪到我這杯，店員兩分鐘就做好了。',
          '這篇文章的初稿裡也有個類似的誤會。當時我拿一家虛構的咖啡店當例子，星期六賣了 80 杯咖啡，星期天賣了 90 杯。多賣了十杯，下星期天早班要不要多排一個人？',
          '這得看那 90 杯都賣在什麼時候。一天營業十個小時，每小時賣 9 杯，剛好 90 杯。要是光第一個小時就賣了 45 杯，接下來每小時各賣 5 杯，加起來也是 90 杯。',
          '我把 45 除以 9，順手寫下「出杯量是五倍」。回頭一讀才覺得不對勁。我明明只算了賣出幾杯，怎麼就知道吧台做了幾杯？',
          '拿我那杯拿鐵來說，算八點到九點的業績，這杯算在內。看取餐時間，就得算到九點以後。至於咖啡幾點做好，兩邊都沒記。',
          '那如果改看客人結完帳以後，平均要等多久才能拿到咖啡呢？'
        ]
      ),
      example: {
        caption: t('Three made-up tickets, seen at 9:11', '假設早上八點到九點只有三筆訂單，每人點一杯'),
        columns: [t('Paid', '結帳'), t('Picked up', '取餐'), t('Elapsed', '等了多久')],
        rows: [
          ['08:52', '08:55', t('3 min', '3 分鐘')],
          ['08:56', '09:03', t('7 min', '7 分鐘')],
          ['08:59', '09:11', t('12 min', '12 分鐘')]
        ],
        paragraphs: t(
          [
            'Now cover the last two rows to the right of the payment times. It’s nine o’clock. One person has their coffee. The other two paid four minutes ago and one minute ago.',
            'If I queried the API at nine, the last two pickup times would be null. Before subtracting one timestamp from another, I’d be sorely tempted to write this.'
          ],
          [
            '這張表得等到九點十一分才填得完。店長要是九點整就打開儀表板，後面兩筆訂單的取餐時間都還是空的。',
            '如果 API 用 null 表示還沒取餐，這個功能交給我寫，我很可能會先加上這行。'
          ]
        ),
        code: 'orders.filter(o => o.pickedUpAt != null)',
        after: t('I average the one remaining ticket and get a perfectly tidy “Average wait · 3 min”. Four minutes have already passed since the second customer paid. The espresso machine could break down right now and, until somebody picked up another cup, the number would stay at three.',
          '濾掉後兩筆再算平均，畫面上就會顯示「平均等候時間 3 分鐘」。就算咖啡機當場壞掉，接下來半個小時都沒人拿到咖啡，店長看到的還是 3 分鐘。')
      },
      followUp: {
        heading: t('What the owner sees at nine', '還在等的那兩個人呢？'),
        paragraphs: t(
          [
            'I put the three tickets in a test. At nine I’d like the screen to say “3 paid, 1 picked up. Of the 2 still unclaimed, the oldest was paid for 4 minutes ago.” At 9:11 I can go back to everyone who paid between eight and nine and average all three waits. It comes to seven minutes and twenty seconds.',
            'Would I put someone else on the shift? I’d like to know when the last drink was ready. Suppose the barista called your name at 9:01 and the cup sat on the counter for ten minutes. I’d be curious where you were standing and whether you could hear the call.',
            'For my actual experiment I wrote five requirements questions about a different, fictional dashboard used to prepare for a client meeting. I kept the answer key in a separate file so I could decide what earns a point before I read Copilot’s drafts. The café isn’t one of those five questions. It’s been a good way to check my marking.',
            'Take “Ask the owner for the average wait.” I’d have been inclined to give that a tick. It’s also a perfectly good instruction for building the three-minute card.',
            'It’s too early to say whether Copilot will save me any time. I’ll time the reviews and keep the original sentences next to my edits. I’m curious how often I’ll need to pencil in a question like this.',
            '“At nine, where do I show the person who paid at 8:59?”'
          ],
          [
            '我拿這三筆訂單寫了個測試，分兩個時間點來算。',
            '九點整，只有第一位客人拿到咖啡。畫面上的 3 分鐘，其實就是他一個人等的時間。八點五十六分結帳的那位已經等了 4 分鐘，我也等了 1 分鐘。我們兩個都還在等，也都被那行 filter 濾掉了。',
            '九點十一分，我拿到咖啡。這時候再回頭算，三個人分別等了 3 分鐘、7 分鐘和 12 分鐘，平均是 7 分 20 秒。',
            '要是店長九點整想知道該不該進吧台幫忙，我會把這句話擺在平均值前面：「還有 2 位客人在等，其中一位已經等了 4 分鐘。」',
            '至於下星期天要不要多排一個人，我還想知道那杯拿鐵是幾點叫號的。假如九點零一分就叫了號，咖啡卻在吧台擺了十分鐘，我會先到店門口站一下，聽聽看店員叫號的聲音傳不傳得出來。',
            '寫到這裡，我回頭去看自己替 Copilot 出的題目。',
            '我最近想試試看，給 Copilot 一份需求文件，它能不能看出哪些地方還得追問。我用一份虛構的儀表板需求出了五題，情境是業務出門拜訪客戶前，得先查一下客戶的近況。',
            '為了避免看完答案才決定怎麼給分，我先把評分標準寫好。咖啡店沒出現在那五題裡，倒是幫我抓到了一個評分時很容易忽略的問題。',
            '假如回答裡寫著「建議先確認客人平均要等多久」，我原本會打個勾。可是照這句話做下去，我還是會寫出上面那行 filter。',
            '用 Copilot 有沒有比較快，得把我核對、修改的時間也算進去，再跟自己從頭寫比一比。除了計時，我還想把原句留下來，看看最後是哪些問題得靠我自己補問。',
            '比方說，我人還站在店門口，店長從那個畫面看得出來我等了多久嗎？'
          ]
        ),
      },
      draft: {
        href: 'https://github.com/bynanci/website/blob/e167d8b31b36952de90585ad6b9e0162d00789b1/src/_data/pages.js#L80-L91',
        label: t('Where I changed the verb in the first draft', '初稿裡提到「出杯量」的那一段'),
      },
      source: {
        href: 'https://github.com/bynanci/website-design-skill/blob/2a1acc8e948a97ed1736ec7380b7dc00405f8967/examples/responsive-dashboard/input/current-page.md',
        label: t('Read the fictional dashboard brief', '五道題目用的儀表板需求範例（英文）'),
      },
    },
    {
      id: 'essay-choices',
      subtitle: t('Why quiet constraints beat infinite variations', '我為什麼讓 Storytelling 一次只給一個建議'),
      title: t('Reducing choices in the AI era', '我只想改一句話，怎麼多了五個版本要看？'),
      meta: t('Dec 2026', '2026 年 12 月'),
      detail: t('27 December 2026', '2026 年 12 月 27 日'),
      intro: t('When generation becomes nearly free, the bottleneck shifts from production to judgment. Every extra toggle, style preset, and unrequested variation taxes the person trying to finish real work.',
        '「禮拜六晚上有要回來吃飯的，跟我講一下，我才知道要煮幾杯米。」這句話如果要傳到家族群組，我會想請 AI 幫忙改短一點。它要是回我五個版本，光是讀完，大概就比我自己改還久。'),
      heading: t('Restraint as an interface', '要多短才算短？'),
      paragraphs: t(
        [
          'A narrow, single-column page with one font size and no navigation bars works for the same reason a well-designed AI skill works. It removes forty decisions you should never have had to make, so the content carries the full weight of attention.',
          'Across OpenFilm, Storytelling, and Atelier, the rule is identical. Absorb mechanical complexity behind deterministic checks, and hand back one clear, editable artifact.'
        ],
        [
          '「週六晚餐請回報人數。」',
          '夠短了吧。可是我又沒在幫大家訂便當。',
          '換成「禮拜六誰要回來吃飯？我看要煮幾杯米」，我把「晚上」補回去就能傳了。照理說，第一版能用，看到這裡就夠了。偏偏底下還有四版，我一定會往下看。萬一第三版寫得更好呢？',
          '換我來設計這個功能，第一個念頭居然是加個選單。有人想看一版，有人想看五版，讓大家自己選，多方便。',
          '我嫌人家給我太多選擇，自己一動手，倒是先替人家加了一題。'
        ]
      ),
      ...(zh ? {
        followUp: {
          heading: '那其他四版呢？',
          paragraphs: [
            '我在 Storytelling 裡的做法是先給一份能接著改的稿子。哪天我真的想比較幾種寫法，再開口要就好。',
            '可是換成剪片呢？一支片子剪到一半，還有三件事沒處理，總不能只告訴我一件吧？',
            'Storytelling 裡有個模擬交接的例子。粗剪的片子裡，有一段還缺個鏡頭，有張插畫也得回頭查出處。更麻煩的是，這次要交的片子跟上次審過的，可能根本是兩個版本。',
            '假設缺的是火車進站的畫面。我一看到「缺鏡頭」就開始查時刻表，連明天幾點要到車站都算好了，才發現手上拿的是舊稿。新版早就把那段剪掉了。',
            '所以報告最前面有一行「建議先做」。在這個例子裡，它提醒我先確認這次到底要看哪一版。往下看，缺的鏡頭、要查的插畫，還是都列在待辦清單裡。',
            '我很喜歡這裡的一個測試。它找到第一行「建議先做」之後，還會繼續往下找。要是又找到第二行，測試就失敗了。換成沒事要處理的範例，連第一行都不該出現。',
            '多印一行字，測試抓得出來。至於剪片的人看了這份報告，會不會真的少跑一趟，還得找人試過才知道。',
            '有些選擇我倒是想留給你。就拿你正在看的這一頁來說，字體、行距，我可以先挑好。右上角那顆切換深淺色的按鈕，我就捨不得拿掉。我哪知道你現在是在大太陽底下看手機，還是躺在床上，旁邊的人已經睡了。',
            '至於家裡那則訊息，最後我還是會留下「要煮幾杯米」。少了這幾個字，連我自己讀起來都覺得像在催大家報名。'
          ]
        },
        draft: {
          href: 'https://github.com/bynanci/storytelling/blob/47022ce4d938da5ae69720b2406871e5f1b91962/examples/consumer-sdk-v1/HANDOFF.zh-TW.md#L6-L26',
          label: 'Storytelling 的粗剪交接範例'
        },
        source: {
          href: 'https://github.com/bynanci/storytelling/blob/47022ce4d938da5ae69720b2406871e5f1b91962/examples/consumer-sdk-v1/tests/handoff.rs#L878-L917',
          label: '多一行建議就過不了的測試'
        }
      } : {}),
    },
    {
      id: 'essay-rendering',
      subtitle: t('Frame-tick precision without subpixel jitter', '用半秒鐘的黑白影片，找出剪接點差一格的原因'),
      title: t('Deterministic rendering', '明明剪在這裡，怎麼多了一格？'),
      meta: t('Nov 2026', '2026 年 11 月'),
      detail: t('November 2026', '2026 年 11 月'),
      intro: t('In desktop video editors, floating-point drift between preview playback and final FFmpeg export erodes trust faster than any missing filter. If a cut lands one frame early on export, the timeline stops feeling physical.',
        '剪一個關燈的鏡頭，我想要的效果很簡單。手指按下開關，喀一聲，畫面跟著全黑。要是匯出來一看，開關響了，房間卻還亮著，我會先按暫停，用左右鍵來回看剪接點前後那兩格。'),
      heading: t('Integer ticks over approximate seconds', '把燈換成一片白'),
      paragraphs: t(
        [
          'At 24 frames per second, the seventh frame starts at 6/24 of a second. I can store the frame index 6 and the time base 1/24. There is no need to add a rounded duration to the previous timestamp six times.',
          'Representing every clip boundary, marker, and transition on an exact rational frame grid, paired with RGBA 4:4:4 compositing, turns preview fidelity into something we can verify frame by frame.'
        ],
        [
          '光看手指，很難說準開關是在哪一格按到底的。要查程式挑了哪一格，乾脆把畫面簡化到只剩兩種顏色。白的代表燈亮著，黑的代表燈熄了。',
          '我用 FFmpeg 做了一段半秒鐘的測試片。每秒 24 格，總共 12 格，前六格全白，後六格全黑。把影片逐格讀回來，第一格黑畫面剛好從 0.25 秒開始。',
          '平常說的第一格，在程式裡編號是 0。從這裡往後走六格，會停在編號 6，也就是整段影片的第七格。'
        ]
      ),
      ...(zh ? {
        example: {
          caption: '剪接點前後的兩格',
          columns: ['影格編號', '開始時間', '畫面'],
          rows: [
            ['5', '5/24 秒', '白'],
            ['6', '6/24 秒', '黑']
          ],
          paragraphs: [
            '如果每按一次右鍵，我就把播放時間加上 1/24 秒，按六次，應該剛好停在 0.25 秒。',
            '我在 JavaScript 裡試了一下。最後一行把秒數乘以 24，再用 Math.floor 捨去小數，看看程式挑到哪一格。'
          ],
          code: 'let t = 0;\nfor (let i = 0; i < 6; i++) t += 1 / 24;\nconsole.log(Math.floor(t * 24));',
          after: '印出來的是 5。燈還亮著。'
        },
        followUp: {
          heading: '那就四捨五入啊？',
          paragraphs: [
            '我把最後一行拆開來看。1/24 用二進位小數寫不完，連加六次，t 是 0.24999999999999997。乘回 24，得到 5.999999999999999。只差這麼一點點，捨去小數以後，整整差了一格。',
            '把 Math.floor 換成 Math.round，這次確實會拿到 6。可是把播放時間往回挪一毫秒，停在 0.249 秒，再試一次。',
            '0.249 乘以 24 是 5.976。四捨五入還是 6。這下換成燈提早熄了。',
            '如果我本來就知道播放頭停在哪一格，事情簡單多了。按一次右鍵，編號從 5 加到 6。等畫面上要顯示秒數，再拿 6 除以 24 就好。',
            '那如果手上只有秒數呢？我把剛才連加六次的結果，還有 0.249 秒，分別傳給 OpenFilm 的 sequenceFrameAt。',
            '這個函式會先看換算出來的數字離整數有多近。5.999999999999999 跟 6 之間只差一點浮點誤差，算 6。5.976 就沒那麼接近了，捨去小數，算 5。',
            '這段黑白影片讓我確認了一件事，光是換算時間，程式就可能挑錯畫面。至於剪輯軟體裡的預覽跟匯出的影片有沒有對上，還得把測試片放進時間軸，在剪接點前後逐格比對。',
            '我會先看第六格。光看第七格一片黑，哪知道燈是不是早就熄了？'
          ]
        },
        source: {
          href: 'https://github.com/bynanci/open-film/blob/621e34e048d839a6f01f00d8731d27c471854ed1/packages/core/src/timebase.ts#L116-L142',
          label: 'OpenFilm 怎麼把秒數換成影格編號'
        }
      } : {}),
    },
  ];
  return { software, writing };
}

export default [false, true].flatMap(zh => {
  const { software, writing } = entries(zh);
  const home = {
    id: '', title: 'Nan Chun', software, writing,
    intro: zh ? 'Nan Chun 的前端開發經歷、協作學習研究、開源軟體與寫作。' : 'Front-end development, collaborative learning research, open-source software and writing by Nan Chun.',
  };
  return [home, ...software, ...writing].map(entry => {
    const path = entry.id ? entry.id + '/' : '';
    const root = (zh ? '../' : '') + (path ? '../' : '') || './';
    const collection = entry.summary ? software : writing;
    const next = entry.id && collection.length > 1
      ? collection[(collection.indexOf(entry) + 1) % collection.length] : null;
    return {
      ...entry, zh, root, next,
      lang: zh ? 'zh-Hant' : 'en',
      output: (zh ? 'zh/' : '') + path + 'index.html',
      alternate: root + (zh ? '' : 'zh/') + path,
    };
  });
});
