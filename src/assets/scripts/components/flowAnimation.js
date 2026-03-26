/**
 * フローセクションの左からスライドインアニメーション
 */

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// ScrollTriggerプラグインの登録
gsap.registerPlugin(ScrollTrigger);

export const initFlowAnimation = () => {
  const flowItems = document.querySelectorAll(".p-flow__list-item");

  if (flowItems.length === 0) return;

  // 初期状態を設定
  gsap.set(flowItems, {
    opacity: 0,
    x: -80,
  });

  // スクロールトリガーでアニメーション
  flowItems.forEach((item, index) => {
    gsap.to(item, {
      opacity: 1,
      x: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 85%",
        toggleActions: "play none none none",
      },
      delay: index * 0.25, // 順番に遅延させる
    });
  });
};
