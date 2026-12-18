/* Giữ từ ghép tiếng Việt trong tiêu đề không bị tách ra hai dòng
   (vd. "bước / đầu", "tiếp / tục"): thay dấu cách giữa hai âm tiết của từ ghép
   bằng dấu cách không ngắt dòng (U+00A0). Chạy lại khi nội dung đổi (đổi ngôn ngữ,
   mục lục tải bằng JS). Thêm từ mới vào WORDS nếu gặp chỗ rớt dòng khác. */
(function () {
  var WORDS = [
    'ảnh hưởng', 'sức ảnh', 'áp dụng', 'bài nói', 'bản năng', 'bản thân', 'bao nhiêu', 'báo cáo',
    'bằng cấp', 'câu hỏi', 'chân dung', 'năng khiếu', 'những gì', 'nói gì', 'bắt đầu', 'bước đầu', 'cá nhân', 'cảm nhận', 'cân nhắc', 'cấu trúc', 'chấm điểm',
    'chào mừng', 'chia sẻ', 'chung chung', 'chuyên gia', 'chuyên môn', 'chương trình', 'chứng chỉ',
    'con người', 'công thức', 'cộng đồng', 'cốt lõi', 'của bạn', 'cuốn sách', 'cần nói', 'dấu ấn',
    'dễ hiểu', 'dịch vụ', 'diễn thuyết', 'doanh nghiệp', 'doanh thu', 'đáng nhớ', 'đào tạo', 'đăng ký',
    'đặt sách', 'điều gì', 'điều phối', 'định vị', 'đòn bẩy', 'đọc thử', 'đối tác', 'đội ngũ',
    'giá trị', 'giải pháp', 'giới thiệu', 'giọng văn', 'hành động', 'hành trình', 'hệ thống',
    'hình ảnh', 'hoàn chỉnh', 'hoàn thiện', 'hoạt động', 'học viên', 'hợp tác', 'khách hàng',
    'khai giảng', 'khai vấn', 'kết nối', 'kết quả', 'kinh doanh', 'kinh nghiệm', 'không chỉ',
    'không phải', 'lãnh đạo', 'lắng nghe', 'liên hệ', 'lĩnh vực', 'lộ trình', 'lý thuyết', 'mơ hồ',
    'mục tiêu', 'năng lượng', 'niềm tin', 'nội dung', 'người khác', 'người nghe', 'nhận ra',
    'phản hồi', 'phát triển', 'quan tâm', 'quản lý', 'quốc tế', 'quyết định', 'quy trình', 'rào cản',
    'rõ ràng', 'sân khấu', 'song ngữ', 'sự kiện', 'tài liệu', 'tâm lý', 'tham gia', 'thay đổi',
    'thăng chức', 'thật sự', 'thế nào', 'thông điệp', 'thu hút', 'thu nhập', 'thực hành', 'thực tế',
    'thương mại', 'thường gặp', 'tiến bộ', 'tiến lên', 'tiếp theo', 'tiếp tục', 'tin chọn',
    'tinh chỉnh', 'tính năng', 'trải nghiệm', 'tri thức', 'trọng điểm', 'tự nhiên', 'tự tin',
    'tư vấn', 'xây dựng'
  ];
  var SELECTOR = 'h1,h2,h3,h4,blockquote,.proof-number,.proof-strip-title,.t-hero-title,.hero-title';
  var NBSP = '\u00A0';
  var rules = WORDS.map(function (w) {
    var parts = w.split(' ');
    return new RegExp('(^|[^\\p{L}])(' + parts[0] + ') (' + parts[1] + ')(?=$|[^\\p{L}])', 'giu');
  });

  function glue(text) {
    var out = text;
    for (var i = 0; i < rules.length; i++) {
      out = out.replace(rules[i], '$1$2' + NBSP + '$3');
    }
    return out;
  }

  function run() {
    var els = document.querySelectorAll(SELECTOR);
    for (var i = 0; i < els.length; i++) {
      var walker = document.createTreeWalker(els[i], NodeFilter.SHOW_TEXT);
      var node;
      while ((node = walker.nextNode())) {
        if (node.nodeValue.indexOf(' ') === -1) continue;
        var next = glue(node.nodeValue);
        if (next !== node.nodeValue) node.nodeValue = next;
      }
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
