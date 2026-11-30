const grid = document.querySelector('.catalog-grid');
const step = () => grid.querySelector('.catalog-card').offsetWidth + 24;
document.getElementById('next').onclick = () => grid.scrollBy({left: step()});
document.getElementById('prev').onclick = () => grid.scrollBy({left: -step()});