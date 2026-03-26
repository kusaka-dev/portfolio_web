/**
 * セクションに応じて背景を切り替える
 */

export function initBackgroundSwitcher() {
  const pageBg = document.querySelector(".p-page-bg");
  const header = document.querySelector(".l-header");
  if (!pageBg) return;

  const sections = [
    {
      selector: ".p-mainvisual, .p-strength",
      type: "image",
      value: "./public/assets/images/top/pic_page-bg.webp",
      headerColor: "white",
    },
    {
      selector: ".p-works, .p-flow",
      type: "image",
      value: "./public/assets/images/top/pic_page-bg-02.webp",
      headerColor: "white",
    },
    {
      selector: ".p-price, .p-about, .p-contact",
      type: "color",
      value: "#fff",
      headerColor: "black",
    },
  ];

  let currentBackground = null;

  const updateBackground = () => {
    const viewportCenter = window.innerHeight / 2;

    for (const section of sections) {
      const elements = document.querySelectorAll(section.selector);

      for (const element of elements) {
        const rect = element.getBoundingClientRect();

        // セクションがビューポート内にあるかチェック
        if (rect.top < viewportCenter && rect.bottom > viewportCenter) {
          const newBackground =
            section.type === "image"
              ? `image:${section.value}`
              : `color:${section.value}`;

          // 背景が変わる場合のみ更新
          if (currentBackground !== newBackground) {
            currentBackground = newBackground;

            // フェードアウト
            pageBg.style.opacity = "0";

            // フェードアウト完了後に背景を変更してフェードイン
            setTimeout(() => {
              if (section.type === "image") {
                pageBg.style.backgroundImage = `url('${section.value}')`;
                pageBg.style.backgroundColor = "";
              } else {
                pageBg.style.backgroundImage = "";
                pageBg.style.backgroundColor = section.value;
              }

              // フェードイン
              pageBg.style.opacity = "1";
            }, 200);
          }

          // ヘッダーの色を変更
          if (header) {
            header.style.setProperty("--header-color", section.headerColor);
          }

          return;
        }
      }
    }
  };

  // 初期実行
  updateBackground();

  // スクロール時に更新
  let ticking = false;
  window.addEventListener("scroll", () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateBackground();
        ticking = false;
      });
      ticking = true;
    }
  });

  // リサイズ時に更新
  window.addEventListener("resize", updateBackground);
}
