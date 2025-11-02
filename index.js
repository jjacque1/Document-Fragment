const batchList = document.getElementById('batch-list');
const batchAddButton = document.getElementById('batch-add');

batchAddButton.addEventListener('click', () => {
const fragment = document.createDocumentFragment();

for (let i = 1; i <= 10; i++) {
const listItem = document.createElement('li');
listItem.textContent = `Item ${i}`;
fragment.appendChild(listItem);
}

batchList.appendChild(fragment);
});