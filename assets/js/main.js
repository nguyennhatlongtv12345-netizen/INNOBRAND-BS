(function () {
  var nav = document.getElementById("nav");
  var toggle = document.getElementById("navToggle");

  if (nav && toggle) {
    toggle.addEventListener("click", function () {
      var isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    });

    nav.querySelectorAll(".nav__mobile a").forEach(function (link) {
      link.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* Nav đổi nền/đổ bóng khi cuộn khỏi đầu trang */
  if (nav) {
    var onNavScroll = function () {
      nav.classList.toggle("is-scrolled", window.scrollY > 8);
    };
    onNavScroll();
    window.addEventListener("scroll", onNavScroll, { passive: true });
  }

  /* Stagger: với mỗi ".reveal-group" (hàng card/lưới ảnh/cột footer...),
     gán --reveal-delay tăng dần cho từng phần tử ".reveal" con theo đúng
     thứ tự trong DOM, để chúng xuất hiện lệch nhịp nhau khi cùng lọt vào
     khung nhìn. Số bước lệch nhịp được giới hạn (STAGGER_CAP) để các lưới
     nhiều phần tử (ví dụ 16 logo đối tác) không khiến phần tử cuối phải
     chờ quá lâu — từ mốc đó các phần tử còn lại xuất hiện cùng lúc. */
  var STAGGER_STEP_MS = 110;
  var STAGGER_CAP = 6;

  document.querySelectorAll(".reveal-group").forEach(function (group) {
    var items = group.querySelectorAll(".reveal");
    items.forEach(function (el, i) {
      var delay = Math.min(i, STAGGER_CAP) * STAGGER_STEP_MS;
      el.style.setProperty("--reveal-delay", delay + "ms");
    });
  });

  var revealEls = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -40px 0px" }
    );

    revealEls.forEach(function (el) {
      observer.observe(el);
    });
  } else {
    revealEls.forEach(function (el) {
      el.classList.add("is-visible");
    });
  }

  /* Scrollspy: bôi đậm link nav khớp với section đang xem */
  var navLinks = document.querySelectorAll(".nav__links a");
  var sections = [];
  navLinks.forEach(function (link) {
    var id = link.getAttribute("href");
    if (id && id.charAt(0) === "#") {
      var target = document.querySelector(id);
      if (target) sections.push({ link: link, target: target });
    }
  });

  if (sections.length && "IntersectionObserver" in window) {
    var spy = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          var match = sections.find(function (s) {
            return s.target === entry.target;
          });
          if (!match) return;
          if (entry.isIntersecting) {
            navLinks.forEach(function (l) {
              l.classList.remove("is-active");
            });
            match.link.classList.add("is-active");
          }
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach(function (s) {
      spy.observe(s.target);
    });
  }

  /* Đếm số tăng dần khi phần thống kê xuất hiện */
  var counters = document.querySelectorAll("[data-count-to]");
  if (counters.length) {
    var animateCount = function (el) {
      var target = parseInt(el.getAttribute("data-count-to"), 10) || 0;
      var suffix = el.getAttribute("data-count-suffix") || "";
      var duration = 900;
      var start = null;

      function step(timestamp) {
        if (start === null) start = timestamp;
        var progress = Math.min((timestamp - start) / duration, 1);
        var eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    };

    if ("IntersectionObserver" in window) {
      var countObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              animateCount(entry.target);
              countObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.4 }
      );
      counters.forEach(function (el) {
        countObserver.observe(el);
      });
    } else {
      counters.forEach(function (el) {
        el.textContent = el.getAttribute("data-count-to") + (el.getAttribute("data-count-suffix") || "");
      });
    }
  }

  /* Hero: khối gradient/logo di chuyển nhẹ theo con trỏ */
  var heroVisual = document.querySelector(".hero__visual");
  var heroGradient = document.querySelector(".hero__gradient");
  var heroLogo = document.querySelector(".hero__logo");
  var supportsHover = window.matchMedia("(hover: hover)").matches;

  if (heroVisual && heroGradient && heroLogo && supportsHover) {
    var rafId = null;
    heroVisual.addEventListener("mousemove", function (e) {
      var rect = heroVisual.getBoundingClientRect();
      var relX = (e.clientX - rect.left) / rect.width - 0.5;
      var relY = (e.clientY - rect.top) / rect.height - 0.5;

      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(function () {
        heroGradient.style.transform = "translate(" + relX * 26 + "px, " + relY * 26 + "px)";
        heroLogo.style.transform = "translate(" + relX * 12 + "px, " + relY * 12 + "px)";
      });
    });

    heroVisual.addEventListener("mouseleave", function () {
      if (rafId) cancelAnimationFrame(rafId);
      heroGradient.style.transform = "translate(0, 0)";
      heroLogo.style.transform = "translate(0, 0)";
    });
  }
})();
