document.addEventListener('DOMContentLoaded', () => {
    // Carousel navigation
    const carouselInner = document.querySelector('.carousel-inner');
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');

    if (nextBtn && prevBtn && carouselInner) {
        nextBtn.addEventListener('click', () => {
            carouselInner.scrollBy({ left: 380, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            carouselInner.scrollBy({ left: -380, behavior: 'smooth' });
        });
    }

    // Sidebar navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navItems.forEach(i => i.classList.remove('active'));
            item.classList.add('active');
            console.log(`Navegando a: ${item.querySelector('.label').textContent}`);
        });
    });

    // Template selection interaction for PHP FORM
    const selectButtons = document.querySelectorAll('.select-btn');
    const templateInput = document.getElementById('template_id');

    selectButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const card = e.target.closest('.template-card');
            const templateId = card.getAttribute('data-tid');

            // Set the value in hidden input for PHP
            if (templateInput) {
                templateInput.value = templateId;
            }

            // Reset others
            document.querySelectorAll('.template-card').forEach(c => {
                c.style.borderColor = '#dddddd';
                const sBtn = c.querySelector('.select-btn');
                sBtn.textContent = 'Elegir';
                sBtn.style.background = 'transparent';
                sBtn.style.color = '#333';
            });

            // Select current
            card.style.borderColor = '#00AEEF';
            btn.textContent = 'Seleccionado';
            btn.style.background = '#00AEEF';
            btn.style.borderColor = '#00AEEF';
            btn.style.color = 'white';

            console.log(`Plantilla seleccionada para el formulario: ${templateId}`);
        });
    });

    // Sidebar toggle simulation
    const sideToggle = document.querySelector('.sidebar-collapse-btn');
    const sidebar = document.querySelector('.sidebar');
    if (sideToggle && sidebar) {
        sideToggle.addEventListener('click', () => {
            const currentWidth = sidebar.style.width || '240px';
            sidebar.style.width = currentWidth === '60px' ? '240px' : '60px';
            const labels = sidebar.querySelectorAll('.label, .chevron');
            labels.forEach(l => l.style.display = sidebar.style.width === '60px' ? 'none' : 'block');
            sideToggle.querySelector('span').textContent = sidebar.style.width === '60px' ? '❯' : '❮';
        });
    }
});
