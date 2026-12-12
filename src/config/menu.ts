export interface MucMenu {
  nhan: string;
  duongDan: string;
  bat: boolean;
  con?: MucMenu[];
}

export const menu: MucMenu[] = [
  { nhan: 'Trang chủ', duongDan: '/', bat: true },
  {
    nhan: 'Các gói', duongDan: '/so-sanh-goi/', bat: true,
    con: [
      { nhan: 'Cơ bản', duongDan: '/goi/co-ban/', bat: true },
      { nhan: 'Phân phối – Nhập khẩu', duongDan: '/goi/phan-phoi-nhap-khau/', bat: true },
      { nhan: 'Sản xuất – Gia công (Sắp ra mắt)', duongDan: '/goi/san-xuat-gia-cong/', bat: true },
    ],
  },
  { nhan: 'So sánh gói', duongDan: '/so-sanh-goi/', bat: true },
  { nhan: 'Thư viện video', duongDan: '/thu-vien-video/', bat: false },
  { nhan: 'Dữ liệu và bảo mật', duongDan: '/du-lieu-va-bao-mat/', bat: false },
  { nhan: 'Câu hỏi thường gặp', duongDan: '/cau-hoi-thuong-gap/', bat: false },
  { nhan: 'Nhà sáng lập', duongDan: '/nha-sang-lap/', bat: true },
  { nhan: 'Liên hệ', duongDan: '/lien-he/', bat: true },
];
