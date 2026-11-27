(function () {
  var progress = document.getElementById('progress');
  if (progress) {
    window.addEventListener('scroll', function () {
      var h = document.documentElement;
      var max = h.scrollHeight - h.clientHeight;
      var pct = max > 0 ? (h.scrollTop / max) * 100 : 0;
      progress.style.width = pct + '%';
    }, { passive: true });
  }

  if ('IntersectionObserver' in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) entry.target.classList.add('visible');
      });
    }, { threshold: 0.12 });
    document.querySelectorAll('.step, .resumo').forEach(function (el) { observer.observe(el); });
  } else {
    document.querySelectorAll('.step, .resumo').forEach(function (el) { el.classList.add('visible'); });
  }

  window.toggleAcc = function (btn) {
    var item = btn.parentElement;
    var panel = item.querySelector('.acc-panel');
    var isActive = item.classList.contains('active');
    document.querySelectorAll('.acc-item').forEach(function (i) {
      i.classList.remove('active');
      var p = i.querySelector('.acc-panel');
      if (p) p.style.maxHeight = null;
    });
    if (!isActive) {
      item.classList.add('active');
      panel.style.maxHeight = panel.scrollHeight + 'px';
    }
  };

  window.openModal = function (src) {
    var modal = document.getElementById('modal');
    var img = document.getElementById('modalImg');
    if (!modal || !img) return;
    img.src = src;
    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function closeModal() {
    var modal = document.getElementById('modal');
    if (!modal) return;
    modal.classList.remove('open');
    document.body.style.overflow = '';
  }
  window.closeModal = closeModal;

  document.addEventListener('click', function (e) {
    if (e.target && e.target.id === 'modal') closeModal();
    if (e.target && e.target.classList.contains('modal-close')) closeModal();
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeModal();
  });

  window.shareGuide = function () {
    var fb = document.getElementById('shareFeedback');
    var url = window.location.href;
    function feedback(msg) {
      if (!fb) return;
      fb.textContent = msg;
      setTimeout(function () { fb.textContent = ''; }, 4000);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function () {
        feedback('Link copiado. Agora é só colar e enviar para quem precisa.');
      }).catch(function () {
        feedback('Link: ' + url);
      });
    } else {
      feedback('Link: ' + url);
    }
  };
})();
