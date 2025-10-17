let importData = [
  {
    maHS: "ma2025100",
    hoTen: "Nguyễn Minh Anh",
    lopHoc: "10A1",
    diemTB: 8.6,
    hanhKiem: "Tốt",
  },
  {
    maHS: "ma2025101",
    hoTen: "Trần Quốc Bảo",
    lopHoc: "10A2",
    diemTB: 7.9,
    hanhKiem: "Khá",
  },
  {
    maHS: "ma2025102",
    hoTen: "Lê Thu Hà",
    lopHoc: "10A1",
    diemTB: 9.2,
    hanhKiem: "Tốt",
  },
  {
    maHS: "ma2025103",
    hoTen: "Phạm Anh Dũng",
    lopHoc: "10A3",
    diemTB: 6.8,
    hanhKiem: "Trung bình",
  },
  {
    maHS: "ma2025104",
    hoTen: "Võ Thị Ngọc Lan",
    lopHoc: "10A2",
    diemTB: 8.1,
    hanhKiem: "Khá",
  },
];

const SchoolSystem = {
  danhSach: [],
  soLuongHocSinh: 0,
  khoiTao: function (data = []) {
    //   1. Khởi tạo this.danhSach bằng data.
    for (let item of data) {
      this.danhSach.push(item);
    }
    // this.danhSach = data.map((item) => ({ ...item }));
    // 2. Thiết lập this.soLuongHocSinh bằng số lượng học sinh hiện có (hoặc 0).
    this.soLuongHocSinh = data.length;
  },
  themHocSinh: function (hocSinh = {}) {
    //   1. Tự động sinh mã: Format: ma + Năm hiện tại + Số thứ tự (3 chữ số).
    const currentYear = new Date().getFullYear();
    const ma =
      "ma" + currentYear + String(this.soLuongHocSinh + 1).padStart(3, "0");
    // 3. Gán mã và thêm vào danhSach.
    this.danhSach.push({ maHS: ma, ...hocSinh });
    // 2. Tăng this.soLuongHocSinh.
  },
  timHocSinh: function (maHS) {
    if (!maHS || maHS.length != 9) return null;
    return this.danhSach.find((item) => item.maHS === maHS) || "Ko tim thay";
  },
  capNhatThongTin: function (maHS, duLieuMoi = {}) {
    // 1. Trả về false nếu không tìm thấy.
    const chiMuc = this.danhSach.findIndex((item) => item.maHS === maHS);
    if (chiMuc === -1) return false;

    // 2. Ngăn chặn cập nhật mã: Bỏ qua thuộc tính maHS trong duLieuMoi.
    if (duLieuMoi.maHS) delete duLieuMoi.maHS;
    // 3. Cập nhật các thuộc tính hợp lệ khác.
    this.danhSach[chiMuc] = { ...this.danhSach[chiMuc], ...duLieuMoi };
    return this.danhSach[chiMuc];
  },
};
SchoolSystem.khoiTao(importData);
const duLieuMoi = {
  //   maHS: "ma2025101",
  hoTen: "Nguyễn Minh Anh da cap nhat",
  hanhKiem: "Kha",
};
console.log(SchoolSystem.capNhatThongTin("ma2025100", duLieuMoi));
