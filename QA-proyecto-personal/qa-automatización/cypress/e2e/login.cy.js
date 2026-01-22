describe("Login - OrangeHRM", () => {
  
  beforeEach(() => {
    cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
  })
  
  it('Debe iniciar sesión con credenciales válidas', () => {

    cy.fixture('users').then((users) => {
      cy.login(users.validUser.username, users.validUser.password)
    })

    cy.url().should('include', '/dashboard')

    cy.contains('Dashboard').should('be.visible')
    cy.get('nav').should('be.visible')

  })

  it('Debe mostrar un error con credenciales inválidas', () => {

     cy.fixture('users').then((users) => {
      cy.login(users.invalidUser.username, users.invalidUser.password)
    })

    cy.contains('Invalid credentials').should('be.visible')

    cy.url().should('include', '/auth/login')

})

})