// $(document).ready(function () {
//   gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);

//   // const MAX_WIDTH = 1920;
//   // const MAX_HEIGHT = 1080;

//   // function getEffectiveWidth() {
//   //   return Math.min(window.innerWidth, MAX_WIDTH);
//   // }

// //   function getEffectiveHeight() {
// //     if (window.innerWidth <= 768) return 600;
// //     return Math.min(window.innerHeight, MAX_HEIGHT);
// //   }
// //   function setContainerHeight() {
// //   const container = document.querySelector('.container');
// //   if (!container) return;

// //   if (window.innerWidth <= 768) {
// //     container.style.height = 'auto';
// //   } else {
// //     const panelHeight = Math.max(...Array.from(document.querySelectorAll('.panel')).map(p => p.offsetHeight));
// //     container.style.height = Math.min(panelHeight, MAX_HEIGHT) + 'px';
// //   }
// // }

// //   setContainerHeight();
// //   window.addEventListener('resize', () => {
// //   setContainerHeight();

//   ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//   document.querySelectorAll('.pin-spacer').forEach(el => el.remove());

//   setupHorizontalScroll();

//   // ScrollTrigger.refresh();
// });

//   function generateStars(containerSelector, count, xStart = 0, xWidth = window.innerWidth * 2, yStart = 0, yHeight = window.innerHeight) {
//   const container = $(containerSelector);
//   for (let i = 0; i < count; i++) {
//     const x = xStart + Math.random() * xWidth;
//     const y = yStart + Math.random() * yHeight;
//     const size = Math.random() * 6 + 2;
//     const colors = ['#ffffff', '#eeff00'];
//     const color = colors[Math.floor(Math.random() * colors.length)];
//     const blurAmount = size > 6 ? '1.5px' : '0.7px';

//     const $glow = $('<div class="star-glow"></div>').css({
//       left: x + 'px',
//       top: y + 'px',
//       width: size + 'px',
//       height: size + 'px',
//       background: color,
//       filter: 'blur(5px)',
//       opacity: 0.4,
//       position: 'absolute',
//       borderRadius: '50%',
//       zIndex: 0
//     });

//     const $star = $('<div class="star"></div>').css({
//       left: x + 'px',
//       top: y + 'px',
//       width: size + 'px',
//       height: size + 'px',
//       background: color,
//       filter: `blur(${blurAmount})`,
//       position: 'absolute',
//       borderRadius: '50%',
//       zIndex: 1
//     });

//     container.append($glow).append($star);

//     gsap.to($star, {
//       opacity: Math.random() * 0.4 + 0.6,
//       duration: Math.random() * 2 + 1,
//       repeat: -1,
//       yoyo: true,
//       ease: "sine.inOut",
//       delay: Math.random() * 2
//     });

//     if (Math.random() < 0.5) {
//       (function animateTwinkle() {
//         gsap.fromTo($star,
//           { opacity: 1 },
//           {
//             opacity: 0.9,
//             duration: 0.2,
//             yoyo: true,
//             repeat: 1,
//             ease: "power2.inOut",
//             onComplete: () => {
//               setTimeout(animateTwinkle, Math.random() * 7000 + 3000);
//             }
//           });
//       })();
//     }
//   }
// }
//   const isMobile = window.innerWidth <= 768;
//   // const effectiveWidth = getEffectiveWidth();
//   const starCount = isMobile ? 80 : 200;

//   // generateStars('.container', starCount, 0, effectiveWidth * (isMobile ? 1 : 2));

//   const panels = document.querySelectorAll('.container .panel');
//   if (panels.length >= 2) {
//     const secondPanelLeft = panels[1].offsetLeft;
//     let remainingWidth = 0;
//     for (let i = 1; i < panels.length; i++) {
//       remainingWidth += panels[i].offsetWidth;
//     }
//     const secondStarCount = isMobile ? 50 : 230;
//     // generateStars('.container', secondStarCount, secondPanelLeft, Math.min(remainingWidth, effectiveWidth * panels.length));
//   } else {
//     const containerWidth = document.querySelector('.container').scrollWidth;
//     generateStars('.container', starCount, 0, Math.min(containerWidth, effectiveWidth * (isMobile ? 1 : 2)));
//   }

//   let scrollAnim = null;

// function setupHorizontalScroll() {
//   const isMobile = window.innerWidth <= 768;
//   // const effectiveWidth = getEffectiveWidth();

//   ScrollTrigger.getAll().forEach(trigger => trigger.kill());
//   document.querySelectorAll('.pin-spacer').forEach(el => el.remove());

//   if (!isMobile) {
//     const containerPanels = document.querySelectorAll('.container > .panel').length;
//     // const containerScrollWidth = Math.max(effectiveWidth * (containerPanels - 1), 1);

//     gsap.to(".container", {
//       xPercent: -100 * (containerPanels - 1),
//       ease: "none",
//       scrollTrigger: {
//         id: 'horizontalScroll',
//         trigger: ".container",
//         start: "top top",
//         end: `+=${containerScrollWidth * 0.5}`,
//         scrub: 3,
//         pin: true,
//         pinSpacing: false,
//         anticipatePin: 1,
//         markers: false
//       }
//     });
//   } else {
//     // 📌 モバイル時は transform 削除・レイアウトリセット
//     gsap.set(".container", { clearProps: "all" });

//     // ScrollTriggerの再描画
//     // ScrollTrigger.refresh(true);
//   }
// }
//   setupHorizontalScroll();

//   // 🌠 流れ星
//   function createShootingStar() {
//     const star = document.createElement('div');
//     star.classList.add('shooting-star');

//     // const maxX = isMobile ? effectiveWidth : effectiveWidth * 5;
//     // const x = Math.random() * maxX;
//     const y = Math.random() * (window.innerHeight * 0.5);
//     const width = Math.random() * 80 + 50;
//     const height = Math.random() * 2 + 1;
//     const angle = -35 - Math.random() * 15;
//     const duration = Math.random() * 1.5 + 0.9;
//     const delay = Math.random() * 0.8;
//     const colors = ['#ffffff', '#c3e7f7ff'];
//     const color = colors[Math.floor(Math.random() * colors.length)];

//     Object.assign(star.style, {
//       // left: `${x}px`,
//       top: `${y}px`,
//       width: `${width}px`,
//       height: `${height}px`,
//       background: `linear-gradient(120deg, ${color}, rgba(255,255,255,0))`,
//       transform: `rotate(${angle}deg)`,
//       animationDuration: `${duration}s`,
//       animationDelay: `${delay}s`,
//     });

//     document.getElementById('night-sky').appendChild(star);
//     setTimeout(() => star.remove(), (delay + duration) * 1000);
//   }

//   setInterval(() => {
//     const count = Math.random() < 0.3 ? 3 : 1;
//     for (let i = 0; i < count; i++) createShootingStar();
//   }, 1500);

//   window.addEventListener('scroll', () => {
//     if (Math.random() < 0.05) {
//       createShootingStar();
//     }
//   });

//   // 🌕 月切り替え
//   const moons = document.querySelectorAll('.moon');
//   let current = 0;
//   function showNextMoon() {
//     moons[current].classList.remove('active');
//     current = (current + 1) % moons.length;
//     moons[current].classList.add('active');
//   }
//   moons[current].classList.add('active');
//   setInterval(showNextMoon, 4500);

//   // ⭐ 背景に twinkle-star を配置
//   const nightSky = document.getElementById('night-sky');
//   const starsCount = 100;
//   for (let i = 0; i < starsCount; i++) {
//     const star = document.createElement('div');
//     star.classList.add('twinkle-star');
//     const size = Math.random() * 2 + 1;
//     star.style.width = size + 'px';
//     star.style.height = size + 'px';
//     star.style.top = Math.random() * window.innerHeight + 'px';
//     star.style.left = Math.random() * window.innerWidth + 'px';
//     star.style.animationDuration = (Math.random() * 3 + 2) + 's';
//     nightSky.appendChild(star);
//   }

//   // ☄️ メテオアニメーション
//   function createMeteor() {
//     const meteor = document.createElement('div');
//     meteor.classList.add('meteor');
//     meteor.style.top = Math.random() * window.innerHeight * 0.5 + 'px';
//     meteor.style.left = Math.random
//     meteor.style.left = Math.random() * window.innerWidth + 'px';
//     nightSky.appendChild(meteor);

//     let posX = parseFloat(meteor.style.left);
//     let posY = parseFloat(meteor.style.top);
//     const speed = 10 + Math.random() * 10;

//     function animateMeteor() {
//       posX += speed;
//       posY += speed;

//       meteor.style.left = posX + 'px';
//       meteor.style.top = posY + 'px';

//       if (posX > window.innerWidth || posY > window.innerHeight) {
//         meteor.remove();
//         return;
//       }
//       requestAnimationFrame(animateMeteor);
//     }

//     animateMeteor();
//   }

//   // 🌟 ロゴに沿って動く星 + 軌跡
//   const mainStar = document.createElement('div');
//   mainStar.classList.add('shoot-star');
//   document.querySelector('.logo-container').appendChild(mainStar);

//   gsap.to(mainStar, {
//     duration: 6,
//     repeat: -1,
//     ease: 'none',
//     motionPath: {
//       path: '#logo-path',
//       align: '#logo-path',
//       alignOrigin: [0.5, 0.5],
//       autoRotate: false
//     },
//     onUpdate: function () {
//       const clone = mainStar.cloneNode(true);
//       clone.classList.remove('shoot-star');
//       clone.classList.add('trail');

//       Object.assign(clone.style, {
//         left: mainStar.style.left,
//         top: mainStar.style.top,
//         opacity: 0.6,
//         transform: mainStar.style.transform
//       });

//       document.querySelector('.logo-container').appendChild(clone);

//       gsap.to(clone, {
//         opacity: 0,
//         scale: 0.5,
//         duration: 0.8,
//         ease: 'power2.out',
//         onComplete: () => clone.remove()
//       });
//     }
//   });

$(document).ready(function () {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, MotionPathPlugin);

  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  document.querySelectorAll('.pin-spacer').forEach(el => el.remove());

  setupHorizontalScroll();
  setupStars(); // ← 星の配置

  setupMoonCycle();
  setupTwinkleStars();
  setupShootingStars();
  setupMeteorAnimation();
  setupLogoTrail();
});

// ----------------------------------------
// ⭐ 星を生成して配置
// ----------------------------------------
function setupStars() {
  const isMobile = window.innerWidth <= 768;
  const container = document.querySelector('.container');
  const containerWidth = container.scrollWidth;
  const starCount = isMobile ? 80 : 250;

  // 既存の星を削除（resizeなどに備えて）
  $('.star, .star-glow').remove();

  // 星を画面（または横スクロール幅）に合わせて生成
  generateStars('.container', starCount, 0, containerWidth, 0, window.innerHeight);
}

function generateStars(containerSelector, count, xStart = 0, xWidth, yStart = 0, yHeight = window.innerHeight) {
  const container = $(containerSelector);
  for (let i = 0; i < count; i++) {
    const x = xStart + Math.random() * xWidth;
    const y = yStart + Math.random() * yHeight;
    const size = Math.random() * 6 + 2;
    const colors = ['#ffffff', '#eeff00'];
    const color = colors[Math.floor(Math.random() * colors.length)];
    const blurAmount = size > 6 ? '1.5px' : '0.7px';

    const $glow = $('<div class="star-glow"></div>').css({
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: color,
      filter: 'blur(5px)',
      opacity: 0.4,
      position: 'absolute',
      borderRadius: '50%',
      zIndex: 0
    });

    const $star = $('<div class="star"></div>').css({
      left: `${x}px`,
      top: `${y}px`,
      width: `${size}px`,
      height: `${size}px`,
      background: color,
      filter: `blur(${blurAmount})`,
      position: 'absolute',
      borderRadius: '50%',
      zIndex: 1
    });

    container.append($glow).append($star);

    // アニメーション：点滅
    gsap.to($star, {
      opacity: Math.random() * 0.4 + 0.6,
      duration: Math.random() * 2 + 1,
      repeat: -1,
      yoyo: true,
      ease: "sine.inOut",
      delay: Math.random() * 2
    });

    // 一部にランダムなtwinkle効果
    if (Math.random() < 0.5) {
      (function animateTwinkle() {
        gsap.fromTo($star,
          { opacity: 1 },
          {
            opacity: 0.9,
            duration: 0.2,
            yoyo: true,
            repeat: 1,
            ease: "power2.inOut",
            onComplete: () => {
              setTimeout(animateTwinkle, Math.random() * 7000 + 3000);
            }
          });
      })();
    }
  }
}

// ----------------------------------------
// 🌠 横スクロールアニメーション
// ----------------------------------------
function setupHorizontalScroll() {
  const isMobile = window.innerWidth <= 768;
  const container = document.querySelector('.container');
  const panelCount = container.querySelectorAll('.panel').length;

  ScrollTrigger.getAll().forEach(trigger => trigger.kill());
  document.querySelectorAll('.pin-spacer').forEach(el => el.remove());

  if (!isMobile && panelCount > 1) {
    const containerScrollWidth = container.scrollWidth;

    gsap.to(".container", {
      xPercent: -100 * (panelCount - 1),
      ease: "none",
      scrollTrigger: {
        trigger: ".container",
        start: "top top",
        end: `+=${containerScrollWidth * 0.5}`,
        scrub: 3,
        pin: true,
        pinSpacing: false,
        anticipatePin: 1,
        markers: false
      }
    });
  } else {
    gsap.set(".container", { clearProps: "all" });
  }
}

// ----------------------------------------
// 🌕 月の切り替え
// ----------------------------------------
function setupMoonCycle() {
  const moons = document.querySelectorAll('.moon');
  let current = 0;

  if (moons.length === 0) return;

  moons[current].classList.add('active');

  setInterval(() => {
    moons[current].classList.remove('active');
    current = (current + 1) % moons.length;
    moons[current].classList.add('active');
  }, 4500);
}

// ----------------------------------------
// ⭐ 背景に Twinkle Star 配置
// ----------------------------------------
function setupTwinkleStars() {
  const nightSky = document.getElementById('night-sky');
  const starsCount = 100;

  for (let i = 0; i < starsCount; i++) {
    const star = document.createElement('div');
    star.classList.add('twinkle-star');
    const size = Math.random() * 2 + 1;
    star.style.width = `${size}px`;
    star.style.height = `${size}px`;
    star.style.top = `${Math.random() * window.innerHeight}px`;
    star.style.left = `${Math.random() * window.innerWidth}px`;
    star.style.animationDuration = `${Math.random() * 3 + 2}s`;
    nightSky.appendChild(star);
  }
}
// ----------------------------------------
// 🌠 流れ星
// ----------------------------------------
function setupShootingStars() {
  function createShootingStar() {
    const star = document.createElement('div');
    star.classList.add('shooting-star');

    const width = Math.random() * 80 + 50;
    const height = Math.random() * 2 + 1;
    const duration = Math.random() * 1.5 + 1;
    const delay = Math.random() * 1;
    const color = ['#ffffff', '#c3e7f7ff'][Math.floor(Math.random() * 2)];

    // 左上 → 右下に向かって流す（top: -100 から開始）
    const startX = Math.random() * window.innerWidth;
    const startY = -100;
    const distance = window.innerWidth + 200; // 横に十分流れる距離

    Object.assign(star.style, {
      position: 'absolute',
      left: `${startX}px`,
      top: `${startY}px`,
      width: `${width}px`,
      height: `${height}px`,
      background: `linear-gradient(120deg, ${color}, rgba(255,255,255,0))`,
      transform: `rotate(45deg)`,
      opacity: 0.8,
      pointerEvents: 'none',
      zIndex: 5,
      borderRadius: '2px'
    });

    document.getElementById('night-sky').appendChild(star);

    // x, y ともに同じだけ進めて、右下に向かって移動
    gsap.to(star, {
      x: distance,
      y: distance,
      duration,
      delay,
      ease: 'power1.out',
      onComplete: () => star.remove()
    });
  }

  // 定期的に出現
  setInterval(() => {
    const count = Math.random() < 0.3 ? 2 : 1;
    for (let i = 0; i < count; i++) createShootingStar();
  }, 2000);
}
// ----------------------------------------
// ☄️ メテオアニメーション
// ----------------------------------------
function setupMeteorAnimation() {
  function createMeteor() {
    const meteor = document.createElement('div');
    meteor.classList.add('meteor');
    meteor.style.top = Math.random() * window.innerHeight * 0.5 + 'px';
    meteor.style.left = Math.random() * window.innerWidth + 'px';
    document.getElementById('night-sky').appendChild(meteor);

    let posX = parseFloat(meteor.style.left);
    let posY = parseFloat(meteor.style.top);
    const speed = 10 + Math.random() * 10;

    function animateMeteor() {
      posX += speed;
      posY += speed;

      meteor.style.left = posX + 'px';
      meteor.style.top = posY + 'px';

      if (posX > window.innerWidth || posY > window.innerHeight) {
        meteor.remove();
        return;
      }
      requestAnimationFrame(animateMeteor);
    }

    animateMeteor();
  }

  setInterval(createMeteor, 8000);
}

// ----------------------------------------
// 🌟 ロゴに沿って動く星 + 軌跡
// ----------------------------------------
function setupLogoTrail() {
  const mainStar = document.createElement('div');
  mainStar.classList.add('shoot-star');
  document.querySelector('.logo-container').appendChild(mainStar);

  gsap.to(mainStar, {
    duration: 6,
    repeat: -1,
    ease: 'none',
    motionPath: {
      path: '#logo-path',
      align: '#logo-path',
      alignOrigin: [0.5, 0.5],
      autoRotate: false
    },
    onUpdate: function () {
      const clone = mainStar.cloneNode(true);
      clone.classList.remove('shoot-star');
      clone.classList.add('trail');

      Object.assign(clone.style, {
        left: mainStar.style.left,
        top: mainStar.style.top,
        opacity: 0.6,
        transform: mainStar.style.transform
      });

      document.querySelector('.logo-container').appendChild(clone);

      gsap.to(clone, {
        opacity: 0,
        scale: 0.5,
        duration: 0.8,
        ease: 'power2.out',
        onComplete: () => clone.remove()
      });
    }
  });
}
