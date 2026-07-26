import iziToast from 'izitoast';
import SimpleLightbox from 'simplelightbox';
import 'izitoast/dist/css/iziToast.min.css';
import 'simplelightbox/dist/simple-lightbox.min.css';

const searchForm = document.getElementById('searchForm');
const searchInput = document.getElementById('searchInput');
const gallery = document.getElementById('gallery');
const loadingMessage = document.querySelector('.loading-message');

const lightbox = new SimpleLightbox.default('.gallery-link', {
  captions: true,
  captionsData: 'alt',
  captionDelay: 250,
});

searchForm.addEventListener('submit', async event => {
  event.preventDefault();

  const searchTerm = searchInput.value.trim();

  if (searchTerm === '') {
    iziToast.info({
      position: 'topRight',
      message: 'Please enter something to search query!',
    });
    return;
  }

  const API_KEY = '56849858-1cf62685b786c44f5786d5b61';
  const url = `https://pixabay.com/api/?key=${API_KEY}&q=${encodeURIComponent(searchTerm)}`;

  loadingMessage.style.display = 'block';
  gallery.innerHTML = '';

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
      }

      return response.json();
    })
    .then(data => {
      if (data.hits.length === 0) {
        iziToast.error({
          position: 'topRight',
          message:
            'Sorry, there are no images matching your search query. Please try again!',
        });

        return;
      }

      const markup = data.hits
        .map(
          image => `
            <div class="card">
              <a
                href="${image.largeImageURL}"
                class="gallery-link"
                title="${image.tags}"
              >
                <img
                  src="${image.webformatURL}"
                  alt="${image.tags}"
                >
              </a>

              <div class="stats">
                <div>
                  <strong>Likes</strong>
                  <span>${image.likes}</span>
                </div>

                <div>
                  <strong>Views</strong>
                  <span>${image.views}</span>
                </div>

                <div>
                  <strong>Comments</strong>
                  <span>${image.comments}</span>
                </div>

                <div>
                  <strong>Downloads</strong>
                  <span>${image.downloads}</span>
                </div>
              </div>
            </div>
          `
        )
        .join('');

      gallery.innerHTML = markup;

      lightbox.refresh();
    })
    .catch(() => {
      iziToast.error({
        position: 'topRight',
        message: 'Something went wrong. Please try again.',
      });
    })
    .finally(() => {
      loadingMessage.style.display = 'none';
    });
});
