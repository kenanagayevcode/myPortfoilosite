(function () {
            // Modal population
            const modal = document.getElementById('newsModal');
            modal.addEventListener('show.bs.modal', function (e) {
                const trigger = e.relatedTarget;
                if (!trigger) return;
                const title = trigger.closest('[data-title]')?.dataset.title || trigger.dataset.title;
                const img = trigger.closest('[data-img]')?.dataset.img || trigger.dataset.img;
                const content = trigger.closest('[data-content]')?.dataset.content || trigger.dataset.content;
                document.getElementById('newsModalLabel').textContent = title || 'Xəbər';
                const imgEl = document.getElementById('newsModalImg');
                if (img) {
                    imgEl.src = img;
                    imgEl.alt = title || '';
                    imgEl.style.display = '';
                } else {
                    imgEl.style.display = 'none';
                }
                document.getElementById('newsModalContent').textContent = content || '';
            });

            // Filtering
            const filterButtons = document.querySelectorAll('[data-filter]');
            const newsCards = Array.from(document.querySelectorAll('.news-card, article[data-category]'));
            filterButtons.forEach(btn => {
                btn.addEventListener('click', () => {
                    filterButtons.forEach(b => b.classList.remove('active'));
                    btn.classList.add('active');
                    const filter = btn.dataset.filter;
                    newsCards.forEach(card => {
                        const cats = (card.dataset.category || '').split(' ');
                        if (filter === 'all' || cats.includes(filter)) {
                            card.classList.remove('d-none', 'd-none'); // ensure visible
                        } else {
                            card.classList.add('d-none');
                        }
                    });
                });
            });

            // Search
            const searchInput = document.getElementById('newsSearch');
            const clearBtn = document.getElementById('newsClear');
            searchInput.addEventListener('input', () => {
                const q = searchInput.value.trim().toLowerCase();
                newsCards.forEach(card => {
                    const title = (card.dataset.title || '').toLowerCase();
                    const content = (card.dataset.content || '').toLowerCase();
                    if (!q || title.includes(q) || content.includes(q)) {
                        card.classList.remove('d-none');
                    } else {
                        card.classList.add('d-none');
                    }
                });
            });
            clearBtn.addEventListener('click', () => { searchInput.value = ''; searchInput.dispatchEvent(new Event('input')); });

            // Load more
            const loadMore = document.getElementById('loadMoreNews');
            loadMore.addEventListener('click', () => {
                const hidden = document.querySelectorAll('#newsGrid .d-none');
                let shown = 0;
                hidden.forEach((el) => {
                    if (shown < 3) {
                        el.classList.remove('d-none');
                        shown++;
                    }
                });
                if (!document.querySelector('#newsGrid .d-none')) {
                    loadMore.classList.add('d-none');
                }
            });
        })();