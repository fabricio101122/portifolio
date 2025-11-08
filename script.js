document.addEventListener('DOMContentLoaded', () => {
    const hamburger = document.querySelector('.hamburguer');
    const navMenu = document.querySelector('.menu-navegacao');
    const navLinks = document.querySelectorAll('.link-navegacao');
    const sections = document.querySelectorAll('section');
    const themeToggle = document.getElementById('checkbox');
    const documentBody = document.body;

   
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    
    navLinks.forEach(n => n.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }));

   
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

   
    window.addEventListener('scroll', () => {
        let current = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (scrollY >= sectionTop - 80) { 
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href').includes(current)) {
                link.classList.add('active');
            }
        });
    });

  
    const currentTheme = localStorage.getItem('theme');
    if (currentTheme) {
        documentBody.classList.add(currentTheme);
        if (currentTheme === 'dark-mode') {
            themeToggle.checked = true;
        }
    }

  
    themeToggle.addEventListener('change', () => {
        if (themeToggle.checked) {
            documentBody.classList.add('dark-mode');
            localStorage.setItem('theme', 'dark-mode');
        } else {
            documentBody.classList.remove('dark-mode');
            localStorage.setItem('theme', 'light-mode');
        }
    });
});

