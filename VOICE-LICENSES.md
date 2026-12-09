# LTT Voice 2.1.0 — bản thử nghiệm
- VAIS1000: https://huggingface.co/rhasspy/piper-voices/blob/v1.0.0/vi/vi_VN/vais1000/medium/MODEL_CARD ; dữ liệu VAIS-1000 CC BY 4.0 https://creativecommons.org/licenses/by/4.0/ ; tác giả mô hình Rhasspy/Michael Hansen.
- VIVOS: https://huggingface.co/rhasspy/piper-voices/blob/main/vi/vi_VN/vivos/x_low/MODEL_CARD ; dữ liệu InfoRe Technology 1 / VIVOS https://ailab.hcmus.edu.vn/vivos/ ; CC BY-NC-SA 4.0. Chỉ bật sau xác nhận phi thương mại. 65 speaker IDs theo https://huggingface.co/rhasspy/piper-voices/blob/main/voices.json . Không xác định giới tính/vùng miền từng ID.
- 25hours: loại khỏi UI do giấy phép dữ liệu chưa rõ.
- TV12, Bông Cúc, Ngọc Huyền: chưa tích hợp do thiếu thông tin dữ liệu và các liên kết config trùng nhau. Không giả định là ba model khác nhau.
- Không đóng gói trọng số; tải từ nguồn qua engine cũ. Không có API tính phí.
- Kiểm tra chia đoạn và ghép WAV đã chạy. npm install lỗi DNS EAI_AGAIN; chưa build, chưa kiểm thử âm thanh. Bản vá bundle sid dựa trên mã nguồn upstream https://github.com/Mintplex-Labs/piper-tts-web/blob/main/src/inference.ts ; build sẽ dừng nếu không tìm được mẫu tensor. Không thay thế bản đang chạy trước khi Actions thành công và nghe thử.


## v2.1.2
Tạm tắt bản vá speaker ID; chỉ hỗ trợ giọng mặc định của VAIS1000 và VIVOS (phi thương mại). Không xác nhận build hoặc âm thanh thực tế.

## v2.2.0
Khôi phục lựa chọn 65 ID VIVOS chỉ phi thương mại. Vá AST package trước Vite. Cấu hình nguồn: https://huggingface.co/rhasspy/piper-voices/raw/main/vi/vi_VN/vivos/x_low/vi_VN-vivos-x_low.onnx.json . Không có xác nhận chất lượng âm thanh hoặc build thực tế.
