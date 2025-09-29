let userdata;
// Test to load fixture data in Cypress all at once so executed in before method and stored in  global variable.
before(() => {

cy.fixture('example').then((data)=>{
userdata=data;
    cy.log(data);
});

});

it.only('Load fixture data', () => {
   cy.log('userdata:',userdata);
});