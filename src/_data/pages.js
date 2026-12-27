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
      subtitle: t('90 days with AI · 01 · Writing the answer key first', 'AI 90 天實驗・01　先寫下怎樣才算答對'),
      meta: t('Dec 2026', '2026 年 12 月'),
      detail: t('28 December 2026', '2026 年 12 月 28 日'),
      intro: t(
        'Imagine a café that sold 80 cups on Saturday and 90 on Sunday. I can fit the extra ten cups and a neat little green arrow on a dashboard. Then the owner asks, “Should I bring someone else in for the opening shift next Sunday?”',
        '假設一家咖啡店週六賣了 80 杯，週日賣了 90 杯。在儀表板上，我可以把多賣的十杯配上一個小小的綠色箭頭。店長看了一眼，問我：「下週日早上開店，要不要多排一個人？」'
      ),
      heading: t('Two ways to sell 90 cups', '同樣的 90 杯，兩種早晨'),
      paragraphs: [
        t('The café was open for eight hours on Saturday and ten on Sunday. That works out to ten cups an hour on Saturday and nine on Sunday. Now the arrow points down. I still owe the owner an answer.',
          '週六開了 8 小時，週日開了 10 小時。換算下來，週六平均每小時賣 10 杯，週日賣 9 杯。這回箭頭朝下了，我還是答不出店長的問題。'),
        t('I wrote out two Sundays and checked the sums. On one, the café sells nine cups every hour. On the other, it sells 45 in the first hour and five in each of the remaining nine. The barista makes five times as many drinks in that first hour, yet the two Sundays look identical on either card.',
          '我試著把這 90 杯分成兩種賣法。一種是每小時都賣 9 杯。另一種是開門第一個小時就賣了 45 杯，往後九個小時各賣 5 杯。第二個早晨，頭一小時的出杯量是第一個早晨的五倍，儀表板上的總杯數和平均值卻一模一樣。'),
        t('Before adding another chart, I’d put a question under the arrow. “How long did people wait for their coffee in the first hour, and how many people were behind the counter?” Even 45 cups can’t tell me how long the line was.',
          '比起再加一張圖，我想先在箭頭下方留一句追問：「開店後第一個小時，客人等了多久才拿到咖啡？當時吧台有幾個人？」光看那 45 杯，連隊伍排了多長都猜不準。')
      ],
      followUp: {
        heading: t('What I want to catch in the first draft', '第一份回答裡，我想找的是什麼'),
        paragraphs: [
          t('The café is a made-up example. To set up my AI experiment, I used a fictional dashboard for someone preparing for a client meeting. I put together five requirements exercises, a separate answer key and a log. For each exercise I wrote down which claims the source supports and where a person still has to decide.',
            '咖啡店是我另外舉的例子。準備這次實驗時，我用一份虛構的會前儀表板需求，整理出五道題目，另存了答案鍵和紀錄表。每一題，我都先寫下哪些話能從原文找到依據，哪些地方還得留給人決定。'),
          t('If I quietly edit “add a barista” into “check the wait time,” the final draft hides the most important edit I made. So I’ll save all five first responses from Copilot before opening the key, keep my revisions alongside them and time the review separately.',
            '假如我順手把「早班加一人」改成「先查等候時間」，最後交出去的稿子就看不出來，我在哪裡改變了整個建議。所以接下來，我會先收齊 Copilot 的五份原始回答，再打開答案鍵。修稿另存，核對花的時間也分開記。'),
          t('The café numbers add up. I don’t yet have scores or review times for the five exercises, so I can’t say whether Copilot saved me time. What I want to find in the first draft is the sentence where I have to put the question mark back in.',
            '咖啡店的兩組數字驗算過了。五道題還沒有可核對的評分和審稿時間，現在談 Copilot 省了多少時間還太早。讀第一份回答時，我想找找看，有沒有哪一句，得由我把問號加回去。')
        ],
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
