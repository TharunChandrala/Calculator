document.addEventListener('DOMContentLoaded', function() {
    const principalAmount = document.getElementById('principle-amount');
    const startDate = document.getElementById('start-date');
    const endDate = document.getElementById('end-date');
    const prorate = document.getElementById('prorata-start-date');
    const calculateBtn = document.getElementById('calculate-btn');
    const resetBtn = document.getElementById('reset-btn');
    const resultDiv = document.getElementById('result');

    calculateBtn.addEventListener("click", function() {
        if (!principalAmount.value || !startDate.value || !endDate.value || !prorate.value) {
            resultDiv.textContent = 'Please fill in all fields.';
            resultDiv.style.color = 'red';
            return;
        }
        // Ensure prorate date is between start and end dates (inclusive)
        const prorateDate = new Date(prorate.value);
        const start = new Date(startDate.value);
        const end = new Date(endDate.value);
        if (prorateDate < start || prorateDate > end) {
            resultDiv.textContent = 'Prorate date must be between start and end dates.';
            resultDiv.style.color = 'red';
            return;
        }
        const amount = parseFloat(principalAmount.value);
        const prorateDifference = Math.ceil((end - prorateDate) / (1000 * 60 * 60 * 24));
        const totalDifference = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
        // Prevent division by zero
        if (totalDifference <= 0) {
            resultDiv.textContent = 'End date must be after start date.';
            resultDiv.style.color = 'red';
            return;
        }
        const perDayAmount = amount / (totalDifference+1);
        const proratedAmount = perDayAmount * (prorateDifference+1);
        resultDiv.textContent = `Prorated Amount: ${proratedAmount.toFixed(2)}`;
        resultDiv.style.color = 'black';
    });

    resetBtn.addEventListener("click", function() {
        principalAmount.value = '';
        startDate.value = '';
        endDate.value = '';
        prorate.value = '';
        resultDiv.textContent = '';
    });
});

