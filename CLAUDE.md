# Innobrand — Website giới thiệu dịch vụ truyền thông

## Tổng quan

Website công ty cho **Innobrand**, giới thiệu các dịch vụ trong mảng truyền thông (truyền thông thương hiệu, marketing, sản xuất nội dung, quan hệ công chúng, v.v.). Mục tiêu: trông tối giản, hiện đại, chuyên nghiệp — giống các trang B2B/SaaS cao cấp (tham khảo style của vercel.com), không phải kiểu agency truyền thông màu mè, ảnh stock dày đặc.

Design system ở phần dưới là spec ban đầu dùng để dựng site. Phần **"Kiến trúc thực tế"** và **"Lệnh & quy trình phát triển"** mô tả đúng trạng thái code hiện có — đọc 2 phần đó trước khi sửa code, vì một vài điểm đã khác so với đề xuất ban đầu (xem chú thích "Lệch so với spec ban đầu" trong mục Tech stack).

## Thông tin công ty

Nguồn: [innobrand.net](https://innobrand.net/) — dùng để viết nội dung thật cho site, không bịa thông tin khác.

- **Tên đầy đủ:** Công ty Truyền thông & Sự kiện Innobrand
- **Slogan:** "Chấp cánh thương hiệu" / "Chấp cánh cho thương hiệu Việt"
- **Sứ mệnh:** Hỗ trợ doanh nghiệp khởi nghiệp, doanh nghiệp nhỏ và vừa đáp ứng nhu cầu truyền thông và xây dựng thương hiệu.
- **Tầm nhìn:** Biến doanh nghiệp khởi nghiệp thành thương hiệu lớn mạnh, xây dựng quan hệ và phát triển bền vững hàng đầu Việt Nam.
- **Điểm mạnh:** Hơn 5 năm kinh nghiệm truyền thông, đã tổ chức hơn 120 sự kiện (khu vực/quốc tế), đội ngũ chuyên nghiệp & sáng tạo, chi phí hợp lý, cam kết đúng thời hạn.

### Dịch vụ
1. **Ấn phẩm truyền thông** — Brochure, Catalogue, Poster, Tờ gấp, Bao bì sản phẩm, Profile công ty.
2. **KOL Marketing** — Review sản phẩm/dịch vụ, tổ chức sự kiện, sản xuất video quảng cáo, Media Booking.
3. **Quà tặng doanh nghiệp** — Balo/Móc khóa, Áo khoác/Áo mưa, Bộ ly/Cốc/Chén, Bút cao cấp, Sổ da/USB, Mũ bảo hiểm.
4. **Thiết kế thương hiệu** — Logo, đăng ký nhãn hiệu, sáng tác slogan, bộ nhận diện thương hiệu, đặt tên thương hiệu.
5. **Truyền thông online** — Content marketing, xây dựng/quản trị kênh, chạy quảng cáo, thiết kế website.

### Khách hàng/đối tác
Đa ngành: F&B, nông nghiệp, bất động sản, logistics.

### Thông tin liên hệ
- **Email:** innobrandcompany@gmail.com
- **Điện thoại:** 0974 7676 01 (Mr. Khoa)
- **Địa chỉ:** Vườn ươm doanh nghiệp tỉnh Trà Vinh, 126 Nguyễn Thiện Thành, TP. Trà Vinh, tỉnh Trà Vinh
- **Social:** Facebook, Twitter, Instagram, YouTube

## Tech stack

- **HTML/CSS/JS thuần**, không framework, không build step.
- Không cài thêm CSS framework (Tailwind/Bootstrap...) trừ khi được yêu cầu — design system riêng ở dưới đủ để cover toàn site.
- JS chỉ dùng cho: toggle menu mobile, smooth scroll, animation nhẹ khi scroll (intersection observer), form contact validation. Không thêm lib ngoài nếu không cần.

> **Lệch so với spec ban đầu:** site đã triển khai thực tế là **single-page** (`index.html` duy nhất, các "trang" Dịch vụ/Dự án/Giới thiệu/Liên hệ là section trong cùng file, điều hướng bằng anchor `#id`), không phải multi-page như đề xuất ban đầu ở trên. Cũng không có `assets/fonts/` — font load qua Google Fonts CDN (`<link>` trong `<head>`).

## Kiến trúc thực tế

- **`index.html`**: 1 file duy nhất, các section theo đúng thứ tự DOM: `header.nav` → `section.hero` → `section.partners` (marquee logo đối tác) → `section.services-overview#dich-vu` (timeline so le) → `section.showcase#du-an` (gallery "Thành phẩm thực tế") → `section.about#gioi-thieu` (honeycomb + stats) → `footer#lien-he`. Nav/footer link tới các section này bằng anchor, không phải file riêng.
- **CSS chia 4 file theo tầng, load đúng thứ tự này trong `<head>`** (thứ tự quan trọng vì ảnh hưởng cascade — xem mục "reduced-motion" dưới): `variables.css` (design token) → `base.css` (reset + global override, gồm cả khối `@media (prefers-reduced-motion: reduce)` dùng chung toàn site) → `components.css` (button, nav, marquee, card, footer — tái dùng nhiều nơi) → `style.css` (layout riêng từng section, theo thứ tự xuất hiện trong `index.html`).
- **Hệ thống reveal-on-scroll dùng chung** (`assets/js/main.js`): mọi phần tử cần fade-in-on-scroll gắn class `reveal`; phần tử cha bọc nhóm gắn `reveal-group` để được tự động gán `--reveal-delay` tăng dần theo thứ tự DOM (stagger). 1 `IntersectionObserver` global (threshold 0.15) thêm class `is-visible` rồi unobserve — chạy 1 lần. Thêm section mới chỉ cần gắn đúng 2 class này, không cần sửa JS.
- **Quy ước animation theo hướng riêng** (ví dụ thẻ trượt từ trái/phải trong timeline dịch vụ): định nghĩa selector 2-class cụ thể hơn (ví dụ `.timeline__item--left.reveal`) để override transform của `.reveal` gốc — đồng thời PHẢI thêm override tương ứng trong khối `prefers-reduced-motion` ở `base.css` (vì `base.css` load trước `style.css`, nếu không reduced-motion sẽ bị rule sau đè ngược lại).
- **Cache-busting**: mọi `<link>`/`<script>` CSS/JS trong `index.html` có query string `?v=N` giống nhau — phải tăng N mỗi khi sửa bất kỳ file CSS/JS, nếu không browser có thể giữ cache cũ.
- **Ảnh**: `assets/img/partners/` (logo đối tác cho marquee), `assets/img/gallery/` (ảnh thành phẩm thực tế), còn lại để rời trong `assets/img/` (logo, ảnh case study lẻ).

## Lệnh & quy trình phát triển

Không có build/lint/test step. Quy trình thực tế khi sửa code:

1. **Xem trực tiếp**: mở `index.html` bằng double-click, hoặc chạy local server (cần khi test thử với JS fetch/module, hoặc để screenshot bằng headless Chrome — xem bước 2):
   ```
   python3 -m http.server 8765
   ```
   rồi mở `http://localhost:8765/index.html`.
2. **Verify bằng screenshot (bắt buộc sau mỗi thay đổi lớn, xem "Quy tắc bắt buộc" dưới)** — dùng Chrome headless, vì đây là cách duy nhất để xác nhận layout/animation thực tế thay vì đoán qua code:
   ```
   google-chrome --headless=new --disable-gpu --hide-scrollbars \
     --window-size=1440,1000 --screenshot=out.png \
     --virtual-time-budget=5000 http://localhost:8765/index.html
   ```
   Vài điểm cần biết khi dùng cách này:
   - **Sàn kích thước viewport ~500px**: yêu cầu `--window-size` nhỏ hơn (ví dụ 390 cho mobile) vẫn có thể bị Chrome render ở innerWidth≈500 — luôn xác nhận `window.innerWidth` thật (qua debug overlay, xem dưới) trước khi kết luận có lỗi tràn/lệch ở mobile, đừng chỉ tin theo kích thước ảnh xuất ra.
   - **`.hero{min-height:calc(100vh-64px)}` che mất phần dưới trang** khi screenshot ở viewport cao: muốn xem section bên dưới hero, phải tạm chèn `<style>.hero{min-height:auto!important}</style>` vào 1 **bản copy tạm** của `index.html` (backup file gốc trước, restore lại ngay sau khi chụp xong — không để sót style/script debug trong file thật).
   - Khi cần đo chính xác (vị trí, màu, opacity...) thay vì đoán qua ảnh, chèn tạm 1 `<script>` đọc `getComputedStyle()`/`getBoundingClientRect()` rồi in ra 1 div debug, screenshot, rồi xoá — đáng tin hơn nhiều so với ước lượng bằng mắt trên ảnh chụp.
3. **Kiểm tra reduced-motion**: Chrome có thể giả lập qua DevTools, hoặc kiểm bằng `getComputedStyle` (animation-duration/transform) sau khi set `prefers-reduced-motion` qua DevTools rendering emulation — không có cờ command-line tương đương đáng tin cậy.

## Design system (tham khảo từ ảnh mẫu — style Vercel.com)

### Nguyên tắc chung
- Tối giản tối đa: nền trắng/trắng ngà, chữ đen, rất ít màu. Không gradient sặc sỡ, không bo tròn quá đà, không shadow nặng.
- Whitespace rộng rãi — section padding lớn (80–140px theo chiều dọc trên desktop).
- Mỗi section thường có pattern: **headline lớn + 1 đoạn mô tả ngắn bên cạnh hoặc dưới**, sau đó là phần nội dung minh hoạ (ảnh/card/list).
- Phân chia section bằng border mỏng 1px màu xám nhạt, không dùng box-shadow để tách block.

### Màu sắc
- Nền chính: `#ffffff` hoặc `#fafafa`.
- Chữ chính: `#000000` (headline), `#666666`–`#888888` (mô tả phụ, caption).
- Border/divider: `#eaeaea` / `#e5e5e5`, dày 1px.
- Nút chính (primary): nền đen `#000`, chữ trắng.
- Nút phụ (secondary/outline): nền trắng, border 1px đen/xám, chữ đen.
- Màu nhấn: chỉ 1 điểm nhấn duy nhất trên toàn site — một vùng gradient mềm (hồng/tím/xanh/lục pha loãng, dạng radial blob mờ) đặt phía sau 1 hình khối đen (logo hoặc icon hình học) ở hero. Không lạm dụng màu ở nơi khác — đây là điểm "wow" duy nhất, phần còn lại của site vẫn đen-trắng.

### Typography
- Font chính: sans-serif hình học, đậm, hiện đại (kiểu Geist/Inter/Helvetica Neue). Dùng 1 font family duy nhất cho toàn site, không pha nhiều font.
- Headline section: rất lớn (48–96px desktop), `font-weight: 600–700`, letter-spacing hơi âm (tight), line-height sát.
- Mô tả/secondary text cạnh headline: nhỏ, thường, có thể dùng **font monospace** cho các đoạn label/feature/tagline ngắn (viết HOA, letter-spacing rộng) — đây là chi tiết signature của style này, ví dụ: "DỊCH VỤ", "GIẢI PHÁP TRUYỀN THÔNG TOÀN DIỆN".
- Body text: sans-serif thường, `#444`–`#666`, dễ đọc, không quá nhỏ (15–17px).

### Components
- **Nav**: thanh mỏng, sticky top, logo bên trái (đơn sắc/đen), vài link text ở giữa hoặc trái, 1–2 nút CTA bên phải (1 nút outline + 1 nút đen filled). Không mega-menu phức tạp.
- **Button**: pill hoặc rounded nhẹ (6–8px), 2 biến thể — đen filled (primary) và outline xám/đen (secondary). Hover: đổi opacity hoặc invert nhẹ, không hiệu ứng màu mè.
- **Hero**: headline lớn bên trái, mô tả ngắn + CTA bên dưới hoặc bên phải; có thể có vùng gradient blob + hình khối đen làm điểm nhấn thị giác. Dưới hero: dãy logo khách hàng/đối tác dạng grayscale, căn đều, ngăn cách bằng border trên.
- **Section "X cho Y"**: headline lớn 1 từ/cụm ngắn (như "Apps", "Platforms" trong ảnh mẫu) + mô tả nhỏ bên cạnh, dưới là ảnh minh hoạ/case study trong khung có border mỏng, bo góc nhẹ.
- **Pull-quote stat**: dạng "X powers Y" — tên khách hàng/đối tác bold + câu mô tả ngắn, kèm danh sách feature dạng list, label viết hoa monospace.
- **Card lưới (grid 2 cột)**: dùng cho phần tin tức/case study, border mỏng giữa các card, có thể có pattern nền dot-grid mờ làm họa tiết trang trí phía sau text.
- **Footer**: nhiều cột link, label cột viết hoa nhỏ, link màu xám, hover đen. Trên cùng có thể có 1 CTA section "Bắt đầu hợp tác với Innobrand".

### Layout
- Container max-width ~1280–1400px, padding ngang responsive (24px mobile, 64–96px desktop).
- Grid 2 cột phổ biến cho hero/section (ví dụ 60/40 hoặc 50/50).
- Breakpoint chính: mobile (<768px) — chuyển toàn bộ layout 2 cột thành 1 cột, giảm cỡ headline xuống ~32–40px.

## Nội dung & ngôn ngữ

- Toàn bộ nội dung site bằng **tiếng Việt** (trừ tên brand, tên sản phẩm/dịch vụ tiếng Anh nếu khách hàng dùng vậy).
- Giọng văn: ngắn gọn, tự tin, chuyên nghiệp — tránh văn quảng cáo sáo rỗng. Câu headline ngắn (1 dòng), câu mô tả phụ tối đa 2 dòng.
- Cấu trúc trang gợi ý: Trang chủ (hero + dịch vụ nổi bật + case study + đối tác + CTA) → Dịch vụ (chi tiết từng mảng truyền thông) → Dự án/Case study → Giới thiệu → Liên hệ.

## Quy ước code

- HTML: semantic tags (`header`, `nav`, `main`, `section`, `footer`), class đặt tên theo BEM hoặc kebab-case rõ nghĩa (`hero__title`, `card-grid`), không inline style.
- CSS: dùng CSS variables trong `variables.css` cho màu, font, spacing — không hardcode giá trị lặp lại trong các file khác.
- Không dùng `!important`, không nested selector quá sâu.
- Ảnh: tối ưu kích thước trước khi thêm vào `assets/img/`, dùng `alt` text tiếng Việt mô tả đúng nội dung.

## Quy tắc bắt buộc

- **Sau mỗi thay đổi lớn (thêm/sửa section, đổi layout, đổi màu/font...), phải chụp screenshot trang và so sánh với design gốc (ảnh mẫu Vercel-style)** trước khi báo là xong. Nếu lệch (spacing, tỷ lệ chữ, màu...), sửa lại ngay rồi chụp lại.
- **Website phải mobile-friendly**: mọi section dựng ra phải test ở ít nhất 1 breakpoint mobile (<768px) bằng screenshot, không chỉ dựa vào CSS responsive viết trên giấy. Layout 2 cột phải chuyển 1 cột, chữ/nút phải còn đọc/bấm được, không bị vỡ hoặc tràn ngang.
- **Mỗi section phải có animation khi scroll** (ví dụ fade-in + dịch nhẹ lên khi section xuất hiện trong viewport, dùng `IntersectionObserver` trong `main.js`, không dùng lib animation ngoài nặng nề). Animation phải nhẹ, nhanh (~300–500ms), đúng tinh thần tối giản — tuyệt đối không hiệu ứng giật, nảy quá đà.
