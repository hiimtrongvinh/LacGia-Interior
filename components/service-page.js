// Component Renderer Tái Sử Dụng 100% Cho Tất Cả Trang Dịch Vụ Khớp 100% Trang Gốc

window.renderServicePage = function (forcedSlug) {
  const mountPoint = document.getElementById('service-page-mount');
  if (!mountPoint) return;

  const urlParams = new URLSearchParams(window.location.search);
  const currentSlug = forcedSlug || urlParams.get('slug') ||
    (function () {
      // Lấy slug từ pathname, loại bỏ các slash đầu/cuối
      const path = window.location.pathname.replace(/^\//, '').replace(/\/$/, '');
      // Nếu pathname trống (trang chủ) hoặc không khớp, dùng slug mặc định
      return path && window.ServiceData[path] ? path : 'thiet-ke-noi-that';
    })();

  const data = window.ServiceData[currentSlug] || window.ServiceData["thiet-ke-noi-that"];
  const company = window.SiteData.company;

  // Xác định link Dự án tiêu biểu động tùy theo Dịch vụ hiện tại
  let duAnLink = 'du-an.html';
  if (currentSlug === 'thiet-ke-noi-that-biet-thu') {
    duAnLink = 'du-an.html?type=thiet-ke&filter=biet-thu';
  } else if (currentSlug === 'thiet-ke-noi-that-chung-cu') {
    duAnLink = 'du-an.html?type=thiet-ke&filter=chung-cu';
  } else if (currentSlug === 'thiet-ke-noi-that-khach-san') {
    duAnLink = 'du-an.html?type=thiet-ke&filter=khach-san';
  } else if (currentSlug.startsWith('thiet-ke-noi-that')) {
    duAnLink = 'du-an.html?type=thiet-ke';
  } else if (currentSlug === 'thi-cong-noi-that-biet-thu') {
    duAnLink = 'du-an.html?type=thi-cong&filter=biet-thu';
  } else if (currentSlug === 'thi-cong-noi-that-chung-cu') {
    duAnLink = 'du-an.html?type=thi-cong&filter=chung-cu';
  } else if (currentSlug === 'thi-cong-noi-that-khach-san') {
    duAnLink = 'du-an.html?type=thi-cong&filter=khach-san';
  } else if (currentSlug.startsWith('thi-cong-noi-that')) {
    duAnLink = 'du-an.html?type=thi-cong';
  }

  mountPoint.innerHTML = `
    <!-- 1. PAGE BANNER HEADER (KỊCH TRẦN - FULL BLEED TO TOP 0) -->
    <div class="relative bg-neutral-900 text-white pt-36 pb-20 bg-cover bg-center" style="background-image: linear-gradient(rgba(0,0,0,0.75), rgba(0,0,0,0.85)), url('${data.bannerImg}');">
      <div class="max-w-7xl mx-auto px-4 md:px-8 text-center">
        <h1 class="text-3xl md:text-4xl font-bold uppercase tracking-wider mb-3">${data.title}</h1>
        <p class="text-sm text-amber-400 font-medium">${data.breadcrumb}</p>
      </div>
    </div>

    <!-- MAIN CONTENT LAYOUT (Khung max-w-7xl) -->
    <main class="py-16 bg-white space-y-16">
      <div class="max-w-7xl mx-auto px-4 md:px-8 space-y-16">
        
        <!-- SECTION 1: ĐOẠN VĂN MỞ ĐẦU & ẢNH ĐẠI DIỆN CHÍNH -->
        <section class="space-y-8">
          <div class="space-y-4">
            <h2 class="text-2xl md:text-3xl font-bold uppercase text-neutral-900 border-b-2 border-amber-600 pb-3">
              ${data.intro.heading}
            </h2>
            ${data.intro.paragraphs.map(p => `<p class="text-base text-gray-700 leading-relaxed text-justify">${p}</p>`).join('')}
          </div>

          <div class="rounded-xl overflow-hidden border border-gray-200 shadow-md aspect-[16/9] bg-gray-100">
            <img src="${data.intro.mainImg}" alt="${data.title}" class="w-full h-full object-cover">
          </div>
        </section>

        <!-- SECTION 2: DỰ ÁN THIẾT KẾ / THI CÔNG TIÊU BIỂU (Lưới 3x2) -->
        <section class="space-y-8 pt-4 border-t border-gray-200">
          <div class="flex items-center justify-between border-b border-gray-200 pb-4">
            <h2 class="text-2xl font-bold uppercase text-neutral-900">DỰ ÁN TIÊU BIỂU</h2>
            <a href="${duAnLink}" class="text-xs md:text-sm font-bold text-amber-600 hover:underline">Xem tất cả dự án <i class="fa fa-arrow-right ml-1"></i></a>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            ${data.projects.map(proj => `
              <div class="group border border-gray-200 rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition bg-white">
                <div class="aspect-[16/10] overflow-hidden bg-gray-100 relative">
                  <a href="${duAnLink}">
                    <img src="${proj.img}" alt="${proj.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500">
                  </a>
                </div>
                <div class="p-5 space-y-2">
                  <h3 class="font-bold text-base text-neutral-900 group-hover:text-amber-600 transition line-clamp-2">
                    <a href="${duAnLink}">${proj.title}</a>
                  </h3>
                  <p class="text-xs text-gray-500">${proj.specs}</p>
                </div>
              </div>
            `).join('')}
          </div>
        </section>

        <!-- SECTION 3: COMPONENT QUY TRÌNH THIẾT KẾ (ACCORDION BÊN PHẢI + ẢNH KHUNG BÊN TRÁI) -->
        <section class="space-y-6 pt-4 border-t border-gray-200">
          <h2 class="text-2xl font-bold uppercase text-neutral-900 tracking-wider">
            ${data.processTitle || 'QUY TRÌNH THIẾT KẾ'}
          </h2>

          <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch lg:h-[340px]">
            
            <!-- Left Image Frame (Chiều cao luôn cố định bằng 100% khối bên phải) -->
            <div class="lg:col-span-5 border border-gray-300 p-2 rounded-xl bg-white shadow-sm overflow-hidden flex flex-col justify-center h-[220px] lg:h-full">
              <img src="${data.processImg || 'https://noithatlacgia.vn/wp-content/uploads/2025/08/thiet-ke-noi-that-biet-thu-thong-tang-chi-minh-lam-vinh-yen-28.jpg'}" alt="Quy trình" class="w-full h-full object-cover rounded-lg">
            </div>

            <!-- Right Accordion Panel (Chiều cao tối ưu gọn gàng h-[440px] ở mobile và h-full ở desktop) -->
            <div class="lg:col-span-7 bg-[#f9f9f9] border border-gray-300 p-4 rounded-xl space-y-2 shadow-sm flex flex-col justify-start h-[440px] lg:h-full overflow-y-auto">
              
              <div class="accordion-container divide-y divide-gray-200" id="accordionProcess">
                ${data.processSteps.map((step, idx) => `
                  <div class="accordion-item py-2">
                    <button type="button" class="accordion-header w-full flex items-center justify-between font-bold text-sm md:text-base text-neutral-900 hover:text-amber-600 transition text-left focus:outline-none py-0.5" onclick="toggleProcessStep(${idx})">
                      <span class="uppercase tracking-wide flex items-center gap-2">
                        <span class="inline-flex items-center justify-center w-7 h-7 rounded-full bg-amber-600 text-white text-xs font-bold">${idx + 1}</span>
                        ${step.stepTitle}
                      </span>
                      <i class="fa fa-chevron-down text-sm text-gray-500 transition-transform duration-300 transform accordion-icon-${idx}"></i>
                    </button>
                    
                    <div class="accordion-content overflow-hidden transition-all duration-300 max-h-0 opacity-0" id="accordion-content-${idx}">
                      <div class="pt-1.5 pb-1 space-y-1.5 text-xs md:text-sm text-gray-700 leading-relaxed font-normal pl-9">
                        ${step.items.map(item => `<p class="flex items-start gap-2"><span class="text-amber-600 font-bold">•</span> <span>${item.replace(/^[–\-]\s*/, '')}</span></p>`).join('')}
                      </div>
                    </div>
                  </div>
                `).join('')}
              </div>

            </div>

          </div>
        </section>

        <!-- SECTION 4: CONTAINER HỢP NHẤT FORM LIÊN HỆ & VIDEO YOUTUBE -->
        <section class="pt-4 border-t border-gray-200">
          <div class="bg-neutral-900 text-white p-6 md:p-8 rounded-2xl shadow-2xl border border-neutral-800 space-y-6">

            <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              <!-- Form Liên Hệ Nhanh với Checkbox -->
              <div class="lg:col-span-6 space-y-4">
                <form action="#" method="POST" onsubmit="event.preventDefault(); alert('Cảm ơn quý khách! KTS Lạc Gia sẽ liên hệ lại trong ít phút.');" class="space-y-3.5">
                  <input type="text" placeholder="Họ tên *" required class="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none focus:border-amber-500 transition">
                  <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="tel" placeholder="Số điện thoại *" required class="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none focus:border-amber-500 transition">
                    <input type="email" placeholder="Email" class="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none focus:border-amber-500 transition">
                  </div>
                  <textarea rows="3" placeholder="Lời nhắn nhu cầu thiết kế/thi công..." class="w-full bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-2.5 text-xs md:text-sm text-white focus:outline-none focus:border-amber-500 resize-none transition"></textarea>

                  <!-- 4 Checkbox lựa chọn nhu cầu -->
                  <div class="pt-1 space-y-2 bg-neutral-950/60 p-3.5 rounded-xl border border-neutral-800">
                    <p class="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <i class="fa fa-list-check"></i> Bạn quan tâm đến:
                    </p>
                    <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-200">
                      <label class="flex items-center gap-2 cursor-pointer hover:text-amber-400 transition select-none">
                        <input type="checkbox" name="interest[]" value="ban-le" class="w-4 h-4 accent-amber-500 rounded cursor-pointer">
                        <span>Tư vấn sản phẩm bán lẻ</span>
                      </label>
                      <label class="flex items-center gap-2 cursor-pointer hover:text-amber-400 transition select-none">
                        <input type="checkbox" name="interest[]" value="thiet-ke" class="w-4 h-4 accent-amber-500 rounded cursor-pointer">
                        <span>Tư vấn thiết kế nội thất</span>
                      </label>
                      <label class="flex items-center gap-2 cursor-pointer hover:text-amber-400 transition select-none">
                        <input type="checkbox" name="interest[]" value="kien-truc" class="w-4 h-4 accent-amber-500 rounded cursor-pointer">
                        <span>Tư vấn kiến trúc</span>
                      </label>
                      <label class="flex items-center gap-2 cursor-pointer hover:text-amber-400 transition select-none">
                        <input type="checkbox" name="interest[]" value="bao-gia" class="w-4 h-4 accent-amber-500 rounded cursor-pointer">
                        <span>Cần báo giá thi công</span>
                      </label>
                    </div>
                  </div>

                  <button type="submit" class="w-full bg-amber-600 hover:bg-amber-700 text-white font-bold py-3.5 rounded-full text-xs md:text-sm uppercase tracking-wider transition shadow-lg hover:shadow-amber-600/30">
                    Gửi yêu cầu tư vấn ngay
                  </button>
                </form>
              </div>

              <!-- YouTube Video Embed Quy Mô Nhà Máy Lạc Gia -->
              <div class="lg:col-span-6 space-y-3 h-full flex flex-col justify-between">
                <div class="rounded-xl overflow-hidden shadow-2xl border border-neutral-700 bg-black aspect-video">
                  <iframe class="w-full h-full min-h-[240px] md:min-h-[280px]" src="https://www.youtube.com/embed/nCwdGt9hxhE" title="QUY MÔ NHÀ MÁY SẢN XUẤT THI CÔNG NỘI THẤT LẠC GIA" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>
                </div>
                <p class="text-xs text-center text-gray-400 pt-1">
                  <a href="${company.youtubeUrl}" target="_blank" rel="noopener noreferrer" class="hover:text-amber-400 font-semibold transition inline-flex items-center gap-1.5">
                    <i class="fa-brands fa-youtube text-red-500 text-base"></i> Xem Quy Mô Nhà Máy 3500m² Lạc Gia Trên YouTube
                  </a>
                </p>
              </div>

            </div>
          </div>
        </section>

        <!-- SECTION 5: NỘI DUNG BÀI ĐỌC CHI TIẾT & HÌNH ẢNH MINH HỌA LỚN (MATCHING SCREENSHOT) -->
        <section class="space-y-10 pt-4 border-t border-gray-200">
          ${data.details.map(det => `
            <div class="space-y-4">
              <h3 class="text-xl md:text-2xl font-bold text-neutral-900">${det.heading}</h3>
              <p class="text-base text-gray-700 leading-relaxed text-justify">${det.content}</p>
              <div class="rounded-xl overflow-hidden border border-gray-200 shadow-md aspect-[16/9] bg-gray-100">
                <img src="${det.img}" alt="${det.heading}" class="w-full h-full object-cover">
              </div>
            </div>
          `).join('')}
        </section>

      </div>
    </main>
  `;
};

// Hàm đóng/mở Accordion Quy trình (CHỈ BUNG MỞ CHI TIẾT 1 BƯỚC DUY NHẤT, THU GỌN TẤT CẢ CÁC BƯỚC KHÁC)
window.toggleProcessStep = function (idx) {
  const content = document.getElementById(`accordion-content-${idx}`);
  const icon = document.querySelector(`.accordion-icon-${idx}`);
  if (!content) return;

  const isClosed = content.classList.contains('max-h-0');

  // Đóng tất cả các bước khác trước
  const allContents = document.querySelectorAll('.accordion-content');
  const allIcons = document.querySelectorAll('[class*="accordion-icon-"]');

  allContents.forEach(c => {
    c.classList.add('max-h-0', 'opacity-0');
    c.classList.remove('max-h-[500px]', 'opacity-100');
  });
  allIcons.forEach(i => {
    i.classList.remove('rotate-180', 'text-amber-600');
  });

  if (isClosed) {
    content.classList.remove('max-h-0', 'opacity-0');
    content.classList.add('max-h-[500px]', 'opacity-100');
    if (icon) {
      icon.classList.add('rotate-180', 'text-amber-600');
    }
  }
};

