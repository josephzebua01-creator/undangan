// 1. Logika Countdown Timer (Tanggal Pernikahan: 7 Agustus 2026)
const weddingDate = new Date("August 7, 2026 09:00:00").getTime();

const countdown = setInterval(() => {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    // Perhitungan waktu
    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    // Memasukkan hasil ke HTML
    document.getElementById("days").innerText = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerText = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerText = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerText = seconds < 10 ? "0" + seconds : seconds;

    // Jika waktu hitung mundur selesai
    if (distance < 0) {
        clearInterval(countdown);
        document.querySelector(".countdown-container").innerHTML = "<h3>Acara Telah Berlangsung</h3>";
    }
}, 1000);

// 2. Logika Kontrol Musik Background
const music = document.getElementById("wedding-music");
const musicBtn = document.getElementById("music-toggle");
let isPlaying = true;

window.addEventListener('DOMContentLoaded', () => {
    music.play().catch(() => {
        isPlaying = false;
        musicBtn.innerText = "🔇";
    });
});

musicBtn.addEventListener("click", () => {
    if (isPlaying) {
        music.pause();
        musicBtn.innerText = "🔇";
    } else {
        music.play();
        musicBtn.innerText = "🎵";
    }
    isPlaying = !isPlaying;
});

// 3. Efek Bunga/Kelopak Sakura Berjatuhan
function createPetal() {
    const petal = document.createElement('div');
    petal.classList.add('petal');
    
    // Ukuran acak antara 10px - 22px
    const size = Math.random() * 12 + 10 + 'px';
    petal.style.width = size;
    petal.style.height = size;

    // Posisi awal horizontal acak di seluruh lebar layar
    petal.style.left = Math.random() * 100 + 'vw';

    // Kecepatan jatuh acak antara 4 sampai 9 detik
    const duration = Math.random() * 5 + 4 + 's';
    petal.style.animationDuration = duration;

    // Kombinasi warna kelopak romantis (Putih, Soft Pink, Rosewater)
    const colors = ['#ffffff', '#fff0f5', '#ffe4e1', '#ffd1dc'];
    petal.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];

    document.body.appendChild(petal);

    // Otomatis hapus elemen setelah selesai animasi biar memori tidak penuh
    setTimeout(() => {
        petal.remove();
    }, parseFloat(duration) * 1000);
}

// Menghasilkan kelopak baru setiap 300 milidetik
setInterval(createPetal, 300);
