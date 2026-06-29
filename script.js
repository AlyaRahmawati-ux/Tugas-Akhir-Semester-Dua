// Interaksi Klik Foto Profil
const profileArea = document.getElementById('profile-area');
const profileImg = document.querySelector('.profile-img');
const scribble = document.getElementById('scribble');

profileArea.addEventListener('click', function() {
    scribble.classList.toggle('show-scribble');
    profileImg.classList.toggle('active-border');
});

// Tombol Scroll ke Atas
const scrollBtn = document.getElementById("scrollTopBtn");
window.onscroll = function() {
    if (document.body.scrollTop > 300 || document.documentElement.scrollTop > 300) {
        scrollBtn.style.display = "block";
    } else {
        scrollBtn.style.display = "none";
    }
};
scrollBtn.onclick = function() {
    window.scrollTo({ top: 0, behavior: 'smooth' });
};
