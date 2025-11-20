const namaTersimpan = localStorage.getItem ('namaa');
if (namaTersimpan) {
    namaMember.innerHTML = 'Halo' + namaTersimpan + '!';
}
function gantiNama(e) {
    let nama = prompt ('Masukkan nama Anda:'); 
    if (nama && nama.trim() !== '') {
        localStorage.setItem('nama', nama);
        namaMember.innerHTML = 'Halo' + nama + '!';
    } else {
        alert ('Nama tidak boleh kosong!');
    }
    e.preventDefault();
}
function hapusNama(e) {
    if (confirm ('Apakah Anda yakin ingin menghapus nama Anda?')) {
        localStorage.removeItem('nama');
        namaMember.innerHTML = 'Selamat Datang di Member';
        alert ('Nama Anda Berhasil dihapus!');
    }
    e.preventDefault();
}
localStorage.setItem('key', 'value');
localStorage.getItem('key');
localStorage.removeItem('key');
localStorage.clear();