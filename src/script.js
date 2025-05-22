const hamburgerToggle = document.getElementById('hamburger-toggle');
  const hamburgerIcon = document.getElementById('hamburger-icon');
  const mobileMenu = document.getElementById('mobile-menu');

  hamburgerToggle.addEventListener('click', () => {
    mobileMenu.classList.toggle('-translate-x-full');
    mobileMenu.classList.toggle('translate-x-0');

    // Toggle hamburger ↔ cross icon
    if (hamburgerIcon.classList.contains('fa-bars')) {
      hamburgerIcon.classList.remove('fa-bars');
      hamburgerIcon.classList.add('fa-xmark');
    } else {
      hamburgerIcon.classList.remove('fa-xmark');
      hamburgerIcon.classList.add('fa-bars');
    }
  });


   // Toggle dropdown for cards chervon icon
 
document.querySelectorAll('.read-more-btn').forEach(button => {
  button.addEventListener('click', () => {
    const card = button.closest('.product-card');
    const moreText = card.querySelector('.more-text');

    const isCollapsed = moreText.classList.contains('max-h-0');

    if (isCollapsed) {
      // Expand text
      moreText.classList.remove('max-h-0', 'opacity-0');
      moreText.classList.add('max-h-[500px]', 'opacity-100');
      button.innerHTML = 'Read less <i class="fa-solid fa-chevron-up text-sm ml-2 transition-transform duration-300"></i>';
    } else {
      // Collapse text
      moreText.classList.add('max-h-0', 'opacity-0');
      moreText.classList.remove('max-h-[500px]', 'opacity-100');
      button.innerHTML = 'Read more <i class="fa-solid fa-chevron-down text-sm ml-2 transition-transform duration-300"></i>';
    }

    // Re-select the icon and toggle rotate class
    const newIcon = button.querySelector('i');
    if (newIcon) {
      newIcon.classList.toggle('rotate-180');
    }
  });
});


 
