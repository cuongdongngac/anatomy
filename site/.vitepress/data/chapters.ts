export interface LessonItem {
  text: string
  link: string
  author?: string
}

export interface ChapterMeta {
  id: string
  shortLabel: string
  title: string
  part: string
  firstLink: string
  items: LessonItem[]
}

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'ch01',
    shortLabel: 'Ch.1 · Đại cương & Thân',
    title: 'Chương 1 · Đại cương & Cơ đầu – thân',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch01/nhap-mon-giai-phau-hoc',
    items: [
      { text: 'Nhập môn Giải phẫu học', link: '/ch01/nhap-mon-giai-phau-hoc', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 1. Đại cương về hệ xương – khớp', link: '/ch01/bai-01-he-xuong-khop', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 2. Đại cương về hệ cơ – Cơ và mạc của đầu', link: '/ch01/bai-02-he-co-dau', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 3. Cơ – mạc của cổ và thân', link: '/ch01/bai-03-co-mac-co-than', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 4A. Thành ngực – bụng và ống bẹn', link: '/ch01/bai-04a-thanh-nguc-bung-ong-ben', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 4B. Đáy chậu', link: '/ch01/bai-04b-day-chau', author: 'Nguyễn Văn Huy' }
    ]
  },
  {
    id: 'ch02',
    shortLabel: 'Ch.2 · Cơ các chi',
    title: 'Chương 2 · Cơ các chi',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch02/bai-05-co-nach-canh-tay',
    items: [
      { text: 'Bài 5. Cơ của các vùng nách và cánh tay', link: '/ch02/bai-05-co-nach-canh-tay', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 6. Cơ của các vùng cẳng tay và bàn tay', link: '/ch02/bai-06-co-cang-tay-ban-tay', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 7. Cơ của các vùng mông và đùi', link: '/ch02/bai-07-co-mong-dui', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 8. Cơ của các vùng cẳng chân và bàn chân', link: '/ch02/bai-08-co-cang-chan-ban-chan', author: 'Nguyễn Văn Huy' }
    ]
  },
  {
    id: 'ch03',
    shortLabel: 'Ch.3 · Mạch & TK ngoại vi',
    title: 'Chương 3 · Mạch máu & Thần kinh ngoại vi',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch03/bai-09-dong-mach-duoi-don-canh',
    items: [
      { text: 'Bài 9. Động mạch dưới đòn và các động mạch cảnh', link: '/ch03/bai-09-dong-mach-duoi-don-canh', author: 'Nguyễn Trần Quýnh' },
      { text: 'Bài 10. Tĩnh mạch và thần kinh của đầu – cổ', link: '/ch03/bai-10-tinh-mach-tk-dau-co', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 11. Mạch máu của các chi', link: '/ch03/bai-11-mach-mau-cac-chi', author: 'Nguyễn Trần Quýnh' },
      { text: 'Bài 12. Thần kinh của chi trên', link: '/ch03/bai-12-than-kinh-chi-tren', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 13. Thần kinh của chi dưới', link: '/ch03/bai-13-than-kinh-chi-duoi', author: 'Nguyễn Văn Huy' }
    ]
  },
  {
    id: 'ch04',
    shortLabel: 'Ch.4 · Giác quan & Hô hấp',
    title: 'Chương 4 · Giác quan & Hệ hô hấp',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch04/bai-14-mat-tk-thi-giac',
    items: [
      { text: 'Bài 14. Mắt và thần kinh thị giác', link: '/ch04/bai-14-mat-tk-thi-giac', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 15. Tai và thần kinh tiền đình – ốc tai', link: '/ch04/bai-15-tai-tk-tien-dinh-oc-tai', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 16. Mũi, thần kinh khứu giác và hầu', link: '/ch04/bai-16-mui-tk-khuu-giac-hau', author: 'Nguyễn Xuân Thùy' },
      { text: 'Bài 17. Thanh quản, khí quản và các tuyến liên quan', link: '/ch04/bai-17-thanh-quan-khi-quan', author: 'Nguyễn Văn Huy, Nguyễn Xuân Thùy' },
      { text: 'Bài 18. Phế quản chính, cuống phổi và phổi', link: '/ch04/bai-18-phe-quan-cuong-phoi-phoi', author: 'Nguyễn Văn Huy, Nguyễn Xuân Thùy' }
    ]
  },
  {
    id: 'ch05',
    shortLabel: 'Ch.5 · Tuần hoàn & Tiêu hóa',
    title: 'Chương 5 · Hệ tuần hoàn & Hệ tiêu hóa',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch05/bai-19-he-tuan-hoan-mach-chu-ty',
    items: [
      { text: 'Bài 19. Đại cương hệ tuần hoàn, các mạch chủ, TM cửa, hệ TM đơn và tỳ', link: '/ch05/bai-19-he-tuan-hoan-mach-chu-ty', author: 'Nguyễn Trần Quýnh' },
      { text: 'Bài 20. Tim và hệ bạch huyết', link: '/ch05/bai-20-tim-he-bach-huyet', author: 'Nguyễn Trần Quýnh' },
      { text: 'Bài 21. Miệng và thực quản', link: '/ch05/bai-21-mieng-thuc-quan', author: 'Ngô Xuân Khoa' },
      { text: 'Bài 22. Trung thất, ổ bụng và phúc mạc', link: '/ch05/bai-22-trung-that-o-bung-phuc-mac', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 23. Dạ dày, ruột non và tụy', link: '/ch05/bai-23-da-day-ruot-non-tuy', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 24. Gan, đường mật ngoài gan và cuống gan', link: '/ch05/bai-24-gan-duong-mat-cuong-gan', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 25. Ruột già', link: '/ch05/bai-25-ruot-gia', author: 'Ngô Xuân Khoa' },
      { text: 'Bài 26. Mạch và thần kinh của các cơ quan tiêu hóa trong bụng', link: '/ch05/bai-26-mach-tk-tieu-hoa-bung', author: 'Nguyễn Văn Huy' }
    ]
  },
  {
    id: 'ch06',
    shortLabel: 'Ch.6 · Tiết niệu & Sinh dục',
    title: 'Chương 6 · Hệ tiết niệu & Sinh dục',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch06/bai-27-than-nieu-quan',
    items: [
      { text: 'Bài 27. Thận và niệu quản', link: '/ch06/bai-27-than-nieu-quan', author: 'Trần Sinh Vương' },
      { text: 'Bài 28. Bàng quang, niệu đạo và hệ sinh dục nam', link: '/ch06/bai-28-bang-quang-nieu-dao-sinh-duc-nam', author: 'Nguyễn Văn Huy, Trần Sinh Vương' },
      { text: 'Bài 29. Hệ sinh dục nữ', link: '/ch06/bai-29-he-sinh-duc-nu', author: 'Trần Sinh Vương' }
    ]
  },
  {
    id: 'ch07',
    shortLabel: 'Ch.7 · Thần kinh TW & Nội tiết',
    title: 'Chương 7 · Hệ thần kinh trung ương & Nội tiết',
    part: 'Phần I · Các bài lý thuyết',
    firstLink: '/ch07/bai-30-dai-cuong-tk-mang-nao-tuy',
    items: [
      { text: 'Bài 30. Đại cương về hệ thần kinh và các màng não – tủy', link: '/ch07/bai-30-dai-cuong-tk-mang-nao-tuy', author: 'Hoàng Văn Cúc' },
      { text: 'Bài 31. Tủy sống', link: '/ch07/bai-31-tuy-song', author: 'Hoàng Văn Cúc' },
      { text: 'Bài 32. Thân não và tiểu não', link: '/ch07/bai-32-than-nao-tieu-nao', author: 'Hoàng Văn Cúc' },
      { text: 'Bài 33. Các thần kinh sọ', link: '/ch07/bai-33-cac-than-kinh-so', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 34. Gian não, các não thất III và IV', link: '/ch07/bai-34-gian-nao-nao-that', author: 'Hoàng Văn Cúc' },
      { text: 'Bài 35. Đại não', link: '/ch07/bai-35-dai-nao', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 36. Hệ thần kinh tự chủ', link: '/ch07/bai-36-he-tk-tu-chu', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 37. Các đường dẫn truyền thần kinh', link: '/ch07/bai-37-duong-dan-truyen-tk', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 38. Hệ nội tiết', link: '/ch07/bai-38-he-noi-tiet', author: 'Ngô Văn Đãng, Nguyễn Văn Huy' }
    ]
  },
  {
    id: 'ch08',
    shortLabel: 'Phần II · Thị giáo xương',
    title: 'Phần II · Các bài thị giáo xương',
    part: 'Phần II · Thực hành xương – khớp',
    firstLink: '/ch08/bai-39-xuong-khop-dau',
    items: [
      { text: 'Bài 39. Các xương và khớp của đầu', link: '/ch08/bai-39-xuong-khop-dau', author: 'Nguyễn Văn Huy' },
      { text: 'Bài 40. Các xương và khớp của thân', link: '/ch08/bai-40-xuong-khop-than', author: 'Nguyễn Văn Huy, Vũ Bá Anh' },
      { text: 'Bài 41. Các xương và khớp của chi trên', link: '/ch08/bai-41-xuong-khop-chi-tren', author: 'Nguyễn Văn Huy, Vũ Bá Anh' },
      { text: 'Bài 42. Các xương và khớp của chi dưới', link: '/ch08/bai-42-xuong-khop-chi-duoi', author: 'Nguyễn Văn Huy, Vũ Bá Anh' }
    ]
  },
  {
    id: 'ch09',
    shortLabel: 'Phần III · Trắc nghiệm',
    title: 'Phần III · Bộ câu hỏi trắc nghiệm',
    part: 'Phần III · Ôn tập & Tự lượng giá',
    firstLink: '/ch09/trac-nghiem-chi-duoi',
    items: [
      { text: '1. Trắc nghiệm Chi dưới', link: '/ch09/trac-nghiem-chi-duoi', author: 'Nguyễn Văn Huy' },
      { text: '2. Trắc nghiệm Chi trên', link: '/ch09/trac-nghiem-chi-tren', author: 'Nguyễn Văn Huy' },
      { text: '3. Trắc nghiệm Chậu hông và đáy chậu', link: '/ch09/trac-nghiem-chau-hong-day-chau', author: 'Nguyễn Văn Huy' },
      { text: '4. Trắc nghiệm Bụng', link: '/ch09/trac-nghiem-bung', author: 'Nguyễn Văn Huy' },
      { text: '5. Trắc nghiệm Đầu – cổ', link: '/ch09/trac-nghiem-dau-co', author: 'Nguyễn Văn Huy' },
      { text: '6. Trắc nghiệm Ngực', link: '/ch09/trac-nghiem-nguc', author: 'Nguyễn Văn Huy' }
    ]
  }
]
