const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  { threshold: 0.16 }
);

document
  .querySelectorAll(".feature-project, .gallery-grid article, .timeline article")
  .forEach((item) => observer.observe(item));

const galleries = {
  anniversary: {
    title: "友金所 9 周年整合营销视觉",
    images: [
      {
        src: "assets/images/project01-01.webp",
        alt: "友金所 9 周年整合营销视觉现场展示",
        caption: "周年整合营销视觉现场展示。",
      },
      {
        src: "assets/images/project01-02.webp",
        alt: "友金所 9 周年整合营销视觉延展主图",
        caption: "周年整合营销视觉延展主图。",
      },
      {
        src: "assets/images/project01-03.webp",
        alt: "友金所 9 周年整合营销视觉标志延展",
        caption: "周年标志延展与视觉细节。",
      },
    ],
  },
  summit: {
    title: "峰会 KV 设计",
    images: [
      {
        src: "assets/images/project02-01.webp",
        alt: "峰会 KV 主视觉展示",
        caption: "千人峰会 KV 主视觉展示。",
      },
      {
        src: "assets/images/project02-02.webp",
        alt: "峰会现场摄影展示",
        caption: "峰会现场视觉落地。",
      },
    ],
  },
  web: {
    title: "官网 / 产品页",
    images: [
      {
        src: "assets/images/project03-01.webp",
        alt: "官网与产品页视觉展示 01",
        caption: "官网与产品页视觉展示。",
      },
      {
        src: "assets/images/project03-02.webp",
        alt: "官网与产品页视觉展示 02",
        caption: "产品页模块与信息层级设计。",
      },
      {
        src: "assets/images/project03-03.webp",
        alt: "官网与产品页视觉展示 03",
        caption: "产品视觉延展与页面规范。",
      },
      {
        src: "assets/images/project03-04.webp",
        alt: "官网与产品页视觉展示 04",
        caption: "移动端页面与活动入口展示。",
      },
    ],
  },
  campaign: {
    title: "营销活动 / Banner",
    images: [
      {
        src: "assets/images/project04-01.webp",
        alt: "营销活动页视觉展示",
        caption: "营销专题活动页视觉设计。",
      },
      {
        src: "assets/images/project04-02.webp",
        alt: "营销 Banner 视觉展示 01",
        caption: "营销 Banner 视觉延展。",
      },
      {
        src: "assets/images/project04-03.webp",
        alt: "营销 Banner 视觉展示 02",
        caption: "活动传播 Banner 与视觉延展。",
      },
    ],
  },
  logos: {
    title: "标志案例 / 企业物料",
    images: [
      {
        src: "assets/images/project05-01.webp",
        alt: "标志案例展示",
        caption: "品牌标志案例展示。",
      },
      {
        src: "assets/images/project05-02.webp",
        alt: "公司杂志视觉展示 01",
        caption: "公司杂志与品牌资料设计。",
      },
      {
        src: "assets/images/project05-03.webp",
        alt: "公司杂志视觉展示 02",
        caption: "企业内容物料版式延展。",
      },
      {
        src: "assets/images/project05-04.webp",
        alt: "公司 DM 视觉展示",
        caption: "公司 DM 与线下传播物料。",
      },
    ],
  },
  poster: {
    title: "主题海报 / VI 视觉提升",
    images: [
      {
        src: "assets/images/project06-01.webp",
        alt: "VI 视觉提升展示",
        caption: "VI 视觉提升与品牌规范展示。",
      },
      {
        src: "assets/images/project06-02.webp",
        alt: "主题海报视觉展示",
        caption: "主题海报与产品传播视觉。",
      },
    ],
  },
};

const lightbox = document.querySelector("[data-lightbox]");
const lightboxImage = document.querySelector("[data-lightbox-image]");
const lightboxTitle = document.querySelector("[data-lightbox-title]");
const lightboxCaption = document.querySelector("[data-lightbox-caption]");
const lightboxCount = document.querySelector("[data-lightbox-count]");
const lightboxDots = document.querySelector("[data-lightbox-dots]");
const closeButton = document.querySelector("[data-lightbox-close]");
const prevButton = document.querySelector("[data-lightbox-prev]");
const nextButton = document.querySelector("[data-lightbox-next]");

let activeGallery = null;
let activeIndex = 0;
let lastFocused = null;
let touchStartX = 0;

function renderLightbox() {
  if (!activeGallery) return;

  const item = activeGallery.images[activeIndex];
  lightboxImage.src = item.src;
  lightboxImage.alt = item.alt;
  lightboxTitle.textContent = activeGallery.title;
  lightboxCaption.textContent = item.caption;
  lightboxCount.textContent = `${String(activeIndex + 1).padStart(2, "0")} / ${String(
    activeGallery.images.length
  ).padStart(2, "0")}`;

  lightboxDots.innerHTML = "";
  activeGallery.images.forEach((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = index === activeIndex ? "is-active" : "";
    dot.setAttribute("aria-label", `查看第 ${index + 1} 张图片`);
    dot.addEventListener("click", () => {
      activeIndex = index;
      renderLightbox();
    });
    lightboxDots.appendChild(dot);
  });
}

function openLightbox(name) {
  activeGallery = galleries[name];
  if (!activeGallery) return;

  activeIndex = 0;
  lastFocused = document.activeElement;
  renderLightbox();
  lightbox.classList.add("is-open");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
  closeButton.focus();
}

function closeLightbox() {
  lightbox.classList.remove("is-open");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
  if (lastFocused) lastFocused.focus();
}

function moveLightbox(direction) {
  if (!activeGallery) return;

  activeIndex =
    (activeIndex + direction + activeGallery.images.length) % activeGallery.images.length;
  renderLightbox();
}

document.querySelectorAll("[data-gallery]").forEach((trigger) => {
  trigger.addEventListener("click", () => openLightbox(trigger.dataset.gallery));
});

closeButton.addEventListener("click", closeLightbox);
prevButton.addEventListener("click", () => moveLightbox(-1));
nextButton.addEventListener("click", () => moveLightbox(1));

lightbox.addEventListener("click", (event) => {
  if (event.target === lightbox) closeLightbox();
});

lightbox.addEventListener("touchstart", (event) => {
  touchStartX = event.changedTouches[0].clientX;
});

lightbox.addEventListener("touchend", (event) => {
  const deltaX = event.changedTouches[0].clientX - touchStartX;
  if (Math.abs(deltaX) > 48) moveLightbox(deltaX > 0 ? -1 : 1);
});

document.addEventListener("keydown", (event) => {
  if (!lightbox.classList.contains("is-open")) return;

  if (event.key === "Escape") closeLightbox();
  if (event.key === "ArrowLeft") moveLightbox(-1);
  if (event.key === "ArrowRight") moveLightbox(1);
});
