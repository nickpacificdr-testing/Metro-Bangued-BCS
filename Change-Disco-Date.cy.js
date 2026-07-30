describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://192.168.2.182/AcquaSuiteBCSMBW.qa/Login/Login')
    cy.get('input[type="text"]').type('admin')
    cy.get('input[type="password"').type('p@55w0rd')
    cy.get('.btn').contains('Log In').click()
    cy.get('a').contains('Billing Management').click()
    cy.get('a').contains('Billing Schedule Management').click()
})
})