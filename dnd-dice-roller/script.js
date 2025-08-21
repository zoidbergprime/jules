document.addEventListener('DOMContentLoaded', () => {
    const dice = [4, 6, 8, 10, 12, 20, 100];
    const diceSelection = document.getElementById('dice-selection');
    const rollButton = document.getElementById('roll-button');
    const resultsDiv = document.getElementById('results');

    dice.forEach(side => {
        const dieContainer = document.createElement('div');
        dieContainer.classList.add('die-container');

        const label = document.createElement('label');
        label.classList.add('die-label');
        label.textContent = `d${side}`;
        label.htmlFor = `d${side}-input`;

        const input = document.createElement('input');
        input.classList.add('die-input');
        input.type = 'number';
        input.id = `d${side}-input`;
        input.min = 0;
        input.value = 0;

        dieContainer.appendChild(label);
        dieContainer.appendChild(input);
        diceSelection.appendChild(dieContainer);
    });

    const rollDie = (sides) => {
        return Math.floor(Math.random() * sides) + 1;
    }

    rollButton.addEventListener('click', () => {
        resultsDiv.innerHTML = '';
        let totalRoll = 0;
        const rollsContainer = document.createElement('div');
        rollsContainer.classList.add('rolls-container');

        let hasRolls = false;

        dice.forEach(side => {
            const input = document.getElementById(`d${side}-input`);
            const count = parseInt(input.value);

            if (count > 0) {
                hasRolls = true;
                for (let i = 0; i < count; i++) {
                    const roll = rollDie(side);
                    totalRoll += roll;

                    const dieElement = document.createElement('div');
                    dieElement.classList.add('rolled-die');
                    dieElement.textContent = roll;

                    const dieTypeElement = document.createElement('div');
                    dieTypeElement.classList.add('die-type');
                    dieTypeElement.textContent = `d${side}`;

                    const dieWrapper = document.createElement('div');
                    dieWrapper.classList.add('die-wrapper');
                    dieWrapper.appendChild(dieElement);
                    dieWrapper.appendChild(dieTypeElement);

                    rollsContainer.appendChild(dieWrapper);
                }
            }
        });

        if (hasRolls) {
            const totalElement = document.createElement('p');
            totalElement.innerHTML = `<strong>Total: ${totalRoll}</strong>`;
            resultsDiv.appendChild(totalElement);
            resultsDiv.appendChild(rollsContainer);
        } else {
            resultsDiv.innerHTML = '<p>Please select at least one die to roll.</p>';
        }
    });
});
