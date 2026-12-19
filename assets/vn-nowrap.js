/* Giữ từ ghép tiếng Việt không bị tách ra hai dòng (vd. "bước / đầu", "tạo / ra", "tổ / chức").
   Danh sách WORDS lấy từ từ điển tiếng Việt (Viet74K) đối chiếu với nội dung hiện có của site,
   cộng vài cụm động từ + "ra/lên/vào". Mỗi cặp được nối bằng dấu cách không ngắt dòng (U+00A0);
   ghép từ trái sang phải, mỗi cụm tối đa 3 chữ để không tạo cụm quá dài trên điện thoại.
   Chạy lại khi nội dung đổi (đổi ngôn ngữ, phần tải bằng JS). Gặp chỗ rớt dòng mới thì thêm
   cặp từ (chữ thường, một dấu cách) vào WORDS. */
(function () {
  var WORDS = ["an toàn", "ba ngày", "bao lâu", "bao nhiêu", "biết ơn", "bài bản", "bài giảng", "bài học", "bài tập", "bán hàng", "báo cáo", "bây giờ", "bên dưới", "bên kia", "bên trong", "bình dương", "bình luận", "bình thường", "bước lên", "bước ngoặt", "bước xuống", "bước đầu", "bạn bè", "bạn học", "bạn đọc", "bản in", "bản năng", "bản sắc", "bản thân", "bản thảo", "bản đồ", "bảo đảm", "bất cứ", "bất ngờ", "bật khóc", "bắt buộc", "bắt đầu", "bằng chứng", "bằng cấp", "bền vững", "bỏ lỡ", "bối cảnh", "bổ sung", "bổ trợ", "bổ ích", "bộ phận", "bởi vì", "cam kết", "cao cấp", "cao giá", "chi tiết", "chia sẻ", "chiến lược", "chiều sâu", "cho hay", "cho phép", "cho rằng", "cho đến", "chung chung", "chuyên gia", "chuyên môn", "chuyên nghiệp", "chuyên sâu", "chuyển hoá", "chuyển khoản", "chuyển đổi", "chuẩn bị", "chuẩn mực", "chào mừng", "chân dung", "chân thực", "chí minh", "chính sách", "chính thức", "chính xác", "chóng mặt", "chú trọng", "chúng ta", "chúng tôi", "chăm sóc", "chưa từng", "chương trình", "chấm điểm", "chất lượng", "chắc chắn", "chắc là", "chế độ", "chỉ cần", "chỉ số", "chỉ vì", "chủ chốt", "chủ trì", "chủ tâm", "chủ đích", "chủ đạo", "chủ đề", "chủ động", "chứng chỉ", "chứng nhận", "con người", "cung cấp", "cuối cùng", "cuốn hút", "cá nhân", "các vị", "cân nhắc", "câu chuyện", "câu hỏi", "có sẵn", "có thể", "công bố", "công chúng", "công cụ", "công thức", "công ty", "công tác", "công việc", "cùng lúc", "cùng nhau", "cơ bản", "cơ chế", "cơ hội", "cơ sở", "cải thiện", "cảm giác", "cảm hứng", "cảm nhận", "cảm thấy", "cảm xúc", "cảm ơn", "cấp cao", "cấp độ", "cấu trúc", "cần nói", "cần thiết", "cẩn thận", "cập nhật", "cố gắng", "cố vấn", "cốt lõi", "cộng đồng", "cởi mở", "cụ thể", "của bạn", "của riêng", "củng cố", "cứng nhắc", "cửa sổ", "danh sách", "diễn giả", "diễn ra", "diễn thuyết", "diễn tập", "diễn đạt", "diện mạo", "doanh nghiệp", "doanh nhân", "doanh thu", "duy trì", "dài hạn", "dấn thân", "dấu ấn", "dẫn dắt", "dẫn đầu", "dễ dàng", "dễ hiểu", "dịch vụ", "dữ liệu", "dự bị", "dự án", "ghi chép", "ghi chú", "ghi nhận", "ghi nhớ", "giai đoạn", "giao diện", "giao dịch", "giao lưu", "giao nhận", "giao tiếp", "giá bìa", "giá trị", "giám đốc", "giáo dục", "giòn giã", "giải lao", "giải pháp", "giải quyết", "giải thích", "giải đáp", "giảng dạy", "giảng viên", "giọng nói", "giọng văn", "giới thiệu", "giữ lại", "giữ nguyên", "gò bó", "gần gũi", "gần đây", "gật đầu", "gắn kết", "gọi vốn", "gợi ý", "hiển thị", "hiểu biết", "hiện diện", "hiện trạng", "hiện tại", "hiệu quả", "hiệu suất", "hoàn chỉnh", "hoàn thiện", "hoàn thành", "hoàn toàn", "hoàn tất", "hoạt động", "huấn luyện", "hy vọng", "hài lòng", "hàng ngày", "hành trình", "hành vi", "hành động", "hình thành", "hình thức", "hình ảnh", "hôm nay", "hơn nữa", "hưng phấn", "hướng dẫn", "hướng ngoại", "hướng nội", "hải phòng", "hầu hết", "hệ thống", "học bổng", "học hỏi", "học phí", "học trò", "học tập", "học viên", "hồ sơ", "hỗ trợ", "hội nghị", "hội thảo", "hợp tác", "hữu ích", "im lặng", "khai giảng", "khai phá", "khi nào", "khiếu nại", "khoa học", "khoảng cách", "khoảnh khắc", "khu vực", "khác biệt", "khác gì", "khác nhau", "khách hàng", "khách sạn", "khái niệm", "khám phá", "khán giả", "khán phòng", "khéo léo", "khía cạnh", "khích lệ", "khó khăn", "khô khan", "không ai", "không chỉ", "không gian", "không hề", "không khí", "không ngờ", "không phải", "không thể", "khả năng", "khảo sát", "khẳng định", "khởi nghiệp", "khởi đầu", "khởi động", "kinh doanh", "kinh nghiệm", "kiến thức", "kiểm chứng", "kiểm soát", "kiểm tra", "kèm cặp", "kéo dài", "kêu gọi", "kích hoạt", "kĩ thuật", "kế hoạch", "kết hợp", "kết nối", "kết quả", "kết thúc", "kể lại", "kịch bản", "kỳ vọng", "kỹ năng", "kỹ thuật", "linh hoạt", "liên hệ", "liên kết", "liên lạc", "liên quan", "liên tục", "liên đoàn", "liệt kê", "lo lắng", "lo sợ", "luyện tập", "làm bài", "làm cho", "làm chủ", "làm gì", "làm sao", "làm việc", "lãnh đạo", "lúc này", "lúc đó", "lý do", "lý thuyết", "lĩnh vực", "lưu loát", "lạc lõng", "lạc lối", "lập kế", "lập tức", "lắng nghe", "lặp lại", "lịch sự", "lịch trình", "lồng ghép", "lộ liễu", "lộ trình", "lớp học", "lựa chọn", "mang lại", "miễn phí", "mà còn", "màn hình", "mô hình", "mô phỏng", "mô tả", "môi trường", "mơ hồ", "mạch lạc", "mạnh dạn", "mạnh mẽ", "một lần", "một lời", "một mình", "một mạch", "một số", "mở ra", "mở rộng", "mở đầu", "mục lục", "mục tiêu", "mức độ", "nghe thấy", "nghi ngờ", "nghiêm túc", "nghĩ lại", "nghề nghiệp", "nghệ thuật", "ngoài ra", "nguyên bản", "ngành nghề", "ngày giờ", "ngân hàng", "ngôn ngữ", "người làm", "ngắn gọn", "nhanh chóng", "nhiệm vụ", "nhiệt huyết", "nhu cầu", "nhuần nhuyễn", "nhân sự", "nhân viên", "nhìn chung", "nhìn nhận", "nhìn thấy", "như thế", "như vậy", "nhất quán", "nhận diện", "nhận lời", "nhận ra", "nhận thức", "nhận xét", "nhẹ nhàng", "nhịp độ", "những gì", "niềm tin", "nâng cao", "nâng cấp", "nâng đỡ", "não bộ", "né tránh", "nói chuyện", "nói gì", "nói hay", "nói lên", "nói ra", "nói riêng", "nói rõ", "nói thật", "nói thẳng", "năng khiếu", "năng lượng", "năng lực", "nước ngoài", "nằm lòng", "nền tảng", "nổi bật", "nội bộ", "nội dung", "nữa là", "phiên bản", "phong cách", "phong thái", "phá bỏ", "phái đẹp", "phát hiện", "phát triển", "phân tích", "phòng học", "phòng họp", "phòng khách", "phô diễn", "phù hợp", "phương hướng", "phương pháp", "phương thức", "phạm vi", "phản biện", "phản hồi", "phản xạ", "phần lớn", "phần trăm", "phụ nữ", "phức tạp", "quan hệ", "quan sát", "quan trọng", "quan tâm", "quang huy", "quay lại", "quen thuộc", "quy trình", "quy tắc", "quy tụ", "quy đổi", "quyết liệt", "quyết định", "quyền lợi", "quá sức", "quá trình", "quản lý", "quản trị", "quốc gia", "quốc tế", "ra sao", "rèn luyện", "rõ ràng", "rõ rệt", "rút ra", "sao chép", "sau này", "sau đó", "sinh ra", "sinh thái", "song ngữ", "sáng lập", "sáng tạo", "sát sao", "sân chơi", "sân khấu", "sâu sắc", "sôi nổi", "súc tích", "sắc bén", "sắp xếp", "sẵn có", "sẵn sàng", "số liệu", "số lượng", "sử dụng", "sự kiện", "sự nghiệp", "sự thực", "tham dự", "tham gia", "tham khảo", "thanh mai", "thanh toán", "thao tác", "thay thế", "thay vì", "thay đổi", "theo dõi", "thiết kế", "thiết thực", "thiết yếu", "thoải mái", "thu hút", "thu nhập", "thuyết trình", "thuận lợi", "thuộc lòng", "thành công", "thành tích", "tháng ba", "thân mình", "thân thiện", "thông qua", "thông thường", "thông tin", "thông điệp", "thú vị", "thúc đẩy", "thăng chức", "thư giãn", "thư viện", "thương mại", "thảo luận", "thẩm thấu", "thậm chí", "thật lòng", "thật ra", "thật sự", "thắc mắc", "thế mạnh", "thế nào", "thể hiện", "thị trường", "thời gian", "thời lượng", "thời đại", "thứ ba", "thứ tự", "thừa nhận", "thử thách", "thực hiện", "thực hành", "thực sự", "thực tiễn", "thực tế", "tin cậy", "tin tưởng", "tinh thần", "tinh tế", "tiêu chí", "tiến bộ", "tiến lên", "tiếng nói", "tiếp cận", "tiếp nhận", "tiếp sau", "tiếp theo", "tiếp thu", "tiếp tục", "tiết kiệm", "tiềm năng", "tiềm thức", "toàn bộ", "toàn văn", "trang chủ", "trao đổi", "tri thức", "triết lý", "triển khai", "trong khoảng", "trong lúc", "trong suốt", "trung bình", "truyền cảm", "truyền tải", "truyền đạt", "trái lại", "trái tim", "trì hoãn", "trình bày", "trình diễn", "trình tự", "trí tuệ", "trích dẫn", "trò chuyện", "trôi chảy", "trôi qua", "trước hết", "trước khi", "trước đây", "trường học", "trạng thái", "trả giá", "trả lời", "trải nghiệm", "trị giá", "trọn vẹn", "trọng tâm", "trọng điểm", "trở lại", "trở thành", "trụ cột", "trực diện", "trực tiếp", "trực tuyến", "tuyệt vời", "tuyệt đối", "tài chính", "tài liệu", "tài nguyên", "tài sản", "tác giả", "tác phong", "tâm huyết", "tâm lý", "tìm hiểu", "tìm kiếm", "tìm ra", "tìm thấy", "tình huống", "tích cực", "tính năng", "tính từ", "tóm tắt", "tăng cường", "tăng trưởng", "tư cách", "tư duy", "tư vấn", "tương tác", "tương xứng", "tưởng tượng", "tại chỗ", "tại sao", "tạo ra", "tất cả", "tất yếu", "tận dụng", "tập trung", "tập đoàn", "tỏ ra", "tỏa ra", "tối ưu", "tồn tại", "tổ chức", "tổng hợp", "tổng quan", "tổng quát", "tổng thể", "tức thời", "từ chối", "từ học", "từ tâm", "từ đó", "từ đầu", "tự do", "tự hỏi", "tự nguyện", "tự nhiên", "tự ti", "tự tin", "tự tạo", "tự điền", "tự động", "uy tín", "vai trò", "việc làm", "vui lòng", "vui vẻ", "vì sao", "ví dụ", "vô thức", "văn phòng", "vũ trụ", "vũng tàu", "vấn đề", "vật chất", "vậy nên", "vị thế", "vị trí", "vỗ tay", "vững tin", "xem lại", "xem xét", "xung quanh", "xung đột", "xuất bản", "xuất hiện", "xuất phát", "xuất sắc", "xác lập", "xác minh", "xác nhận", "xác định", "xây dựng", "xứng đáng", "xử lý", "yên tĩnh", "yêu cầu", "yêu thích", "áp dụng", "áp lực", "ú ớ", "ý kiến", "ý nghĩa", "ý tưởng", "ý định", "đa dạng", "đa số", "đa văn", "đi qua", "đi tới", "đi ở", "điền vào", "điều chỉnh", "điều gì", "điều hành", "điều kiện", "điều phối", "điểm vào", "điện thoại", "điện tử", "điệu bộ", "đo lường", "đàm phán", "đào sâu", "đào tạo", "đám đông", "đánh giá", "đánh mất", "đã là", "đòn bẩy", "đó ra", "đóng gói", "đôi khi", "đông nam", "đúc kết", "đúng với", "đăng ký", "đơn vị", "đưa ra", "đưa vào", "được giá", "được thể", "đại học", "đạo nhân", "đảm bảo", "đầu bài", "đầu tay", "đầu tiên", "đầu tư", "đầu từ", "đầy đủ", "đẳng cấp", "đặc biệt", "đặt câu", "đặt hàng", "đề cập", "đề xuất", "để dành", "để lại", "địa chỉ", "địa điểm", "định chế", "định dạng", "định hướng", "định vị", "đối chiếu", "đối mặt", "đối tác", "đối tượng", "đồng hành", "đồng nghiệp", "đồng thời", "đồng ý", "đổi ra", "độc giả", "độc lập", "đội ngũ", "động lực", "đủ điều", "ưu tiên", "ưu đãi", "ước mơ", "ảnh hưởng", "ấn tượng", "ẩn dụ", "ổn định", "ở lại", "ứng dụng"];
  var SET = {};
  for (var i = 0; i < WORDS.length; i++) SET[WORDS[i]] = 1;
  var NBSP = '\u00A0';
  var SKIP_TAGS = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, TEXTAREA: 1, INPUT: 1, CODE: 1, PRE: 1, OPTION: 1 };
  var EDGE = /^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu;
  var ENDS_WORD = /[\p{L}\p{N}]$/u;
  var STARTS_WORD = /^[\p{L}\p{N}]/u;

  function key(w) { return w.replace(EDGE, '').toLowerCase(); }
  function isPair(a, b) {
    if (!ENDS_WORD.test(a) || !STARTS_WORD.test(b)) return false;
    return SET[key(a) + ' ' + key(b)] === 1;
  }

  function glue(text) {
    if (text.indexOf(' ') === -1) return text;
    var parts = text.split(/( +)/); // words at even index, separators at odd index
    var changed = false;
    var i = 0;
    while (i + 2 < parts.length) {
      if (parts[i + 1] === ' ' && isPair(parts[i], parts[i + 2])) {
        parts[i + 1] = NBSP;
        changed = true;
        // từ ghép 3 âm tiết (vd. "truyền cảm hứng", "bắt đầu từ"): nối luôn chữ thứ ba, tối đa 3 chữ
        // trừ khi chữ thứ ba thuộc về cặp sau (vd. "khẳng định | vị thế")
        if (i + 4 < parts.length && parts[i + 3] === ' ' && isPair(parts[i + 2], parts[i + 4]) &&
            !(i + 6 < parts.length && parts[i + 5] === ' ' && isPair(parts[i + 4], parts[i + 6]))) {
          parts[i + 3] = NBSP;
          i += 6;
        } else {
          i += 4;
        }
      } else {
        i += 2;
      }
    }
    return changed ? parts.join('') : text;
  }

  function run() {
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      var pe = node.parentElement;
      if (!pe || SKIP_TAGS[pe.tagName] || pe.isContentEditable) continue;
      var v = node.nodeValue;
      if (v.indexOf(' ') === -1) continue;
      var next = glue(v);
      if (next !== v) node.nodeValue = next;
    }
  }

  var timer = null;
  function schedule() {
    if (timer) return;
    timer = setTimeout(function () { timer = null; run(); }, 60);
  }

  function start() {
    var st = document.createElement('style');
    st.textContent = 'h1,h2,h3,blockquote p{text-wrap:balance}';
    document.head.appendChild(st);
    run();
    if (window.MutationObserver) {
      new MutationObserver(schedule).observe(document.body, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
