// 1. Portfolio Filtering
const filterButtons = document.querySelectorAll('.filter-btn');
const portfolioItems = document.querySelectorAll('.portfolio-item');

if (filterButtons.length && portfolioItems.length) {
  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.dataset.filter;

      portfolioItems.forEach((item) => {
        const category = item.dataset.category;
        const shouldShow = filterValue === 'all' || category === filterValue;
        item.style.display = shouldShow ? 'block' : 'none';
      });
    });
  });
}

// 2. Lightbox Preview
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const closeLightbox = document.getElementById('closeLightbox');

if (lightbox && portfolioItems.length) {
  portfolioItems.forEach((item) => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img');
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightboxTitle.textContent = item.dataset.title || '';
      lightboxDesc.textContent = item.dataset.desc || '';
      lightbox.classList.add('show');
      lightbox.setAttribute('aria-hidden', 'false');
    });
  });

  const hideLightbox = () => {
    lightbox.classList.remove('show');
    lightbox.setAttribute('aria-hidden', 'true');
  };

  closeLightbox?.addEventListener('click', hideLightbox);

  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) hideLightbox();
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && lightbox.classList.contains('show')) {
      hideLightbox();
    }
  });
}

// 3. Contact Form Validation
const contactForm = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (contactForm && formMessage) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    const email = document.getElementById('email').value.trim();
    const message = document.getElementById('message').value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    formMessage.className = 'form-message';

    if (!name || !email || !message) {
      formMessage.textContent = 'يرجى تعبئة جميع الحقول المطلوبة.';
      formMessage.classList.add('error');
      return;
    }

    if (!emailRegex.test(email)) {
      formMessage.textContent = 'يرجى إدخال بريد إلكتروني صحيح.';
      formMessage.classList.add('error');
      return;
    }

    formMessage.textContent = 'تم استلام رسالتك بنجاح! سأقوم بالرد عليكِ في أقرب وقت.';
    formMessage.classList.add('success');
    contactForm.reset();
  });
}