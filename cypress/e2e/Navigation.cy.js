//go() and reload() commands are used to navigate to a different page or reload the current page
describe('Test Suite', () => {
    it('should navigate to a different page using go()', () => {
        // cy.get("#MwRA1 > div > label > span.cb-i").should('be.visible')
        // .click(); // Check if the element exists
        cy.visit('https://amazon.com/');
        cy.title().should('eq', 'Amazon.com. Spend less. Smile more.'); //Home page
        cy.get(".nav-a[href='/gp/goldbox?ref_=nav_cs_gb']").click();
        cy.get(".a-size-extra-large.a-spacing-micro.a-text-bold").should('have.text', "Today's Deals");

        cy.go('back'); // Go back to the previous page
         cy.title().should('eq', 'Amazon.com. Spend less. Smile more.'); // Verify we are back on the home page
        cy.go('forward'); // Go forward to the cameras page
        cy.get(".a-size-extra-large.a-spacing-micro.a-text-bold").should('have.text', "Today's Deals"); // Verify we are on the Today's Deals page
    });

    it('should reload the current page using reload()', () => {
         cy.visit('https://amazon.com/');
           cy.reload();
        cy.title().should('eq', 'Amazon.com. Spend less. Smile more.'); //Home page
      
    });
});