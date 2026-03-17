class LoginPage {

    usernameField() {
        return cy.get('#user-name')
    }

    passwordField() {
        return cy.get ('#password')
    }

    loginButton() {
        return cy.get ('#login-button')
    }
    
    errorMessage() {
        return cy.get('[data-test="error"]')
    }
    
    login(username, password) {
        this.usernameField().type(username)
        this.passwordField().type(password)
        this.loginButton().click()
    }
    
}

export default new LoginPage()