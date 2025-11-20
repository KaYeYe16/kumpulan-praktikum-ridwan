window.addEventListener('DOMContentLoaded', function() {
    const savedTheme = localStorage.getItem('theme');
    const toogle = document.getElementById('darkModeToggle');

    if (savedTheme === 'dark') {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        toogle.checked = true;
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
        toogle.checked = false;
    }
});

function ubahTema(event) {
    const isChecked = event.target.checked;

    if (isChecked) {
        document.body.classList.add('dark-mode');
        document.body.classList.remove('light-mode');
        localStorage.setItem('theme', 'dark');
    } else {
        document.body.classList.add('light-mode');
        document.body.classList.remove('dark-mode');
        localStorage.setItem('theme', 'light'); 
    }
}

localStorage.setItem('theme', 'light');
const savedTheme = localStorage.getItem('theme');
localStorage.removeItem('theme');
