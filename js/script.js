
document.addEventListener('DOMContentLoaded', function() {
    // Dapatkan semua elemen menu navigasi
    const menuItems = document.querySelectorAll('nav a');
    
    // Fungsi untuk menghapus kelas 'active' dari semua menu
    function removeActiveClass() {
        menuItems.forEach(item => {
            item.style.fontWeight = 'normal';
        });
    }
    
    // Tambahkan event listener untuk setiap menu
    menuItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault(); // Mencegah perilaku default link
            
            // Hapus kelas active dari semua menu
            removeActiveClass();
            
            // Tambahkan efek tebal ke menu yang diklik
            this.style.fontWeight = 'bold';
            
            // Dapatkan ID target dari href (misal: #about, #projects, dll)
            const targetId = this.getAttribute('href').substring(1);
            
            // Gulir ke elemen target dengan efek smooth
            if (targetId) {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    targetElement.scrollIntoView({
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
    
    // Tambahkan event listener untuk memantau scroll dan mengupdate menu aktif
    window.addEventListener('scroll', function() {
        let fromTop = window.scrollY;
        
        menuItems.forEach(item => {
            const targetId = item.getAttribute('href').substring(1);
            if (targetId) {
                const targetElement = document.getElementById(targetId);
                if (targetElement) {
                    const sectionTop = targetElement.offsetTop;
                    const sectionHeight = targetElement.offsetHeight;
                    
                    if (fromTop >= sectionTop - 100 && fromTop < sectionTop + sectionHeight - 100) {
                        removeActiveClass();
                        item.style.fontWeight = 'bold';
                    }
                }
            }
        });
    });
});




// Link Instagram
var instagram = document.getElementById("instagram").addEventListener("click", tampilkanAlertInstagram);
function tampilkanAlertInstagram() {
  var tes = confirm("Anda yakin ingin mengunjungi instagram?");
  if (tes) {
    window.open("https://instagram.com/pendiam__", "_blank");
  } else {
    getElementById("home");
  }
}

// Link Github
var instagram = document.getElementById("github").addEventListener("click", tampilkanAlertGithub);
function tampilkanAlertGithub() {
  var tes = confirm("Anda yakin ingin mengunjungi github?");
  if (tes) {
    window.open("https://github.com/Rezaprtma", "_blank");
  } else {
    getElementById("home");
  }
}

