const cl = console.log;

function snackBar(msg, icon) {
    Swal.fire({
        title: msg,
        icon: icon,
        timer: 2500
    });
}

function redirectToDashBoard() {
    window.location.href = 'dashboard.html';
}

const loginForm = document.getElementById('loginForm');
const emailControl = document.getElementById('email');
const passwordControl = document.getElementById('password');
const Spinner = document.getElementById('Spinner')


loginForm.addEventListener('submit', function(e) {
    e.preventDefault();

    let email = emailControl.value;
    let password = passwordControl.value;

    if(email === 'admin@gmail.com' && password === '123456') {

        oninit();

    } else {
        snackBar('Invalid Email or Password!', 'error');
    }
});

// API Call :: Async :: Non-Blocking

function searchFlight() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= .1;

            if (success) {
                let data = `Flight Search: Congratulations! Flights are available for your selected destination.`;
                resolve(data);
            } else {
                let err = `Flight Search: Sorry! No flights are available.`;
                reject(err);
            }
        }, 1000);
    });
}

// API Call :: Async :: Non-Blocking

function checkSeatAvailability() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= .2;

            if (success) {
                let data = `Seat Availability: Great! Seats are available on your selected flight.`;
                resolve(data);
            } else {
                let err = `Seat Availability: Sorry! No seats are available.`;
                reject(err);
            }
        }, 500);
    });
}

// API Call :: Async :: Non-Blocking

function passengerDetails() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= .2;

            if (success) {
                let data = `Passenger Details: Your passenger details have been successfully verified.`;
                resolve(data);
            } else {
                let err = `Passenger Details: Passenger verification failed.`;
                reject(err);
            }
        }, 800);
    });
}

// API Call :: Async :: Non-Blocking

function payment() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= .1;

            if (success) {
                let data = `Payment: Congratulations! Your flight payment has been successfully completed.`;
                resolve(data);
            } else {
                let err = `Payment: Sorry! Your payment was unsuccessful.`;
                reject(err);
            }
        }, 1000);
    });
}

// API Call :: Async :: Non-Blocking

function confirmTicket() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            let success = Math.random() >= .2;

            if (success) {
                let data = `Ticket Confirmation: Congratulations! Your flight ticket has been successfully booked.`;
                resolve(data);
            } else {
                let err = `Ticket Confirmation: Sorry! Your ticket could not be confirmed.`;
                reject(err);
            }
        }, 700);
    });
}

// Main Function

async function oninit() {
    try {
        Spinner.classList.remove('d-none')

        let res = await searchFlight();
        cl(res);

        let res1 = await checkSeatAvailability();
        cl(res1);

        let res2 = await passengerDetails();
        cl(res2);

        let res3 = await payment();
        cl(res3);

        let res4 = await confirmTicket();
        cl(res4);

        snackBar('Congratulations! Your flight is booked successfully!', 'success');
        redirectToDashBoard()
    } catch (err) {
        cl(err);
        snackBar(err, 'error');

    } finally {
        
        Spinner.classList.add('d-none')
    }
}
