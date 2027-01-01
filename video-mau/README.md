# Phim mẫu và cách dựng

**Bản chuẩn: `dui-den-3d/dui-den-3d.mp4`.** Thiết bị 3D, Tí 2D. Bản 2D bên dưới dùng để nháp nhanh.

## Dựng bản 3D
| Tệp | Việc |
|---|---|
| `vat3d.mjs` | Kho vật thể 3D, đèn, máy quay |
| `dui-den-3d/moc-hinh.js` | Mốc thời gian các sự kiện, suy ra từ lời |
| `dui-den-3d/phim.mjs` | Các cảnh 3D |
| `dung3d.mjs` | Xuất ảnh kiểm tra, xuất khung, ghép phim |

```bash
cd video-mau && npm install
python3 dui-den-3d/giong.py <đường dẫn>/vi_VN-vais1000-medium.onnx
node dui-den-3d/moc.mjs
python3 am-thanh.py dui-den-3d
node dung3d.mjs dui-den-3d anh 0,1,5,10 0.5   # xem thử, nửa độ nét
node dung3d.mjs dui-den-3d khung 0 99999      # xuất mọi khung, chạy lại thì làm tiếp phần thiếu
node dung3d.mjs dui-den-3d ghep               # ghép với tiếng
```
Đổi lời hoặc cảnh thì xóa `dui-den-3d/out/khung/` trước khi xuất lại. Không cần card đồ họa.

## Bản 2D

`dui-den/dui-den.mp4`: Short 24 giây, 1080 x 1920, vẽ và trộn tiếng hoàn toàn bằng mã. Giọng chỉ để canh nhịp.

| Tệp | Việc |
|---|---|
| `ti.js` | Nhân vật Tí, dây có điện, phụ đề, tiêu đề, hiệu ứng. Dùng lại cho mọi phim |
| `dui-den/loi.json` | Lời từng câu (`t`), tốc độ (`s`), nghỉ sau câu (`g`), tiêu đề (`st`) |
| `giong.py` trong thư mục phim | Lời thành giọng và mốc thời gian từng chữ |
| `phim.js` trong thư mục phim | Các cảnh |
| `moc.mjs` trong thư mục phim | Đưa mốc hình sang tiếng động |
| `am-thanh.py` | Tổng hợp nhạc, tiếng động và trộn |
| `dung.mjs` | Xuất ảnh kiểm tra hoặc MP4 |

Cần: Node, Playwright có Chromium, ffmpeg, Python với `numpy scipy piper-tts`, và giọng [vais1000](https://github.com/k2-fsa/sherpa-onnx/releases/download/tts-models/vits-piper-vi_VN-vais1000-medium.tar.bz2).

```bash
cd video-mau
python3 dui-den/giong.py <đường dẫn>/vi_VN-vais1000-medium.onnx
node dui-den/moc.mjs
python3 am-thanh.py dui-den
node dung.mjs dui-den anh 0,1,5,10   # xem thử vài khung
node dung.mjs dui-den                # xuất MP4 vào dui-den/out/
```

Đổi lời: xóa `dui-den/out/take/` nếu có rồi chạy lại từ đầu; hình và tiếng tự khớp theo lời mới.
Dùng giọng thật: đặt `dui-den/out/take/0.wav`, `1.wav`... (WAV 16 bit, mỗi câu một tệp, đúng thứ tự) rồi chạy lại.

Giấy phép: font Be Vietnam Pro (SIL OFL 1.1, `font/OFL.txt`); giọng VAIS1000 (CC BY 4.0, cần ghi nguồn nếu đăng). Nhạc và tiếng động do mã tạo ra.
