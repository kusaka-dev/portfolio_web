/**
 * メインJavaScriptファイル
 * 各コンポーネントをインポートして初期化
 */

import { initMobileMenu } from "./components/mobileMenu.js";
import { initSmoothScroll } from "./components/smoothScroll.js";
import { initBackgroundSwitcher } from "./components/backgroundSwitcher.js";
import { initActiveNav } from "./components/activeNav.js";
import { initSmoothScrollLenis } from "./components/smoothScrollLenis.js";
import { initMainvisualAnimation } from "./components/mainvisualAnimation.js";
import { initFadeInAnimation } from "./components/fadeInAnimation.js";
import { initFlowAnimation } from "./components/flowAnimation.js";
import { initNotFoundAnimation } from "./components/notFoundAnimation.js";
import { initPageTitleAnimation } from "./components/pageTitleAnimation.js";

// 初期化
document.addEventListener("DOMContentLoaded", () => {
  // 404ページのアニメーション
  initNotFoundAnimation();

  // ページタイトルアニメーション
  initPageTitleAnimation();

  // 慣性スクロールの初期化（最初に実行）
  initSmoothScrollLenis();

  // コンポーネントの初期化
  initMobileMenu();
  initSmoothScroll();
  initBackgroundSwitcher();
  initActiveNav();
  initMainvisualAnimation();
  initFadeInAnimation();
  initFlowAnimation();
});
