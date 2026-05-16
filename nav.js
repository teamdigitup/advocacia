// ── Castellari Advocacia — Shared Nav/Footer/Scripts ──────────

const NAV_HTML = `
<nav class="adv-nav" id="advNav">
  <div class="adv-nav-inner">
    <a href="index.html" class="adv-logo">
      <div class="adv-logo-name">Castellari</div>
      <div class="adv-logo-sub">Advocacia &amp; Consultoria Jurídica</div>
    </a>
    <div class="adv-nav-links">
      <a href="index.html" class="adv-nav-link">Início</a>
      <a href="sobre.html" class="adv-nav-link">O Escritório</a>
      <a href="equipe.html" class="adv-nav-link">Nossa Equipe</a>
      <a href="areas.html" class="adv-nav-link">Áreas de Atuação</a>
      <a href="blog.html" class="adv-nav-link">Artigos</a>
      <a href="faq.html" class="adv-nav-link">FAQ</a>
      <a href="contato.html" class="adv-nav-link">Contato</a>
    </div>
    <div class="adv-nav-cta">
      <a href="https://wa.me/5511999999999?text=Ol%C3%A1%2C+gostaria+de+agendar+uma+consulta+com+a+Castellari+Advocacia." target="_blank" class="adv-btn adv-btn-gold adv-btn-sm">
        <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>
        Agendar Consulta
      </a>
    </div>
    <button class="adv-hamburger" id="advHamburger" aria-label="Menu" aria-expanded="false">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
        <line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/>
      </svg>
    </button>
  </div>
</nav>
<div class="adv-mobile-menu" id="advMobileMenu">
  <a href="index.html" class="adv-nav-link">Início</a>
  <a href="sobre.html" class="adv-nav-link">O Escritório</a>
  <a href="equipe.html" class="adv-nav-link">Nossa Equipe</a>
  <a href="areas.html" class="adv-nav-link">Áreas de Atuação</a>
  <a href="blog.html" class="adv-nav-link">Artigos</a>
  <a href="faq.html" class="adv-nav-link">FAQ</a>
  <a href="contato.html" class="adv-nav-link">Contato</a>
  <a href="https://wa.me/5511999999999?text=Ol%C3%A1%2C+gostaria+de+agendar+uma+consulta." target="_blank" class="adv-btn adv-btn-gold">Agendar Consulta</a>
</div>`;

const FOOTER_HTML = `
<footer class="adv-footer">
  <div class="adv-footer-inner">
    <div class="adv-footer-brand">
      <a href="index.html" class="adv-logo">
        <div class="adv-logo-name">Castellari</div>
        <div class="adv-logo-sub">Advocacia &amp; Consultoria Jurídica</div>
      </a>
      <p>Escritório de advocacia fundado em 2014, especializado em Direito Civil, Empresarial e Consultoria Jurídica de alto padrão em São Paulo.</p>
    </div>
    <div class="adv-footer-col">
      <h4>Páginas</h4>
      <a href="index.html">Início</a>
      <a href="sobre.html">O Escritório</a>
      <a href="equipe.html">Nossa Equipe</a>
      <a href="areas.html">Áreas de Atuação</a>
      <a href="blog.html">Artigos Jurídicos</a>
      <a href="faq.html">Perguntas Frequentes</a>
      <a href="contato.html">Contato</a>
    </div>
    <div class="adv-footer-col">
      <h4>Áreas</h4>
      <a href="areas.html">Direito Civil</a>
      <a href="areas.html">Direito Empresarial</a>
      <a href="areas.html">Família e Sucessões</a>
      <a href="areas.html">Direito Tributário</a>
      <a href="areas.html">Planejamento Patrimonial</a>
    </div>
    <div class="adv-footer-col">
      <h4>Contato</h4>
      <a href="https://wa.me/5511999999999" target="_blank">(11) 99999-9999</a>
      <a href="mailto:contato@castellariadvocacia.com.br">contato@castellariadvocacia.com.br</a>
      <a href="contato.html">Av. Brig. Faria Lima, 3477</a>
      <a href="contato.html">São Paulo/SP</a>
    </div>
  </div>
  <div class="adv-footer-bottom">
    <p>© 2025 Castellari Advocacia. Todos os direitos reservados.</p>
    <span>OAB/SP · Advocacia &amp; Consultoria Jurídica · Fundado em 2014</span>
    <div style="display:flex;gap:20px">
      <a href="privacidade.html" style="font-family:'Inter',sans-serif;font-size:.72rem;color:rgba(180,140,60,.5);transition:color .2s" onmouseover="this.style.color='var(--gold4)'" onmouseout="this.style.color='rgba(180,140,60,.5)'">Política de Privacidade</a>
      <a href="termos.html" style="font-family:'Inter',sans-serif;font-size:.72rem;color:rgba(180,140,60,.5);transition:color .2s" onmouseover="this.style.color='var(--gold4)'" onmouseout="this.style.color='rgba(180,140,60,.5)'">Termos de Uso</a>
    </div>
  </div>
</footer>
<a href="https://wa.me/5511999999999?text=Ol%C3%A1%2C+gostaria+de+agendar+uma+consulta+com+a+Castellari+Advocacia." target="_blank" class="adv-float-wpp" aria-label="WhatsApp">
  <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413z"/></svg>
</a>`;

document.addEventListener('DOMContentLoaded', () => {
  // Inject nav
  const navSlot = document.getElementById('nav-slot');
  if (navSlot) navSlot.outerHTML = NAV_HTML;
  // Inject footer
  const footerSlot = document.getElementById('footer-slot');
  if (footerSlot) footerSlot.outerHTML = FOOTER_HTML;

  // Active link
  const page = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.adv-nav-link').forEach(a => {
    if (a.getAttribute('href') === page) a.classList.add('active');
  });

  // Nav scroll
  window.addEventListener('scroll', () => {
    const nav = document.getElementById('advNav');
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 20);
  });

  // Hamburger
  const ham = document.getElementById('advHamburger');
  const mob = document.getElementById('advMobileMenu');
  if (ham && mob) {
    ham.addEventListener('click', e => {
      e.stopPropagation();
      const open = mob.classList.toggle('open');
      ham.setAttribute('aria-expanded', String(open));
      ham.innerHTML = open
        ? '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>'
        : '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>';
    });
    document.addEventListener('click', e => {
      if (!mob.contains(e.target) && !ham.contains(e.target)) {
        mob.classList.remove('open');
        ham.setAttribute('aria-expanded', 'false');
      }
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) mob.classList.remove('open');
    });
  }

  // Smooth scroll
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const t = document.querySelector(a.getAttribute('href'));
      if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth' }); if (mob) mob.classList.remove('open'); }
    });
  });

  // Reveal on scroll
  const obs = new IntersectionObserver(entries => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) { setTimeout(() => en.target.classList.add('visible'), i * 80); obs.unobserve(en.target); }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('.reveal').forEach(el => obs.observe(el));
});
