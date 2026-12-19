import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const SITE_DIR = path.join(ROOT, 'site')
const FIGS_DIR = path.join(SITE_DIR, 'public', 'figs')

const SCRATCH_DIR = 'C:/Users/cuongpv/.gemini/antigravity/brain/de1f9466-934a-4863-89c7-b742c74dd630/scratch'
const RAW_MD_PATH = path.join(SCRATCH_DIR, 'raw.md')
const MEDIA_SRC_DIR = path.join(SCRATCH_DIR, 'media', 'media')

// Canonical 50 sections with exact 1-based start lines in raw.md
const SECTIONS = [
  // ch01
  { ch: 'ch01', slug: 'nhap-mon-giai-phau-hoc', start: 507, end: 793, title: 'Nhập môn Giải phẫu học', author: 'Nguyễn Văn Huy' },
  { ch: 'ch01', slug: 'bai-01-he-xuong-khop', start: 796, end: 1304, title: 'Bài 1. Đại cương về hệ xương – khớp', author: 'Nguyễn Văn Huy' },
  { ch: 'ch01', slug: 'bai-02-he-co-dau', start: 1305, end: 1907, title: 'Bài 2. Đại cương về hệ cơ – Cơ và mạc của đầu', author: 'Nguyễn Văn Huy' },
  { ch: 'ch01', slug: 'bai-03-co-mac-co-than', start: 1908, end: 2688, title: 'Bài 3. Cơ – mạc của cổ và thân', author: 'Nguyễn Văn Huy' },
  { ch: 'ch01', slug: 'bai-04a-thanh-nguc-bung-ong-ben', start: 2689, end: 3198, title: 'Bài 4A. Thành ngực – bụng và ống bẹn', author: 'Nguyễn Văn Huy' },
  { ch: 'ch01', slug: 'bai-04b-day-chau', start: 3199, end: 3522, title: 'Bài 4B. Đáy chậu', author: 'Nguyễn Văn Huy' },
  // ch02
  { ch: 'ch02', slug: 'bai-05-co-nach-canh-tay', start: 3523, end: 4017, title: 'Bài 5. Cơ của các vùng nách và cánh tay', author: 'Nguyễn Văn Huy' },
  { ch: 'ch02', slug: 'bai-06-co-cang-tay-ban-tay', start: 4018, end: 4637, title: 'Bài 6. Cơ của các vùng cẳng tay và bàn tay', author: 'Nguyễn Văn Huy' },
  { ch: 'ch02', slug: 'bai-07-co-mong-dui', start: 4638, end: 5088, title: 'Bài 7. Cơ của các vùng mông và đùi', author: 'Nguyễn Văn Huy' },
  { ch: 'ch02', slug: 'bai-08-co-cang-chan-ban-chan', start: 5089, end: 5694, title: 'Bài 8. Cơ của các vùng cẳng chân và bàn chân', author: 'Nguyễn Văn Huy' },
  // ch03
  { ch: 'ch03', slug: 'bai-09-dong-mach-duoi-don-canh', start: 5695, end: 6107, title: 'Bài 9. Động mạch dưới đòn và các động mạch cảnh', author: 'Nguyễn Trần Quýnh' },
  { ch: 'ch03', slug: 'bai-10-tinh-mach-tk-dau-co', start: 6108, end: 6598, title: 'Bài 10. Tĩnh mạch và thần kinh của đầu – cổ', author: 'Nguyễn Văn Huy' },
  { ch: 'ch03', slug: 'bai-11-mach-mau-cac-chi', start: 6599, end: 7725, title: 'Bài 11. Mạch máu của các chi', author: 'Nguyễn Trần Quýnh' },
  { ch: 'ch03', slug: 'bai-12-than-kinh-chi-tren', start: 7726, end: 8238, title: 'Bài 12. Thần kinh của chi trên', author: 'Nguyễn Văn Huy' },
  { ch: 'ch03', slug: 'bai-13-than-kinh-chi-duoi', start: 8239, end: 8784, title: 'Bài 13. Thần kinh của chi dưới', author: 'Nguyễn Văn Huy' },
  // ch04
  { ch: 'ch04', slug: 'bai-14-mat-tk-thi-giac', start: 8785, end: 9240, title: 'Bài 14. Mắt và thần kinh thị giác', author: 'Nguyễn Văn Huy' },
  { ch: 'ch04', slug: 'bai-15-tai-tk-tien-dinh-oc-tai', start: 9241, end: 9813, title: 'Bài 15. Tai và thần kinh tiền đình – ốc tai', author: 'Nguyễn Văn Huy' },
  { ch: 'ch04', slug: 'bai-16-mui-tk-khuu-giac-hau', start: 9814, end: 10140, title: 'Bài 16. Mũi, thần kinh khứu giác và hầu', author: 'Nguyễn Xuân Thùy' },
  { ch: 'ch04', slug: 'bai-17-thanh-quan-khi-quan', start: 10141, end: 10653, title: 'Bài 17. Thanh quản, khí quản và các tuyến liên quan', author: 'Nguyễn Văn Huy, Nguyễn Xuân Thùy' },
  { ch: 'ch04', slug: 'bai-18-phe-quan-cuong-phoi-phoi', start: 10654, end: 11127, title: 'Bài 18. Phế quản chính, cuống phổi và phổi', author: 'Nguyễn Văn Huy, Nguyễn Xuân Thùy' },
  // ch05
  { ch: 'ch05', slug: 'bai-19-he-tuan-hoan-mach-chu-ty', start: 11128, end: 11797, title: 'Bài 19. Đại cương hệ tuần hoàn, các mạch chủ, tĩnh mạch cửa, hệ tĩnh mạch đơn và tỳ', author: 'Nguyễn Trần Quýnh' },
  { ch: 'ch05', slug: 'bai-20-tim-he-bach-huyet', start: 11798, end: 12406, title: 'Bài 20. Tim và hệ bạch huyết', author: 'Nguyễn Trần Quýnh' },
  { ch: 'ch05', slug: 'bai-21-mieng-thuc-quan', start: 12407, end: 12824, title: 'Bài 21. Miệng và thực quản', author: 'Ngô Xuân Khoa' },
  { ch: 'ch05', slug: 'bai-22-trung-that-o-bung-phuc-mac', start: 12825, end: 13558, title: 'Bài 22. Trung thất, ổ bụng và phúc mạc', author: 'Nguyễn Văn Huy' },
  { ch: 'ch05', slug: 'bai-23-da-day-ruot-non-tuy', start: 13559, end: 14035, title: 'Bài 23. Dạ dày, ruột non và tụy', author: 'Nguyễn Văn Huy' },
  { ch: 'ch05', slug: 'bai-24-gan-duong-mat-cuong-gan', start: 14036, end: 14467, title: 'Bài 24. Gan, đường mật ngoài gan và cuống gan', author: 'Nguyễn Văn Huy' },
  { ch: 'ch05', slug: 'bai-25-ruot-gia', start: 14468, end: 14779, title: 'Bài 25. Ruột già', author: 'Ngô Xuân Khoa' },
  { ch: 'ch05', slug: 'bai-26-mach-tk-tieu-hoa-bung', start: 14780, end: 15424, title: 'Bài 26. Mạch và thần kinh của các cơ quan tiêu hóa trong bụng', author: 'Nguyễn Văn Huy' },
  // ch06
  { ch: 'ch06', slug: 'bai-27-than-nieu-quan', start: 15425, end: 15866, title: 'Bài 27. Thận và niệu quản', author: 'Trần Sinh Vương' },
  { ch: 'ch06', slug: 'bai-28-bang-quang-nieu-dao-sinh-duc-nam', start: 15867, end: 16572, title: 'Bài 28. Bàng quang, niệu đạo và hệ sinh dục nam', author: 'Nguyễn Văn Huy, Trần Sinh Vương' },
  { ch: 'ch06', slug: 'bai-29-he-sinh-duc-nu', start: 16573, end: 17068, title: 'Bài 29. Hệ sinh dục nữ', author: 'Trần Sinh Vương' },
  // ch07
  { ch: 'ch07', slug: 'bai-30-dai-cuong-tk-mang-nao-tuy', start: 17069, end: 17578, title: 'Bài 30. Đại cương về hệ thần kinh và các màng não – tủy', author: 'Hoàng Văn Cúc' },
  { ch: 'ch07', slug: 'bai-31-tuy-song', start: 17579, end: 17875, title: 'Bài 31. Tủy sống', author: 'Hoàng Văn Cúc' },
  { ch: 'ch07', slug: 'bai-32-than-nao-tieu-nao', start: 17876, end: 18398, title: 'Bài 32. Thân não và tiểu não', author: 'Hoàng Văn Cúc' },
  { ch: 'ch07', slug: 'bai-33-cac-than-kinh-so', start: 18399, end: 19203, title: 'Bài 33. Các thần kinh sọ', author: 'Nguyễn Văn Huy' },
  { ch: 'ch07', slug: 'bai-34-gian-nao-nao-that', start: 19204, end: 19482, title: 'Bài 34. Gian não, các não thất III và IV', author: 'Hoàng Văn Cúc' },
  { ch: 'ch07', slug: 'bai-35-dai-nao', start: 19483, end: 19896, title: 'Bài 35. Đại não', author: 'Nguyễn Văn Huy' },
  { ch: 'ch07', slug: 'bai-36-he-tk-tu-chu', start: 19897, end: 20588, title: 'Bài 36. Hệ thần kinh tự chủ', author: 'Nguyễn Văn Huy' },
  { ch: 'ch07', slug: 'bai-37-duong-dan-truyen-tk', start: 20589, end: 21178, title: 'Bài 37. Các đường dẫn truyền thần kinh', author: 'Nguyễn Văn Huy' },
  { ch: 'ch07', slug: 'bai-38-he-noi-tiet', start: 21179, end: 21395, title: 'Bài 38. Hệ nội tiết', author: 'Ngô Văn Đãng, Nguyễn Văn Huy' },
  // ch08 - Phần II: Thị giáo xương
  { ch: 'ch08', slug: 'bai-39-xuong-khop-dau', start: 21396, end: 22083, title: 'Bài 39. Các xương và khớp của đầu', author: 'Nguyễn Văn Huy' },
  { ch: 'ch08', slug: 'bai-40-xuong-khop-than', start: 22084, end: 22546, title: 'Bài 40. Các xương và khớp của thân', author: 'Nguyễn Văn Huy, Vũ Bá Anh' },
  { ch: 'ch08', slug: 'bai-41-xuong-khop-chi-tren', start: 22547, end: 23142, title: 'Bài 41. Các xương và khớp của chi trên', author: 'Nguyễn Văn Huy, Vũ Bá Anh' },
  { ch: 'ch08', slug: 'bai-42-xuong-khop-chi-duoi', start: 23143, end: 23913, title: 'Bài 42. Các xương và khớp của chi dưới', author: 'Nguyễn Văn Huy, Vũ Bá Anh' },
  // ch09 - Phần III: Bộ câu hỏi trắc nghiệm
  { ch: 'ch09', slug: 'trac-nghiem-chi-duoi', start: 23918, end: 24685, title: '1. Trắc nghiệm Chi dưới', author: 'Nguyễn Văn Huy' },
  { ch: 'ch09', slug: 'trac-nghiem-chi-tren', start: 24686, end: 25852, title: '2. Trắc nghiệm Chi trên', author: 'Nguyễn Văn Huy' },
  { ch: 'ch09', slug: 'trac-nghiem-chau-hong-day-chau', start: 25853, end: 26391, title: '3. Trắc nghiệm Chậu hông và đáy chậu', author: 'Nguyễn Văn Huy' },
  { ch: 'ch09', slug: 'trac-nghiem-bung', start: 26392, end: 27001, title: '4. Trắc nghiệm Bụng', author: 'Nguyễn Văn Huy' },
  { ch: 'ch09', slug: 'trac-nghiem-dau-co', start: 27002, end: 28520, title: '5. Trắc nghiệm Đầu – cổ', author: 'Nguyễn Văn Huy' },
  { ch: 'ch09', slug: 'trac-nghiem-nguc', start: 28521, end: 28893, title: '6. Trắc nghiệm Ngực', author: 'Nguyễn Văn Huy' }
]

// High-confidence Unicode-safe Vietnamese OCR fixes (first pass; AI proofreading follows!)
const WORD_FIXES = [
  ['mộl', 'một'],
  ['Mộl', 'Một'],
  ['lạo', 'tạo'],
  ['nhài', 'nhất'],
  ['nầm', 'nằm'],
  ['Nầm', 'Nằm'],
  ['iròn', 'tròn'],
  ['ihuón', 'thuôn'],
  ['khoè', 'khỏe'],
  ['đảv', 'đây'],
  ['cùa', 'của'],
  ['cứa', 'của'],
  ['cúa', 'của'],
  ['Cùa', 'Của'],
  ['trẽn', 'trên'],
  ['Trẽn', 'Trên'],
  ['trẽ', 'trẻ'],
  ['phẩn', 'phần'],
  ['Phẩn', 'Phần'],
  ['PHẨN', 'PHẦN'],
  ['thẩn', 'thần'],
  ['Thẩn', 'Thần'],
  ['THẨN', 'THẦN'],
  ['giài', 'giải'],
  ['Giài', 'Giải'],
  ['phầu', 'phẫu'],
  ['phảu', 'phẫu'],
  ['phâu', 'phẫu'],
  ['Phầu', 'Phẫu'],
  ['Phâu', 'Phẫu'],
  ['PHẲU', 'PHẪU'],
  ['đẩu', 'đầu'],
  ['đâu', 'đầu'], // checked carefully below — wait: keep đâu only in compound terms! Removed generic đâu
  ['đựợc', 'được'],
  ['đươc', 'được'],
  ['dược', 'được'],
  ['Dược', 'Được'],
  ['mạt', 'mặt'],
  ['Mạt', 'Mặt'],
  ['nàm', 'nằm'],
  ['Nàm', 'Nằm'],
  ['sừ', 'sử'],
  ['Sừ', 'Sử'],
  ['bén', 'bên'],
  ['Bén', 'Bên'],
  ['dường', 'đường'],
  ['Dường', 'Đường'],
  ['dộng', 'động'],
  ['Dộng', 'Động'],
  ['cảc', 'các'],
  ['Cảc', 'Các'],
  ['cạc', 'các'],
  ['Cạc', 'Các'],
  ['cắc', 'các'],
  ['CẮC', 'CÁC'],
  ['câc', 'các'],
  ['CÂC', 'CÁC'],
  ['chù', 'chủ'],
  ['chú', 'chủ'], // wait: chú thích! remove generic chú
  ['dể', 'để'],
  ['Dể', 'Để'],
  ['đế', 'để'], // wait: đế xương? remove generic đế
  ['ờ', 'ở'],
  ['Ờ', 'Ở'],
  ['ớ', 'ở'],
  ['Ớ', 'Ở'],
  ['cò', 'có'],
  ['chì', 'chỉ'],
  ['cù', 'củ'],
  ['rầt', 'rất'],
  ['lằn', 'lần'],
  ['cớ', 'có'],
  ['vể', 'về'],
  ['Vể', 'Về'],
  ['vê', 'về'],
  ['VÊ', 'VỀ'],
  ['thê', 'thể'],
  ['thể\'', 'thể'],
  ['thê\'', 'thế'],
  ['vê\'', 'về'],
  ['hê', 'hệ'],
  ['nhửng', 'những'],
  ['Nhửng', 'Những'],
  ['những', 'những'],
  ['lữỡi', 'lưỡi'],
  ['lười', 'lưỡi'],
  ['tuyế', 'tuyến'],
  ['liẽn', 'liên'],
  ['liẻn', 'liên'],
  ['tiẽn', 'tiên'],
  ['tiẻn', 'tiên'],
  ['nguvên', 'nguyên'],
  ['nguyẽn', 'nguyên'],
  ['chuvển', 'chuyển'],
  ['chuyễn', 'chuyển'],
  ['chuyẻn', 'chuyển'],
  ['truvền', 'truyền'],
  ['truyẽn', 'truyền'],
  ['truyẻn', 'truyền'],
  ['huvết', 'huyết'],
  ['khuvết', 'khuyết'],
  ['tuvến', 'tuyến'],
  ['tuv', 'tụy'],
  ['tụy', 'tụy'],
  ['dảv', 'dây'],
  ['dây', 'dây'],
  ['đảv', 'đây'],
  ['đàv', 'đây'],
  ['đày', 'đây'],
  ['nàv', 'này'],
  ['chạv', 'chạy'],
  ['chav', 'chạy'],
  ['xoav', 'xoay'],
  ['xươn', 'xương'],
  ['xưcmg', 'xương'],
  ['xưong', 'xương'],
  ['dươn', 'dương'],
  ['dưcmg', 'dương'],
  ['hưcmg', 'hướng'],
  ['trưóc', 'trước'],
  ['trưức', 'trước'],
  ['dưói', 'dưới'],
  ['dưứi', 'dưới'],
  ['ngưòi', 'người'],
  ['ngưừi', 'người'],
  ['khóp', 'khớp'],
  ['khởp', 'khớp'],
  ['khơp', 'khớp'],
  ['màng', 'màng'],
  ['nhằnh', 'nhánh'],
  ['nhảnh', 'nhánh'],
  ['nhảnh', 'nhánh'],
  ['nhả', 'nhánh'],
  ['lỗ\'', 'lỗ'],
  ['hố\'', 'hố'],
  ['hô\'', 'hố'],
  ['cổ\'', 'cổ'],
  ['bờ\'', 'bờ'],
  ['mỏm\'', 'mỏm'],
  ['vỏ\'', 'vỏ'],
  ['tổ\'', 'tổ'],
  ['ổ\'', 'ổ'],
  ['chỏm\'', 'chỏm'],
  ['đốt\'', 'đốt'],
  ['góc\'', 'góc'],
  ['máu\'', 'máu'],
  ['não\'', 'não'],
  ['tủy\'', 'tủy'],
  ['tuỷ\'', 'tuỷ'],
  ['ruỗi', 'duỗi'],
  ['Ruỗi', 'Duỗi'],
  ['sảy', 'xảy'],
  ['gianh', 'ranh'],
  ['khẩu', 'khẩu'],
  ['khấu', 'khẩu'],
  ['kháu', 'khẩu'],
  ['quàn', 'quản'],
  ['quán', 'quản'], // careful: cơ quan vs quản - only quàn is safe! removed quán
  ['nhản', 'nhãn'],
  ['cành', 'cảnh'],
  ['Cành', 'Cảnh'],
  ['cảng', 'cẳng'],
  ['Cảng', 'Cẳng'],
  ['nhát', 'nhất'],
  ['nhât', 'nhất'],
  ['chát', 'chất'],
  ['chât', 'chất'],
  ['thát', 'thất'],
  ['thât', 'thất'],
  ['mát', 'mắt'],
  ['mât', 'mất'],
  ['cát', 'cắt'],
  ['cât', 'cất'],
  ['bát', 'bắt'],
  ['bât', 'bất'],
  ['tát', 'tất'],
  ['tât', 'tất'],
  ['lát', 'lắt'],
  ['sát', 'sát'],
  ['rát', 'rất'],
  ['ngán', 'ngắn'],
  ['ngân', 'ngăn'],
  ['phẳn', 'phần'],
  ['phăng', 'phẳng'],
  ['thăng', 'thẳng'],
  ['băng', 'bằng'],
  ['răng', 'răng'],
  ['chăng', 'chằng'],
  ['năng', 'năng'],
  ['găn', 'gắn'],
  ['dẫn', 'dẫn'],
  ['dần', 'dẫn'], // wait: dần dần! removed generic dần
  ['vẫn', 'vẫn'],
  ['lẫn', 'lẫn'],
  ['mõn', 'môn'],
  ['món', 'môn'],
  ['bón', 'bốn'],
  ['còng', 'công'],
  ['vòng', 'vòng'],
  ['lổng', 'lồng'],
  ['hổng', 'hồng'],
  ['cổng', 'cổng'],
  ['tổng', 'tổng'],
  ['đổng', 'đồng'],
  ['ĐỔNG', 'ĐỒNG'],
  ['tính', 'tính'],
  ['tỉnh', 'tĩnh'], // careful: tĩnh mạch handled in phrases
  ['tình', 'tĩnh'],
  ['chinh', 'chính'],
  ['đinh', 'đỉnh'],
  ['rảnh', 'rãnh'],
  ['Rảnh', 'Rãnh'],
  ['mành', 'mảnh'],
  ['cánh', 'cánh'],
  ['thành', 'thành'],
  ['hinh', 'hình'],
  ['Hinh', 'Hình'],
  ['HINH', 'HÌNH'],
  ['tiếp', 'tiếp'],
  ['liếp', 'tiếp'],
  ['lớp', 'lớp'],
  ['khép', 'khép'],
  ['Khep', 'Khép'],
  ['chẽ', 'chẽ'],
  ['chếch', 'chếch'],
  ['cheèh', 'chếch'],
  ['extemal', 'external'],
  ['intemal', 'internal'],
  ['iniercosìal', 'intercostal'],
  ['scaner', 'scanner']
].filter(([a, b]) => a !== b && !['đâu', 'chú', 'đế', 'quán', 'cò', 'cớ', 'chì', 'cù', 'nhản', 'cành', 'nhát', 'mát', 'cát', 'bát', 'tát', 'lát', 'rát', 'ngán', 'ngân', 'dần', 'món', 'bón', 'còng', 'tỉnh', 'tình', 'đinh', 'mành', 'cảng', 'lười', 'nhả'].includes(a))

// Safe multi-word anatomical/Vietnamese OCR phrase fixes
const PHRASE_FIXES = [
  [/\bcánh\s+t[aă]v\b/gi, 'cánh tay'],
  [/\bcánh\s+lay\b/gi, 'cánh tay'],
  [/\bbá\s+vai\b/gi, 'bả vai'],
  [/\bxương\s+đón\b/gi, 'xương đòn'],
  [/\bphấn\s+đón\b/gi, 'phần đòn'],
  [/\blấm\s+dưới\s+da\b/gi, 'tấm dưới da'],
  [/\bgiải\s+phấu\b/gi, 'giải phẫu'],
  [/\bgiai\s+phẫu\b/gi, 'giải phẫu'],
  [/\bgiải\s+pliảu\b/gi, 'giải phẫu'],
  [/\bgiải\s+pliẫư\b/gi, 'giải phẫu'],
  [/\bđộng\s+mạch\s+cành\b/gi, (m) => m.replace(/cành/i, 'cảnh')],
  [/\bxoang\s+cành\b/gi, (m) => m.replace(/cành/i, 'cảnh')],
  [/\bcảnh\s+trong/gi, (m) => m],
  [/\btỉnh\s+mạch\b/gi, (m) => m.replace(/tỉnh/i, 'tĩnh')],
  [/\btình\s+mạch\b/gi, (m) => m.replace(/tình/i, 'tĩnh')],
  [/\blĩnh\s+mạch\b/gi, (m) => m.replace(/lĩnh/i, 'tĩnh')],
  [/\bTỈNH\s+MẠCH\b/g, 'TĨNH MẠCH'],
  [/\bkhí\s+quán\b/gi, (m) => m.replace(/quán/i, 'quản')],
  [/\bthanh\s+quán\b/gi, (m) => m.replace(/quán/i, 'quản')],
  [/\bthanh\s+quân\b/gi, (m) => m.replace(/quân/i, 'quản')],
  [/\bthực\s+quán\b/gi, (m) => m.replace(/quán/i, 'quản')],
  [/\bniệu\s+quán\b/gi, (m) => m.replace(/quán/i, 'quản')],
  [/\bphế\s+quán\b/gi, (m) => m.replace(/quán/i, 'quản')],
  [/\bkhí\s+quàn\b/gi, (m) => m.replace(/quàn/i, 'quản')],
  [/\bthanh\s+quàn\b/gi, (m) => m.replace(/quàn/i, 'quản')],
  [/\bthực\s+quàn\b/gi, (m) => m.replace(/quàn/i, 'quản')],
  [/\bniệu\s+quàn\b/gi, (m) => m.replace(/quàn/i, 'quản')],
  [/\bphế\s+quàn\b/gi, (m) => m.replace(/quàn/i, 'quản')],
  [/\bđường\s+dần\s+truyền\b/gi, (m) => m.replace(/dần/i, 'dẫn')],
  [/\bthần\s+kinh\s+tự\s+chù\b/gi, (m) => m.replace(/chù/i, 'chủ')],
  [/\bđộng\s+mạch\s+chù\b/gi, (m) => m.replace(/chù/i, 'chủ')],
  [/\btĩnh\s+mạch\s+chù\b/gi, (m) => m.replace(/chù/i, 'chủ')],
  [/\bTM\s+chù\b/g, 'TM chủ'],
  [/\bĐM\s+chù\b/g, 'ĐM chủ'],
  [/\bmạch\s+chú\b/gi, (m) => m.replace(/chú/i, 'chủ')],
  [/\bcẳng\s+tay\b/gi, (m) => m],
  [/\bcảng\s+tay\b/gi, (m) => m.replace(/cảng/i, 'cẳng')],
  [/\bcảng\s+chân\b/gi, (m) => m.replace(/cảng/i, 'cẳng')],
  [/\bvùng\s+móng\s+và\s+đùi\b/gi, 'vùng mông và đùi'],
  [/\bVÙNG\s+MỒNG\s+VÀ\s+ĐÙI\b/g, 'VÙNG MÔNG VÀ ĐÙI'],
  [/\bnhị\s+đấu\b/gi, (m) => m.replace(/đấu/i, 'đầu')],
  [/\bnhị\s+đáu\b/gi, (m) => m.replace(/đáu/i, 'đầu')],
  [/\btam\s+đâu\b/gi, (m) => m.replace(/đâu/i, 'đầu')],
  [/\bđầu\s+-\s+cổ\b/gi, 'đầu – cổ'],
  [/\bmật\s+(trước|sau|trong|ngoài|trên|dưới|lưng|gan|mu|sườn|trung\s+thất|hoành|tạng|khớp)\b/gi, 'mặt $1'],
  [/\bMật\s+(trước|sau|trong|ngoài|trên|dưới|lưng|gan|mu|sườn|trung\s+thất|hoành|tạng|khớp)\b/g, 'Mặt $1'],
  [/\bdày\s+chằng\b/gi, (m) => m.replace(/dày/i, 'dây')],
  [/\bDày\s+chằng\b/g, 'Dây chằng'],
  [/\bvận\s+nhản\b/gi, 'vận nhãn'],
  [/\bnhản\s+cầu\b/gi, 'nhãn cầu'],
  [/\bcơ\s+nhản-giáp\b/gi, 'cơ nhẫn-giáp'],
  [/\bTK\s+lười\b/g, 'TK lưỡi'],
  [/\btrung\s+thát\b/gi, 'trung thất'],
  [/\bmô\s+lả\b/gi, 'mô tả'],
  [/\bmỏ\s+tả\b/gi, 'mô tả'],
  [/\bmò\s+tả\b/gi, 'mô tả'],
  [/\bMò\s+tả\b/g, 'Mô tả'],
  [/\bMỏ\s+tả\b/g, 'Mô tả'],
  [/\bMó\s+tả\b/g, 'Mô tả'],
  [/\bmò\s+lả\b/gi, 'mô tả'],
  [/\bMò\s+lả\b/g, 'Mô tả'],
  [/\bMô\s+là\b/g, 'Mô tả'],
  [/\bphẫu\s+lích\b/gi, 'phẫu tích'],
  [/\bgiải\s+phẫu\b/gi, (m) => m],
  [/\bkính\s+hiến\s+vi\b/gi, 'kính hiển vi'],
  [/\bchụp\s+tia\s+X\b/gi, 'chụp tia X'],
  [/\bchup\s+tia\s+X\b/gi, 'chụp tia X'],
  [/\bbắt\s+đẩu\b/gi, 'bắt đầu'],
  [/\bđầu\s+trẽn\b/gi, 'đầu trên'],
  [/\bở\s+trẽn\b/gi, 'ở trên'],
  [/\bgiới\s+hạm\b/gi, 'giới hạn'],
  [/\bnhững\s+cơ\s+ho\s+hap\b/gi, 'những cơ hô hấp'],
  [/\bthì\s+thờ\s+ra\b/gi, 'thì thở ra'],
  [/\blúc\s+thờ\b/gi, 'lúc thở'],
  [/\bcơ\s+ngang\s+ngư<sub>c<\/sub>/gi, 'cơ ngang ngực'],
  [/\bxương\s+sươndươL/gi, 'xương sườn dưới.'],
  [/\bxương\s+sươn\s+dữơi/gi, 'xương sườn dưới.'],
  [/\bthần\s+kinh\s+liền\s+đình/gi, 'thần kinh tiền đình'],
  [/\bTHẦN\s+KINH\s+LIỀN\s+ĐÌNH/g, 'THẦN KINH TIỀN ĐÌNH'],
  [/\bniệu\s+dạo\b/gi, 'niệu đạo'],
  [/\bNIỆU\s+DẠO\b/g, 'NIỆU ĐẠO'],
  [/\bTự\s+CHỦ\b/g, 'TỰ CHỦ'],
  [/\bNữ\b/g, (m, offset, str) => {
    // Only uppercase in ALL-CAPS context
    return /[A-ZÀ-Ỹ]{3}\s+$/.test(str.slice(Math.max(0, offset - 10), offset)) ? 'NỮ' : m
  }],
  [/\bcổ\b/g, (m, offset, str) => {
    return /[A-ZÀ-Ỹ]{3}[\s–-]+$/.test(str.slice(Math.max(0, offset - 10), offset)) ? 'CỔ' : m
  }],
  [/\bCơ\b/g, (m, offset, str) => {
    const before = str.slice(Math.max(0, offset - 12), offset)
    const after = str.slice(offset + 2, offset + 10)
    if ((/[A-ZÀ-Ỹ]{2}\s+$/.test(before) && /^\s+[A-ZÀ-Ỹ]{2}/.test(after)) || /^\s+(CỦA|VÀ|MẠC|THÂN)/.test(after)) {
      return 'CƠ'
    }
    return m
  }]
]

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

const COMPILED_WORD_FIXES = WORD_FIXES.map(([bad, good]) => [
  new RegExp(`(?<![\\p{L}\\p{N}])${escapeRegex(bad)}(?![\\p{L}\\p{N}])`, 'gu'),
  good
])

function fixOcrText(text) {
  let out = text
  // Remove pandoc bookmark anchors and empty comments
  out = out.replace(/<span\s+id="bookmark\d+"\s+class="anchor"><\/span>/g, '')
  out = out.replace(/^<!--\s*-->\s*$/gm, '')
  // Remove stray box symbols ■ □
  out = out.replace(/[■□]/g, '')
  // Remove trailing backslash linebreaks from pandoc
  out = out.replace(/\\\s*$/gm, '')
  // Fix common OCR 0/ơ at start of sentence meaning "Ở "
  out = out.replace(/(^|[.!?]\s+)(?:0|ơ)\s+(các|đây|trên|dưới|trong|ngoài|giữa|trước|sau|mặt|bờ|đầu|cổ|ngực|bụng|chi|người|nam|nữ|một|hai|ba|phía|vùng|phần|đoạn|mức|chỗ|nơi|gần|xa)\b/gm, '$1Ở $2')
  // Fix "0 giữa" etc.
  out = out.replace(/(?<![\p{L}\p{N}])0\s+(giữa|trên|dưới|trong|ngoài|trước|sau|bên|phía|các|đầu|mặt|vùng|người)/gu, 'Ở $1')

  // Apply phrase fixes first
  for (const [re, rep] of PHRASE_FIXES) {
    out = out.replace(re, rep)
  }
  // Apply safe word fixes
  for (const [re, rep] of COMPILED_WORD_FIXES) {
    out = out.replace(re, rep)
  }
  // Fix double spaces (preserve indentation)
  out = out.replace(/([^\s])[ \t]{2,}/g, '$1 ')
  return out
}

function cleanHtmlTable(tableHtml) {
  let t = tableHtml
  // Remove inline width styles on <table> and <colgroup>
  t = t.replace(/<table[^>]*>/g, '<table>')
  t = t.replace(/<colgroup>[\s\S]*?<\/colgroup>/g, '')
  // Strip all <blockquote> / </blockquote> tags inside tables (pandoc artifacts)
  t = t.replace(/<\/?blockquote>/gi, '')
  // Unwrap single <p> inside <td>/<th>/<caption>
  t = t.replace(/<(td|th|caption)([^>]*)>\s*<p>([\s\S]*?)<\/p>\s*<\/(td|th|caption)>/g, (m, tag, attrs, inner) => {
    if (inner.includes('<p>')) return m
    return `<${tag}${attrs}>${inner.replace(/\s*\n\s*/g, ' ').trim()}</${tag}>`
  })
  // Clean remaining multi-<p> inside <td>
  t = t.replace(/<p>([\s\S]*?)<\/p>/g, (_, inner) => `<p>${inner.replace(/\s*\n\s*/g, ' ').trim()}</p>`)
  // Remove empty lines inside table so markdown-it keeps it as a single HTML block
  t = t.replace(/\n\s*\n/g, '\n')
  return t
}

function unwrapParagraphs(text) {
  const lines = text.split(/\r?\n/)
  const out = []
  let inTable = false
  let tableBuf = []
  let paraBuf = []

  const flushPara = () => {
    if (paraBuf.length) {
      out.push(paraBuf.join(' ').replace(/\s{2,}/g, ' ').trim())
      paraBuf = []
    }
  }

  for (let i = 0; i < lines.length; i++) {
    const raw = lines[i]
    const trimmed = raw.trim()

    if (inTable) {
      tableBuf.push(raw)
      if (trimmed.includes('</table>')) {
        out.push(cleanHtmlTable(tableBuf.join('\n')))
        tableBuf = []
        inTable = false
      }
      continue
    }

    if (trimmed.startsWith('<table')) {
      flushPara()
      inTable = true
      tableBuf.push(raw)
      if (trimmed.includes('</table>')) {
        out.push(cleanHtmlTable(tableBuf.join('\n')))
        tableBuf = []
        inTable = false
      }
      continue
    }

    // Keep blank lines, headings, figures, images, list items, blockquotes separate
    if (
      trimmed === '' ||
      trimmed.startsWith('#') ||
      trimmed.startsWith('<figure') ||
      trimmed.startsWith('</figure') ||
      trimmed.startsWith('<img') ||
      trimmed.startsWith('<figcaption') ||
      trimmed.startsWith('<CalloutBox') ||
      trimmed.startsWith('</CalloutBox') ||
      trimmed.startsWith('>') ||
      /^([-*+]|\d+\.|[A-E]\.)\s/.test(trimmed) ||
      /^(\*\*|\*)?(Hình|Bảng)\s+\d+/i.test(trimmed)
    ) {
      flushPara()
      out.push(raw)
      continue
    }

    // Continuation line of an indented list item or blockquote
    if (/^\s{2,}/.test(raw) && out.length && /^(\s*([-*+]|\d+\.)|>)/.test(out[out.length - 1])) {
      out[out.length - 1] = out[out.length - 1].trimEnd() + ' ' + trimmed
      continue
    }

    paraBuf.push(trimmed)
  }
  flushPara()
  if (tableBuf.length) out.push(cleanHtmlTable(tableBuf.join('\n')))

  return out.join('\n').replace(/\n{3,}/g, '\n\n')
}

function processImagesAndFigures(text, chId, copiedMap) {
  // First normalize multiline pandoc <img ... /> tags into single line
  let out = text.replace(/<img\s+[\s\S]*?\/>/g, (m) => m.replace(/\s*\r?\n\s*/g, ' '))

  const chFigDir = path.join(FIGS_DIR, chId)
  fs.mkdirSync(chFigDir, { recursive: true })

  // Track used figure IDs in this chapter to prevent collisions
  const usedFigIds = new Set()

  // Split into blocks separated by blank lines so we can pair <img .../> with adjacent Hình X.Y captions
  const blocks = out.split(/\n{2,}/)
  const result = []

  const extractImgFile = (blk) => {
    const m = blk.match(/src="[^"]*?[\\/](image\d+\.(?:jpeg|jpg|png))"/i)
    return m ? m[1] : null
  }

  const isCaptionBlock = (blk) => {
    const clean = blk.replace(/^>\s*/gm, '').replace(/[*_]/g, '').trim()
    return /^Hình\s+\d+(?:[.,]\d+)?/i.test(clean) && clean.length < 340
  }

  const parseCaption = (blk) => {
    const clean = blk.replace(/^>\s*/gm, '').replace(/[*_]/g, '').trim()
    const m = clean.match(/^Hình\s+(\d+(?:[.,]\d+)?(?:[A-Za-z])?)[.:\s-]*(.*)$/i)
    if (!m) return null
    const numRaw = m[1].replace(',', '.')
    const rest = m[2].trim()
    return { num: numRaw, caption: rest ? `Hình ${numRaw}. ${rest}` : `Hình ${numRaw}` }
  }

  // Normalize pandoc <figure>...</figure> blocks into single blocks before splitting
  out = out.replace(/<figure>[\s\S]*?<\/figure>/g, (m) => m.replace(/\n{2,}/g, '\n'))

  for (let i = 0; i < blocks.length; i++) {
    const blk = blocks[i].trim()
    if (!blk) continue

    const imgFile = extractImgFile(blk)

    // Handle pandoc pre-wrapped <figure>...</figure>
    if (blk.startsWith('<figure>') && blk.endsWith('</figure>') && imgFile) {
      const capMatch = blk.match(/<figcaption>([\s\S]*?)<\/figcaption>/i)
      const capPlain = capMatch ? capMatch[1].replace(/<[^>]+>/g, '').trim() : ''
      let capInfo = parseCaption(capPlain)
      if (!capInfo && i + 1 < blocks.length && isCaptionBlock(blocks[i + 1].trim())) {
        capInfo = parseCaption(blocks[i + 1].trim())
        i++
      }
      const ext = path.extname(imgFile).toLowerCase() === '.png' ? '.png' : '.jpg'
      let figId = ''
      let destName = ''
      let captionHtml = ''
      let altText = ''
      if (capInfo) {
        let baseId = `fig-${capInfo.num.replace(/\./g, '-')}`
        figId = baseId
        let suffix = 2
        while (usedFigIds.has(figId)) figId = `${baseId}-${suffix++}`
        usedFigIds.add(figId)
        destName = `${figId}${ext}`
        altText = capInfo.caption.replace(/"/g, '&quot;')
        captionHtml = capInfo.caption.replace(/^(Hình\s+[\d.A-Za-z]+\.?)/, '<strong>$1</strong>')
      } else {
        const numOnly = imgFile.match(/image(\d+)/i)?.[1] || String(i)
        figId = `fig-${chId}-img${numOnly}`
        destName = `img-${numOnly}${ext}`
        altText = capPlain ? capPlain.replace(/"/g, '&quot;') : `Hình minh họa (${chId})`
        captionHtml = capPlain
      }
      const srcPath = path.join(MEDIA_SRC_DIR, imgFile)
      const destPath = path.join(chFigDir, destName)
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath)
        copiedMap.set(imgFile, `/figs/${chId}/${destName}`)
      }
      const figBlock = captionHtml
        ? `<figure id="${figId}">\n  <img src="/figs/${chId}/${destName}" alt="${altText}" loading="lazy" />\n  <figcaption>${captionHtml}</figcaption>\n</figure>`
        : `<figure id="${figId}">\n  <img src="/figs/${chId}/${destName}" alt="${altText}" loading="lazy" />\n</figure>`
      result.push(figBlock)
      continue
    }

    // Check if block is purely an <img> (possibly multiple <img> in one block)
    if (imgFile && blk.startsWith('<img') && blk.endsWith('/>')) {
      let capInfo = null
      let consumedPrev = false
      let consumedNext = false

      // Look ahead for caption first (standard textbook style: image above caption)
      if (i + 1 < blocks.length && isCaptionBlock(blocks[i + 1].trim())) {
        capInfo = parseCaption(blocks[i + 1].trim())
        consumedNext = true
      } else if (result.length > 0 && isCaptionBlock(result[result.length - 1])) {
        // Sometimes pandoc places caption right before image
        capInfo = parseCaption(result[result.length - 1])
        consumedPrev = true
      }

      const ext = path.extname(imgFile).toLowerCase() === '.png' ? '.png' : '.jpg'
      let figId = ''
      let destName = ''
      let captionHtml = ''
      let altText = ''

      if (capInfo) {
        let baseId = `fig-${capInfo.num.replace(/\./g, '-')}`
        figId = baseId
        let suffix = 2
        while (usedFigIds.has(figId)) {
          figId = `${baseId}-${suffix++}`
        }
        usedFigIds.add(figId)
        destName = `${figId}${ext}`
        altText = capInfo.caption.replace(/"/g, '&quot;')
        captionHtml = capInfo.caption.replace(/^(Hình\s+[\d.A-Za-z]+\.?)/, '<strong>$1</strong>')
      } else {
        const numOnly = imgFile.match(/image(\d+)/i)?.[1] || String(i)
        figId = `fig-${chId}-img${numOnly}`
        destName = `img-${numOnly}${ext}`
        altText = `Hình minh họa (${chId})`
      }

      const srcPath = path.join(MEDIA_SRC_DIR, imgFile)
      const destPath = path.join(chFigDir, destName)
      if (fs.existsSync(srcPath)) {
        fs.copyFileSync(srcPath, destPath)
        copiedMap.set(imgFile, `/figs/${chId}/${destName}`)
      }

      if (consumedPrev) result.pop()
      if (consumedNext) i++

      const figBlock = captionHtml
        ? `<figure id="${figId}">\n  <img src="/figs/${chId}/${destName}" alt="${altText}" loading="lazy" />\n  <figcaption>${captionHtml}</figcaption>\n</figure>`
        : `<figure id="${figId}">\n  <img src="/figs/${chId}/${destName}" alt="${altText}" loading="lazy" />\n</figure>`

      result.push(figBlock)
      continue
    }

    // Handle inline <img> mixed inside a paragraph or table
    if (blk.includes('<img') && blk.includes('media/image')) {
      const replaced = blk.replace(/<img\s+[^>]*src="[^"]*?[\\/](image\d+\.(?:jpeg|jpg|png))"[^>]*\/?>/gi, (_, fn) => {
        const ext = path.extname(fn).toLowerCase() === '.png' ? '.png' : '.jpg'
        const numOnly = fn.match(/image(\d+)/i)?.[1] || 'x'
        const destName = `img-${numOnly}${ext}`
        const srcPath = path.join(MEDIA_SRC_DIR, fn)
        const destPath = path.join(chFigDir, destName)
        if (fs.existsSync(srcPath)) {
          fs.copyFileSync(srcPath, destPath)
          copiedMap.set(fn, `/figs/${chId}/${destName}`)
        }
        return `<img src="/figs/${chId}/${destName}" alt="Hình minh họa" loading="lazy" />`
      })
      result.push(replaced)
      continue
    }

    result.push(blk)
  }

  return result.join('\n\n')
}

function stripLeadingTitleLines(lines, section) {
  // Skip the first 1-4 lines that repeat the lesson number & title (already in H1)
  let idx = 0
  while (idx < Math.min(8, lines.length)) {
    const clean = lines[idx].replace(/[*_>#\[\]\\]/g, '').replace(/<[^>]+>/g, '').trim()
    if (!clean) {
      idx++
      continue
    }
    // Stop as soon as we hit MỤC TIÊU or section 1.
    if (/^(MỤC TIÊU|MỤC TIÉU|1\.\s)/i.test(clean)) break
    // Skip Bài N / NHẬP MÔN / ALL-CAPS title lines / PHẦN header lines
    if (
      /^(Bài\s+\d|Bài\s+ỉ|NHẬP MÔN|PHẦN|FPH|1\.\s*FPH|2\.\s*PHẦN|3\.\s*PHẦN|4\.\s*PHẦN|5\.\s*PHẦN)/i.test(clean) ||
      (idx < 5 && clean.length < 95 && clean === clean.toUpperCase() && !/^1\./.test(clean)) ||
      /^[A-ZÀ-Ỹ\s\-–:,'.■]+$/.test(clean) && idx < 5
    ) {
      idx++
      continue
    }
    break
  }
  return lines.slice(idx)
}

function formatObjectivesAndHeadings(text) {
  let out = text

  // Wrap MỤC TIÊU block into <CalloutBox type="objectives" title="Mục tiêu học tập">
  // Match MỤC TIÊU (or MỤC TIÊU HỌC TẬP) followed by its bullet/numbered/blockquote lines up to first numbered major section
  out = out.replace(
    /^(?:\*\*)?MỤC TI[ÊÉẾỀỂỄỆ]U(?:\s+HỌC\s+TẬP)?(?:\*\*)?\s*\n+([\s\S]*?)(?=\n+(?:##\s|\d+\.\s+(?:\*\*)?[A-ZÀ-ỸĐ]{2,}|1\.\s+\*\*|[A-ZÀ-ỸĐ][a-zà-ỹ]+\s+cơ\s))/m,
    (_, body) => {
      const cleanedBody = body
        .split('\n')
        .map((l) => l.replace(/^>\s?/, '').trim())
        .join('\n')
        .trim()
      return `<CalloutBox type="objectives" title="Mục tiêu học tập">\n\n${cleanedBody}\n\n</CalloutBox>\n`
    }
  )

  // Promote major ALL-CAPS numbered headings like "1. **CÁC CƠ VÀ MẠC...**" or "1. GIỚI THIỆU..." to ##
  out = out.replace(/^(\d+)\.\s+\*\*([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ0-9\s,.:;–\-()\/]+)\*\*\s*$/gm, (_, n, title) => {
    if (title.length > 130) return `${n}. **${title}**`
    return `## ${n}. ${title.trim()}`
  })
  out = out.replace(/^(\d+)\.\s+([A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ][A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ0-9\s,.:;–\-()\/]{4,110})$/gm, (m, n, title) => {
    // Only if mostly uppercase letters
    const letters = title.replace(/[^A-Za-zÀ-ỹ]/g, '')
    const uppers = title.replace(/[^A-ZÀÁÂÃÈÉÊÌÍÒÓÔÕÙÚĂĐĨŨƠƯẠ-Ỹ]/g, '')
    if (letters.length >= 4 && uppers.length / letters.length > 0.7) {
      return `## ${n}. ${title.trim()}`
    }
    return m
  })

  // Promote ĐÁP ÁN VÀ GIẢI THÍCH headings in Part III to ##
  out = out.replace(/^(?:\*\*)?(?:ĐÁP|DÁP|OÂP)\s+ÁN\s+V[ÀẢ]\s+GIẢI\s+THÍCH([^\n*]*)(?:\*\*)?$/gim, (_, rest) => {
    return `## Đáp án và giải thích${rest.trim() ? ' ' + rest.trim() : ''}`
  })

  return out
}

function buildIndexMd() {
  const coverSrc = path.join(MEDIA_SRC_DIR, 'image1.jpeg')
  fs.mkdirSync(FIGS_DIR, { recursive: true })
  if (fs.existsSync(coverSrc)) {
    fs.copyFileSync(coverSrc, path.join(FIGS_DIR, 'cover.jpg'))
  }

  return `---
title: "Giải Phẫu Người — Đại học Y Hà Nội"
description: "Giáo trình Giải phẫu Người (Dùng cho sinh viên hệ Bác sĩ Đa khoa) — Bộ môn Giải phẫu, Trường Đại học Y Hà Nội, NXB Y học 2006"
outline: [2, 3]
---

# Giải Phẫu Người

<div class="book-cover-hero">
  <img src="/figs/cover.jpg" alt="Bìa sách Giải Phẫu Người — Đại học Y Hà Nội" />
  <div>
    <p><strong>Trường Đại học Y Hà Nội — Bộ môn Giải phẫu</strong></p>
    <p><em>Dùng cho sinh viên hệ Bác sĩ Đa khoa</em> · Nhà xuất bản Y học, Hà Nội – 2006</p>
    <p><strong>Đồng chủ biên:</strong> PGS.TS. Hoàng Văn Cúc · TS. Nguyễn Văn Huy</p>
    <p><strong>Ban biên soạn:</strong> PGS.TS. Hoàng Văn Cúc, TS. Nguyễn Văn Huy, TS. Ngô Xuân Khoa, BSCKII. Nguyễn Trần Quýnh, BSCKII. Nguyễn Xuân Thùy, ThS. Trần Sinh Vương</p>
    <p><strong>Thư ký biên soạn:</strong> Chu Văn Tuệ Bình · Nguyễn Đức Nghĩa</p>
    <p><a href="/ch01/nhap-mon-giai-phau-hoc"><strong>Bắt đầu đọc: Nhập môn Giải phẫu học →</strong></a></p>
  </div>
</div>

## Lời nói đầu

Cuốn sách giải phẫu này là tài liệu dạy/học giải phẫu chính thức được dùng cho sinh viên theo học *Chương trình Đào tạo Bác sĩ Đa khoa* mà Bộ Giáo dục và Đào tạo ban hành năm 2001, trong đó chương trình môn giải phẫu có hai học phần được bố trí học vào năm thứ nhất, bao gồm 5 đơn vị học trình lí thuyết (75 tiết) và 3 đơn vị học trình thực hành (45 tiết). Trong khuôn khổ thời gian mà chương trình mới quy định, các mục tiêu lí thuyết của môn học, và cũng là mục tiêu của cuốn sách này, đã được xác định là: (1) *Mô tả được những nét cơ bản về vị trí, hình thể, liên quan và cấu tạo của các bộ phận/cơ quan/hệ cơ quan của cơ thể người* và (2) *Nêu lên được những liên hệ về chức năng và lâm sàng thích hợp.* Trong các mục tiêu trên, mục tiêu 1 là mục tiêu cơ bản và hầu hết dung lượng của sách dành cho mục tiêu này. Các liên hệ chức năng và lâm sàng (mục tiêu 2) được lồng ghép trong các mô tả giải phẫu khi thích hợp hoặc được trình bày sau phần mô tả giải phẫu của các cấu trúc cơ thể. Phần lớn các liên hệ chức năng và lâm sàng được trình bày trong một tài liệu bổ trợ đi kèm theo cuốn sách này, cuốn *Giải phẫu lâm sàng*, một tài liệu tham khảo được Vụ Khoa học và Đào tạo chấp nhận từ năm 1997.

Là sách của một chuyên ngành thuộc nhóm ngành hình thái y học, sách giải phẫu người là loại sách nặng về mô tả dựa trên các hình vẽ và một hệ thống thuật ngữ chuyên ngành. Một cuốn sách giải phẫu hay phải là một cuốn sách có kĩ năng mô tả tốt bằng thuật ngữ chính xác và được minh họa bằng các hình ảnh thích hợp. Rõ ràng là việc đáp ứng được tốt các yêu cầu này không phải dễ dàng vì: (i) hiện chưa có một hệ thống thuật ngữ giải phẫu tiếng Việt thống nhất trên toàn quốc, và (ii) nếu muốn các cấu trúc giải phẫu được mô tả rõ ràng và dễ hiểu, chúng cần được mô tả kĩ ở mức độ nhất định và được minh họa bằng nhiều hình ảnh, mà như thế thì cần tới một số lượng trang sách vượt quá mức cho phép. Thực tế cho thấy, khi học giải phẫu bằng bất cứ giáo trình nào người đọc đều cần đến sự hỗ trợ của các atlas giải phẫu và các tài liệu giải phẫu khác có liên quan.

Để đảm bảo tính cập nhật, chúng tôi sử dụng hệ thống thuật ngữ giải phẫu quốc tế vừa được thông qua tại São Paulo năm 1998 và nhiều mô tả trong các sách giải phẫu tiếng Việt trước đây đã được chỉnh sửa cho phù hợp với hệ thống thuật ngữ mới. Đồng thời với việc biên soạn cuốn sách này, chúng tôi đã chọn, biên dịch và xuất bản một cuốn *Atlas Giải phẫu Người* và sẽ cho ra mắt cuốn *Thuật ngữ Giải phẫu Anh – Việt* dựa trên thuật ngữ giải phẫu quốc tế. Hai cuốn sách này, cùng với cuốn *Giải phẫu lâm sàng*, sẽ được coi là tài liệu bổ trợ chính thức. Trong cấu trúc cuốn sách này: **Phần I** là các bài lý thuyết, **Phần II** là các bài thị giáo xương, **Phần III** là bộ câu hỏi trắc nghiệm.

Bạn đọc thân mến, do thời gian có hạn mà sách lại cần được hoàn thành sớm để kịp phục vụ, cuốn sách chắc chắn sẽ có nhiều thiếu sót. Tập thể tác giả mong nhận được các ý kiến đóng góp của bạn đọc.

*Hà Nội, ngày 30 tháng 4 năm 2005* — **Thay mặt Ban biên soạn**, *TS. Nguyễn Văn Huy*

## Bảng chữ viết tắt

| Ký hiệu | Ý nghĩa | Ký hiệu | Ý nghĩa |
|---|---|---|---|
| **TK** (T/k) | Thần kinh | **Xg** | Xương |
| **ĐM** (Đ/m) | Động mạch | **ĐS** | Đốt sống |
| **TM** (T/m) | Tĩnh mạch | **C** | Cổ |
| **DC** (D/c) | Dây chằng | **N** | Ngực |
| **TL** | Thắt lưng | **Cg** | Cùng |

## Mục lục toàn sách

<div class="book-roadmap-grid">
  <div class="book-roadmap-card">
    <h3>Chương 1 · Đại cương & Cơ đầu – thân</h3>
    <ul>
      <li><a href="/ch01/nhap-mon-giai-phau-hoc">Nhập môn Giải phẫu học</a></li>
      <li><a href="/ch01/bai-01-he-xuong-khop">Bài 1. Đại cương về hệ xương – khớp</a></li>
      <li><a href="/ch01/bai-02-he-co-dau">Bài 2. Đại cương về hệ cơ – Cơ và mạc của đầu</a></li>
      <li><a href="/ch01/bai-03-co-mac-co-than">Bài 3. Cơ – mạc của cổ và thân</a></li>
      <li><a href="/ch01/bai-04a-thanh-nguc-bung-ong-ben">Bài 4A. Thành ngực – bụng và ống bẹn</a></li>
      <li><a href="/ch01/bai-04b-day-chau">Bài 4B. Đáy chậu</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 2 · Cơ các chi</h3>
    <ul>
      <li><a href="/ch02/bai-05-co-nach-canh-tay">Bài 5. Cơ của các vùng nách và cánh tay</a></li>
      <li><a href="/ch02/bai-06-co-cang-tay-ban-tay">Bài 6. Cơ của các vùng cẳng tay và bàn tay</a></li>
      <li><a href="/ch02/bai-07-co-mong-dui">Bài 7. Cơ của các vùng mông và đùi</a></li>
      <li><a href="/ch02/bai-08-co-cang-chan-ban-chan">Bài 8. Cơ của các vùng cẳng chân và bàn chân</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 3 · Mạch máu & TK ngoại vi</h3>
    <ul>
      <li><a href="/ch03/bai-09-dong-mach-duoi-don-canh">Bài 9. Động mạch dưới đòn và các động mạch cảnh</a></li>
      <li><a href="/ch03/bai-10-tinh-mach-tk-dau-co">Bài 10. Tĩnh mạch và thần kinh của đầu – cổ</a></li>
      <li><a href="/ch03/bai-11-mach-mau-cac-chi">Bài 11. Mạch máu của các chi</a></li>
      <li><a href="/ch03/bai-12-than-kinh-chi-tren">Bài 12. Thần kinh của chi trên</a></li>
      <li><a href="/ch03/bai-13-than-kinh-chi-duoi">Bài 13. Thần kinh của chi dưới</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 4 · Giác quan & Hệ hô hấp</h3>
    <ul>
      <li><a href="/ch04/bai-14-mat-tk-thi-giac">Bài 14. Mắt và thần kinh thị giác</a></li>
      <li><a href="/ch04/bai-15-tai-tk-tien-dinh-oc-tai">Bài 15. Tai và thần kinh tiền đình – ốc tai</a></li>
      <li><a href="/ch04/bai-16-mui-tk-khuu-giac-hau">Bài 16. Mũi, thần kinh khứu giác và hầu</a></li>
      <li><a href="/ch04/bai-17-thanh-quan-khi-quan">Bài 17. Thanh quản, khí quản và các tuyến liên quan</a></li>
      <li><a href="/ch04/bai-18-phe-quan-cuong-phoi-phoi">Bài 18. Phế quản chính, cuống phổi và phổi</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 5 · Hệ tuần hoàn & Hệ tiêu hóa</h3>
    <ul>
      <li><a href="/ch05/bai-19-he-tuan-hoan-mach-chu-ty">Bài 19. Đại cương hệ tuần hoàn, mạch chủ, TM cửa, hệ TM đơn và tỳ</a></li>
      <li><a href="/ch05/bai-20-tim-he-bach-huyet">Bài 20. Tim và hệ bạch huyết</a></li>
      <li><a href="/ch05/bai-21-mieng-thuc-quan">Bài 21. Miệng và thực quản</a></li>
      <li><a href="/ch05/bai-22-trung-that-o-bung-phuc-mac">Bài 22. Trung thất, ổ bụng và phúc mạc</a></li>
      <li><a href="/ch05/bai-23-da-day-ruot-non-tuy">Bài 23. Dạ dày, ruột non và tụy</a></li>
      <li><a href="/ch05/bai-24-gan-duong-mat-cuong-gan">Bài 24. Gan, đường mật ngoài gan và cuống gan</a></li>
      <li><a href="/ch05/bai-25-ruot-gia">Bài 25. Ruột già</a></li>
      <li><a href="/ch05/bai-26-mach-tk-tieu-hoa-bung">Bài 26. Mạch và thần kinh các cơ quan tiêu hóa trong bụng</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 6 · Hệ tiết niệu & Sinh dục</h3>
    <ul>
      <li><a href="/ch06/bai-27-than-nieu-quan">Bài 27. Thận và niệu quản</a></li>
      <li><a href="/ch06/bai-28-bang-quang-nieu-dao-sinh-duc-nam">Bài 28. Bàng quang, niệu đạo và hệ sinh dục nam</a></li>
      <li><a href="/ch06/bai-29-he-sinh-duc-nu">Bài 29. Hệ sinh dục nữ</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Chương 7 · Thần kinh TW & Nội tiết</h3>
    <ul>
      <li><a href="/ch07/bai-30-dai-cuong-tk-mang-nao-tuy">Bài 30. Đại cương về hệ thần kinh và các màng não – tủy</a></li>
      <li><a href="/ch07/bai-31-tuy-song">Bài 31. Tủy sống</a></li>
      <li><a href="/ch07/bai-32-than-nao-tieu-nao">Bài 32. Thân não và tiểu não</a></li>
      <li><a href="/ch07/bai-33-cac-than-kinh-so">Bài 33. Các thần kinh sọ</a></li>
      <li><a href="/ch07/bai-34-gian-nao-nao-that">Bài 34. Gian não, các não thất III và IV</a></li>
      <li><a href="/ch07/bai-35-dai-nao">Bài 35. Đại não</a></li>
      <li><a href="/ch07/bai-36-he-tk-tu-chu">Bài 36. Hệ thần kinh tự chủ</a></li>
      <li><a href="/ch07/bai-37-duong-dan-truyen-tk">Bài 37. Các đường dẫn truyền thần kinh</a></li>
      <li><a href="/ch07/bai-38-he-noi-tiet">Bài 38. Hệ nội tiết</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Phần II · Các bài thị giáo xương</h3>
    <ul>
      <li><a href="/ch08/bai-39-xuong-khop-dau">Bài 39. Các xương và khớp của đầu</a></li>
      <li><a href="/ch08/bai-40-xuong-khop-than">Bài 40. Các xương và khớp của thân</a></li>
      <li><a href="/ch08/bai-41-xuong-khop-chi-tren">Bài 41. Các xương và khớp của chi trên</a></li>
      <li><a href="/ch08/bai-42-xuong-khop-chi-duoi">Bài 42. Các xương và khớp của chi dưới</a></li>
    </ul>
  </div>

  <div class="book-roadmap-card">
    <h3>Phần III · Bộ câu hỏi trắc nghiệm</h3>
    <ul>
      <li><a href="/ch09/trac-nghiem-chi-duoi">1. Trắc nghiệm Chi dưới</a></li>
      <li><a href="/ch09/trac-nghiem-chi-tren">2. Trắc nghiệm Chi trên</a></li>
      <li><a href="/ch09/trac-nghiem-chau-hong-day-chau">3. Trắc nghiệm Chậu hông và đáy chậu</a></li>
      <li><a href="/ch09/trac-nghiem-bung">4. Trắc nghiệm Bụng</a></li>
      <li><a href="/ch09/trac-nghiem-dau-co">5. Trắc nghiệm Đầu – cổ</a></li>
      <li><a href="/ch09/trac-nghiem-nguc">6. Trắc nghiệm Ngực</a></li>
    </ul>
  </div>
</div>
`
}

function main() {
  const raw = fs.readFileSync(RAW_MD_PATH, 'utf8')
  const allLines = raw.split(/\r?\n/)

  // Deduplicate Part III Đầu-cổ answer keys (L28255-L28379 is noisier duplicate of L28394-L28504;
  // L28505-L28520 is noisier duplicate of L28380-L28392).
  // We'll build a clean line array for trac-nghiem-dau-co specifically.

  const copiedMap = new Map()
  let totalFiles = 0

  for (const sec of SECTIONS) {
    let sliceLines
    if (sec.slug === 'trac-nghiem-dau-co') {
      // Keep 27002..28254 + cleaner 61-93 (28394..28504) + cleaner 94-98 (28380..28392)
      sliceLines = [
        ...allLines.slice(sec.start - 1, 28254),
        ...allLines.slice(28393, 28504),
        ...allLines.slice(28379, 28392)
      ]
    } else {
      sliceLines = allLines.slice(sec.start - 1, sec.end)
    }

    sliceLines = stripLeadingTitleLines(sliceLines, sec)
    let body = sliceLines.join('\n')
    body = fixOcrText(body)
    body = unwrapParagraphs(body)
    body = processImagesAndFigures(body, sec.ch, copiedMap)
    body = formatObjectivesAndHeadings(body)
    body = body.replace(/\n{3,}/g, '\n\n').trim()

    const fm = [
      '---',
      `title: "${sec.title.replace(/"/g, '\\"')}"`,
      `description: "${sec.title.replace(/"/g, '\\"')} — Giải Phẫu Người (Đại học Y Hà Nội)"`,
      `author: "${sec.author}"`,
      '---',
      '',
      `# ${sec.title}`,
      '',
      `*Biên soạn: ${sec.author}*`,
      '',
      body,
      ''
    ].join('\n')

    const outDir = path.join(SITE_DIR, sec.ch)
    fs.mkdirSync(outDir, { recursive: true })
    const outPath = path.join(outDir, `${sec.slug}.md`)
    fs.writeFileSync(outPath, fm, 'utf8')
    totalFiles++
  }

  // Write index.md
  fs.writeFileSync(path.join(SITE_DIR, 'index.md'), buildIndexMd(), 'utf8')

  console.log(`Extracted ${totalFiles} lesson markdown files + index.md`)
  console.log(`Copied ${copiedMap.size} unique media images into site/public/figs/`)
}

main()
