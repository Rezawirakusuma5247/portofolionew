// Tunggu sampai DOM selesai dimuat
document.addEventListener('DOMContentLoaded', () => {
    
    // --- FUNGSI ACCORDION ---
    const accordionHeaders = document.querySelectorAll('.accordion-header');

    accordionHeaders.forEach(header => {
        header.addEventListener('click', () => {
            const accordionItem = header.parentElement;
            
            // Cek apakah item ini sudah aktif
            const isActive = accordionItem.classList.contains('active');

            // Tutup semua accordion item lain sebelum membuka yang baru (opsional)
            // Hapus bagian ini jika ingin bisa buka banyak accordion sekaligus
            document.querySelectorAll('.accordion-item').forEach(item => {
                item.classList.remove('active');
            });

            // Jika sebelumnya tidak aktif, maka buka
            if (!isActive) {
                accordionItem.classList.add('active');
            }
        });
    });

    // --- SMOOTH SCROLL NAVIGASI ---
    document.querySelectorAll('nav ul li a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.hash !== "") {
                e.preventDefault();
                const hash = this.hash;
                document.querySelector(hash).scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });
});