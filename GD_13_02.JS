const kamera = {
    ambilFoto() {
        console.log(`${this.nama} mengambil foto.`);
    }
};

const internet = {
    bukaBrowser() {
        console.log(`${this.nama} membuka browser.`);
    }
};

const telepon = {
    panggil() {
        console.log(`${this.nama} melakukan panggilan.`);
    }
};

function applyCapabilities(Kelas, ...kemampuan) {
    Object.assign(Kelas.prototype, ...kemampuan);
}

class TabletWifi {
    constructor(nama) {
        this.nama = nama;
    }
}

class PonselJadul {
    constructor(nama) {
        this.nama = nama;
    }
}

applyCapabilities(TabletWifi, kamera, internet);
applyCapabilities(PonselJadul, telepon);

const Tablet_3162 = new TabletWifi("Tablet_3162");
const Ponsel_3162 = new PonselJadul("Ponsel_3162");

Tablet_3162.ambilFoto();
Tablet_3162.bukaBrowser();

Ponsel_3162.panggil();

console.log(`Tablet_3162 bisa mengambil foto: ${typeof Tablet_3162.ambilFoto === "function"}`);
console.log(`Tablet_3162 bisa melakukan panggilan: ${typeof Tablet_3162.panggil === "function"}`);
console.log(`Ponsel_3162 bisa mengambil foto: ${typeof Ponsel_3162.ambilFoto === "function"}`);
console.log(`Ponsel_3162 bisa melakukan panggilan: ${typeof Ponsel_3162.panggil === "function"}`);