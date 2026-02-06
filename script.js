document.addEventListener('DOMContentLoaded', () => {
    const typeSelect = document.getElementById('hustle-type');
    const volumeInput = document.getElementById('volume');
    const volumeVal = document.getElementById('volume-val');
    const monthlyDisplay = document.getElementById('monthly-income');
    const yearlyDisplay = document.getElementById('yearly-income');

    const prices = {
        'digital': 10,
        'pod': 5,
        'niche': 0.5
    };

    function calculate() {
        const type = typeSelect.value;
        const volume = parseInt(volumeInput.value);
        const price = prices[type];

        const daily = volume * price;
        const monthly = daily * 30;
        const yearly = monthly * 12;

        volumeVal.textContent = volume;
        
        // Animated counter effect (simplified)
        monthlyDisplay.textContent = '$' + monthly.toLocaleString();
        yearlyDisplay.textContent = '$' + yearly.toLocaleString();
    }

    typeSelect.addEventListener('change', calculate);
    volumeInput.addEventListener('input', calculate);

    // Initial calc
    calculate();
});
