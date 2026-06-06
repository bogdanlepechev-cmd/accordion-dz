const buttons = document.querySelectorAll('.btn');
function toggleAccordion(clickedButton) {
    const currentItem = clickedButton.closest('.item');
    const isOpen = currentItem.classList.contains('active');

    closeAll();

    if (!isOpen) {
        currentItem.classList.add('active');
        clickedButton.textContent = '−';
    }
}

function closeAll() {
    const allItems = document.querySelectorAll('.item');

    for (const item of allItems) {
        item.classList.remove('active');

        const button = item.querySelector('.btn');
        if (button) {
            button.textContent = '+';
        }
    }
}

for (const btn of buttons) {
    btn.addEventListener('click', () => {
        toggleAccordion(btn);
    });
}