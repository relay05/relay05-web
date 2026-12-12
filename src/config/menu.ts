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
  { nhan: 'Dữ liệu và bảo mật', duongDan: '/du-lieu-va-bao-mat/', bat: true },
  { nhan: 'Câu hỏi thường gặp', duongDan: '/cau-hoi-thuong-gap/', bat: true },
  { nhan: 'Nhà sáng lập', duongDan: '/nha-sang-lap/', bat: true },
  { nhan: 'Liên hệ', duongDan: '/lien-he/', bat: true },
];

export const menuEn: MucMenu[] = [
  { nhan: 'Home', duongDan: '/en/', bat: true },
  {
    nhan: 'Plans', duongDan: '/en/compare-plans/', bat: true,
    con: [
      { nhan: 'Basic', duongDan: '/en/plans/basic/', bat: true },
      { nhan: 'Distribution – Import', duongDan: '/en/plans/distribution-import/', bat: true },
      { nhan: 'Manufacturing – Contract Manufacturing (Coming soon)', duongDan: '/en/plans/manufacturing/', bat: true },
    ],
  },
  { nhan: 'Compare plans', duongDan: '/en/compare-plans/', bat: true },
  { nhan: 'Video library', duongDan: '/en/videos/', bat: false },
  { nhan: 'Data and security', duongDan: '/en/data-security/', bat: false },
  { nhan: 'Privacy policy', duongDan: '/en/privacy-policy/', bat: false },
  { nhan: 'FAQ', duongDan: '/en/faq/', bat: true },
  { nhan: 'Founder', duongDan: '/en/founder/', bat: false },
  { nhan: 'Contact', duongDan: '/en/contact/', bat: true },
];
