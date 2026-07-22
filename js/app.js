// App Controller: Render Components & Interactions (Search Side Drawer, Slider & Scroll)

document.addEventListener('DOMContentLoaded', () => {

  const path = window.location.pathname;
  const pageName = path.substring(path.lastIndexOf('/') + 1) || 'index.html';

  // Render Core Modular Components
  if (typeof window.renderHeader === 'function') window.renderHeader(pageName);
  if (typeof window.renderFooter === 'function') window.renderFooter();
  if (typeof window.renderWidgets === 'function') window.renderWidgets();

  // 1. Hero Horizontal Slider Controller with TranslateX Animation & Dots Sync
  const slideTrack = document.getElementById('slideTrack');
  const slides = slideTrack ? slideTrack.children : [];
  const prevBtn = document.getElementById('prevSlide');
  const nextBtn = document.getElementById('nextSlide');
  const heroDotsContainer = document.getElementById('heroDots');

  let currentSlideIndex = 0;
  let slideTimer;
  const totalSlides = slides.length;

  if (totalSlides > 0 && slideTrack) {
    
    // Render Dots dynamically
    if (heroDotsContainer) {
      heroDotsContainer.innerHTML = '';
      for (let i = 0; i < totalSlides; i++) {
        const dot = document.createElement('button');
        dot.ariaLabel = `Slide ${i + 1}`;
        dot.className = `w-3 h-3 rounded-full transition-all duration-300 ${i === 0 ? 'bg-amber-500 w-8' : 'bg-white/50 hover:bg-white'}`;
        dot.addEventListener('click', () => {
          goToSlide(i);
          startAutoPlay();
        });
        heroDotsContainer.appendChild(dot);
      }
    }

    function updateDots(index) {
      if (!heroDotsContainer) return;
      const dots = heroDotsContainer.children;
      Array.from(dots).forEach((dot, i) => {
        if (i === index) {
          dot.className = 'w-8 h-3 rounded-full bg-amber-500 transition-all duration-300';
        } else {
          dot.className = 'w-3 h-3 rounded-full bg-white/50 hover:bg-white transition-all duration-300';
        }
      });
    }

    function goToSlide(index) {
      currentSlideIndex = index;
      slideTrack.style.transform = `translateX(-${currentSlideIndex * 100}%)`;
      updateDots(currentSlideIndex);
    }

    function nextSlide() {
      const newIndex = (currentSlideIndex + 1) % totalSlides;
      goToSlide(newIndex);
    }

    function prevSlide() {
      const newIndex = (currentSlideIndex - 1 + totalSlides) % totalSlides;
      goToSlide(newIndex);
    }

    if (nextBtn) nextBtn.addEventListener('click', () => { nextSlide(); startAutoPlay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prevSlide(); startAutoPlay(); });

    function startAutoPlay() {
      clearInterval(slideTimer);
      slideTimer = setInterval(nextSlide, 5000);
    }

    startAutoPlay();
  }

  // 2. Search Side Drawer Event Handlers
  const searchOpenBtn = document.getElementById('searchOpenBtn');
  const searchCloseBtn = document.getElementById('searchCloseBtn');
  const searchDrawer = document.getElementById('searchDrawer');
  const searchDrawerOverlay = document.getElementById('searchDrawerOverlay');

  function openSearchDrawer() {
    searchDrawer?.classList.add('open');
    searchDrawerOverlay?.classList.add('open');
  }

  function closeSearchDrawer() {
    searchDrawer?.classList.remove('open');
    searchDrawerOverlay?.classList.remove('open');
  }

  if (searchOpenBtn) searchOpenBtn.addEventListener('click', openSearchDrawer);
  if (searchCloseBtn) searchCloseBtn.addEventListener('click', closeSearchDrawer);
  if (searchDrawerOverlay) searchDrawerOverlay.addEventListener('click', closeSearchDrawer);

  // 3. Mobile Navigation Drawer Events
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const closeDrawerBtn = document.getElementById('closeDrawerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => mobileDrawer.classList.remove('hidden'));
  }
  if (closeDrawerBtn && mobileDrawer) {
    closeDrawerBtn.addEventListener('click', () => mobileDrawer.classList.add('hidden'));
  }

  // 4. Scroll to Top Button
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      if (scrollTopBtn) scrollTopBtn.classList.remove('hidden');
    } else {
      if (scrollTopBtn) scrollTopBtn.classList.add('hidden');
    }
  });

  if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  // 5. News Carousel/Slider Controller (Căn lề trượt theo tỷ lệ phần trăm % responsive)
  const newsTrack = document.getElementById('newsTrack');
  const prevNewsBtn = document.getElementById('prevNews');
  const nextNewsBtn = document.getElementById('nextNews');

  if (newsTrack) {
    const newsCards = newsTrack.children;
    const totalNewsCards = newsCards.length;
    let currentNewsIndex = 0;

    function getCardsPerView() {
      if (window.innerWidth >= 1024) return 3; // lg
      if (window.innerWidth >= 640) return 2;  // sm
      return 1; // mobile
    }

    function updateNewsSlider() {
      const cardsPerView = getCardsPerView();
      // Giới hạn chỉ số trượt tối đa để không trượt quá phần tử cuối
      const maxIndex = totalNewsCards - cardsPerView;
      if (currentNewsIndex > maxIndex) {
        currentNewsIndex = maxIndex;
      }
      if (currentNewsIndex < 0) {
        currentNewsIndex = 0;
      }
      
      const percentTranslate = currentNewsIndex * (100 / cardsPerView);
      newsTrack.style.transform = `translateX(-${percentTranslate}%)`;
    }

    function slideNextNews() {
      const cardsPerView = getCardsPerView();
      const maxIndex = totalNewsCards - cardsPerView;
      if (currentNewsIndex < maxIndex) {
        currentNewsIndex++;
      } else {
        currentNewsIndex = 0; // Quay lại đầu
      }
      updateNewsSlider();
    }

    function slidePrevNews() {
      const cardsPerView = getCardsPerView();
      if (currentNewsIndex > 0) {
        currentNewsIndex--;
      } else {
        currentNewsIndex = totalNewsCards - cardsPerView; // Nhảy xuống cuối
      }
      updateNewsSlider();
    }

    if (nextNewsBtn) {
      nextNewsBtn.addEventListener('click', () => {
        slideNextNews();
        resetNewsTimer();
      });
    }

    if (prevNewsBtn) {
      prevNewsBtn.addEventListener('click', () => {
        slidePrevNews();
        resetNewsTimer();
      });
    }

    // Tự động trượt tin tức sau mỗi 4 giây
    let newsTimer = setInterval(slideNextNews, 4000);
    function resetNewsTimer() {
      clearInterval(newsTimer);
      newsTimer = setInterval(slideNextNews, 4000);
    }

    // Tự động tính toán lại khi thay đổi kích thước màn hình
    window.addEventListener('resize', updateNewsSlider);

    // Chạy khởi tạo lần đầu
    updateNewsSlider();
  }

});
