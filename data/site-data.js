// Dữ liệu tập trung cho website Nội Thất Lạc Gia (ĐƯỜNG DẪN CHUẨN GỐC 100%)

window.SiteData = {
  company: {
    name: "CÔNG TY TNHH SẢN XUẤT & THƯƠNG MẠI LẠC GIA PHÁT",
    brand: "NỘI THẤT LẠC GIA",
    slogan: "Thiết Kế và Thi Công Nội Thất Gỗ Óc Chó",
    hotline: "0966.555.355",
    email: "lacgia6688@gmail.com",
    established: "2013",
    youtubeUrl: "https://www.youtube.com/@N%E1%BB%99iTh%E1%BA%A5tL%E1%BA%A1cGia",
    facebookUrl: "https://www.facebook.com/lacgiainterior",
    pinterestUrl: "https://www.pinterest.com/noithatlacgia/",
    pdfProfileUrl: "https://noithatlacgia.vn/wp-content/uploads/2026/03/PROFILE-LAC-GIA.pdf",
    showrooms: {
      hanoi: {
        title: "Chi nhánh HN",
        address: "BT M12-L01, KĐT Dương Nội, Phường Dương Nội, TP Hà Nội",
        hotline: "0966555355"
      },
      hcm: {
        title: "Chi nhánh HCM",
        address: "T3-10, Vinhomes Grand Park, Phường Long Bình, TP.HCM",
        hotline: "0966 555 355"
      },
      factory: {
        title: "Nhà máy sản xuất",
        address: "Hòa Bình, xã Hạ Bằng, TP Hà Nội"
      }
    }
  },

  navigation: [
    { name: "Trang chủ", url: "index.html" },
    { 
      name: "Giới thiệu", 
      url: "gioi-thieu.html",
      children: [
        { name: "Tuyển dụng", url: "gioi-thieu.html#tuyen-dung" },
        { name: "Hồ sơ năng lực Lạc Gia", url: "ho-so-nang-luc.html" },
        { name: "Đại lý Lạc Gia - Nội thất Phúc Long (Hạ Long)", url: "gioi-thieu.html#dai-ly" }
      ]
    },
    { 
      name: "Nội thất gỗ óc chó", 
      url: "noi-that-go-oc-cho.html",
      children: [
        { 
          name: "Phòng khách", 
          url: "noi-that-go-oc-cho.html?category=phong-khach",
          subChildren: [
            { name: "Sofa gỗ", url: "noi-that-go-oc-cho.html?category=phong-khach#sofa" },
            { name: "Bàn trà", url: "noi-that-go-oc-cho.html?category=phong-khach#ban-tra" },
            { name: "Kệ tivi", url: "noi-that-go-oc-cho.html?category=phong-khach#ke-tivi" }
          ]
        },
        { 
          name: "Phòng bếp", 
          url: "noi-that-go-oc-cho.html?category=phong-bep",
          subChildren: [
            { name: "Bộ bàn ăn", url: "noi-that-go-oc-cho.html?category=phong-bep#ban-an" },
            { name: "Tủ bếp", url: "noi-that-go-oc-cho.html?category=phong-bep#tu-bep" }
          ]
        },
        { 
          name: "Phòng ngủ", 
          url: "noi-that-go-oc-cho.html?category=phong-ngu",
          subChildren: [
            { name: "Giường", url: "noi-that-go-oc-cho.html?category=phong-ngu#giuong" },
            { name: "Tủ quần áo", url: "noi-that-go-oc-cho.html?category=phong-ngu#tu-ao" }
          ]
        },
        { name: "Thảm nhập khẩu", url: "noi-that-go-oc-cho.html?category=tham-nhap-khau" }
      ]
    },
    { 
      name: "Thiết kế nội thất", 
      url: "dich-vu.html?slug=thiet-ke-noi-that",
      children: [
        { name: "Thiết kế nội thất biệt thự", url: "dich-vu.html?slug=thiet-ke-noi-that-biet-thu" },
        { name: "Thiết kế nội thất chung cư", url: "dich-vu.html?slug=thiet-ke-noi-that-chung-cu" },
        { name: "Thiết kế nội thất khách sạn", url: "dich-vu.html?slug=thiet-ke-noi-that-khach-san" }
      ]
    },
    { 
      name: "Thi công nội thất", 
      url: "dich-vu.html?slug=thi-cong-noi-that",
      children: [
        { name: "Thi công nội thất biệt thự", url: "dich-vu.html?slug=thi-cong-noi-that-biet-thu" },
        { name: "Thi công nội thất chung cư", url: "dich-vu.html?slug=thi-cong-noi-that-chung-cu" },
        { name: "Thi công nội thất khách sạn", url: "dich-vu.html?slug=thi-cong-noi-that-khach-san" }
      ]
    },
    { 
      name: "Dự án", 
      url: "du-an.html?type=thiet-ke",
      children: [
        { name: "Dự án thiết kế", url: "du-an.html?type=thiet-ke" },
        { name: "Dự án thi công", url: "du-an.html?type=thi-cong" }
      ]
    },
    { 
      name: "Tin tức", 
      url: "tin-tuc.html",
      children: [
        { name: "Kiến thức nhà đẹp", url: "tin-tuc.html#nha-dep" },
        { name: "Kiến thức tổng hợp", url: "tin-tuc.html#tong-hop" },
        { name: "Phong thủy", url: "tin-tuc.html#phong-thuy" }
      ]
    },
    { name: "Liên hệ", url: "lien-he.html" }
  ]
};
