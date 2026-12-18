/**
 * Interações básicas da homepage:
 * - menu mobile
 * - ano automático no rodapé
 * - formulário de contato via mailto
 */
(function () {
  // Ano atual no rodapé
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // Menu mobile
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', function () {
      const isOpen = navMenu.classList.toggle('is-open');
      menuToggle.classList.toggle('is-open', isOpen);
      menuToggle.setAttribute('aria-expanded', String(isOpen));
      menuToggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
    });

    // Fecha o menu ao clicar em um link
    navMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener('click', function () {
        navMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      });
    });

    // Fecha o menu ao clicar fora
    document.addEventListener('click', function (event) {
      const clickedInside = navMenu.contains(event.target) || menuToggle.contains(event.target);
      if (!clickedInside && navMenu.classList.contains('is-open')) {
        navMenu.classList.remove('is-open');
        menuToggle.classList.remove('is-open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.setAttribute('aria-label', 'Abrir menu');
      }
    });
  }

  // Formulário de contato: abre o aplicativo de e-mail com a mensagem preenchida
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (event) {
      event.preventDefault();

      const nome = contactForm.elements['nome'].value.trim();
      const email = contactForm.elements['email'].value.trim();
      const mensagem = contactForm.elements['mensagem'].value.trim();

      const destinatario = 'silvadevbr@outlook.com';
      const assunto = 'Contato pelo site - Oportunidade de Suporte Remoto / Atendimento ao Cliente';
      const corpo = [
        'Olá, Silva! Meu nome é ' + nome + '.',
        '',
        mensagem,
        '',
        '---',
        'Meu e-mail para contato: ' + email
      ].join('\n');

      const mailtoUrl =
        'mailto:' + encodeURIComponent(destinatario) +
        '?subject=' + encodeURIComponent(assunto) +
        '&body=' + encodeURIComponent(corpo);

      window.location.href = mailtoUrl;
    });
  }
})();
