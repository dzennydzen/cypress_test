export default function checkSystem(num) {
    const cleanedNum = num.replace(/\s/g, '');

    const firstFour = +cleanedNum.slice(0,4);
    const firstPair = +cleanedNum.slice(0,2);

    if (firstFour >= 2200 && firstFour <= 2204) {
        return 'mir';
    } else if (firstFour >= 2221 && firstFour <= 2720) {
        return 'mastercard';
    } else if (+cleanedNum.slice(0,1) === 4) {
        return 'visa';
    } else if ((firstPair === 50) || (firstPair >= 56 && firstPair <= 69)) {
        return 'maestro';
    }

   return false;
}
