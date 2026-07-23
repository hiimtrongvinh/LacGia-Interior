// Cấu trúc danh mục Chuyên trang Cẩm Nang Nhà Đẹp
window.BlogCategories = [
  {
    id: "kien-truc",
    name: "Thiết Kế & Xây Dựng",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=600&q=80",
    desc: "Ý tưởng thiết kế biệt thự, nhà phố hiện đại và các giải pháp thi công bền vững.",
    subcategories: [
      { id: "biet-thu-nha-pho", name: "Biệt thự & Nhà phố" },
      { id: "nha-cap-4-vuon", name: "Nhà cấp 4 & Nhà vườn" }
    ]
  },
  {
    id: "noi-that",
    name: "Trang Trí Nội Thất",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
    desc: "Cẩm nang bài trí nội thất phòng khách, phòng ngủ và tủ bếp tiện nghi tối giản.",
    subcategories: [
      { id: "noi-that-go", name: "Nội thất gỗ tự nhiên" },
      { id: "japandi-minimalism", name: "Căn hộ Japandi tối giản" }
    ]
  },
  {
    id: "phong-thuy",
    name: "Phong Thủy Khoa Học",
    image: "https://images.unsplash.com/photo-1533090161767-e6ffed986c88?auto=format&fit=crop&w=600&q=80",
    desc: "Tư vấn bố trí hướng bếp, giường ngủ, bàn thờ mang lại tài lộc và bình an.",
    subcategories: [
      { id: "phong-thuy-bep", name: "Phong thủy phòng bếp" },
      { id: "phong-thuy-ngu", name: "Phong thủy phòng ngủ" }
    ]
  },
  {
    id: "song-xanh",
    name: "Không Gian Sống Xanh",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80",
    desc: "Giải pháp mang thiên nhiên vào nhà, vườn treo ban công và các loại cây lọc khí.",
    subcategories: [
      { id: "vuon-ban-cong", name: "Vườn treo ban công" },
      { id: "cay-loc-khong-khi", name: "Cây lọc không khí" }
    ]
  },
  {
    id: "tu-van-qa",
    name: "Góc Hỏi Đáp & Tư Vấn",
    image: "https://images.unsplash.com/photo-1521791136364-798a7305368b?auto=format&fit=crop&w=600&q=80",
    desc: "Nơi KTS và chuyên gia giải đáp trực tiếp các câu hỏi thắc mắc từ độc giả.",
    subcategories: [
      { id: "hoi-dap-kts", name: "Hỏi đáp Kiến trúc sư" },
      { id: "giai-dap-phong-thuy", name: "Giải đáp Phong thủy" }
    ]
  }
];

// Cơ sở dữ liệu các bài viết mẫu
window.BlogData = [
  {
    id: "biet-thu-hien-dai-xanh",
    title: "Ý tưởng thiết kế biệt thự phố hiện đại ngập tràn không gian xanh mát",
    date: "23/07/2026",
    author: "KTS Hoàng Lâm",
    category: "biet-thu-nha-pho",
    categoryName: "Biệt thự & Nhà phố",
    parentCategory: "kien-truc",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&w=800&q=80",
    summary: "Giải pháp thiết kế giếng trời kết hợp tiểu cảnh cây xanh giữa lòng biệt thự phố, giúp tối ưu luồng gió đối lưu tự nhiên mát mẻ quanh năm.",
    content: `
      <p class="font-light italic border-l-4 border-emeraldMain/25 pl-4 py-1">
        Với các khu đất phố có diện tích hạn chế, việc mang ánh sáng tự nhiên và luồng khí đối lưu vào nhà luôn là bài toán đau đầu của các kiến trúc sư. Biệt thự phố sinh thái chính là câu trả lời toàn diện nhất cho năm 2026.
      </p>
      <p>
        Trong công trình mới thiết kế tại quận Hà Đông, chúng tôi đã dành ra 15% diện tích sàn cho giếng trời và thông tầng trung tâm. Ở chân giếng trời, một hồ nước nhỏ kết hợp tiểu cảnh cây dong riềng và dương xỉ cổ thụ đóng vai trò như một bộ lọc không khí tự nhiên, giảm nhiệt độ trong nhà xuống 2-3 độ C so với ngoài trời.
      </p>
      <h3 class="font-bold text-emeraldDeep text-lg mt-6 mb-2">Sử dụng bê tông trần và gỗ sinh thái</h3>
      <p>
        Mặt tiền biệt thự hướng Tây sử dụng lam chắn nắng bằng tre ép ngoài trời chịu nước. Lam tre vừa lọc bụi vừa cản bớt ánh nắng gay gắt buổi chiều nhưng vẫn cho phép gió mát len lỏi vào các phòng. Phía bên trong là lớp cửa kính hộp hai lớp cách âm, cách nhiệt hiệu quả.
      </p>
    `
  },
  {
    id: "xu-huong-go-oc-cho-2026",
    title: "Xu hướng thiết kế nội thất gỗ óc chó năm 2026: Sang trọng và bền vững",
    date: "20/07/2026",
    author: "Khánh An",
    category: "noi-that-go",
    categoryName: "Nội thất gỗ tự nhiên",
    parentCategory: "noi-that",
    image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=800&q=80",
    summary: "Khám phá những xu hướng mới nhất trong thiết kế nội thất gỗ óc chó năm 2026, từ kiểu dáng tối giản bo tròn tinh tế đến sự hòa trộn vật liệu da thuộc cao cấp.",
    content: `
      <p class="font-light italic border-l-4 border-emeraldMain/25 pl-4 py-1">
        Nội thất gỗ óc chó tự nhiên (Walnut) chưa bao giờ lỗi thời nhờ màu sắc trầm ấm quý phái và đường vân cuộn sóng nghệ thuật độc bản. Năm 2026 ghi dấu sự lên ngôi của phong cách bo cong mềm mại.
      </p>
      <p>
        Thay vì những đường thẳng góc cạnh vuông vức thô ráp, các sản phẩm sofa, bàn ăn gỗ óc chó năm nay được chau chuốt bo tròn các góc (R-corner). Thiết kế này tạo cảm giác thư thái, thân thiện hơn với người dùng, đồng thời rất an toàn cho những gia đình có trẻ nhỏ.
      </p>
      <blockquote class="bg-emeraldLight/40 border-l-4 border-emeraldMain p-5 rounded-r-lg my-6">
        <p class="font-light italic text-emeraldDeep text-sm leading-relaxed">
          "Đồ gỗ óc chó xẻ sấy chuẩn Bắc Mỹ (FAS) có khả năng chống mối mọt tự nhiên và độ bền cơ lý cực tốt. Kết hợp bo cạnh tay vịn giúp phô diễn trọn vẹn thớ vân mượt mà nhất của gỗ."
        </p>
        <cite class="block text-xs font-semibold text-emeraldMain mt-2 not-italic">— KTS Hoàng Lâm</cite>
      </blockquote>
    `
  },
  {
    id: "can-ho-japandi-toi-gian",
    title: "Căn hộ Japandi tối giản: Sự giao thoa hoàn hảo giữa Nhật Bản và Bắc Âu",
    date: "18/07/2026",
    author: "Khánh An",
    category: "japandi-minimalism",
    categoryName: "Căn hộ Japandi tối giản",
    parentCategory: "noi-that",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=800&q=80",
    summary: "Thiết kế căn hộ Japandi sử dụng tông màu gỗ nhạt kết hợp tường trắng ngà, đồ đạc thấp sàn đem lại cảm giác bình yên thư thái tuyệt đối.",
    content: `
      <p class="font-light italic border-l-4 border-emeraldMain/25 pl-4 py-1">
        Japandi là sự kết hợp giữa chữ Japanese (Nhật Bản) và Scandinavian (Bắc Âu). Đây là phong cách trang trí nội thất tôn vinh vẻ đẹp thô mộc, trân quý những điều không hoàn hảo.
      </p>
      <p>
        Căn hộ Japandi sử dụng chủ đạo các gam màu trung tính nhẹ nhàng như trắng ngà, beige và xám nhạt kết hợp với gỗ sồi hoặc tần bì màu sáng. Đồ đạc nội thất luôn được giữ ở mức tối thiểu để tạo ra các khoảng trống lưu thông khí, mang lại không gian sống bình yên cho tâm trí.
      </p>
    `
  },
  {
    id: "phong-thuy-ban-an-bep",
    title: "Phong thủy phòng bếp: 5 nguyên tắc bố trí bàn ăn mang lại tài lộc",
    date: "15/07/2026",
    author: "Thầy Minh Đức",
    category: "phong-thuy-bep",
    categoryName: "Phong thủy phòng bếp",
    parentCategory: "phong-thuy",
    image: "https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=800&q=80",
    summary: "Bàn ăn không chỉ là nơi gia đình sum họp mà còn ảnh hưởng lớn đến gia đạo và tài lộc. Bỏ túi ngay 5 nguyên tắc phong thủy bàn ăn bếp cốt lõi.",
    content: `
      <p class="font-light italic border-l-4 border-emeraldMain/25 pl-4 py-1">
        Trong phong thủy học hiện đại, bếp ăn chính là kho tài lộc của ngôi nhà. Bố trí hướng bàn ăn chuẩn giúp gia đạo ấm cúng, tránh thất thoát tiền bạc.
      </p>
      <p>
        Tránh đặt bàn ăn trực diện với cửa chính hoặc nhà vệ sinh. Nếu diện tích chung cư nhỏ buộc phải đặt ở vị trí này, gia chủ nên dùng một vách ngăn gỗ thoáng hoặc tủ trang trí để ngăn dòng khí xung khắc trực tiếp.
      </p>
    `
  },
  {
    id: "cay-loc-khong-khi-tot-nhat",
    title: "Top 5 loại cây lọc không khí tốt nhất nên trồng trong phòng ngủ",
    date: "10/07/2026",
    author: "Biên tập viên Khánh An",
    category: "cay-loc-khong-khi",
    categoryName: "Cây lọc không khí",
    parentCategory: "song-xanh",
    image: "https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=800&q=80",
    summary: "Lựa chọn các loại cây nhả khí oxy vào ban đêm như cây lưỡi hổ, lan ý giúp bạn có giấc ngủ sâu và thanh lọc các khí độc hại formaldehyde trong phòng.",
    content: `
      <p class="font-light italic border-l-4 border-emeraldMain/25 pl-4 py-1">
        Trồng cây trong phòng ngủ trước đây thường bị coi là điều kiêng kỵ do quá trình hô hấp hút oxy ban đêm của cây. Tuy nhiên, một số loại cây đặc biệt có cơ chế quang hợp CAM lại hoàn toàn có lợi.
      </p>
      <p>
        Cây lưỡi hổ và nha đam là hai ví dụ điển hình nhả khí oxy liên tục vào ban đêm, đồng thời hấp thụ hiệu quả khí CO2. Lan ý và trầu bà lại có khả năng hấp thụ các khí độc bay hơi từ sơn tường hay đồ gỗ công nghiệp mới. Trồng một chậu nhỏ ở góc phòng sẽ giúp giấc ngủ của bạn sâu và dễ chịu hơn rất nhiều.
      </p>
    `
  }
];

// Dữ liệu Hỏi Đáp - Tư Vấn (Q&A Database)
window.BlogConsultations = [
  {
    id: "qa-1",
    question: "Nhà phố hướng Tây rộng 4.5m thì nên trồng cây gì ở ban công tầng 2 để chống nắng hiệu quả mà dễ chăm sóc?",
    asker: "Lê Minh (Hà Nội)",
    date: "23/07/2026",
    answer: "Với ban công hướng Tây nắng gắt, bạn nên chọn các loại cây chịu hạn tốt và có khả năng leo bám hoặc rủ tạo rèm cản nắng. Lựa chọn tối ưu nhất là Hoa Giấy hoặc Cúc Tần Ấn Độ (leo rủ xanh mát quanh năm). Về cây bụi, bạn có thể trồng trúc cần câu dọc lan can hoặc cây xương rồng, sen đá đại cảnh. Chú ý tưới nước vào sáng sớm và lót một lớp đất xốp thoát nước tốt dưới đáy chậu.",
    expert: "KTS Hoàng Lâm",
    expertRole: "Cố vấn Kiến trúc & Cảnh quan"
  },
  {
    id: "qa-2",
    question: "Cửa phòng ngủ đối diện trực tiếp cửa nhà vệ sinh thì có phạm kỵ phong thủy không và hóa giải thế nào?",
    asker: "Hương Giang (Đà Nẵng)",
    date: "21/07/2026",
    answer: "Trong phong thủy, cửa phòng ngủ đối diện cửa nhà vệ sinh phạm vào kỵ 'Đầu xung sát'. Uế khí từ nhà vệ sinh dễ xông thẳng vào không gian nghỉ ngơi gây ảnh hưởng sức khỏe. Cách hóa giải đơn giản nhất là luôn đóng cửa nhà vệ sinh khi không sử dụng, lắp thêm rèm vải che kín quá đầu người ở cửa vệ sinh. Đồng thời, bạn có thể treo một chiếc khánh hoặc đặt một chậu cây trầu bà thủy sinh bên trong nhà vệ sinh để hấp thụ bớt năng lượng xấu.",
    expert: "Nhà phong thủy Minh Đức",
    expertRole: "Cố vấn Phong thủy khoa học"
  },
  {
    id: "qa-3",
    question: "Có nên làm trần thạch cao phẳng cho căn hộ chung cư cao 2.6m không, hay chỉ nên làm trần giật cấp nhẹ?",
    asker: "Hoàng Bách (TP.HCM)",
    date: "19/07/2026",
    answer: "Chiều cao trần 2.6m là khá thấp. Nếu bạn làm trần thạch cao phẳng hạ xuống quá nhiều sẽ tạo cảm giác đè nén, ngột ngạt. Lời khuyên của tôi là bạn nên làm trần phẳng chạy xung quanh để giấu ống đồng điều hòa và dây điện, khu vực trung tâm phòng khách giữ nguyên bê tông trần sơn trắng để tạo khoảng trần cao tối đa. Hoặc bạn có thể giật cấp nhẹ khoảng 5-7cm kết hợp hắt LED ánh sáng vàng dọc khe để tạo chiều sâu thị giác.",
    expert: "KTS Hoàng Lâm",
    expertRole: "Cố vấn Kiến trúc & Cảnh quan"
  }
];
