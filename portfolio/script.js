
document.querySelectorAll('.navbar nav ul li a').forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const target = document.querySelector(link.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  const sections = document.querySelectorAll('section');
  const scrollPos = window.scrollY + 150;

  sections.forEach(section => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollPos >= top && scrollPos < top + height) {
      document.querySelectorAll('.navbar nav ul li a').forEach(a => {
        a.classList.remove('active');
      });
      const activeLink = document.querySelector(`.navbar nav ul li a[href="#${id}"]`);
      if (activeLink) activeLink.classList.add('active');
    }
  });
});


window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (window.scrollY > 50) {
    navbar.style.background = 'rgba(221, 208, 208, 0.9)';
    navbar.style.backdropFilter = 'blur(10px)';
  } else {
    navbar.style.background = 'rgb(221, 208, 208)';
    navbar.style.backdropFilter = 'none';
  }
});
