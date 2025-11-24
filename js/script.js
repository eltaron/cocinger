document.addEventListener("DOMContentLoaded", function () {
  // 1. تقنية Intersection Observer (لتشغيل الفيديوهات فقط عند رؤيتها)
  let videoObserver = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          // الفيديو دخل الشاشة
          let video = entry.target;
          // نبدأ تحميل الفيديو وتشغيله
          video.preload = "metadata";
          video.play().catch((error) => {
            // التعامل مع المتصفحات التي تمنع التشغيل التلقائي
            console.log(
              "Autoplay prevented (Low power mode or browser policy)"
            );
          });
        } else {
          // الفيديو خرج من الشاشة
          let video = entry.target;
          video.pause(); // نوقف الفيديو عشان نوفر موارد
        }
      });
    },
    {
      rootMargin: "0px",
      threshold: 0.5, // الفيديو يشتغل لما 50% منه يبان
    }
  );

  // تطبيق المراقبة على فيديوهات المشاريع (عشان الـ Background Video يشتغل لما نقف عليه)
  // ولكن بالنسبة للسلايدرز يفضل تفعيل التالي:

  // تحسين خاص للـ Swipers (لأنها الأثقل)
  function optimizeSwiperVideos(swiperInstance) {
    swiperInstance.on("slideChangeTransitionEnd", function () {
      // وقف كل الفيديوهات
      document.querySelectorAll("video").forEach((v) => v.pause());

      // شغل فيديو الشريحة النشطة فقط
      let activeSlide = swiperInstance.slides[swiperInstance.activeIndex];
      let activeVideo = activeSlide.querySelector("video");
      if (activeVideo) {
        activeVideo.currentTime = 0; // ارجع للأول (اختياري)
        activeVideo.play();
      }
    });
  }

  // لو بتستخدم Swiper للمشاريع أو الشهادات، طبق ال optimization عليهم لو حابب
  // ولكن ال Observer اللي فوق كافي جداً لجعل السكرول طيارة

  // حدد كل الفيديوهات وراقبها
  let lazyVideos = document.querySelectorAll(
    "video.card-video-bg, video.video-player"
  );
  lazyVideos.forEach((video) => {
    videoObserver.observe(video);
  });
});
var swiper = new Swiper(".myPerfectSwiper", {
  effect: "coverflow",
  grabCursor: true,

  // الاعدادات الجوهرية للسنتر //
  centeredSlides: true, // ضروري
  slidesPerView: "auto", // ضروري جداً مع ال CSS width
  initialSlide: 3,
  loop: true,
  // ========================= //

  coverflowEffect: {
    rotate: 0 /* نمنع الدوران */,
    stretch: 50 /* نبعدهم عن بعض قليلاً ليظهروا كصفوف */,
    depth: 250 /* العمق للخلف */,
    modifier: 1,
    slideShadows: false,
  },

  navigation: {
    nextEl: ".next-btn",
    prevEl: ".prev-btn",
  },

  // ايقاف الفيديو عند الحركة
  on: {
    slideChange: function () {
      document.querySelectorAll("video").forEach((vid) => vid.pause());
    },
  },
});

// 1. Initialize Swiper
var swiperProjects = new Swiper(".projectsSwiper", {
  slidesPerView: "auto",
  spaceBetween: 25 /* مسافة بين الكروت */,
  grabCursor: true,
  loop: true /* يجعل الشريط لانهائي */,
  navigation: {
    nextEl: ".proj-next-btn",
    prevEl: ".proj-prev-btn",
  },
});

// 2. Open Video Modal Function
function openProjectModal(videoSrc, title, category) {
  // Get Elements
  const modalElement = document.getElementById("projectVideoModal");
  const videoPlayer = document.getElementById("modalVideoPlayer");
  const titleEl = document.getElementById("modalProjectTitle");
  const catEl = document.getElementById("modalProjectCategory");

  // Set Content
  videoPlayer.src = videoSrc;
  titleEl.textContent = title || "Student Project";
  catEl.textContent = category || "Codinger Showcase";

  // Initialize Bootstrap Modal
  var myModal = new bootstrap.Modal(modalElement);
  myModal.show();

  // Auto Play
  videoPlayer.play();
}

// 3. Stop Video When Modal Closes
const myModalEl = document.getElementById("projectVideoModal");
myModalEl.addEventListener("hidden.bs.modal", function () {
  const videoPlayer = document.getElementById("modalVideoPlayer");
  videoPlayer.pause();
  videoPlayer.currentTime = 0; // Reset video
  videoPlayer.src = ""; // Clean up
});

// (Optional) Hover effect to play video preview in cards
document.querySelectorAll(".project-card").forEach((card) => {
  const vid = card.querySelector("video");
  card.addEventListener("mouseenter", () => vid.play());
  card.addEventListener("mouseleave", () => {
    vid.pause();
    vid.currentTime = 0;
  });
});
