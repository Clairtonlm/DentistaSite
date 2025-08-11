// Utilidades simples para o site da clínica
(function () {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Scroll ativo na navbar
  const links = document.querySelectorAll('#mainNav .nav-link');
  links.forEach(link => {
    link.addEventListener('click', () => {
      const nav = document.querySelector('#mainNav .navbar-collapse');
      if (nav && nav.classList.contains('show')) {
        const bsCollapse = bootstrap.Collapse.getInstance(nav) || new bootstrap.Collapse(nav);
        bsCollapse.hide();
      }
    });
  });

  // Validação e integração WhatsApp do formulário
  const form = document.getElementById('appointmentForm');
  const whatsBtn = document.getElementById('agendarWhats');
  const phoneRaw = '5585999999999'; // Atualize para o número real

  function buildMessage() {
    const nome = document.getElementById('nome').value.trim();
    const telefone = document.getElementById('telefone').value.trim();
    const email = document.getElementById('email').value.trim();
    const data = document.getElementById('data').value;
    const hora = document.getElementById('hora').value;
    const servico = document.getElementById('servico').value;
    const mensagem = document.getElementById('mensagem').value.trim();

    const texto = `Olá, sou ${nome}.\nQuero agendar: ${servico}.\nData/Hora: ${data} ${hora}.\nTelefone: ${telefone}${email ? ` | E-mail: ${email}` : ''}.\nMensagem: ${mensagem || '—'}`;
    return `https://wa.me/${phoneRaw}?text=${encodeURIComponent(texto)}`;
  }

  if (whatsBtn) {
    whatsBtn.addEventListener('click', (e) => {
      e.preventDefault();
      if (form && !form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      window.open(buildMessage(), '_blank', 'noopener');
    });
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      e.stopPropagation();
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        return;
      }
      // Simula envio e mostra modal de sucesso
      const modalEl = document.getElementById('successModal');
      if (modalEl) {
        const modal = new bootstrap.Modal(modalEl);
        modal.show();
      }
      // Limpa formulário
      form.reset();
      form.classList.remove('was-validated');
    });
  }
})();
