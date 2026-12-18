const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const vm = require("node:vm");

const duongDanScript = path.join(__dirname, "..", "js", "script.js");
const maNguon = fs.readFileSync(duongDanScript, "utf8");

const khung = {
  document: {
    getElementById: () => ({ textContent: "" }),
    querySelectorAll: () => ({ forEach: () => {} }),
    addEventListener: () => {},
  },
};
vm.createContext(khung);
vm.runInContext(
  maNguon + "\n;globalThis.__tinhBieuThuc = tinhBieuThuc; globalThis.__lamTron = lamTron;",
  khung,
  { filename: "script.js" }
);
const { __tinhBieuThuc: tinhBieuThuc, __lamTron: lamTron } = khung;

let soBai = 0;

const kiemTra = (bieuThuc, mongDoi) => {
  assert.equal(tinhBieuThuc(bieuThuc), mongDoi, `"${bieuThuc}" phải bằng ${mongDoi}`);
  soBai++;
};

kiemTra("12+8*3", 36);
kiemTra("(12+8)*3", 60);
kiemTra("((2+3)*4)-5", 15);
kiemTra("7/2", 3.5);
kiemTra("5*-2", -10);
kiemTra("-3+10", 7);
kiemTra("50%", 0.5);
kiemTra("200*10%", 20);
kiemTra("1+2×3÷4−1", 1.5);
kiemTra("8 ÷ 4 × 2", 4);

assert.equal(lamTron(0.1 + 0.2), 0.3, "lamTron phải làm tròn sai số dấu phẩy động");
soBai++;

const cacBieuThucLoi = ["", "1+", "(2+3", "2+*3", "abc", "1/0", "1..2"];
for (const bieuThuc of cacBieuThucLoi) {
  assert.throws(() => tinhBieuThuc(bieuThuc), `"${bieuThuc}" phải báo lỗi`);
  soBai++;
}

console.log(`tinhBieuThuc: ${soBai} bài kiểm tra đều đạt`);
