# Dòng Thời Gian Thức Tỉnh

Game nhập vai học lịch sử dạng điều tra dòng thời gian. Người chơi bước qua 5 cổng thời gian, theo dõi câu chuyện qua từng chương và xác thực 15 mốc dữ kiện lịch sử bằng các lựa chọn trắc nghiệm có phản hồi tức thì.

## Tổng Quan

`Dòng Thời Gian Thức Tỉnh` được xây dựng như một trải nghiệm RPG sci-fi nghiêm túc:

- 5 chương tương ứng với 5 cổng thời gian.
- 15 câu hỏi, mỗi chương có 3 câu.
- Mỗi câu hỏi có lời dẫn chuyện riêng, không phải quiz rời rạc.
- Mỗi câu có 4 lựa chọn: đúng nhất, gần đúng và 2 lựa chọn sai lệch.
- Đáp án được đảo vị trí khi chơi, nên đáp án đúng không cố định ở A.
- Người chơi có chỉ số độ ổn định dòng thời gian và dữ kiện khôi phục.
- Điểm được gửi lên Google Sheets thông qua Google Apps Script.

## Bối Cảnh 5 Chương

1. **Khe Nứt Thuộc Địa**  
   Hầm/kho lưu trữ thuộc địa, bản đồ Đông Dương nứt vỡ, các lớp dữ kiện về mâu thuẫn xã hội và khủng hoảng đường lối cứu nước.

2. **Hải Trình 1911**  
   Cảnh biển và boong tàu, tuyến hải trình từ Bến Nhà Rồng sang phương Tây, dẫn tới bước ngoặt tìm thấy con đường cách mạng vô sản.

3. **Mạng Truyền Bá**  
   Thành phố dữ kiện báo chí, nhà in, node truyền tin và các hoạt động chuẩn bị tư tưởng, lý luận, tổ chức.

4. **Nút Hợp Nhất 1930**  
   Phòng chỉ huy tam giác, ba luồng năng lượng cộng sản hội tụ, tái hiện yêu cầu hợp nhất thành một Đảng duy nhất.

5. **Thời Cơ Tháng Tám**  
   Bản đồ chiến dịch toàn cảnh, các điểm khởi nghĩa lan rộng, cao trào Tổng khởi nghĩa và ý nghĩa của độc lập.

## Công Nghệ

- React 19
- Vite 8
- TypeScript
- Three.js
- `@react-three/fiber`
- `@react-three/drei`
- `@react-three/postprocessing`
- Zustand
- Framer Motion
- Tailwind CSS
- Lucide React

## Cài Đặt

```bash
npm install
```

## Chạy Dev

```bash
npm run dev
```

Sau đó mở địa chỉ Vite hiển thị trong terminal, thường là:

```txt
http://localhost:5173/
```

Nếu port 5173 đã được dùng, Vite sẽ tự chọn port khác.

## Build Production

```bash
npm run build
```

File build sẽ nằm trong thư mục `dist/`.

## Preview Bản Build

```bash
npm run preview
```

## Kiểm Tra Dữ Liệu Và Logic

Kiểm tra cấu trúc 5 chương, 15 câu hỏi, lựa chọn và narration:

```bash
npm run validate:data
```

Kiểm tra logic đảo đáp án:

```bash
npm run test:dialogue
```

Kiểm tra cấu hình Google Sheets leaderboard:

```bash
npm run test:leaderboard
```

Kiểm tra 5 chương có layout 3D riêng:

```bash
npm run test:scene-layouts
```

Chạy ESLint:

```bash
npm run lint
```

## Lưu Điểm Google Sheets

Bảng điểm dùng Google Apps Script endpoint:

```txt
https://script.google.com/macros/s/AKfycbz3l58coPHUIIp734kFOqBPkWSZs4fDXWp2BGeOiowmhW_W_S-t3JDTT2XycKYNNCo2CQ/exec
```

API hiện dùng:

- Lấy bảng điểm: `?action=get`
- Gửi điểm: `?action=add&name=<ten_nguoi_choi>&score=<diem>`

Code xử lý nằm tại:

```txt
src/services/leaderboard.ts
```

## Cấu Trúc Thư Mục

```txt
src/
  components/3d/
    GateChamber.tsx
    GateEffects.tsx
    TimeGateScene.tsx
    VNR09Model.tsx
    chapterSceneProfiles.ts
  data/
    chapter1.json
    chapter2.json
    chapter3.json
    chapter4.json
    chapter5.json
  services/
    leaderboard.ts
  stores/
    useDialogueStore.ts
    useGameStore.ts
  ui/
    DialogueSystem.tsx
    GameGuide.tsx
    HUD.tsx
    MainMenu.tsx
    ResultScreen.tsx
  utils/
    dialogueOptions.ts
scripts/
  validateData.mjs
  testDialogueOptions.mjs
  testLeaderboardService.mjs
  testSceneLayouts.mjs
```

## Ghi Chú Phát Triển

- Nội dung câu hỏi nằm trong `src/data/chapter*.json`.
- Mỗi chương bắt buộc có đúng 3 node `choice`.
- Mỗi câu hỏi bắt buộc có `narration`.
- Mỗi câu hỏi bắt buộc có 4 lựa chọn: 1 `best`, 1 `partial`, 2 `wrong`.
- Cảnh 3D từng chương được tách bằng scene profile trong `chapterSceneProfiles.ts`.
- `node_modules`, `dist` và file log không được commit theo `.gitignore`.
