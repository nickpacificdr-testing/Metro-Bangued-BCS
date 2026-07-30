describe('template spec', () => {
  it('passes', () => {
    cy.visit('http://192.168.2.182/AcquaSuiteBCSMBW.qa/Login/Login')
    cy.get('input[type="text"]').type('admin')
    cy.get('input[type="password"').type('p@55w0rd')
    cy.get('.btn').contains('Log In').click()
    cy.get('a').contains('Collection Management').click()
    cy.get('#modules-collection').click()
    cy.get('#collection-Search_btn').click()
    cy.get('#universal_search_v2-value').click().type('ada')
    cy.wait(500)
    cy.contains('tr', 'ADAME, ALLAN').find('button').click()
    cy.wait(500);
    cy.get('#collection-amountRec').then(($input) => {
      $input.val('235.25');
      $input.trigger('input');
      $input.trigger('change');
      $input.trigger('keydown', {
        key: 'Enter',
        keyCode: 13,
        which: 13
      });
      $input.trigger('keyup', {
        key: 'Enter',
        keyCode: 13,
        which: 13
      });
    });
    cy.get('#collection-post').click({ force: true });
})
})