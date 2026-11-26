class Karyawan {
    constructor(nama) {
        this.nama = nama;
    }
    info() {
        console.log(`Karyawan: ${this.nama}`);
    }
}

class KaryawanTetap extends Karyawan {
    hitungLembur(jam) {
        console.log(
            `${this.nama} lembur ${jam} jam, upah Rp ${jam * 50000}.`
        );
    }
}

class KaryawanMagang extends Karyawan {
    terimaUangSaku(nominal) {
        console.log(
            `${this.nama} menerima uang saku Rp ${nominal}.`
        );
    }
}

class Programmer extends KaryawanTetap {}
class Magang extends KaryawanMagang {}
class Desainer extends KaryawanTetap {}

function prosesLembur(daftar) {
    daftar.forEach((data) => {
        data.hitungLembur(3);
    });
}

function berikanUangSaku(daftar) {
    daftar.forEach((data) => {
        data.terimaUangSaku(1500000);
    });
}

const budi_3162 = new Programmer("Budi_3162");
const rina_3162 = new Magang("Rina_3162");
const sari_3162 = new Desainer("Sari_3162");

budi_3162.info();
rina_3162.info();
sari_3162.info();

prosesLembur([budi_3162, sari_3162]);
berikanUangSaku([rina_3162]);