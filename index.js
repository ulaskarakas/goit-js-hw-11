import{n as e}from"./assets/rolldown-runtime-Bh1tDfsg.js";import{n as t,t as n}from"./assets/vendor-mbBFduzi.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var r=e(t(),1),i=e(n(),1),a=document.getElementById(`searchForm`),o=document.getElementById(`searchInput`),s=document.getElementById(`gallery`),c=document.querySelector(`.loading-message`),l=new i.default.default(`.gallery-link`,{captions:!0,captionsData:`alt`,captionDelay:250});a.addEventListener(`submit`,async e=>{e.preventDefault();let t=o.value.trim();if(t===``){r.default.info({position:`topRight`,message:`Please enter something to search query!`});return}let n=`https://pixabay.com/api/?key=56849858-1cf62685b786c44f5786d5b61&q=${encodeURIComponent(t)}`;c.style.display=`block`,s.innerHTML=``,fetch(n).then(e=>{if(!e.ok)throw Error(`HTTP Error: ${e.status}`);return e.json()}).then(e=>{if(e.hits.length===0){r.default.error({position:`topRight`,message:`Sorry, there are no images matching your search query. Please try again!`});return}s.innerHTML=e.hits.map(e=>`
            <div class="card">
              <a
                href="${e.largeImageURL}"
                class="gallery-link"
                title="${e.tags}"
              >
                <img
                  src="${e.webformatURL}"
                  alt="${e.tags}"
                >
              </a>

              <div class="stats">
                <div>
                  <strong>Likes</strong>
                  <span>${e.likes}</span>
                </div>

                <div>
                  <strong>Views</strong>
                  <span>${e.views}</span>
                </div>

                <div>
                  <strong>Comments</strong>
                  <span>${e.comments}</span>
                </div>

                <div>
                  <strong>Downloads</strong>
                  <span>${e.downloads}</span>
                </div>
              </div>
            </div>
          `).join(``),l.refresh()}).catch(()=>{r.default.error({position:`topRight`,message:`Something went wrong. Please try again.`})}).finally(()=>{c.style.display=`none`})});
//# sourceMappingURL=index.js.map