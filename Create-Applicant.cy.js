describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://192.168.2.182/AcquaSuiteBCSMBW.qa/Login/Login')
    cy.get('input[type="text"]').type('admin')
    cy.get('input[type="password"').type('p@55w0rd')
    cy.get('.btn').contains('Log In').click()
    cy.get('li').contains('Customer Management').click()
    cy.get('li').contains('New Service Connection').click()
    cy.get('#applicant-new').click()
    cy.get('#applicant-last_name_1').type('test3')
    cy.get('#applicant-first_name_1').type('test2')
    cy.get('#applicant-middle_name_1').type('test1')
    cy.get('#applicant_address-street_name').type('test street')
    cy.get('#applicant_address-barangay').select('Dangdangla')
    cy.get('#applicant_address-phone_no').type('09123456789')
    cy.get('#applicant-save').click()
    cy.on('window:confirm', (text) => {
  expect(text).to.eq('Save Application?')
  return true   // Click OK
})
  })
})