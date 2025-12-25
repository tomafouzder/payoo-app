// login button functionality
document.getElementById('btn-login')
    .addEventListener('click', function (e) {
        e.preventDefault()
        const mobileNumber = 17456537260
        const pinNumber = 1234

        //input field value set and data converted Number:
        const mobileNumberValue = document.getElementById('mobile-number').value
        const mobileNumberValueConverted = parseInt(mobileNumberValue)

        const pinNumberValue = document.getElementById('pin-number').value
        const pinNumberValueConverted = parseInt(pinNumberValue)
        console.log(mobileNumberValueConverted, pinNumberValueConverted)

        //set the conditions with our mobileNumber and pinNumber variable:
        if (mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber) {
            window.location.href = "./home.html"
        }
        else {
            alert('Invalid credentials')
        }
    })