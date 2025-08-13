import checkValid from '../../src/js/validateNumber.js';

describe('checkValid', () => {
  it('Должна возвращать true для валидных номеров', () => {
    expect(checkValid('4532015112830366')).to.be.true;
    expect(checkValid('5111111111111118')).to.be.true;
    expect(checkValid('2200 1127 7054 8797')).to.be.true;
  });

  it('Должна возвращать false для невалидных номеров', () => {
    expect(checkValid('1111111111111111111')).to.be.false;
    expect(checkValid('5555555555555555')).to.be.false;
  });
});