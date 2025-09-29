// const { describe } = require("mocha")

describe('My First Test', () => {
  
    it('title - postive test', () => {
    // expect(true).to.equal(true)
    cy.visit('https://loancorp.onwavemaker.com/#/Login?persona=Officer')
    cy.title().should('eq', 'Login')
  })

    it('title - negative test', () => {
    // expect(true).to.equal(true)
    cy.visit('https://loancorp.onwavemaker.com/#/Login?persona=Officer')
    cy.title().should('eq', 'Loan Corp')
  })

  
})
