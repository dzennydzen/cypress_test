import validate from './validateNumber.js';
import checkSys from './checkSystem.js';

import './images.js';
import visa from '../img/visa.png';
import mastercard from '../img/mastercard.png';
import mir from '../img/mir.png';
import maestro from '../img/maestro.png';

const inputVal = document.querySelector('.input');
const form = document.querySelector('.validator_container');
const reload = document.querySelector('.reload_btn');


inputVal.addEventListener('input', (e) => {
    const imgs = document.querySelectorAll('.img');
    imgs.forEach(c => c.classList.remove('unselected'))

    const check = checkSys(e.target.value);
    const oddCards = [...imgs].filter(card => !card.classList.contains(`${check}`));

    if (oddCards.length === imgs.length) return;
    oddCards.forEach(card => card.classList.add('unselected'));
});


form.addEventListener('submit', (e) => {
    e.preventDefault();

    const sys = checkSys(inputVal.value);
    const val = validate(inputVal.value);

    if (sys && val) {
        console.log(`This card's issuer is ${sys[0].toUpperCase()}${sys.slice(1)}.`);
        console.log(`The card number you entered passed the Luhn Check and is therefore a valid card number!`);
        return;
    };

   console.log(`Mistake!`);
   return;
})


reload.addEventListener('click', () => location.reload())
