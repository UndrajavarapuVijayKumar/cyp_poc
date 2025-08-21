class ImmigrationPage {
  addButton = 'button:contains("Add")';
  passportRadio = 'input[type="radio"][value="1"]';
  numberField = 'input[class="oxd-input oxd-input--active"]';
  issueDateField = 'input[placeholder="Issued Date"]';
  expiryDateField = 'input[placeholder="Expiry Date"]';
  eligibleCheckbox = 'input[type="checkbox"]';
  issuedByField = 'input[placeholder="Issued By"]';
  commentBox = 'textarea';
  saveButton = 'button:contains("Save")';
 
  addPassport(passportNumber) {
    cy.contains('Add').click();
    cy.get(this.passportRadio).should('be.checked');
    cy.contains('label', 'Number').parents('.oxd-input-group').find('input').type(passportNumber);
    cy.contains('label', 'Issued Date').parents('.oxd-input-group').find('input').type('2023-01-01');
    cy.contains('label', 'Expiry Date').parents('.oxd-input-group').find('input').type('2033-01-01');
    //cy.get(this.numberField).type(passportNumber);
    //cy.get('label:contains("Issued Date")').parent().find('input').type('2023-01-01');
   // cy.get(this.issueDateField).type('2023-01-01');
    //cy.get(this.expiryDateField).type('2033-01-01');
    cy.contains('label', 'Eligible Status')
    .parents('.oxd-input-group')
    .find('input')
    .type('Eligible');
  //cy.contains('.oxd-select-option', 'Eligible').click();
   cy.contains('label', 'Issued By').parents('.oxd-input-group').find('.oxd-select-text-input').click();
  cy.get('.oxd-select-option').contains('India').click();
    //cy.contains('label', 'Issued By').parents('.oxd-input-group').find('input').type('India');
    cy.contains('label', 'Comments').parents('.oxd-input-group').find('textarea').type('My New passport');
    //cy.get(this.eligibleCheckbox).check();
    //cy.get(this.issuedByField).type('India');
    //cy.get(this.commentBox).type('My New passport');
    cy.get(this.saveButton).click();
    cy.contains(passportNumber).should('exist');
  }
 
  deletePassport(passportNumber) {
    cy.contains(passportNumber).parents('div.oxd-table-row').within(() => {
      cy.get('i.bi-trash').click();
    });
    cy.contains('Yes, Delete').click();
    cy.contains(passportNumber).should('not.exist');
  }
}
export default new ImmigrationPage();
 
 
