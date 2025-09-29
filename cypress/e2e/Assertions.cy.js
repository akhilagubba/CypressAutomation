const { describe } = require("mocha");

describe('Assertions demo', () => {
    it('Implicit Assertions', () => {
        cy.visit('https://loancorp.onwavemaker.com/#/Login?persona=Officer');
        cy.get('input[placeholder="Username"]').type('  ');
    })
    it('Explicit Assertions', () => {
        cy.visit('https://support.orangehrm.com/portal/en/signin');
        cy.get('input[placeholder="Username"]').type('');
        cy.get('input[placeholder="Username"]').should('have.value', ''); // Explicit Assertion

    });
});