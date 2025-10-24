 (function() {
            const floating = document.querySelector('.floating-actions');
            const btn = document.getElementById('btnScrollTop');

            function updateBottom() {
                const footer = document.querySelector('footer');
                let bottomVal = 16; // fallback margin in px
                if (footer) {
                    // place floating actions just above footer (footer height + margin)
                    const footerHeight = footer.offsetHeight || footer.getBoundingClientRect().height || 0;
                    bottomVal = footerHeight + 16;
                }
                floating.style.bottom = bottomVal + 'px';
            }

            function toggleVisibility() {
                if (!btn) return;
                if (window.scrollY > 200) {
                    btn.style.opacity = '1';
                    btn.style.pointerEvents = 'auto';
                } else {
                    btn.style.opacity = '0.35';
                    btn.style.pointerEvents = window.scrollY === 0 ? 'none' : 'auto';
                }
            }

            // initial state
            if (btn) {
                btn.style.transition = 'transform .18s ease, opacity .18s ease';
                btn.style.opacity = window.scrollY > 200 ? '1' : '0.35';
                if (window.scrollY === 0) btn.style.pointerEvents = 'none';
                btn.addEventListener('click', function() {
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                    btn.blur();
                });
            }

            // update bottom on load/resize/DOM changes
            window.addEventListener('load', updateBottom);
            window.addEventListener('resize', updateBottom);
            // update when content/scroll changes (footer may change size on responsive)
            const ro = new ResizeObserver(updateBottom);
            const footerEl = document.querySelector('footer');
            if (footerEl) ro.observe(footerEl);

            window.addEventListener('scroll', function() {
                toggleVisibility();
                // keep tailing footer if necessary (in case footer reflows while scrolling)
                updateBottom();
            }, { passive: true });

            // run once immediately
            updateBottom();
            toggleVisibility();
        })();


         (function(){
          function escapeHtml(str){
            return String(str || '').replace(/[&<>"]/g, function(s){ return ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'})[s]; });
          }

          document.addEventListener('DOMContentLoaded', function(){
            // Ensure modal element is a direct child of <body> so Bootstrap centers it on screen
            var modalEl = document.getElementById('contactModal');
            if (modalEl && modalEl.parentNode !== document.body) {
              document.body.appendChild(modalEl);
            }

            var form = document.getElementById('contactForm');
            var container = document.body; // show alert at top of page
            form.addEventListener('submit', function(e){
              e.preventDefault();

              if (!form.checkValidity()) {
            form.classList.add('was-validated');
            return;
              }

              var email = document.getElementById('contactEmail').value.trim();
              var title = document.getElementById('contactTitle').value.trim();
              var message = document.getElementById('contactMessage').value.trim();

              var alertDiv = document.createElement('div');
              alertDiv.className = 'alert alert-success alert-dismissible fade show';
              alertDiv.setAttribute('role','alert');
              alertDiv.style.margin = '1rem';
              alertDiv.innerHTML =
            '<strong>Mesaj göndərildi</strong>' +
            '<div class="small mt-1">Email: ' + escapeHtml(email) + '</div>' +
            (title ? '<div class="small">Mövzu: ' + escapeHtml(title) + '</div>' : '') +
            '<div class="small text-truncate" style="max-width:95%;">Mesaj: ' + escapeHtml(message) + '</div>' +
            '<button type="button" class="btn-close" data-bs-dismiss="alert" aria-label="Bağla"></button>';

              // insert alert at top of body for visibility
              container.insertBefore(alertDiv, container.firstChild);

              form.reset();
              form.classList.remove('was-validated');

              // hide modal if open
              try {
            var bsModal = bootstrap.Modal.getInstance(modalEl);
            if (bsModal) bsModal.hide();
              } catch (err) {}

              setTimeout(function(){
            if (alertDiv.parentNode) alertDiv.parentNode.removeChild(alertDiv);
              }, 8000);
            });
          });
        })();