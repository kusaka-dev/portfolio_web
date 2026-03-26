/**
 * Lenisによる慣性スクロール
 */

import Lenis from 'lenis';

export function initSmoothScrollLenis() {
  // Lenisインスタンスを作成
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smooth: true,
  });

  // アニメーションループ
  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }

  requestAnimationFrame(raf);

  // グローバルに公開（ScrollTrigger連携用）
  window.lenis = lenis;

  return lenis;
}
