# LTT Voice v2.2.0 – kiểm thử đa giọng
Kế thừa v2.1.2. VAIS1000 mặc định; tích xác nhận phi thương mại để mở 65 ID VIVOS. Mỗi lựa chọn gửi ID riêng vào worker và tensor sid của Piper. Không xác định giới tính/vùng miền. Không có model mới ngoài hai model cũ. Không có giới hạn ký tự/lượt ở cấp ứng dụng; RAM, dung lượng WAV và trình duyệt vẫn là giới hạn thực tế.

Upload toàn bộ file (kể cả .github) vào repository đang chạy v2.1.2. Pages source: GitHub Actions. Build vá engine đã cài trước Vite, không vá sid trong bundle nén. Nếu cấu trúc package không khớp, build dừng. Kiểm tra bằng cùng một câu với VIVOS 01, 02, 23, 65; nghe và so sánh WAV. Không dùng VIVOS thương mại. Xem VOICE-LICENSES.md.

Đã chạy kiểm thử AST với fixture, truyền ID tensor giả lập, bảo toàn văn bản và ghép WAV. Chưa cài npm/build thực tế do DNS; chưa tổng hợp âm thanh thực tế. Đây là bản kiểm thử, không phải bản nghiệm thu.
