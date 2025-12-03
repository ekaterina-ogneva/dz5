document.addEventListener('DOMContentLoaded', function () {
    const burgerMenu = document.getElementById('burgerMenu');
    const navMenu = document.getElementById('navMenu');
    const spans = burgerMenu.querySelectorAll('span');
    const navLinks = document.querySelectorAll('.nav-menu a');

    burgerMenu.addEventListener('click', function () {
        navMenu.classList.toggle('active');

        if (navMenu.classList.contains('active')) {
            spans[0].style.transform = 'rotate(45deg)';
            spans[0].style.top = '7px';
            spans[2].style.transform = 'rotate(-45deg)';
            spans[2].style.bottom = '7px';
            spans[1].style.opacity = '0';
        } else {
            spans[0].style.transform = 'rotate(0)';
            spans[0].style.top = '0';
            spans[2].style.transform = 'rotate(0)';
            spans[2].style.bottom = '0';
            spans[1].style.opacity = '1';
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            spans[0].style.transform = 'rotate(0)';
            spans[0].style.top = '0';
            spans[2].style.transform = 'rotate(0)';
            spans[2].style.bottom = '0';
            spans[1].style.opacity = '1';
        });
    });
});