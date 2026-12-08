const menuBtn = document.querySelector('#menu-btn');
const navbar = document.querySelector('#navbar');

menuBtn.onclick = () => {
    navbar.classList.toggle('active');
};

// Tutup menu setelah memilih halaman
document.querySelectorAll('nav a').forEach(link => {
    link.onclick = () => {
        navbar.classList.remove('active');
    };
});

// Keranjang belanja sederhana
let cart = [];

function addCart(nama, harga) {
    cart.push({nama, harga});

    alert(
        nama + ' berhasil ditambahkan ke keranjang!\n' +
        'Jumlah pesanan: ' + cart.length
    );

    console.log(cart);
}

// Tombol pencarian
document.querySelector('#search-btn').onclick = () => {
    const keyword = prompt('Cari menu kopi:');

    if (keyword) {
        const found = [...document.querySelectorAll('.menu-card')]
            .find(item => item.innerText.toLowerCase()
            .includes(keyword.toLowerCase()));

        if (found) {
            found.scrollIntoView({behavior: 'smooth'});
        } else {
            alert('Menu tidak ditemukan!');
        }
    }
};

// Tombol keranjang
document.querySelector('#cart-btn').onclick = () => {
    if (cart.length === 0) {
        alert('Keranjang masih kosong!');
        return;
    }

    let total = cart.reduce((sum, item) => sum + item.harga, 0);

    let daftar = cart.map(item =>
        item.nama + ' - Rp' + item.harga.toLocaleString('id-ID')
    ).join('\n');

    alert(
        'KERANJANG BELANJA\n\n' +
        daftar +
        '\n\nTotal: Rp' + total.toLocaleString('id-ID')
    );
};

// Form kontak
document.querySelector('#contact-form').onsubmit = function(e) {
    e.preventDefault();

    const nama = document.querySelector('#nama').value;

    alert('Terima kasih ' + nama +
        '! Pesan Anda berhasil diterima pada demo website ini.');

    this.reset();
};