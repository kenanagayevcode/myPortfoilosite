(function(){
                var btn = document.getElementById('langBtn');
                var menu = document.getElementById('langDropdownMenu');

                function setLang(lang){
                    document.documentElement.lang = lang;
                    try { localStorage.setItem('siteLang', lang); } catch(e){}
                    btn.textContent = lang.toUpperCase();
                    Array.from(menu.querySelectorAll('[data-lang]')).forEach(function(item){
                        item.setAttribute('aria-pressed', item.getAttribute('data-lang') === lang ? 'true' : 'false');
                    });
                }

                // initialize from saved preference or browser/document
                var saved = (function(){
                    try { return localStorage.getItem('siteLang'); } catch(e) { return null; }
                })() || document.documentElement.lang || 'az';
                setLang(saved);

                menu.addEventListener('click', function(e){
                    var item = e.target.closest('[data-lang]');
                    if(!item) return;
                    setLang(item.getAttribute('data-lang'));
                });
            })();