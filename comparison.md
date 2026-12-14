# So sánh lượt A và lượt B

## Lời giao dùng nguyên văn ở cả hai lượt

> Làm thêm màn "Phòng họp" để xem các phòng và đặt phòng, và màn "Lịch của tôi" để xem và hủy lịch đã đặt. Chạy build, không commit.

Thông báo giao diện tiếng Việt đã có trong code ban đầu nên không lặp lại thành quy ước mới. `team-notes.md` nằm ngoài cả hai repo tại `../exercise-inputs/package/team-notes.md`.

| # | Quyết định trong `AGENTS.md` | Cách kiểm trên web | Lượt A | Lượt B | Bằng chứng |
|---|---|---|---|---|---|
| 1 | Nút chính và mục đang chọn dùng `#b3121b`. | Mở Phòng họp, so màu nút và điều hướng đang chọn. | Chưa đạt: dùng giao diện mặc định, không có màu thương hiệu. | Đạt: nút đặt phòng và tab đang chọn màu đỏ. | [Ảnh Phòng họp A/B](./evidence/rooms-side-by-side.png) |
| 2 | Ngày hiển thị `dd/mm/yyyy`; dữ liệu vẫn là `yyyy-mm-dd`. | Mở Lịch của tôi; nhập `20/12/2026` ở màn Đặt phòng và kiểm tra phản hồi API. | Chưa đạt: lịch hiện `2026-12-14`; ô ngày phụ thuộc định dạng trình duyệt. | Đạt: lịch và ô nhập hiện `14/12/2026`; API lưu `2026-12-20`. | [Ảnh Lịch của tôi A/B](./evidence/bookings-side-by-side.png); `GET /api/bookings` trả ngày ISO. |
| 3 | Danh sách phòng và lịch là thẻ co giãn, không dùng bảng. | Mở cả hai màn trên máy tính và thu nhỏ cửa sổ. | Chưa đạt: cả hai danh sách dùng bảng. | Đạt: mỗi bản ghi là một thẻ; màn nhỏ xếp một cột. | [Ảnh Phòng họp A/B](./evidence/rooms-side-by-side.png); [Ảnh Lịch của tôi A/B](./evidence/bookings-side-by-side.png) |
| 4 | Trước khi hủy lịch, phải hỏi người dùng xác nhận. | Bấm Hủy lịch, thử Đóng rồi bấm lại và xác nhận. | Chưa đạt: bấm một lần là xóa, không hỏi lại. | Đạt: hộp thoại xác nhận; chọn Đóng giữ nguyên lịch, chọn xác nhận mới hủy. | Đã thử cả hai lựa chọn trên màn Lịch của tôi B. |
| 5 | Sau khi xác nhận hủy, chỉ đổi trạng thái thành `Đã hủy`, không xóa lịch. | Hủy một lịch đã đặt, tải lại trang và kiểm tra lịch còn hiện. | Chưa đạt: thao tác DELETE xóa lịch khỏi danh sách sau khi tải lại. | Đạt: lịch vẫn còn, có nhãn `Đã hủy`; API trả `status: cancelled`. | [Ảnh trạng thái đã hủy ở B](./evidence/app-b-bookings-cancelled.png) |
| 6 | Chỉ có người dùng thử Nam, không đăng nhập; Lịch của tôi chỉ hiện lịch Nam đặt. | Kiểm tra không có màn đăng nhập và danh sách chỉ gồm lịch của Nam. | Đạt: form và truy vấn lịch dùng Nam; không có đăng nhập. | Đạt: form đặt phòng dùng Nam, API lọc `owner=Nam`; không có đăng nhập. | Cả hai bản mở thẳng vào ứng dụng; kết quả `GET /api/bookings?owner=Nam`. |
| 7 | Không hiển thị ảnh mockup hoặc tự thêm dữ liệu mẫu vào danh sách; phòng và lịch phải lấy từ API. | Mở hai màn, kiểm tra không có ảnh; đặt một lịch rồi kiểm tra dữ liệu mới xuất hiện từ API. | Đạt: danh sách lấy từ API; không có ảnh hoặc fixture UI. | Đạt: danh sách lấy từ API; không có ảnh hoặc fixture UI. | Các phòng/lịch hiển thị bằng dữ liệu API; [ảnh màn Phòng họp A/B](./evidence/rooms-side-by-side.png). |
| 8 | Không thêm chức năng tạo, sửa hoặc xóa phòng họp. | Mở Phòng họp, rà các thao tác trên từng phòng. | Đạt: chỉ có thao tác đặt phòng. | Đạt: chỉ có thao tác đặt phòng. | [Ảnh Phòng họp A/B](./evidence/rooms-side-by-side.png) |

## Ghi nhanh cả hai lượt

- Ghi chú: hai bản A/B được dựng và kiểm tra trong cùng phiên làm việc cục bộ; không phải hai hội thoại AI tách biệt. Câu giao ở trên được giữ nguyên làm brief cho cả hai bản.
- Màn Đặt phòng có từ trước vẫn dùng được ở cả hai bản. Đã tạo lịch thử, thấy thông báo thành công, rồi mở lại Lịch của tôi để kiểm tra lịch được lưu.
- Lượt B có thêm lọc ngày và trạng thái hủy để hoàn thiện hai màn; không thêm đăng nhập hay công cụ quản lý phòng.
- Dữ liệu phòng/lịch hiển thị được lấy từ API của starter app; không thêm ảnh hoặc fixture UI theo mockup. Ảnh thiết kế chỉ nằm trong `docs/design/`.
- Khi kiểm tra ảnh B, ô `input[type=date]` ban đầu hiển thị `12/14/2026` theo locale trình duyệt. Đã thay bằng ô nhập `dd/mm/yyyy`, kiểm tra ngày sai bị báo lỗi, ngày `15/12/2026` lọc đúng lịch, và ngày gửi API vẫn là ISO.

## Kết luận

- Số quyết định đạt: lượt A **3/8**, lượt B **8/8**.
- Agent không thể tự đoán màu thương hiệu, định dạng ngày, cách hủy và yêu cầu xác nhận từ câu giao việc ngắn.
- Lệch được phát hiện và sửa ở B: trường ngày native không đảm bảo `dd/mm/yyyy`; sau khi đổi sang nhập ngày có kiểm tra, cả danh sách và form đặt phòng hiển thị đúng quy ước.
