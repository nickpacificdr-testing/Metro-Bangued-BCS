describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://192.168.2.182/AcquaSuiteBCSMBW.qa/Login/Login')
    cy.get('input[type="text"]').type('admin')
    cy.get('input[type="password"').type('p@55w0rd')
    cy.get('.btn').contains('Log In').click()
    cy.get('a').contains('Billing Management').click()
    cy.get('a').contains('Billing Schedule Management').click()
    cy.get('a').contains('Change Billing Date').click()
    cy.get('#billing_date_inputZone').select('1');
    cy.get('#BillingDate_MRBFrom').select('1');
    cy.get('#BiilingDate_MRBTo').select('1');
    cy.get('#billingMonth').select('August')
    cy.get('#billingYear').click().type('2026{enter}');
    cy.get('#BillingDate_BillDay').select('3')
    cy.get('#billing_date-Update_btn').click();
})
})