# Booking app conventions

- Dùng `#b3121b` cho nút hành động chính và mục điều hướng đang chọn.
- Ngày cho người dùng xem theo `dd/mm/yyyy`; dữ liệu gửi/nhận vẫn là `yyyy-mm-dd`.
- Danh sách phòng và lịch trên hai màn mới phải là các thẻ co giãn theo màn hình, không dùng bảng.
- Trước khi hủy lịch, phải hỏi người dùng xác nhận.
- Sau khi xác nhận hủy, chỉ chuyển trạng thái sang `Đã hủy`; không xóa lịch.
- Chỉ hỗ trợ người dùng thử Nam, không thêm đăng nhập/đăng ký; lịch của tôi chỉ hiện lịch do Nam đặt.
- Không hiển thị ảnh mockup hoặc tự thêm dữ liệu mẫu vào danh sách; phòng và lịch phải lấy từ API.
- Không thêm chức năng tạo, sửa hoặc xóa phòng họp.
