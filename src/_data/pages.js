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
      title: t('Ten more cups. Another barista?', '多賣十杯，早班要加人嗎？'),
      subtitle: t('90 days with AI · 01 · The 8:59 coffee', 'AI 90 天實驗・01　八點五十九分的那杯咖啡'),
      meta: t('Dec 2026', '2026 年 12 月'),
      detail: t('28 December 2026', '2026 年 12 月 28 日'),
      intro: t(
        'You pay for a coffee at 8:59 and pick it up at 9:11. I’m drawing a bar chart of the morning rush. Which bar gets your cup?',
        '你八點五十九分付了錢，九點十一分才拿到咖啡。我要畫一張長條圖，一小時一根。你這杯，算八點的還是九點的？'
      ),
      heading: t('From the till to the espresso machine', '我把「賣了」寫成了「出杯」'),
      paragraphs: [
        t('I made up a café for a piece about reviewing AI answers. Rereading my first draft, I found a problem with one of mine.',
          '我虛構了一家咖啡店，想拿它示範怎麼挑出 AI 回答裡的毛病。重讀初稿，先挑到自己的。'),
        t('The café sold 80 cups on Saturday and 90 on Sunday. The owner wants to know whether to put another person on the opening shift next Sunday. I tried spreading those 90 sales evenly over ten hours, then putting 45 in the first hour and five in each hour after that. Same total, same hourly average, two very different mornings.',
          '店裡週六賣了 80 杯，週日賣了 90 杯。多賣了十杯，下週日早班要不要多排一個人？我把週日的 90 杯排了兩遍。頭一遍，十個鐘頭各賣 9 杯。第二遍，開店第一小時就賣掉 45 杯，往後每小時各賣 5 杯。算了一下，總數和平均都對得上。'),
        t('Then I wrote that the barista “makes five times as many drinks” in the first hour. How did I get from the time the till rang to the time the coffee was ready?',
          '接著我寫，第二種早晨，頭一小時的「出杯量」是第一種的五倍。寫得很順。可我只寫了幾點賣掉，怎麼連吧台幾點做好咖啡都知道？'),
        t('I cut the example down to three tickets, one coffee each. The shop opens at eight. For now I’ll measure from payment to pickup, leaving out the time in line.',
          '我把例子縮到只剩三張單，一張一杯。店裡八點開門，先把排隊點餐的時間擱在一旁，從付錢算到取餐。')
      ],
      example: {
        caption: t('Three made-up tickets, seen at 9:11', '九點十一分回頭看這三張單'),
        columns: [t('Paid', '付款'), t('Picked up', '取餐'), t('Elapsed', '相隔')],
        rows: [
          ['08:52', '08:55', t('3 min', '3 分鐘')],
          ['08:56', '09:03', t('7 min', '7 分鐘')],
          ['08:59', '09:11', t('12 min', '12 分鐘')]
        ],
        paragraphs: [
          t('Now cover the last two rows to the right of the payment times. It’s nine o’clock. One person has their coffee. The other two paid four minutes ago and one minute ago.',
            '用手遮住右下角那四格。現在是九點整。第一杯已經取走了，另外兩杯，一杯四分鐘前付的錢，一杯一分鐘前。'),
          t('If I queried the API at nine, the last two pickup times would be null. Before subtracting one timestamp from another, I’d be sorely tempted to write this.',
            '假設我九點整打 API，後兩筆的取餐時間都是 null。我寫這個元件時，大概會在兩個時間相減之前，順手加上這行。')
        ],
        code: 'orders.filter(o => o.pickedUpAt != null)',
        after: t('I average the one remaining ticket and get a perfectly tidy “Average wait · 3 min”. Four minutes have already passed since the second customer paid. The espresso machine could break down right now and, until somebody picked up another cup, the number would stay at three.',
          '剩下那一筆拿去算平均，畫面上就會出現一行工整的「平均等候 3 分鐘」。第二個人付完錢到現在，已經過了四分鐘。更妙的是，假如此刻咖啡機壞了，只要接下來一杯都沒人拿走，這個數字就會一直很好看。')
      },
      followUp: {
        heading: t('What the owner sees at nine', '九點整，我會讓店長看到什麼'),
        paragraphs: [
          t('I put the three tickets in a test. At nine I’d like the screen to say “3 paid, 1 picked up. Of the 2 still unclaimed, the oldest was paid for 4 minutes ago.” At 9:11 I can go back to everyone who paid between eight and nine and average all three waits. It comes to seven minutes and twenty seconds.',
            '我把這三張單寫進測試裡。九點整，我希望畫面上寫著「已付款 3 杯，已取 1 杯。還沒取的 2 杯，最早一筆是 4 分鐘前付的。」到了九點十一分，再回頭算八點到九點之間付錢的那批人，三筆都算進去，平均是 7 分 20 秒。'),
          t('Would I put someone else on the shift? I’d like to know when the last drink was ready. Suppose the barista called your name at 9:01 and the cup sat on the counter for ten minutes. I’d be curious where you were standing and whether you could hear the call.',
            '那早班到底要不要加人？我還想知道最後一杯是幾點做好的。假如九點零一分就叫了號，那杯咖啡在吧台擺了整整十分鐘。我倒想先站到你等咖啡的地方，聽聽看那裡聽不聽得見叫號。'),
          t('For my actual experiment I wrote five requirements questions about a different, fictional dashboard used to prepare for a client meeting. I kept the answer key in a separate file so I could decide what earns a point before I read Copilot’s drafts. The café isn’t one of those five questions. It’s been a good way to check my marking.',
            '這次要給 Copilot 的五道需求分析題，用的是另一份虛構的會前儀表板。我把答案另外存了一份，免得讀完它的回答，才臨時決定什麼該給分。咖啡店沒列在那五題裡。拿來試改自己的答案，倒很好用。'),
          t('Take “Ask the owner for the average wait.” I’d have been inclined to give that a tick. It’s also a perfectly good instruction for building the three-minute card.',
            '比方說，答案寫「建議向店長確認平均等候時間」，我本來大概會打個勾。照著這句話做，偏偏就能做出剛才那張三分鐘的卡片。'),
          t('It’s too early to say whether Copilot will save me any time. I’ll time the reviews and keep the original sentences next to my edits. I’m curious how often I’ll need to pencil in a question like this.',
            '現在還說不上用 Copilot 能省多少審稿時間。等我改那五份回答，除了計時，我想把原句留在旁邊，看看有幾次得自己補上這麼一句。'),
          t('“At nine, where do I show the person who paid at 8:59?”',
            '「九點整，八點五十九分付錢的那個人，畫面上看得到他嗎？」')
        ],
      },
      draft: {
        href: 'https://github.com/bynanci/website/blob/e167d8b31b36952de90585ad6b9e0162d00789b1/src/_data/pages.js#L80-L91',
        label: t('Where I changed the verb in the first draft', '初稿裡的「賣了」和「出杯量」'),
      },
      source: {
        href: 'https://github.com/bynanci/website-design-skill/blob/2a1acc8e948a97ed1736ec7380b7dc00405f8967/examples/responsive-dashboard/input/current-page.md',
        label: t('Read the fictional dashboard brief', '閱讀合成儀表板需求原文'),
      },
    },
    {
      id: 'essay-choices',
      subtitle: t('Why quiet constraints beat infinite variations', '為什麼簡單的限制比無限變化更有力量'),
      title: t('Reducing choices in the AI era', '在 AI 時代減少過多的選擇'),
      meta: t('Dec 2026', '2026 年 12 月'),
      detail: t('27 December 2026', '2026 年 12 月 27 日'),
      intro: t('When generation becomes nearly free, the bottleneck shifts from production to judgment. Every extra toggle, style preset, and unrequested variation taxes the person trying to finish real work.',
        '當產生內容的成本趨近於零，最費力的環節就從製作移到判斷。每多一個開關、一個風格預設、一個沒人要求的版本，想把事情做完的人就得多花一分心力。'),
      heading: t('Restraint as an interface', '把克制放進介面'),
      paragraphs: [
        t('A narrow, single-column page with one font size and no navigation bars works for the same reason a well-designed AI skill works. It removes forty decisions you should never have had to make, so the content carries the full weight of attention.',
          '一頁窄窄的單欄文字，只用一種字級，省去導覽列。它和設計得宜的 AI 技能之所以好用，理由相同。那些原本就不必費心的幾十個決定消失了，注意力便能回到內容本身。'),
        t('Across OpenFilm, Storytelling, and Atelier, the rule is identical. Absorb mechanical complexity behind deterministic checks, and hand back one clear, editable artifact.',
          '從 OpenFilm、Storytelling 到 Atelier，我遵循同一個原則。讓可重複的檢查處理繁瑣的機械工作，再把一份清楚、可編輯的成果交還給人。')
      ],
    },
    {
      id: 'essay-rendering',
      subtitle: t('Frame-tick precision without subpixel jitter', '精準對齊影格，避免次像素抖動'),
      title: t('Deterministic rendering', '確定性算繪架構'),
      meta: t('Nov 2026', '2026 年 11 月'),
      detail: t('November 2026', '2026 年 11 月'),
      intro: t('In desktop video editors, floating-point drift between preview playback and final FFmpeg export erodes trust faster than any missing filter. If a cut lands one frame early on export, the timeline stops feeling physical.',
        '在桌面影片編輯器裡，浮點誤差讓預覽和 FFmpeg 輸出逐漸偏離。這比少了任何一款濾鏡都更容易讓人失去信任。只要輸出的剪接點提早一格，時間軸就不再讓人覺得踏實。'),
      heading: t('Integer ticks over approximate seconds', '用整數刻度標記影格'),
      paragraphs: [
        t('At 24 frames per second, the seventh frame starts at 6/24 of a second. I can store the frame index 6 and the time base 1/24. There is no need to add a rounded duration to the previous timestamp six times.',
          '以每秒 24 格為例，第七格從第 6/24 秒開始。我只要記下影格索引 6 和時間基準 1/24，就不必把四捨五入後的影格長度連加六次。'),
        t('Representing every clip boundary, marker, and transition on an exact rational frame grid, paired with RGBA 4:4:4 compositing, turns preview fidelity into something we can verify frame by frame.',
          '把片段邊界、標記和轉場都對齊精確的有理數影格刻度，再搭配 RGBA 4:4:4 合成，我們就能逐格驗證預覽是否忠實呈現輸出的結果。')
      ],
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
