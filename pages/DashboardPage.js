class DashboardPage {
  dashboardHeader = 'h6.oxd-topbar-header-breadcrumb-module';
  userDropdown = 'p.oxd-userdropdown-name';
 
  verifyDashboard() {
    cy.url().should('include', '/dashboard');
    cy.get(this.dashboardHeader).should('contain.text', 'Dashboard');
  }
 
  logout() {
    cy.get(this.userDropdown).click();
    cy.contains('Logout').click();
  }
}
export default new DashboardPage();