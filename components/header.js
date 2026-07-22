// Component Header (Nút Ngôn Ngữ Chỉ Hiển Thị Icon Cờ, Menu Đa Cấp Flex Horizontal Desktop)

window.renderHeader = function(activePage = 'index.html') {
  const container = document.getElementById('header-container');
  if (!container) return;

  const data = window.SiteData;

  const navItemsHTML = data.navigation.map(item => {
    const isActive = item.url === activePage ? 'active' : '';
    
    if (item.children && item.children.length > 0) {
      const dropdownHTML = item.children.map(child => {
        if (child.subChildren && child.subChildren.length > 0) {
          const subDropdownHTML = child.subChildren.map(sub => `
            <li>
              <a title="${sub.name}" href="${sub.url}">${sub.name}</a>
            </li>
          `).join('');

          return `
            <li class="dropdown-submenu">
              <a title="${child.name}" href="${child.url}">
                <span>${child.name}</span>
                <i class="fa fa-angle-right text-xs opacity-60"></i>
              </a>
              <ul class="sub-dropdown-menu">
                ${subDropdownHTML}
              </ul>
            </li>
          `;
        }

        return `
          <li>
            <a title="${child.name}" href="${child.url}">${child.name}</a>
          </li>
        `;
      }).join('');

      return `
        <li class="dropdown ${isActive}">
          <a title="${item.name}" href="${item.url}">
            <span>${item.name}</span>
            <i class="fa fa-angle-down text-[10px] opacity-70"></i>
          </a>
          <ul role="menu" class="dropdown-menu">
            ${dropdownHTML}
          </ul>
        </li>
      `;
    }

    return `
      <li class="${isActive}">
        <a title="${item.name}" href="${item.url}">${item.name}</a>
      </li>
    `;
  }).join('');

  container.innerHTML = `
    <!-- Sticky Header với Gradient nhẹ nhàng (Bỏ blur) -->
    <header class="site-header-wrapper" id="siteHeader">
      <div class="header-inner max-w-7xl mx-auto px-4 md:px-8">
        <div class="header-flex">
          
          <!-- Mobile Hamburger Toggle -->
          <div class="mobile-toggle lg:hidden">
            <button id="mobileMenuBtn" aria-label="Toggle Navigation" class="text-white text-2xl p-2 hover:text-amber-400 transition">
              <i class="fa fa-bars"></i>
            </button>
          </div>

          <!-- Logo -->
          <div class="site-logo flex items-center">
            <a href="index.html" class="flex items-center">
              <img src="https://noithatlacgia.vn/wp-content/uploads/2022/09/logo-1.png" alt="${data.company.brand}" class="logo-img h-11 md:h-12 object-contain">
            </a>
          </div>

          <!-- Main Desktop Nav (LUÔN NẰM HÀNG NGANG FLEX ROW) -->
          <nav class="desktop-nav hidden lg:block">
            <ul class="nav-menu">
              ${navItemsHTML}
            </ul>
          </nav>

          <!-- Right Tools: Language Flag (CHỈ HIỆN ICON CỜ) & Search Drawer Icon -->
          <div class="header-tools flex items-center gap-4 text-white">
            
            <!-- Flag Selector (CHỈ HIỆN ICON CỜ XỔ XUỐNG CŨNG CHỈ CÓ CỜ KHÔNG CÓ CHỮ) -->
            <div class="flag-dropdown cursor-pointer relative">
              <div class="flex items-center gap-1 bg-black/40 hover:bg-black/70 px-2 py-1.5 rounded border border-white/20 transition" title="Ngôn ngữ">
                <img src="https://flagcdn.com/w40/vn.png" alt="Tiếng Việt" class="w-5 h-3.5 object-cover rounded-sm">
                <i class="fa fa-angle-down text-[10px] text-gray-300"></i>
              </div>
              <ul class="flag-dropdown-menu flex flex-col items-center gap-3 py-2.5 w-12 min-w-[48px] bg-neutral-900 border-t-2 border-amber-500 rounded-b shadow-lg">
                <li class="w-full flex justify-center"><a href="#" title="Tiếng Việt"><img src="https://flagcdn.com/w40/vn.png" alt="Tiếng Việt" class="w-5 h-3.5 object-cover rounded-sm hover:scale-110 transition"></a></li>
                <li class="w-full flex justify-center"><a href="#" title="Tiếng Anh"><img src="https://flagcdn.com/w40/gb.png" alt="Tiếng Anh" class="w-5 h-3.5 object-cover rounded-sm hover:scale-110 transition"></a></li>
                <li class="w-full flex justify-center"><a href="#" title="Tiếng Trung"><img src="https://flagcdn.com/w40/cn.png" alt="Tiếng Trung" class="w-5 h-3.5 object-cover rounded-sm hover:scale-110 transition"></a></li>
                <li class="w-full flex justify-center"><a href="#" title="Tiếng Hàn"><img src="https://flagcdn.com/w40/kr.png" alt="Tiếng Hàn" class="w-5 h-3.5 object-cover rounded-sm hover:scale-110 transition"></a></li>
              </ul>
            </div>

            <!-- Search Icon (Trigger Side Drawer) -->
            <div class="icon-search-btn text-base hover:text-amber-400 cursor-pointer p-2 transition drop-shadow" id="searchOpenBtn" title="Tìm kiếm">
              <i class="fa fa-search"></i>
            </div>

          </div>

        </div>
      </div>
    </header>

    <!-- SEARCH SIDE DRAWER -->
    <div id="searchDrawerOverlay" class="search-drawer-overlay"></div>
    <div id="searchDrawer" class="search-drawer flex flex-col justify-between p-6">
      <div>
        <div class="flex items-center justify-between pb-4 border-b border-neutral-800 mb-6">
          <h3 class="text-base font-bold uppercase text-amber-500"><i class="fa fa-search mr-2"></i>Tìm Kiếm Sản Phẩm</h3>
          <button id="searchCloseBtn" class="text-2xl text-gray-400 hover:text-white transition"><i class="fa fa-times"></i></button>
        </div>

        <form action="noi-that-go-oc-cho.html" method="GET" class="relative mb-6">
          <input type="text" name="s" placeholder="Nhập tên sản phẩm sofa, bàn ăn, giường..." class="w-full bg-neutral-900 border border-neutral-700 text-sm text-white px-4 py-3 rounded-lg focus:outline-none focus:border-amber-500">
          <button type="submit" class="absolute right-3 top-1/2 -translate-y-1/2 text-amber-500 text-base"><i class="fa fa-search"></i></button>
        </form>

        <div>
          <h4 class="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Từ khóa tìm kiếm hot:</h4>
          <div class="flex flex-wrap gap-2 text-xs">
            <a href="noi-that-go-oc-cho.html?category=phong-khach#sofa" class="bg-neutral-800 hover:bg-amber-600 text-gray-300 hover:text-white px-3 py-1.5 rounded transition">Sofa gỗ óc chó</a>
            <a href="noi-that-go-oc-cho.html?category=phong-bep#ban-an" class="bg-neutral-800 hover:bg-amber-600 text-gray-300 hover:text-white px-3 py-1.5 rounded transition">Bàn ghế ăn 8 ghế</a>
            <a href="noi-that-go-oc-cho.html?category=phong-ngu#giuong" class="bg-neutral-800 hover:bg-amber-600 text-gray-300 hover:text-white px-3 py-1.5 rounded transition">Giường ngủ GN26</a>
            <a href="noi-that-go-oc-cho.html?category=phong-khach#ke-tivi" class="bg-neutral-800 hover:bg-amber-600 text-gray-300 hover:text-white px-3 py-1.5 rounded transition">Kệ tivi Thuyền</a>
          </div>
        </div>
      </div>

      <div class="pt-6 border-t border-neutral-800 text-xs text-gray-400">
        <p><i class="fa fa-phone text-amber-500 mr-2"></i> Hotline: 0966.555.355</p>
      </div>
    </div>

    <!-- Mobile Drawer Menu -->
    <div id="mobileDrawer" class="mobile-drawer-overlay fixed inset-0 bg-black/80 backdrop-blur-md z-50 hidden lg:hidden flex justify-end">
      <div class="mobile-drawer-content bg-neutral-950 text-white w-4/5 max-w-sm h-full p-6 overflow-y-auto flex flex-col justify-between border-l border-neutral-800 shadow-2xl">
        <div>
          <div class="drawer-head flex justify-between items-center mb-6 pb-4 border-b border-neutral-800">
            <img src="https://noithatlacgia.vn/wp-content/uploads/2022/09/logo-1.png" alt="Logo" class="h-9 object-contain">
            <button id="closeDrawerBtn" class="close-btn text-2xl text-amber-500 hover:text-amber-400"><i class="fa fa-times"></i></button>
          </div>
          <ul class="mobile-menu-list space-y-3 uppercase font-semibold text-xs tracking-wider">
            ${data.navigation.map(item => `
              <li>
                <a href="${item.url}" class="block py-2 border-b border-neutral-800/80 hover:text-amber-400 transition">${item.name}</a>
              </li>
            `).join('')}
          </ul>
        </div>
        <div class="pt-6 border-t border-neutral-800 text-xs text-gray-400 space-y-2">
          <p><i class="fa fa-phone text-amber-500 mr-1.5"></i> ${data.company.hotline}</p>
          <p><i class="fa fa-envelope text-amber-500 mr-1.5"></i> ${data.company.email}</p>
        </div>
      </div>
    </div>
  `;
};

