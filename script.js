document.addEventListener("DOMContentLoaded", () => {
  lucide.createIcons();

  const mainImg = document.getElementById("heroImg");
  const thumbnails = document.querySelectorAll(".thumb");
  const prevBtn = document.querySelector(".main-image .prev");
  const nextBtn = document.querySelector(".main-image .next");
  let currentIndex = 0;

  const updateGallery = (index) => {
    thumbnails.forEach((t) => t.classList.remove("active"));
    thumbnails[index].classList.add("active");
    mainImg.src = thumbnails[index].dataset.full;
    currentIndex = index;
  };

  thumbnails.forEach((thumb, index) => {
    thumb.addEventListener("click", () => updateGallery(index));
  });

  prevBtn?.addEventListener("click", () => {
    let index = currentIndex === 0 ? thumbnails.length - 1 : currentIndex - 1;
    updateGallery(index);
  });

  nextBtn?.addEventListener("click", () => {
    let index = (currentIndex + 1) % thumbnails.length;
    updateGallery(index);
  });

  // 2. FAQ Accordion
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const question = item.querySelector(".faq-question");
    question.addEventListener("click", () => {
      const isActive = item.classList.contains("active");

      // Close all others
      faqItems.forEach((i) => i.classList.remove("active"));

      if (!isActive) {
        item.classList.add("active");
      }
    });
  });

  // 3. Manufacturing Process Tabs
  const processTabs = document.querySelectorAll(".process-tab");
  const stepCounter = document.getElementById("stepNumber");
  const stepLabel = document.getElementById("stepLabel");
  const processKeyOrder = [
    "raw-material",
    "extrusion",
    "cooling",
    "sizing",
    "quality",
    "marking",
    "cutting",
    "packaging",
  ];

  const tabData = {
    "raw-material": {
      title: "High-Grade Raw Material Selection",
      desc: "We source only the finest PE100 grade HDPE granules to ensure maximum strength and durability of our piping systems.",
      img: "assists/man.png",
    },
    extrusion: {
      title: "Precision Extrusion Process",
      desc: "The molten material is forced through a die to create the pipe shape, with controlled temperature and pressure for wall thickness consistency.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    },
    cooling: {
      title: "Controlled Cooling System",
      desc: "Vacuum tanks and spray cooling ensure the pipe maintains its shape and dimensions while cooling gradually to prevent stress.",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    },
    sizing: {
      title: "Dimensional Sizing & Calibration",
      desc: "Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.",
      img: "https://images.unsplash.com/photo-1606340671662-27ee685dd111?auto=format&fit=crop&q=80&w=800",
    },
    quality: {
      title: "Multi-Stage Quality Control",
      desc: "Continuous ultrasonic testing and manual inspections verify wall thickness, diameter, and surface finish throughout production.",
      img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&q=80&w=800",
    },
    marking: {
      title: "Permanent Product Identification",
      desc: "Automated inkjet marking systems print essential product data, standards compliance, and batch numbers for full traceability.",
      img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800",
    },
    cutting: {
      title: "Precision Planetary Cutting",
      desc: "Dust-free planetary saws cut pipes to exact lengths with clean, chamfered edges ready for jointing.",
      img: "https://images.unsplash.com/photo-1598302936625-6075fbd98dd7?auto=format&fit=crop&q=80&w=800",
    },
    packaging: {
      title: "Automated Coiling & Packaging",
      desc: "Finished pipes are automatically coiled or bundled and secured for safe transport and easy handling on-site.",
      img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=800",
    },
  };

  const updateProcessStep = (key) => {
    const step = processKeyOrder.indexOf(key);
    if (step >= 0) {
      stepCounter.innerText = String(step + 1);
      stepLabel.innerText = tabData[key]?.title || "Raw Material";
      processTabs.forEach((t) => t.classList.remove("active"));
      const activeTab = document.querySelector(
        `.process-tab[data-tab="${key}"]`,
      );
      activeTab?.classList.add("active");
    }
  };

  const renderProcessContent = (key) => {
    const data = tabData[key] || tabData["raw-material"];
    const content = document.getElementById("tabContent");
    if (content) {
      content.innerHTML = `
                <div class="process-inner">
                    <div class="process-info">
                        <h3>${data.title}</h3>
                        <p>${data.desc}</p>
                        <ul class="process-list">
                            <li><span class="feature-check"></span> Quality Assurance</li>
                            <li><span class="feature-check"></span> Standard Compliance</li>
                        </ul>
                    </div>
                    <div class="process-visual">
                        <img src="${data.img}" alt="${data.title}">
                    </div>
                </div>
            `;
      lucide.createIcons(); // Re-initialize icons for new content
    }
  };

  processTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const key = tab.getAttribute("data-tab");
      if (!key) return;
      updateProcessStep(key);
      renderProcessContent(key);
    });
  });

  // Initialize to default first tab
  updateProcessStep("raw-material");
  renderProcessContent("raw-material");

  // 4. Smooth Scrolling for Nav Links
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
        });
      }
    });
  });

  // 5. Industry Carousel Nav
  const industryGrid = document.querySelector(".carousel-full-width");
  const indPrev = document.querySelector(".carousel-nav .nav-btn:first-child");
  const indNext = document.querySelector(".carousel-nav .nav-btn:last-child");

  indNext?.addEventListener("click", () => {
    industryGrid.scrollBy({ left: 444, behavior: "smooth" });
  });

  indPrev?.addEventListener("click", () => {
    industryGrid.scrollBy({ left: -444, behavior: "smooth" });
  });

  // 6. Testimonials Carousel (Native slide with default to second)
  const testCarousel = document.getElementById("testimonialCarousel");

  // Default to second value for both carousels (with tiny timeout for layout calc)
  setTimeout(() => {
    if (industryGrid) industryGrid.scrollLeft = 444;
    if (testCarousel) testCarousel.scrollLeft = 444;
  }, 100);

  // 7. Download Brochure Modal
  const downloadBtn = document.getElementById("downloadSpecsBtn");
  const downloadModal = document.getElementById("downloadModal");
  const closeModalBtn = document.getElementById("closeModalBtn");
  const modalForm = downloadModal?.querySelector(".modal-form");

  downloadBtn?.addEventListener("click", (e) => {
    e.preventDefault();
    downloadModal.classList.add("active");
    document.body.style.overflow = "hidden";
    // Re-init lucide icons for the close X icon inside modal
    lucide.createIcons();
  });

  closeModalBtn?.addEventListener("click", () => {
    downloadModal.classList.remove("active");
    document.body.style.overflow = "";
  });

  // Close on backdrop click
  downloadModal?.addEventListener("click", (e) => {
    if (e.target === downloadModal) {
      downloadModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  // Close on Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && downloadModal?.classList.contains("active")) {
      downloadModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  // Form submit handler
  modalForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    downloadModal.classList.remove("active");
    document.body.style.overflow = "";
    alert("Thank you! The catalogue will be emailed to you shortly.");
    modalForm.reset();
  });

  // 8. Request Callback Modal
  const callbackModal = document.getElementById("callbackModal");
  const closeCallbackBtn = document.getElementById("closeCallbackBtn");
  const callbackForm = document.getElementById("callbackForm");
  const quoteBtns = document.querySelectorAll(".requestQuoteBtn");

  quoteBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      callbackModal.classList.add("active");
      document.body.style.overflow = "hidden";
      lucide.createIcons();
    });
  });

  closeCallbackBtn?.addEventListener("click", () => {
    callbackModal.classList.remove("active");
    document.body.style.overflow = "";
  });

  callbackModal?.addEventListener("click", (e) => {
    if (e.target === callbackModal) {
      callbackModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && callbackModal?.classList.contains("active")) {
      callbackModal.classList.remove("active");
      document.body.style.overflow = "";
    }
  });

  callbackForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    callbackModal.classList.remove("active");
    document.body.style.overflow = "";
    alert("Thank you! We will call you back shortly.");
    callbackForm.reset();
  });
  // 9. Sticky Header Logic
  const navbar = document.querySelector(".navbar");
  const firstFold = document.querySelector(".hero");
  let lastScrollTop = 0;

  const updateThreshold = () => {
    return firstFold ? firstFold.offsetTop + (firstFold.offsetHeight / 2) : 300;
  };

  let scrollThreshold = updateThreshold();
  window.addEventListener("resize", () => {
    scrollThreshold = updateThreshold();
  });

  console.log("Sticky Header Logic Initialized. Threshold:", scrollThreshold);

  window.addEventListener("scroll", () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > scrollThreshold) {
      navbar.classList.add("sticky");

      if (scrollTop < lastScrollTop) {
        // Scrolling UP - Disappear based on requirement
        navbar.classList.remove("visible");
      } else {
        // Scrolling DOWN - Show when scrolling past threshold
        navbar.classList.add("visible");
      }
    } else {
      navbar.classList.remove("sticky");
      navbar.classList.remove("visible");
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
  }, { passive: true });

  // 10. Lens Zoom Logic (E-commerce Style)
  const container = document.getElementById("mainImageContainer");
  const lens = document.getElementById("zoomLens");
  const result = document.getElementById("zoomResult");
  const img = document.getElementById("heroImg");

  if (container && lens && result && img) {
    container.addEventListener("mousemove", (e) => {
      // 1. Hide on Nav Buttons
      if (e.target.closest('.gallery-nav')) {
        lens.style.visibility = "hidden";
        result.style.visibility = "hidden";
        return;
      }

      // 2. Show elements
      lens.style.visibility = "visible";
      result.style.visibility = "visible";

      // 2. Set background for result box (sync with current image)
      result.style.backgroundImage = `url('${img.src}')`;


      const rect = container.getBoundingClientRect();

      // 3. Calculate cursor position relative to image
      let x = e.clientX - rect.left;
      let y = e.clientY - rect.top;

      // 4. Calculate lens position (centered on cursor)
      // 4. Calculate lens position (centered on cursor)
      let lensX = x - (lens.offsetWidth / 2);
      let lensY = y - (lens.offsetHeight / 2);

      // 5. Clamp lens inside container boundaries
      if (lensX < 0) lensX = 0;
      if (lensX > rect.width - lens.offsetWidth) lensX = rect.width - lens.offsetWidth;
      if (lensY < 0) lensY = 0;
      if (lensY > rect.height - lens.offsetHeight) lensY = rect.height - lens.offsetHeight;

      // 6. Responsive Positioning Logic
      if (window.innerWidth <= 1080) {
        // Mobile/Tablet: Zoom result follows the lens (Loupe style)
        result.style.left = lensX + "px";
        result.style.top = lensY + "px";
      } else {
        // Desktop: Zoom result stays at the side (105%)
        result.style.left = "105%";
        result.style.top = lensY + "px";
      }

      lens.style.left = lensX + "px";
      lens.style.top = lensY + "px";

      // 7. Calculate background size and position for result box
      // How much the result box is bigger than the lens
      const cx = result.offsetWidth / lens.offsetWidth;
      const cy = result.offsetHeight / lens.offsetHeight;

      result.style.backgroundSize = (rect.width * cx) + "px " + (rect.height * cy) + "px";
      result.style.backgroundPosition = "-" + (lensX * cx) + "px -" + (lensY * cy) + "px";

      // 8. Mobile/Tablet: Constrain zoom result to stay inside container
      if (window.innerWidth <= 1080) {
        const resultWidth = result.offsetWidth;
        const resultHeight = result.offsetHeight;

        // Clamp result box to stay within the parent container
        let finalLeft = lensX;
        let finalTop = lensY;

        if (finalLeft + resultWidth > rect.width) {
          finalLeft = rect.width - resultWidth;
        }
        if (finalLeft < 0) {
          finalLeft = 0;
        }
        if (finalTop + resultHeight > rect.height) {
          finalTop = rect.height - resultHeight;
        }
        if (finalTop < 0) {
          finalTop = 0;
        }

        result.style.left = finalLeft + "px";
        result.style.top = finalTop + "px";
      }
    });

    container.addEventListener("mouseleave", () => {
      lens.style.visibility = "hidden";
      result.style.visibility = "hidden";
    });
  }
});
