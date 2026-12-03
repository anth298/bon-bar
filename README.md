<div align="center">

# BÔN BAR

### PARTY BAR AT HOME

*Stay in. Cheers out.*

Một playlist hay, vài người bạn thân và cocktail đúng gu.<br>
Mang trải nghiệm quầy bar về không gian của riêng bạn.

[![Live website](https://img.shields.io/badge/LIVE-WEBSITE-286861?style=for-the-badge&logo=cloudflare&logoColor=white)](https://bon-bar.pages.dev/)
![HTML](https://img.shields.io/badge/HTML5-A44732?style=flat-square&logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS3-286861?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/Vanilla_JS-E7BD65?style=flat-square&logo=javascript&logoColor=161B1B)
![Tailwind](https://img.shields.io/badge/Tailwind_CSS-286861?style=flat-square&logo=tailwindcss&logoColor=white)

<img src="assets/images/hero/cocktail-poster.webp" alt="BÔN BAR vintage cocktail artwork" width="460">

[Trải nghiệm](#the-experience) · [Kiến trúc](#project-structure) · [Chạy local](#local-development) · [Triển khai](#deployment)

</div>

---

## The Experience

BÔN BAR là landing page dành cho dịch vụ cocktail và home party. Website kết hợp menu tương tác, giỏ tiệc và phiếu đặt tiệc trong một trải nghiệm mang phong cách retro.

<table>
<tr>
<td width="33%" align="center"><img src="assets/images/experience/private-bar.webp" width="240" alt="Bar tại nhà"></td>
<td width="33%" align="center"><img src="assets/images/experience/dispenser.webp" width="240" alt="Bình cocktail vòi rót"></td>
<td width="33%" align="center"><img src="assets/images/experience/party-kit.webp" width="240" alt="Party kit"></td>
</tr>
<tr>
<td align="center"><b>Bar tại nhà.</b><br>Không gian của bạn, cuộc vui của bạn.</td>
<td align="center"><b>Rót theo mood.</b><br>Tự tay rót, tự do nâng ly.</td>
<td align="center"><b>Chơi tới vui.</b><br>Chia bài, nâng ly, chuyện trò.</td>
</tr>
</table>

### Features

| Feature | Description |
| :--- | :--- |
| **Signature menu** | Sáu món cocktail, bộ lọc theo vibe và thông tin hương vị. |
| **Interactive artwork** | SVG animation riêng theo món đang được chọn, độc lập với số lượng trong giỏ. |
| **Party Mix** | Thêm, giảm món và tính tổng tạm tính. |
| **Quick booking** | Chọn khu vực, địa chỉ, ngày giờ và ghi chú cho buổi tiệc. |
| **Order handoff** | Tạo nội dung phiếu tiệc để gửi qua Zalo hoặc ứng dụng email. |
| **Responsive UI** | Bố cục desktop và mobile, artwork WebP và hiệu ứng CSS. |

## Art Direction

Thiết kế lấy cảm hứng từ poster vintage, đĩa than và tranh gouache. Typography, màu giấy ấm, đường viền mực và chuyển động nhẹ tạo nên nhận diện xuyên suốt.

| Terracotta | Deep Teal | Mustard | Cream | Ink |
| :---: | :---: | :---: | :---: | :---: |
| ![Terracotta](https://img.shields.io/badge/%20-A44732?style=for-the-badge) | ![Teal](https://img.shields.io/badge/%20-286861?style=for-the-badge) | ![Mustard](https://img.shields.io/badge/%20-E7BD65?style=for-the-badge) | ![Cream](https://img.shields.io/badge/%20-FAF1E4?style=for-the-badge) | ![Ink](https://img.shields.io/badge/%20-161B1B?style=for-the-badge) |
| `#A44732` | `#286861` | `#E7BD65` | `#FAF1E4` | `#161B1B` |

**Typography:** Fraunces · Cormorant Garamond · Plus Jakarta Sans · Caveat · Space Mono.

Bảng màu trên là các màu nhận diện tiêu biểu, không phải danh sách đầy đủ mọi CSS token.

## Project Structure

```text
bon-bar/
├── index.html                     # Page markup & SEO metadata
├── assets/
│   └── images/
│       ├── brand/
│       │   ├── good-company.webp   # Legacy banner artwork
│       │   ├── retro-poster-01.webp # Current poster artwork
│       │   └── retro-paper.webp    # Full-width paper texture
│       ├── experience/
│       │   ├── private-bar.webp
│       │   ├── dispenser.webp
│       │   └── party-kit.webp
│       └── hero/
│           └── cocktail-poster.webp
├── css/
│   ├── utilities.css             # Compiled Tailwind utilities
│   ├── motion.css                # Motion and warm palette
│   └── site.css                    # Layout, components & motion
├── js/
│   ├── data/
│   │   └── cocktails.js            # Product catalog
│   ├── app.js                     # Menu, cart & booking logic
│   ├── calendar.js                # Calendar interactions
│   ├── motion.js                 # Viewport-triggered motion
│   └── receipt-print.js          # Receipt feed and print updates
├── .gitignore
└── README.md
```

Static-first architecture: HTML, CSS và Vanilla JavaScript. Không cần framework frontend, package manager hay build pipeline. Các SVG cocktail được giữ trong logic render để hỗ trợ animation từng vật thể.

## Local Development

**Yêu cầu:** Git (nếu clone repository), Python 3 hoặc một static HTTP server tương đương, trình duyệt hiện đại. CSS được đóng gói sẵn; Internet chỉ cần để tải Google Fonts và các liên kết bên ngoài.

```bash
git clone https://github.com/anth298/bon-bar.git
cd bon-bar
python -m http.server 8000
```

Mở **http://localhost:8000**. Nếu dùng Windows và lệnh `python` không khả dụng, thử `py -m http.server 8000`. Với repository private, cần quyền truy cập GitHub.

### Where to make changes

| Muốn cập nhật | File |
| :--- | :--- |
| Nội dung, section, metadata | `index.html` |
| Giá, tên món, hương vị | `js/data/cocktails.js` |
| Menu, giỏ tiệc, gửi phiếu | `js/app.js` |
| Datepicker | `js/calendar.js` |
| Màu, font, responsive, animation | `css/site.css`, `css/motion.css` |
| Artwork | `assets/images/` |

## Deployment

Website được thiết kế để chạy trực tiếp trên **Cloudflare Pages**, kết nối GitHub.

| Setting | Value |
| :--- | :--- |
| Production branch | `main` |
| Framework preset | `None` |
| Build command | *(leave empty)* |
| Build output directory | Repository root (`/`) |
| Root directory | Default |

```text
Local changes → GitHub (main) → Cloudflare Pages → Website
```

```bash
git add .
git commit -m "feat: update home party experience"
git push origin main
```

Khi Git Integration và production deployments được bật, push lên `main` sẽ kích hoạt deploy mới. Giữ `index.html` ở thư mục gốc repository; không upload nguyên file ZIP.

## Before Going Live

- [ ] Kiểm tra menu, filter, animation khi chọn món và giỏ tiệc trên desktop/mobile.
- [ ] Kiểm tra ngày giờ, khu vực giao hàng và validation phiếu tiệc.
- [ ] Cập nhật đường dẫn Zalo/Facebook thực tế; source hiện dùng URL chung của các nền tảng.
- [ ] Xác nhận email nhận đơn và thử gửi phiếu từ thiết bị thật.
- [ ] Kiểm tra ảnh, font, đường dẫn asset và deployment production.

> **Booking scope:** Website tạo phiếu đặt tiệc ở phía trình duyệt, không có backend lưu đơn hoặc cổng thanh toán. Zalo mở trang liên hệ sau thao tác sao chép nội dung; email sử dụng `mailto:`. Việc đặt tiệc vẫn cần khách gửi và BÔN BAR xác nhận.

## Artwork & Assets

Artwork Experience được tạo bằng AI theo định hướng minh họa vintage; không sao chép trực tiếp ảnh tham khảo. Giữ ảnh trong thư mục assets để thuận tiện thay thế, tối ưu và quản lý. Không có giấy phép mã nguồn mở được khai báo trong project hiện tại.

---

<div align="center">

**BÔN BAR** · Cocktail & Home Party<br>
*Good times. Your way.*

<sub>Built for nights worth staying in.</sub>

</div>

## Warm Editorial · Receipt Print

Phiên bản này giữ gam kem, hồng đất, mustard và terracotta; xanh logo chỉ là điểm nhấn. CSS utility được đóng gói sẵn trong `css/utilities.css` (không cần Tailwind CDN hoặc build). `css/motion.css` chứa các hiệu ứng chuyển động; `js/receipt-print.js` quản lý hiệu ứng in khi giỏ thay đổi. Khi thêm món đầu tiên, hiệu ứng chờ đến lúc Party Mix hiện trên màn hình rồi mới chạy. Giấy đi xuống qua đầu in cố định, mép giấy trắng xuất hiện trước chữ. Các lần cập nhật sau chỉ quét lại dòng thay đổi và tổng tiền. Chế độ giảm chuyển động của hệ điều hành được tôn trọng.
