(function () {
  'use strict';

  var anh = {
    gioChuc: document.getElementById('gio-chuc'),
    gioDonVi: document.getElementById('gio-don-vi'),
    phutChuc: document.getElementById('phut-chuc'),
    phutDonVi: document.getElementById('phut-don-vi'),
    giayChuc: document.getElementById('giay-chuc'),
    giayDonVi: document.getElementById('giay-don-vi'),
    loiChao: document.getElementById('loi-chao')
  };
  var cacDauHaiCham = document.querySelectorAll('.dau-hai-cham');
  var hienDauHaiCham = true;

  function datAnhSo(img, so) {
    var duongDan = 'images/0' + so + '.gif';
    if (img.getAttribute('src') !== duongDan) {
      img.setAttribute('src', duongDan);
    }
  }

  function chaoTheoGio(gio) {
    if (gio < 12) {
      return 'Chào buổi sáng!';
    }
    if (gio < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  }

  function hienThiHaiCham(hien) {
    for (var i = 0; i < cacDauHaiCham.length; i++) {
      cacDauHaiCham[i].classList.toggle('an', !hien);
    }
  }

  function capNhat() {
    var bayGio = new Date();
    var gio = bayGio.getHours();
    var phut = bayGio.getMinutes();
    var giay = bayGio.getSeconds();

    datAnhSo(anh.gioChuc, Math.floor(gio / 10));
    datAnhSo(anh.gioDonVi, gio % 10);
    datAnhSo(anh.phutChuc, Math.floor(phut / 10));
    datAnhSo(anh.phutDonVi, phut % 10);
    datAnhSo(anh.giayChuc, Math.floor(giay / 10));
    datAnhSo(anh.giayDonVi, giay % 10);

    hienThiHaiCham(hienDauHaiCham);
    hienDauHaiCham = !hienDauHaiCham;

    anh.loiChao.textContent = chaoTheoGio(gio);
  }

  capNhat();
  setInterval(capNhat, 1000);
})();
