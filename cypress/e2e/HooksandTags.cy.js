
//Hooks

//before
//after
//beforeEach
//afterEach

//Tags

//*it block* .skip
//*only for single block execution*.only

describe    ('Hooks and Tags', () => {
    before(() => {
        cy.log('before');
        cy.visit('https://example.cypress.io/commands/hooks');
    });
    beforeEach(() => {
        cy.visit('https://example.cypress.io/commands/hooks');
         cy.log('before Each');
    });
afterEach(() => {
    cy.log('after Each');

});

after(() => {

    cy.log('after');
});
    it('Search', () => {
        cy.log('Search');
        // cy.get('.action-btn').click();
        // cy.get('.action-input').type('Hello, World!');
        // cy.get('.action-input').should('have.value', 'Hello, World!');
    });

    it.skip('Advanced search', () => {
        cy.log('Advanced search');
        // cy.get('.action-btn').click();
        // cy.get('.action-input').type('Cypress Testing');
        // cy.get('.action-input').should('have.value', 'Cypress Testing');
    });

      it.only('Listing Products', () => {
        cy.log('Listing Products');
        // cy.get('.action-btn').click();
        // cy.get('.action-input').type('Cypress Testing');
        // cy.get('.action-input').should('have.value', 'Cypress Testing');
    });
});