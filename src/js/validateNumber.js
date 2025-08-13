export default function checkValid(num) {
    const cleanedNum = num.replace(/\s/g, '');
    const reversedArr = cleanedNum.split('').reverse().map(Number);
    const doubleNums = reversedArr.reduce((nums, n, index) => {
        if (index % 2 !== 0) {
            const doubled = n * 2;
            const checked = doubled > 9 ? doubled - 9 : doubled;
            nums.push(checked);
        } else {
            nums.push(n);
        }
        return nums;
    }, []);

    return doubleNums.reduce((sum, n) => sum + n, 0) % 10 === 0;
};

