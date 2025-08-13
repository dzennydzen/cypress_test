describe('checkSystem', () => {
    beforeEach(() => {
        cy.visit('http://localhost:8080', {onBeforeLoad(win) {cy.stub(win.console, 'log').as('consoleLog')}});
    });

    it('should log a success message if number is valid', () => {
        cy.get('.input').type('2200 1127 7054 8797');
        cy.get('.check_btn').click();

        cy.get('@consoleLog').should('be.calledWith', 'This card\'s issuer is Mir.');
        cy.get('@consoleLog').should('be.calledWith', 'The card number you entered passed the Luhn Check and is therefore a valid card number!');
    });

    it('should add unselected class to all wrong imgs', () => {
        cy.get('.input').type('4099 7103 0084 1358');
        cy.get('img.unselected').should('have.length', 3);
        cy.get('img:not(.unselected)').should('have.length', 1)
        .and('have.attr', 'alt', 'visa');
    })
})