/**
 * 404ページのSplitTextアニメーション
 */

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(SplitText);

export function initNotFoundAnimation() {
  const titleElement = document.querySelector("#js-404-title");

  if (!titleElement) return;

  // テキストを文字ごとに分割
  const split = new SplitText(titleElement, { type: "chars" });

  // 初期状態を設定
  gsap.set(split.chars, {
    opacity: 0,
    y: 100,
    rotationX: -90,
  });

  // アニメーション実行
  gsap.to(split.chars, {
    opacity: 1,
    y: 0,
    rotationX: 0,
    duration: 1,
    ease: "back.out(1.7)",
    stagger: 0.03,
    delay: 0.5,
  });
}
