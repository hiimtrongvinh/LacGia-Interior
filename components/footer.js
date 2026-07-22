// Component Footer Tái Sử Dụng (Tăng cỡ chữ, sửa logo FB/Pinterest, thêm YouTube link)

window.renderFooter = function () {
  const container = document.getElementById('footer-container');
  if (!container) return;

  const data = window.SiteData;

  container.innerHTML = `
    <footer id="footer" class="site-footer relative bg-neutral-950 text-gray-200 pt-14 pb-8 border-t-2 border-amber-600 bg-cover bg-center overflow-hidden" style="background-image: linear-gradient(rgba(15, 15, 15, 0.95), rgba(15, 15, 15, 0.97)), url('https://noithatlacgia.vn/wp-content/uploads/2019/11/slide-noithatlacgia-9.jpg');">
      
      <div class="max-w-7xl mx-auto px-4 md:px-8 relative z-10">
        
        <div class="grid grid-cols-1 md:grid-cols-10 gap-8 pb-10 border-b border-neutral-800 text-sm leading-relaxed">
          
          <!-- Col 1: CÔNG TY LẠC GIA PHÁT-->
          <div class="md:col-span-4 space-y-4">
            <h3 class="text-sm font-bold uppercase text-white tracking-wider">${data.company.name}</h3>
            <div class="ft_logo">
              <img src="https://noithatlacgia.vn/wp-content/uploads/2022/09/logo-1.png" alt="${data.company.brand}" class="h-16 object-contain">
            </div>
            <p class="text-gray-300 text-xs md:text-sm leading-relaxed pr-2">
              Mỗi tác phẩm của Lạc Gia đều được viết lên từ những câu chuyện ý nghĩa mà sứ mệnh cuối cùng chính là sự xóa nhòa mọi đứt đoạn trong cuộc sống đương đại, kết nối con người với tự nhiên và muôn điều bình dị.
            </p>
            <div class="box-social flex items-center gap-3 pt-2">
              <a href="https://noithatlacgia.vn/" rel="nofollow">
                <img width="135" src="https://noithatlacgia.vn/wp-content/uploads/2020/07/da-thong-bao-bo-cong-thuong.png" alt="Đã thông báo Bộ Công Thương">
              </a>
              <a href="https://www.dmca.com/Protection/Status.aspx" rel="nofollow" class="dmca-badge">
                <img src="https://images.dmca.com/Badges/DMCA_logo-grn-btn120w.png" alt="DMCA.com Protection Status" class="h-8 object-contain">
              </a>
            </div>
            <p>Copyright © 2013 by noithatlacgia.vn. All rights reserved</p>
          </div>

          <!-- Col 2: THÔNG TIN LIÊN HỆ -->
          <div class="md:col-span-4 space-y-3.5">
            <h3 class="text-sm font-bold uppercase text-white tracking-wider border-b border-neutral-800 pb-2">THÔNG TIN LIÊN HỆ</h3>
            <div class="space-y-2.5 text-gray-300 text-xs md:text-sm">
              <p><strong class="text-amber-500">Hệ thống Showroom:</strong></p>
              <p class="text-gray-300 pl-2">
                • <strong>HN:</strong> M12-L01, KĐT Dương Nội, Phường Dương Nội, TP Hà Nội<br>
                • <strong>Hotline:</strong> <a href="tel:0966555355" class="text-amber-400 font-bold hover:underline">0966555355</a>
              </p>
              <p class="text-gray-300 pl-2">
                • <strong>HCM:</strong> T3-10, Vinhomes Grand Park, Phường Long Bình, TP.HCM<br>
                • <strong>Hotline:</strong> <a href="tel:0966555355" class="text-amber-400 font-bold hover:underline">0966 555 355</a>
              </p>
              <p class="text-gray-300 pt-1">
                <strong>Nhà máy sản xuất:</strong> Hòa Bình, xã Hạ Bằng, TP Hà Nội
              </p>
              <p>Email: <a href="mailto:${data.company.email}" class="text-amber-400 hover:underline">${data.company.email}</a></p>
            </div>

            <!-- Social Icons (Sửa Lỗi Facebook, Pinterest & Thêm YouTube) -->
            <div class="flex items-center gap-3 pt-2">
              <a href="${data.company.facebookUrl}" target="_blank" rel="nofollow" class="social-icon-btn fb" title="Facebook Nội Thất Lạc Gia">
                <i class="fa-brands fa-facebook-f"></i>
              </a>
              <a href="${data.company.pinterestUrl}" target="_blank" rel="nofollow" class="social-icon-btn pin" title="Pinterest Nội Thất Lạc Gia">
                <i class="fa-brands fa-pinterest-p"></i>
              </a>
              <a href="${data.company.youtubeUrl}" target="_blank" rel="nofollow" class="social-icon-btn yt" title="Kênh YouTube Nội Thất Lạc Gia">
                <i class="fa-brands fa-youtube"></i>
              </a>
            </div>
          </div>

          <!-- Col 3: HỖ TRỢ KHÁCH HÀNG-->
          <div class="md:col-span-2 space-y-3.5">
            <h3 class="text-sm font-bold uppercase text-white tracking-wider border-b border-neutral-800 pb-2">HỖ TRỢ KHÁCH HÀNG</h3>
            <ul class="space-y-2 text-gray-300 text-xs md:text-sm">
              <li><a href="#" class="hover:text-amber-400 transition flex items-center gap-1.5"><i class="fa fa-chevron-right text-[10px] text-amber-500"></i> Cam kết chất lượng & bảo hành</a></li>
              <li><a href="#" class="hover:text-amber-400 transition flex items-center gap-1.5"><i class="fa fa-chevron-right text-[10px] text-amber-500"></i> Chính sách bảo mật thông tin</a></li>
              <li><a href="#" class="hover:text-amber-400 transition flex items-center gap-1.5"><i class="fa fa-chevron-right text-[10px] text-amber-500"></i> Chính sách và quy định</a></li>
              <li><a href="#" class="hover:text-amber-400 transition flex items-center gap-1.5"><i class="fa fa-chevron-right text-[10px] text-amber-500"></i> Sơ đồ chỉ đường</a></li>
              <li><a href="lien-he.html" class="hover:text-amber-400 transition flex items-center gap-1.5"><i class="fa fa-chevron-right text-[10px] text-amber-500"></i> Liên hệ</a></li>
              <li class="pt-2">
                <a href="#" class="inline-block bg-amber-600 hover:bg-amber-700 text-white font-bold px-4 py-2 rounded text-xs uppercase transition shadow">
                  <i class="fa fa-ruler-combined mr-1.5"></i> THƯỚC LỖ BAN
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  `;
};

