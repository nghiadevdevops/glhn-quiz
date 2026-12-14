# Ôn thi Giáo lý Hôn nhân (GLHN)

Web tĩnh để ôn 36 câu hỏi Giáo lý Hôn nhân Công giáo — https://nghiadevdevops.github.io/glhn-quiz/

## Hai kiểu làm bài

- **Trắc nghiệm** — chọn 1 trong 4 phương án; thứ tự câu hỏi và thứ tự phương án đều được xáo mỗi lượt.
  Chọn xong hiện ngay đúng/sai kèm đáp án và ghi chú.
- **Tự luận** — tự gõ câu trả lời (hoặc trả lời trong đầu rồi để trống), bấm **Xem đáp án** (Ctrl + Enter).
  App so câu trả lời với các *ý chính* của đáp án (không phân biệt dấu, hiểu viết tắt `ko`, `đc`, `vc`, `gd`, `1v1c`…),
  tô xanh ý đã nêu, đỏ ý còn thiếu, gợi ý đạt/chưa đạt. Bạn tự chấm bằng nút **Tôi trả lời đúng** / **Chưa đúng** (phím 1 / 2).

## Tuỳ chọn

- Phạm vi: tất cả · câu quan trọng (★, có `****` trên tờ giấy) · câu ghi “Tự luận” trên giấy · câu làm sai gần nhất.
- Số câu mỗi lượt: 10, 20 hoặc hết phạm vi. Cuối bài có danh sách câu sai và nút **Làm lại câu sai**.
- **Xem đáp án / ôn tập**: tìm kiếm (gõ không dấu cũng được), chế độ che đáp án để tự kiểm tra.
- Tiến độ lưu trong `localStorage` của trình duyệt, không cần đăng nhập.

## Dữ liệu

Câu hỏi, đáp án, phương án nhiễu và ý chính nằm trong [`questions.js`](questions.js)
(`window.QUESTIONS` và `window.KEYPOINTS`). Câu gắn nhãn **tham khảo** là câu mà tờ giấy không ghi đáp án
(chỉ ghi số tham chiếu hoặc “Tự luận”) — đáp án được soạn theo giáo huấn Hội Thánh, nên đối chiếu lại với sách/cha giảng.

Chạy local: mở `index.html` bằng trình duyệt, hoặc phục vụ thư mục này bằng bất kỳ web server tĩnh nào.
