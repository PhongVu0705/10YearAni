$(document).ready(function () {
  // Array of images and corresponding messages
  const memories = [
    {
      image: "img/1.jpg",
      message:
        "Khoảnh khắc đầu tiên của chúng ta - nơi mọi thứ bắt đầu. Cảm ơn em đã đến và thay đổi cuộc đời anh! 💕",
    },
    {
      image: "img/2.jpg",
      message:
        "Những ngày đầu yêu nhau, mọi thứ đều tươi mới và đầy hy vọng. Em là ánh sáng trong cuộc đời anh! ✨",
    },
    {
      image: "img/3.jpg",
      message:
        "Cùng nhau khám phá thế giới, mỗi chuyến đi đều trở thành kỷ niệm đẹp không thể nào quên! 🌍",
    },
    {
      image: "img/4.jpg",
      message:
        "Những khoảnh khắc bình yên bên nhau, đơn giản nhưng đầy ý nghĩa. Anh yêu em nhiều lắm! 🌸",
    },
    {
      image: "img/5.jpg",
      message:
        "Cùng nhau vượt qua khó khăn, chúng ta ngày càng mạnh mẽ hơn. Tình yêu chúng ta vượt mọi thử thách! 💪",
    },
    {
      image: "img/6.jpg",
      message:
        "Những buổi tối lãng mạn, chỉ có chúng ta và những ước mơ chung. Em là tất cả của anh! 🌙",
    },
    {
      image: "img/7.jpg",
      message:
        "Cười cùng nhau, khóc cùng nhau - đó là tình yêu thật sự. Cảm ơn em vì đã luôn ở bên anh! 😊",
    },
    {
      image: "img/8.jpg",
      message:
        "Mỗi ngày trôi qua, anh yêu em nhiều hơn. 10 năm qua như một giấc mơ đẹp không muốn tỉnh! 💝",
    },
    {
      image: "img/9.jpg",
      message:
        "Những kỷ niệm không thể quên, mỗi khoảnh khắc đều là báu vật trong tim anh. Yêu em mãi mãi! 💖",
    },
    {
      image: "img/10.jpg",
      message:
        "Cùng nhau xây dựng tương lai, mỗi ngày đều là một trang mới trong câu chuyện tình yêu của chúng ta! 🏠",
    },
    {
      image: "img/11.jpg",
      message:
        "Những ước mơ chung đang dần trở thành hiện thực. Cảm ơn em vì đã tin tưởng và đồng hành cùng anh! 🌟",
    },
    {
      image: "img/12.jpg",
      message:
        "Thời gian có thể trôi qua, nhưng tình yêu chúng ta ngày càng bền chặt. 10 năm chỉ là khởi đầu! ⏰",
    },
    {
      image: "img/13.JPG",
      message:
        "Những khoảnh khắc hạnh phúc nhất, khi chúng ta bên nhau. Anh biết rằng em là người duy nhất! 👫",
    },
    {
      image: "img/end.jpg",
      message:
        "10 năm rồi, và đây chỉ mới là khởi đầu của cuộc hành trình dài. Yêu em đến mãi mãi và hơn thế nữa! 💕🎉",
    },
  ];

  // Function to create memory card HTML
  function createMemoryCard(memory, index) {
    const isImageLeft = index % 2 === 0;

    return `
            <div class="row memory-row fade-in" data-index="${index}">
                <div class="col-md-6 ${
                  isImageLeft ? "order-md-1" : "order-md-2"
                }">
                    <img src="${memory.image}" 
                         alt="Kỷ niệm ${index + 1}" 
                         class="memory-image" 
                         data-bs-toggle="modal" 
                         data-bs-target="#imageModal"
                         data-image="${memory.image}">
                </div>
                <div class="col-md-6 ${
                  isImageLeft ? "order-md-2" : "order-md-1"
                } d-flex align-items-center">
                    <div class="memory-text">
                        <div class="memory-text-content">
                            <i class="fas fa-quote-left mb-3" style="font-size: 2.5rem; color: var(--deep-pink);"></i>
                            <p class="mb-3" style="font-weight: 500; color: #333;">${
                              memory.message
                            }</p>
                            <i class="fas fa-quote-right mt-3" style="font-size: 2.5rem; color: var(--deep-pink);"></i>
                        </div>
                    </div>
                </div>
            </div>
        `;
  }

  // Function to load images with error handling
  function loadImages() {
    const gallery = $("#memoryGallery");
    gallery.html(
      '<div class="loading"><i class="fas fa-heart fa-3x text-danger"></i><p class="mt-3">Đang tải những kỷ niệm đẹp...</p></div>'
    );

    let loadedImages = 0;
    const totalImages = memories.length;
    let galleryHTML = "";

    memories.forEach((memory, index) => {
      const img = new Image();
      img.onload = function () {
        loadedImages++;
        galleryHTML += createMemoryCard(memory, index);

        if (loadedImages === totalImages) {
          gallery.html(galleryHTML);

          // Add modal for image viewing
          const modalHTML = `
                        <div class="modal fade" id="imageModal" tabindex="-1" aria-hidden="true">
                            <div class="modal-dialog modal-lg modal-dialog-centered">
                                <div class="modal-content">
                                    <div class="modal-header">
                                        <h5 class="modal-title">Kỷ Niệm Đẹp</h5>
                                        <button type="button" class="btn-close" data-bs-dismiss="modal"></button>
                                    </div>
                                    <div class="modal-body">
                                        <img id="modalImage" class="modal-image" src="" alt="Memory">
                                    </div>
                                </div>
                            </div>
                        </div>
                    `;
          $("body").append(modalHTML);

          // Initialize animations and events
          initializeAnimations();
          initializeImageModal();
        }
      };

      img.onerror = function () {
        loadedImages++;
        console.warn(`Không thể tải ảnh: ${memory.image}`);

        // Create card with placeholder image
        galleryHTML += createMemoryCard(
          {
            image:
              "https://via.placeholder.com/400x300/ff6b6b/ffffff?text=Ảnh+không+tải+được",
            message: memory.message,
          },
          index
        );

        if (loadedImages === totalImages) {
          gallery.html(galleryHTML);
          initializeAnimations();
          initializeImageModal();
        }
      };

      img.src = memory.image;
    });
  }

  // Function to initialize scroll animations
  function initializeAnimations() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      {
        threshold: 0.1,
        rootMargin: "0px 0px -50px 0px",
      }
    );

    $(".fade-in").each(function () {
      observer.observe(this);
    });
  }

  // Function to initialize image modal
  function initializeImageModal() {
    $(".memory-image").click(function () {
      const imageSrc = $(this).data("image");
      $("#modalImage").attr("src", imageSrc);
    });
  }

  // Add some interactive effects
  $(document).on("mouseenter", ".memory-card", function () {
    $(this).find(".fas.fa-heart").addClass("text-danger");
  });

  $(document).on("mouseleave", ".memory-card", function () {
    $(this).find(".fas.fa-heart").removeClass("text-danger");
  });

  // Add floating hearts effect
  function createFloatingHeart() {
    const hearts = ["💕", "💖", "💗", "💝", "🌸", "🌺", "✨", "💫"];
    const randomHeart = hearts[Math.floor(Math.random() * hearts.length)];
    const heart = $(`<div class="floating-heart">${randomHeart}</div>`);

    heart.css({
      position: "fixed",
      left: Math.random() * window.innerWidth + "px",
      top: window.innerHeight + "px",
      fontSize: Math.random() * 15 + 15 + "px",
      color: "#ff69b4",
      pointerEvents: "none",
      zIndex: 1000,
      opacity: 0.8,
      textShadow: "0 0 10px rgba(255, 105, 180, 0.5)",
    });

    $("body").append(heart);

    heart.animate(
      {
        top: -100,
        left: "+=" + (Math.random() - 0.5) * 200,
        opacity: 0,
      },
      4000 + Math.random() * 3000,
      "linear",
      function () {
        heart.remove();
      }
    );
  }

  // Create floating particles effect
  function createFloatingParticle() {
    const particle = $('<div class="floating-particle">✨</div>');

    particle.css({
      position: "fixed",
      left: Math.random() * window.innerWidth + "px",
      top: window.innerHeight + 50 + "px",
      fontSize: Math.random() * 10 + 8 + "px",
      color: "rgba(255, 192, 230, 0.8)",
      pointerEvents: "none",
      zIndex: 1,
      opacity: 0.6,
    });

    $("body").append(particle);

    particle.animate(
      {
        top: -50,
        left: "+=" + (Math.random() - 0.5) * 100,
        opacity: 0,
      },
      6000 + Math.random() * 4000,
      "linear",
      function () {
        particle.remove();
      }
    );
  }

  // Create floating hearts and particles periodically
  setInterval(createFloatingHeart, 2500);
  setInterval(createFloatingParticle, 1500);

  // Initialize the gallery
  loadImages();

  // Add click event for header hearts
  $(".fas.fa-heart").click(function () {
    for (let i = 0; i < 8; i++) {
      setTimeout(() => createFloatingHeart(), i * 100);
    }
    for (let i = 0; i < 5; i++) {
      setTimeout(() => createFloatingParticle(), i * 150);
    }
  });

  // Add parallax effect on scroll
  $(window).scroll(function () {
    const scrollTop = $(window).scrollTop();
    const rate = scrollTop * -0.5;
    $("body").css("background-position", `50% ${rate}px`);
  });

  // Add hover effect for memory cards
  $(document).on("mouseenter", ".memory-card", function () {
    $(this).find(".memory-image").css("transform", "scale(1.02)");
    // Create small hearts on hover
    for (let i = 0; i < 3; i++) {
      setTimeout(() => {
        const miniHeart = $('<div class="mini-heart">💖</div>');
        const cardOffset = $(this).offset();
        miniHeart.css({
          position: "absolute",
          left: cardOffset.left + Math.random() * $(this).width(),
          top: cardOffset.top + Math.random() * $(this).height(),
          fontSize: "12px",
          color: "#ff69b4",
          pointerEvents: "none",
          zIndex: 1001,
          opacity: 1,
        });
        $("body").append(miniHeart);

        miniHeart.animate(
          {
            top: cardOffset.top - 50,
            opacity: 0,
          },
          1500,
          function () {
            miniHeart.remove();
          }
        );
      }, i * 200);
    }
  });

  $(document).on("mouseleave", ".memory-card", function () {
    $(this).find(".memory-image").css("transform", "scale(1)");
  });
});
