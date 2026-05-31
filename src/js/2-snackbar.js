import iziToast from 'izitoast';
import 'izitoast/dist/css/iziToast.min.css';

const form = document.querySelector('.form');

form.addEventListener('submit', onSubmit);

function onSubmit(event) {
    event.preventDefault();

    const delay = Number(event.target.delay.value);
    const state = event.target.state.value;

    createPromise(delay, state)
        .then(result => {
            iziToast.success({
                message: `✅ Fulfilled promise in ${result} ms`,
                position: 'topRight',
            });
        })
        .catch(error => {
            iziToast.error({
                message: `❌ Rejected promise in ${error} ms`,
                position: 'topRight',
            });
        });

}

function createPromise(delay, state) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (state === 'fulfilled') {
                resolve(delay);
            } else {
                reject(delay);
            }
        }, delay);
    });
}