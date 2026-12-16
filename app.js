const filters = [...document.querySelectorAll('.filter')];
const cards = [...document.querySelectorAll('.project-card')];
const search = document.querySelector('#project-search');
const count = document.querySelector('#project-count');
const empty = document.querySelector('#empty');
let category = 'all';
function update() {
 const query = search.value.toLowerCase().trim();
 let shown = 0;
 for (const card of cards) {
   const matches = (category === 'all' || card.dataset.category.split(' ').includes(category)) && card.textContent.toLowerCase().includes(query);
   card.hidden = !matches;
   if (matches) shown++;
 }
 count.textContent = shown + (shown === 1 ? ' project' : ' projects');
 empty.hidden = shown !== 0;
}
for (const button of filters) button.addEventListener('click', () => {
 category = button.dataset.filter;
 for (const f of filters) f.setAttribute('aria-pressed', String(f === button));
 update();
});
search.addEventListener('input', update);
update();
