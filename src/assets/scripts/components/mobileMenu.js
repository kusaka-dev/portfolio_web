/**
 * モバイルメニュー
 */

export const initMobileMenu = () => {
  const hamburger = document.querySelector('.js-hamburger');
  const mobileMenu = document.querySelector('.js-mobile-menu');
  const closeButton = document.querySelector('.js-mobile-menu-close');

  if (!hamburger || !mobileMenu) return;

  const openMenu = () => {
    hamburger.setAttribute('aria-expanded', 'true');
    hamburger.classList.add('is-active');
    mobileMenu.classList.add('is-active');
    if (closeButton) {
      closeButton.classList.add('is-active');
    }
    document.body.classList.add('menu-open');
  };

  const closeMenu = () => {
    hamburger.setAttribute('aria-expanded', 'false');
    hamburger.classList.remove('is-active');
    mobileMenu.classList.remove('is-active');
    if (closeButton) {
      closeButton.classList.remove('is-active');
    }
    document.body.classList.remove('menu-open');
  };

  // ハンバーガーメニューボタンクリック
  hamburger.addEventListener('click', () => {
    const isExpanded = hamburger.getAttribute('aria-expanded') === 'true';
    if (isExpanded) {
      closeMenu();
    } else {
      openMenu();
    }
  });

  // 閉じるボタンクリック
  if (closeButton) {
    closeButton.addEventListener('click', closeMenu);
  }

  // メニュー項目クリック時にメニューを閉じる
  const navLinks = mobileMenu.querySelectorAll('a');
  navLinks.forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // ESCキーでメニューを閉じる
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && mobileMenu.classList.contains('is-active')) {
      closeMenu();
    }
  });
};
