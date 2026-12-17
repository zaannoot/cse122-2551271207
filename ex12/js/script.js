(function () {
  'use strict';

  var ketQua = {
    nam: document.getElementById('nam'),
    thang: document.getElementById('thang'),
    ngay: document.getElementById('ngay'),
    thu: document.getElementById('thu')
  };
  var loiChao = document.getElementById('loi-chao');
  var formLich = document.getElementById('form-lich');
  var nhapNgay = document.getElementById('nhap-ngay');
  var nhapThang = document.getElementById('nhap-thang');
  var nhapNam = document.getElementById('nhap-nam');

  var dinhDangThu = new Intl.DateTimeFormat('vi-VN', { weekday: 'long' });

  function laNgayHopLe(ngay, thang, nam) {
    if (!Number.isInteger(ngay) || !Number.isInteger(thang) || !Number.isInteger(nam)) {
      return false;
    }
    if (thang < 1 || thang > 12 || ngay < 1 || ngay > 31) {
      return false;
    }
    var kiemTra = new Date(nam, thang - 1, ngay);
    return (
      kiemTra.getFullYear() === nam &&
      kiemTra.getMonth() === thang - 1 &&
      kiemTra.getDate() === ngay
    );
  }

  function inLich(ngay, thang, nam) {
    var moc = new Date(nam, thang - 1, ngay);
    ketQua.nam.textContent = nam;
    ketQua.thang.textContent = 'Tháng ' + thang;
    ketQua.ngay.textContent = ngay;
    ketQua.thu.textContent = dinhDangThu.format(moc);
  }

  function chaoTheoGio() {
    var gio = new Date().getHours();
    if (gio < 12) {
      return 'Chào buổi sáng!';
    }
    if (gio < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function dienNgayHomNay() {
    var homNay = new Date();
    var ngay = homNay.getDate();
    var thang = homNay.getMonth() + 1;
    var nam = homNay.getFullYear();
    nhapNgay.value = ngay;
    nhapThang.value = thang;
    nhapNam.value = nam;
    inLich(ngay, thang, nam);
  }

  formLich.addEventListener('submit', function (event) {
    event.preventDefault();
    var ngay = parseInt(nhapNgay.value, 10);
    var thang = parseInt(nhapThang.value, 10);
    var nam = parseInt(nhapNam.value, 10);

    if (!laNgayHopLe(ngay, thang, nam)) {
      ketQua.thu.textContent = 'Ngày không hợp lệ';
      return;
    }
    inLich(ngay, thang, nam);
  });

  loiChao.textContent = chaoTheoGio();
  dienNgayHomNay();
})();
