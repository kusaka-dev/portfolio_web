/**
 * メインビジュアルのスプリットテキストアニメーション
 */

import { gsap } from "gsap";
import { SplitText } from "gsap/SplitText";

// SplitTextプラグインの登録
gsap.registerPlugin(SplitText);

export const initMainvisualAnimation = () => {
  const title = document.getElementById("js-mainvisual-title");
  const description = document.getElementById("js-mainvisual-description");

  if (!title || !description) return;

  // タイトルを文字単位で分割
  const splitTitle = new SplitText(title, {
    type: "chars",
    charsClass: "char",
  });

  // 説明文を行単位で分割
  const splitDescription = new SplitText(description, {
    type: "lines",
    linesClass: "line",
  });

  // 初期状態を設定
  gsap.set(splitTitle.chars, {
    opacity: 0,
    y: 50,
    rotationX: -90,
  });

  gsap.set(splitDescription.lines, {
    opacity: 0,
    y: 30,
  });

  // タイムラインを作成
  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
    delay: 1, // 1秒の遅延を追加
  });

  // アニメーション実行
  tl.to(splitTitle.chars, {
    opacity: 1,
    y: 0,
    rotationX: 0,
    duration: 1,
    stagger: {
      amount: 0.8,
      from: "start",
    },
  }).to(
    splitDescription.lines,
    {
      opacity: 1,
      y: 0,
      duration: 0.8,
      stagger: 0.15,
    },
    "-=0.4" // タイトルアニメーションの途中から開始
  );
};
