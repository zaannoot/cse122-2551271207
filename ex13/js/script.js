(() => {
  'use strict';

  const anh = {
    gioChuc: document.getElementById('gio-chuc'),
    gioDonVi: document.getElementById('gio-don-vi'),
    phutChuc: document.getElementById('phut-chuc'),
    phutDonVi: document.getElementById('phut-don-vi'),
    giayChuc: document.getElementById('giay-chuc'),
    giayDonVi: document.getElementById('giay-don-vi'),
    loiChao: document.getElementById('loi-chao')
  };
  const khungDongHo = document.getElementById('dong-ho');
  const cacDauHaiCham = document.querySelectorAll('.dau-hai-cham');
  let hienDauHaiCham = true;

  const datAnhSo = (img, so) => {
    const duongDan = `images/0${so}.gif`;
    if (img.getAttribute('src') !== duongDan) {
      img.setAttribute('src', duongDan);
    }
  };

  const chaoTheoGio = (gio) => {
    if (gio < 12) {
      return 'Chào buổi sáng!';
    }
    if (gio < 18) {
      return 'Chào buổi chiều!';
    }
    return 'Chào buổi tối!';
  };

  const hienThiHaiCham = (hien) => {
    cacDauHaiCham.forEach((dau) => {
      dau.classList.toggle('an', !hien);
    });
  };

  const capNhat = () => {
    const bayGio = new Date();
    const gio = bayGio.getHours();
    const phut = bayGio.getMinutes();
    const giay = bayGio.getSeconds();

    datAnhSo(anh.gioChuc, Math.floor(gio / 10));
    datAnhSo(anh.gioDonVi, gio % 10);
    datAnhSo(anh.phutChuc, Math.floor(phut / 10));
    datAnhSo(anh.phutDonVi, phut % 10);
    datAnhSo(anh.giayChuc, Math.floor(giay / 10));
    datAnhSo(anh.giayDonVi, giay % 10);

    hienThiHaiCham(hienDauHaiCham);
    hienDauHaiCham = !hienDauHaiCham;

    anh.loiChao.textContent = chaoTheoGio(gio);
    khungDongHo.classList.add('hien');
  };

  const henGio = () => {
    const bayGio = new Date();
    capNhat();
    setTimeout(henGio, 1000 - bayGio.getMilliseconds());
  };

  henGio();
})();
