// Component Widgets nổi chuẩn 100% SVG từ mã nguồn gốc (ct_fixed)

window.renderWidgets = function() {
  const container = document.getElementById('widgets-container');
  if (!container) return;

  const data = window.SiteData;

  container.innerHTML = `
    <!-- Floating Speed Dial Sidebar (ct_fixed from original source) -->
    <div class="ct_fixed fixed right-4 bottom-10 z-50">
      <ul class="ul_line flex flex-col gap-3">
        
        <li class="li_item transition hover:scale-110">
          <a href="https://zalo.me/790962004857821623" target="_blank" rel="nofollow" title="Chat Zalo" class="w-12 h-12 bg-[#0068ff] hover:bg-[#0052cc] text-white rounded-full flex items-center justify-center shadow-lg transition">
            <img src="https://upload.wikimedia.org/wikipedia/commons/9/91/Icon_of_Zalo.svg" alt="Zalo" class="w-7 h-7">
          </a>
        </li>

        <li class="li_item transition hover:scale-110">
          <a href="https://m.me/noithatlacgia" target="_blank" rel="nofollow" title="Messenger" class="w-12 h-12 bg-[#0084ff] hover:bg-[#0066cc] text-white rounded-full flex items-center justify-center text-2xl shadow-lg transition">
            <i class="fa-brands fa-facebook-messenger"></i>
          </a>
        </li>

        <li class="li_item transition hover:scale-110">
          <a href="tel:${data.company.hotline}" title="Hotline ${data.company.hotline}" class="w-12 h-12 bg-[#009245] hover:bg-[#007537] text-white rounded-full flex items-center justify-center text-xl shadow-lg transition animate-bounce">
            <i class="fa fa-phone"></i>
          </a>
        </li>

        <li class="li_item transition hover:scale-110">
          <a href="javascript:void(0)" onclick="event.preventDefault(); if(typeof window.openContactModal === 'function') window.openContactModal();" title="Để lại thông tin" class="w-12 h-12 bg-amber-600 hover:bg-amber-700 text-white rounded-full flex items-center justify-center text-lg shadow-lg transition">
            <i class="fa fa-envelope-open-text"></i>
          </a>
        </li>

        <li class="li_item">
          <button id="scrollTopBtn" class="w-12 h-12 bg-neutral-800 hover:bg-neutral-900 text-white rounded-full flex items-center justify-center text-lg shadow-lg transition hidden" title="Cuộn lên đầu trang">
            <i class="fa fa-angle-double-up"></i>
          </button>
        </li>

      </ul>
    </div>

    <!-- Contact Popup Modal Form (Khách hàng điền thông tin nhanh không cần chuyển trang) -->
    <div id="contactModal" class="fixed inset-0 z-[9999] flex items-center justify-center hidden">
      <div id="contactModalOverlay" onclick="if(typeof window.closeContactModal === 'function') window.closeContactModal();" class="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300"></div>
      
      <div class="relative bg-white w-full max-w-lg mx-4 p-6 md:p-8 rounded-2xl shadow-2xl border border-gray-100 z-10 space-y-4 scale-95 opacity-0 transition-all duration-300 transform" id="contactModalBox">
        <button onclick="if(typeof window.closeContactModal === 'function') window.closeContactModal();" class="absolute right-4 top-4 text-gray-400 hover:text-neutral-800 text-2xl transition focus:outline-none" aria-label="Đóng">
          <i class="fa fa-times"></i>
        </button>
        
        <div class="text-center space-y-1.5 pb-2 border-b border-gray-100">
          <h3 class="text-lg md:text-xl font-bold uppercase text-neutral-900 tracking-wider flex items-center justify-center gap-2">
            <i class="fa fa-envelope-open-text text-amber-600"></i> Đăng Ký Tư Vấn Nhanh
          </h3>
          <p class="text-xs text-gray-500">Để lại thông tin, Kiến trúc sư Lạc Gia sẽ liên hệ hỗ trợ bạn trong ít phút</p>
        </div>
        
        <form action="#" method="POST" onsubmit="event.preventDefault(); alert('Cảm ơn bạn đã gửi liên hệ! Lạc Gia sẽ gọi lại tư vấn trong ít phút.'); window.closeContactModal();" class="space-y-4">
          <div>
            <input type="text" placeholder="Họ tên *" required class="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-xs md:text-sm text-neutral-800 placeholder-gray-400 focus:outline-none focus:border-amber-600 transition">
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="tel" placeholder="Số điện thoại *" required class="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-xs md:text-sm text-neutral-800 placeholder-gray-400 focus:outline-none focus:border-amber-600 transition">
            <input type="email" placeholder="Email" class="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-xs md:text-sm text-neutral-800 placeholder-gray-400 focus:outline-none focus:border-amber-600 transition">
          </div>
          <textarea rows="3" placeholder="Lời nhắn nhu cầu thiết kế/thi công..." class="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-xs md:text-sm text-neutral-800 placeholder-gray-400 focus:outline-none focus:border-amber-600 resize-none transition"></textarea>

          <div class="space-y-2 bg-stone-50 p-3.5 rounded-xl border border-stone-200">
            <p class="text-xs font-bold text-amber-700 uppercase tracking-wider flex items-center gap-1.5">
              <i class="fa fa-list-check"></i> Bạn quan tâm đến:
            </p>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700">
              <label class="flex items-center gap-2 cursor-pointer hover:text-amber-600 transition select-none">
                <input type="checkbox" name="interest[]" value="ban-le" class="w-4 h-4 rounded text-amber-600 border-gray-300 focus:ring-amber-500">
                <span>Tư vấn sản phẩm bán lẻ</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer hover:text-amber-600 transition select-none">
                <input type="checkbox" name="interest[]" value="thiet-ke" class="w-4 h-4 rounded text-amber-600 border-gray-300 focus:ring-amber-500">
                <span>Tư vấn thiết kế nội thất</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer hover:text-amber-600 transition select-none">
                <input type="checkbox" name="interest[]" value="kien-truc" class="w-4 h-4 rounded text-amber-600 border-gray-300 focus:ring-amber-500">
                <span>Tư vấn kiến trúc</span>
              </label>
              <label class="flex items-center gap-2 cursor-pointer hover:text-amber-600 transition select-none">
                <input type="checkbox" name="interest[]" value="bao-gia" class="w-4 h-4 rounded text-amber-600 border-gray-300 focus:ring-amber-500">
                <span>Cần báo giá thi công</span>
              </label>
            </div>
          </div>

          <button type="submit" class="w-full bg-[#1c2536] hover:bg-neutral-900 text-white font-semibold py-3.5 rounded-full text-sm uppercase tracking-wider transition shadow-md">
            Gửi yêu cầu tư vấn ngay
          </button>
        </form>
      </div>
    </div>
  `;

  // Define modal open/close functions globally
  window.openContactModal = function() {
    const modal = document.getElementById('contactModal');
    const modalBox = document.getElementById('contactModalBox');
    if (!modal || !modalBox) return;
    modal.classList.remove('hidden');
    setTimeout(() => {
      modalBox.classList.remove('scale-95', 'opacity-0');
      modalBox.classList.add('scale-100', 'opacity-100');
    }, 50);
  };

  window.closeContactModal = function() {
    const modal = document.getElementById('contactModal');
    const modalBox = document.getElementById('contactModalBox');
    if (!modal || !modalBox) return;
    modalBox.classList.remove('scale-100', 'opacity-100');
    modalBox.classList.add('scale-95', 'opacity-0');
    setTimeout(() => {
      modal.classList.add('hidden');
    }, 300);
  };
};
