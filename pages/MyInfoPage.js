class MyInfoPage {
  myInfoMenu = 'a.oxd-main-menu-item[href*="viewMyDetails"]';
  immigrationTab = 'a[href*="/web/index.php/pim/viewImmigration/empNumber/7"]';
 
  navigateToImmigration() {
    cy.get(this.myInfoMenu).click();
    cy.get(this.immigrationTab).click();
    cy.contains('Assigned Immigration Records').should('be.visible');
  }
}
export default new MyInfoPage();
 