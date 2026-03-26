/**
 * スクロール時の下からフェードインアニメーション
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ScrollTriggerプラグインの登録
gsap.registerPlugin(ScrollTrigger);

export const initFadeInAnimation = () => {
  // js-fadeinTarget クラスを持つ要素を全て取得
  const targets = document.querySelectorAll(".js-fadeinTarget");

  if (targets.length === 0) return;

  // 初期状態を設定
  gsap.set(targets, {
    opacity: 0,
    y: 50,
  });

  // 各要素にスクロールトリガーでアニメーションを適用
  targets.forEach((target) => {
    gsap.to(target, {
      opacity: 1,
      y: 0,
      duration: 0.8,
      ease: "power3.out",
      scrollTrigger: {
        trigger: target,
        start: "top 85%",
        toggleActions: "play none none none",
      },
    });
  });
};
