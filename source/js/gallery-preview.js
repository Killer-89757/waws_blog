(function () {
  function getValidItems(grid, itemSelector) {
    var items = Array.prototype.slice.call(grid.querySelectorAll(itemSelector));

    if (grid.classList.contains('photo-wall-grid')) {
      items.forEach(function (item) {
        var image = item.querySelector('img');
        var src = image ? image.getAttribute('src') : '';
        if (!src || !src.trim()) item.remove();
      });
      items = Array.prototype.slice.call(grid.querySelectorAll(itemSelector));
      updateAlbumCount(items.length);
    }

    return items;
  }

  function updateAlbumCount(count) {
    var countText = document.querySelector('.photo-album-head-info h1 span');
    if (countText) countText.textContent = count + '张';
  }

  function setupPagination(gridSelector, itemSelector, pageSize) {
    var grid = document.querySelector(gridSelector);
    if (!grid || grid.dataset.paginationReady === 'true') return;

    var items = getValidItems(grid, itemSelector);
    if (!items.length) return;

    grid.dataset.paginationReady = 'true';
    var currentPage = 1;
    var totalPages = Math.ceil(items.length / pageSize);
    var pagination = document.createElement('nav');
    pagination.className = 'photo-pagination';
    pagination.setAttribute('aria-label', 'photo pagination');
    grid.insertAdjacentElement('afterend', pagination);

    function render() {
      var start = (currentPage - 1) * pageSize;
      var end = start + pageSize;

      items.forEach(function (item, index) {
        item.hidden = index < start || index >= end;
      });

      var buttons = [
        '<button type="button" data-page="prev"' + (currentPage === 1 ? ' disabled' : '') + '>上一页</button>'
      ];

      for (var page = 1; page <= totalPages; page += 1) {
        buttons.push(
          '<button type="button" data-page="' + page + '"' +
          (page === currentPage ? ' class="is-active"' : '') +
          '>' + page + '</button>'
        );
      }

      buttons.push(
        '<button type="button" data-page="next"' + (currentPage === totalPages ? ' disabled' : '') + '>下一页</button>'
      );

      pagination.innerHTML = buttons.join('');
    }

    pagination.addEventListener('click', function (event) {
      var button = event.target.closest && event.target.closest('button[data-page]');
      if (!button || button.disabled) return;

      var value = button.dataset.page;
      if (value === 'prev') currentPage -= 1;
      else if (value === 'next') currentPage += 1;
      else currentPage = Number(value);

      currentPage = Math.max(1, Math.min(totalPages, currentPage));
      render();
      grid.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });

    render();
  }

  function initGallery() {
    setupPagination('.photo-album-grid', '.photo-album-card', 9);
    setupPagination('.photo-wall-grid', 'a', 12);
  }

  function ensurePreview() {
    var preview = document.querySelector('.photo-preview');
    if (preview) return preview;

    preview = document.createElement('div');
    preview.className = 'photo-preview';
    preview.innerHTML = [
      '<button class="photo-preview-close" type="button" aria-label="close preview">x</button>',
      '<img class="photo-preview-img" alt="">'
    ].join('');
    document.body.appendChild(preview);
    return preview;
  }

  function closePreview() {
    var preview = document.querySelector('.photo-preview');
    if (!preview) return;
    preview.classList.remove('is-open');
    document.body.classList.remove('photo-preview-open');
  }

  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('.photo-wall-grid a');
    if (link) {
      event.preventDefault();
      var image = link.querySelector('img');
      var preview = ensurePreview();
      var previewImage = preview.querySelector('.photo-preview-img');
      previewImage.src = link.getAttribute('href') || (image ? image.src : '');
      previewImage.alt = image ? image.alt : 'photo preview';
      preview.classList.add('is-open');
      document.body.classList.add('photo-preview-open');
      return;
    }

    if (
      event.target.classList.contains('photo-preview') ||
      event.target.classList.contains('photo-preview-close')
    ) {
      closePreview();
    }
  });

  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape') closePreview();
  });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initGallery);
  } else {
    initGallery();
  }

  document.addEventListener('pjax:complete', initGallery);
})();
