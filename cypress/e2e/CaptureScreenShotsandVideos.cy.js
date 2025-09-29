describe('Capture Screenshots and Videos', () => {
    it('should capture a screenshot', () => {
         cy.visit('https://amazon.com/');
           cy.screenshot("amazon-homepage"); // Capture a screenshot of the current page
           cy.wait(5000); // Wait for 5 seconds to ensure the screenshot is captured
           
            cy.get(".nav-a[href='/gp/goldbox?ref_=nav_cs_gb']").screenshot("link-to-todays-deals"); // Capture a screenshot of a specific element
        cy.title().should('not.equal', 'Amazon.com. Spend less. Smile more.');
      

    });     

    it('should record a video', () => {
        cy.visit('https://example.com');
        // Cypress automatically records videos for each test run
        // Ensure video recording is enabled in cypress.config.js
    });
});