/* Danh sách bài tập của sách S-PEAK!. 
   "slug" nằm trong mã QR in trên sách: KHÔNG đổi sau khi sách đã in.
   Thêm/bớt bài: sửa ở đây VÀ trong danh sách BAI_TAP của Google Apps Script. */
window.SPEAK_BAI_TAP = [
  { slug: 'speaking-canvas', ch: 1, title: 'Speaking Canvas', desc: 'Bản đồ bài nói để trống, dùng xuyên suốt cuốn sách.' },
  { slug: 'audience-scan', ch: 2, title: 'Audience Scan', desc: 'Sáu câu hỏi để kiểm tra bạn hiểu người nghe đến đâu.' },
  { slug: 'cau-chao-mung', ch: 3, title: 'Câu chào mừng', desc: 'Viết câu chào để người nghe biết họ đang ở đúng nơi.' },
  { slug: 'cau-mo-dau', ch: 3, title: 'Câu mở đầu X - Y - Z', desc: 'Xác định X, Y, Z và ghép thành câu mở đầu thu hút.' },
  { slug: 'cau-hoi-tuong-tac', ch: 3, title: 'Hai câu hỏi tương tác', desc: 'Chuyển hai mong muốn của người nghe thành hai câu hỏi Yes-Yes.' },
  { slug: 'muc-tieu', ch: 3, title: 'Mục tiêu tối thượng', desc: 'Chốt điều người nghe có thể làm được sau bài nói.' },
  { slug: 'vision', ch: 4, title: 'Khám phá tầm nhìn (Vision)', desc: 'Tìm lý do sâu hơn khiến bạn đứng trước người nghe.' },
  { slug: 'expertise', ch: 4, title: 'Xác định chuyên môn (Expertise)', desc: 'Chọn tối đa ba dữ kiện tạo niềm tin với người nghe.' },
  { slug: 'signature', ch: 4, title: 'Xác định điểm đặc trưng (Signature)', desc: 'Chọn từ khóa hoặc hình ảnh để người nghe nhớ về bạn.' },
  { slug: 'gioi-thieu-ves', ch: 4, title: 'Hoàn thiện phần giới thiệu VES', desc: 'Ghép Vision, Expertise và Signature thành một phần giới thiệu.' },
  { slug: 'cau-chuyen-dtr', ch: 5, title: 'Câu chuyện cá nhân DTR', desc: 'Viết câu chuyện theo ba bước Down, Turn, Rise.' },
  { slug: 'ba-rao-can', ch: 7, title: 'Ba rào cản của người nghe', desc: 'Liệt kê rồi chọn ra ba rào cản quan trọng nhất.' },
  { slug: 'kho-giai-phap', ch: 8, title: 'Mở rộng kho giải pháp', desc: 'Viết ra mọi cách bạn có thể giúp người nghe vượt rào cản.' },
  { slug: 'ba-giai-phap', ch: 8, title: 'Chọn ba giải pháp', desc: 'Chấm điểm, lựa chọn và ghép cặp rào cản với giải pháp.' },
  { slug: 'mo-hinh', ch: 8, title: 'Nâng cấp thành mô hình', desc: 'Biến ba giải pháp thành một mô hình dễ nhớ.' },
  { slug: 'chon-cau-chuyen', ch: 9, title: 'Chọn một câu chuyện', desc: 'Tìm câu chuyện minh họa cho rào cản hoặc giải pháp.' },
  { slug: 'tao-cau-hoi', ch: 9, title: 'Tạo một câu hỏi', desc: 'Viết câu hỏi giúp người nghe suy nghĩ sâu hơn.' },
  { slug: 'tim-du-lieu', ch: 9, title: 'Tìm một dữ liệu', desc: 'Chọn con số có nguồn tin cậy để củng cố luận điểm.' },
  { slug: 'cau-khang-dinh', ch: 9, title: 'Câu trích dẫn hoặc khẳng định', desc: 'Viết một câu làm sáng tỏ nội dung cốt lõi.' },
  { slug: 'tim-hinh-anh', ch: 9, title: 'Tìm một hình ảnh ẩn dụ', desc: 'Giải thích điều khó bằng một hình ảnh quen thuộc.' },
  { slug: 'the-one-thing', ch: 10, title: 'The One Thing', desc: 'Chọn một thông điệp duy nhất để người nghe mang về.' },
  { slug: 'call-to-action', ch: 10, title: 'Call to Action', desc: 'Viết lời mời theo cấu trúc VOT hoặc TVO.' },
  { slug: 'ghep-bai-noi', ch: 11, title: 'Ghép Signature Talk', desc: 'Nối các phần bằng câu dẫn và kiểm tra mạch bài nói.' },
  { slug: 'phan-tich-bai-mau', ch: 11, title: 'Phân tích bài nói mẫu', desc: 'Nhận diện các công cụ của sách trong bài nói của một học viên.' }
];
