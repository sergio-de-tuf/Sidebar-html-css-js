const body = document.body;
const aside = document.querySelector('aside');
const resizeBtn = document.getElementById('btn');
const links = document.querySelectorAll('aside nav ul li a');

resizeBtn.addEventListener('click', (e) => {
    e.preventDefault();
    body.classList.toggle('sb-expanded')
})

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && body.classList.contains('sb-expanded')) {
        body.classList.remove('sb-expanded')
    }
});

document.addEventListener('click', (e) => {
    if (body.classList.contains('sb-expanded') && !aside.contains(e.target) && !resizeBtn.contains(e.target)) {
        body.classList.remove('sb-expanded');
    }
})

links.forEach((link) => {
    link.addEventListener('click', (e) => {
        e.preventDefault();

        if (!link.classList.contains('active')) {
            document.querySelector('aside nav a.active')?.classList.remove('active');
            link.classList.add('active');
        }
        body.classList.remove('sb-expanded')
    });
});