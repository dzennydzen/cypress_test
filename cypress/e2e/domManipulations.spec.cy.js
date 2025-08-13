describe('reload button', () => {
    let initialPageLoadTime;

    beforeEach(() => {
        cy.visit('http://localhost:8080').then(() => {
            initialPageLoadTime = Date.now();
        })
    });

    it('should reload page after clicking the button', () => {
        cy.get('.reload_btn').click();
        cy.window().should(() => {
            expect(Date.now()).to.be.greaterThan(initialPageLoadTime);
        })
    })
})