// Konfigurasi Tanggal Pernikahan
const weddingDate = new Date("Jan 1, 2027 08:00:00").getTime();

// Fungsi Countdown
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = weddingDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerText = days.toString().padStart(2, '0');
    document.getElementById("hours").innerText = hours.toString().padStart(2, '0');
    document.getElementById("minutes").innerText = minutes.toString().padStart(2, '0');
    document.getElementById("seconds").innerText = seconds.toString().padStart(2, '0');

    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("countdown").innerHTML = "<h3 class='text-[#D4AF37] text-2xl'>Acara Sedang Berlangsung!</h3>";
    }
}, 1000);

const audio = document.getElementById("weddingAudio");
let isPlaying = false;

function bukaUndangan() {
    // Scroll ke section berikutnya
    document.getElementById('countdown').scrollIntoView({ behavior: 'smooth' });
    
    // Munculkan kontrol musik
    const audioContainer = document.getElementById('audio-container');
    audioContainer.classList.remove('hidden');
    
    // Putar musik
    playMusic();
}

function playMusic() {
    audio.play();
    isPlaying = true;
    document.getElementById('music-icon').classList.add('animate-spin-slow');
}

function toggleMusic() {
    const icon = document.getElementById('music-icon');
    if (isPlaying) {
        audio.pause();
        icon.classList.remove('animate-spin-slow');
        icon.style.opacity = "0.5";
    } else {
        audio.play();
        icon.classList.add('animate-spin-slow');
        icon.style.opacity = "1";
    }
    isPlaying = !isPlaying;
}
// Tambahkan di script.js

document.getElementById('form-rsvp').addEventListener('submit', function(e) {
    e.preventDefault();
    
    // 1. Ambil data dari elemen form
    const formData = new FormData(this);
    const data = Object.fromEntries(formData.entries());
    
    // 2. Konfigurasi Nomor WhatsApp (Gunakan kode negara, tanpa tanda + atau spasi)
    // Contoh: 628123456789
    const nomorWA = "6285717334108"; 

    // 3. Susun Pesan (Gunakan %0A untuk baris baru agar rapi)
    const teksPesan = `*KONFIRMASI KEHADIRAN*%0A` +
                      `---------------------------%0A` +
                      `*Nama:* ${data.nama}%0A` +
                      `*Status:* ${data.status}%0A` +
                      `*Jumlah Tamu:* ${data.jumlah} Orang%0A` +
                      `*Pesan/Doa:* ${data.pesan}%0A%0A` +
                      `Terima kasih!`;

    // 4. Animasi Tombol (Opsional agar terlihat pro)
    const btn = this.querySelector('button');
    btn.innerText = "Membuka WhatsApp...";
    btn.classList.add('opacity-50');

    // 5. Eksekusi kirim ke WhatsApp
    setTimeout(() => {
        const urlWA = `https://wa.me/${nomorWA}?text=${teksPesan}`;
        window.open(urlWA, '_blank');
        
        // Reset tombol dan form
        btn.innerText = "Kirim Konfirmasi";
        btn.classList.remove('opacity-50');
        this.reset();
    }, 800);
});
// Tambahkan di script.js

function copyAccount(number) {
    navigator.clipboard.writeText(number).then(() => {
        // Buat elemen notifikasi
        const notification = document.createElement('div');
        notification.className = 'copy-notification';
        notification.innerText = 'Nomor berhasil disalin!';
        document.body.appendChild(notification);
        
        // Hapus notifikasi setelah animasi selesai
        setTimeout(() => {
            notification.remove();
        }, 2000);
    });
}