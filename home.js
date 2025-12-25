// Add Money JS code
document.getElementById('btn-add-money')
    .addEventListener('click', function (e) {
        e.preventDefault();
        const pinNum = 1234
        const selectBank = document.getElementById('select-bank').value
        const bankAccountNumber = document.getElementById('bank-account-number').value
        const amountToAdd = parseInt(document.getElementById('amount-to-add').value)
        const pinNumber = parseInt(document.getElementById('pin-number').value)
        const bankAmount = parseInt(document.getElementById('bank-amount').innerText)
        if (bankAccountNumber.length < 11) {
            alert('please provide valid account number');
            return;
        }
        if (pinNum !== pinNumber) {
            alert('please provide valid pin number');
            return;
        }

        const currentBankAmount = amountToAdd + bankAmount;
        document.getElementById('bank-amount').innerText = currentBankAmount;

    })


// Cash Out JS code:
document.getElementById('btn-cash-out')
    .addEventListener('click', function (e) {
        e.preventDefault();
        const pinNum = 1234
        const agentNumber = document.getElementById('agent-number').value
        const cashAmount = parseInt(document.getElementById('amount-out').value)
        const cashOutPin = parseInt(document.getElementById('cash-out-pin').value)
        const bankAmount = parseInt(document.getElementById('bank-amount').innerText)
        if (agentNumber.length < 11) {
            alert('please provide valid account number');
            return;
        }
        if (pinNum !== cashOutPin) {
            alert('please provide valid pin number');
            return;
        }
        if (cashAmount > bankAmount) {
            alert('This amount is not available in your account.');
            return;
        }


        const latestCashAmount = bankAmount - cashAmount;
        document.getElementById('bank-amount').innerText = latestCashAmount;

    })


// Toggling Feature into Form section:
document.getElementById('add-button').addEventListener('click', function () {
    document.getElementById('cash-out-parent').style.display = 'none';

    document.getElementById('add-money-parent').style.display = 'block';
})


document.getElementById('cash-button').addEventListener('click', function () {
    document.getElementById('add-money-parent').style.display = 'none';

    document.getElementById('cash-out-parent').style.display = 'block';
})



