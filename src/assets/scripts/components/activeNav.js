/**
 * スクロール位置に応じてアクティブなナビゲーションアイテムをハイライト
 */

export function initActiveNav() {
  const navItems = document.querySelectorAll('.l-header__nav-item');
  const sections = [
    { id: 'strength', element: document.querySelector('.p-strength') },
    { id: 'works', element: document.querySelector('.p-works') },
    { id: 'flow', element: document.querySelector('.p-flow') },
    { id: 'price', element: document.querySelector('.p-price') },
    { id: 'about', element: document.querySelector('.p-about') },
    { id: 'contact', element: document.querySelector('.p-contact') }
  ].filter(section => section.element !== null);

  const updateActiveNav = () => {
    let currentSection = '';

    // 各セクション全体をチェックして、現在表示されているセクションを特定
    for (const section of sections) {
      const rect = section.element.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionBottom = rect.bottom;

      // セクション全体がビューポート内にある、またはビューポート中央がセクション内にある場合
      if (sectionTop <= window.innerHeight / 2 && sectionBottom > window.innerHeight / 2) {
        currentSection = section.id;
        break;
      }
    }

    // ナビゲーションアイテムのアクティブ状態を更新
    navItems.forEach(item => {
      const link = item.querySelector('a');
      const href = link?.getAttribute('href');

      if (href === `#${currentSection}`) {
        item.classList.add('is-active');
      } else {
        item.classList.remove('is-active');
      }
    });
  };

  // 初期実行
  updateActiveNav();

  // スクロール時に更新
  let ticking = false;
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateActiveNav();
        ticking = false;
      });
      ticking = true;
    }
  });

  // リサイズ時に更新
  window.addEventListener('resize', updateActiveNav);
}
