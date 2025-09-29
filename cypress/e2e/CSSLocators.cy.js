// const { describe } = require("mocha");

describe('CSS Locators Test', () => {
  
    it('CSS Locators', () => {
        cy.visit('https://loancorp.onwavemaker.com/#/Login?persona=Officer');
        cy.get(input[placeholder='Username']).type('officer1@wm.com')  //attribute selector
        cy.get(input[placeholder='Password']).type('123456'); //attribute selector
    });

    it('should find element by id', () => {
        cy.visit('https://example.com');
        cy.get('#my-id').should('exist');
    });

    it('should find element by attribute', () => {
        cy.visit('https://example.com');
        cy.get('[data-test="my-attribute"]').should('exist');
    });

});