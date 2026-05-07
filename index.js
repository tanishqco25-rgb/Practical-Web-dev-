let count = 0;
        const counterDisplay = document.getElementById('counter');
        const decreaseButton = document.getElementById('decrease');
        const resetButton = document.getElementById('reset');
        const increaseButton = document.getElementById('increase');

        decreaseButton.addEventListener('click', () => {
            count--;
            counterDisplay.textContent = count;
        });

        resetButton.addEventListener('click', () => {
            count = 0;
            counterDisplay.textContent = count;
        });

        increaseButton.addEventListener('click', () => {
            count++;
            counterDisplay.textContent = count;
        });