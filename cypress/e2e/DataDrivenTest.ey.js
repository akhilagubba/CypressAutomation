describe ('My test suite', () => {
it("Data Driven Test", () => {
    cy.fixture('example').then((data) => {
        data.forEach((item) => {
            cy.log(`Testing with ${item.name} and ${item.age}`);
            // Here you can add your test logic using item.name and item.age
            // For example, you can visit a page or fill out a form
            // cy.visit(`https://example.com/${item.name}`);
            // cy.get('#ageInput').type(item.age);
        });
    });

});
});
