
const topButton = document.getElementById('top-btn');

document.addEventListener('DOMContentLoaded', () => {
    const navLinks = document.querySelectorAll('.link');

    navLinks.forEach(link => {
        if (link.href === window.location.href) {
            link.setAttribute('aria-current', 'page');
        } else {
            link.removeAttribute('aria-current');
        }
    });

    // back to top button
    topButton.addEventListener('click', function() {
        let distance = window.scrollY;

        window.scrollTo({
            top: 0,
            left: 0
        });

        console.log(distance)
    });


});




