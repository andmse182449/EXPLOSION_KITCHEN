document.addEventListener('DOMContentLoaded', () => {
    const big = document.createElement('div');
    big.className = 'big';
    document.body.appendChild(big);

    const small = document.createElement('div');
    small.className = 'small';
    document.body.appendChild(small);

    document.addEventListener('mousemove', (e) => {
        big.style.left = (e.clientX - 25) + 'px';
        big.style.top = (e.clientY - 25) + 'px';
        small.style.left = (e.clientX - 3) + 'px';
        small.style.top = (e.clientY - 3) + 'px';
    });
});