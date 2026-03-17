class Pagetrx {
    get firstNameInput() { 
        return cy.get('#first-name'); 
    }
    get lastNameInput() {
         return cy.get('#last-name'); 
    }
    get postalCodeInput() {
         return cy.get('#postal-code'); 
    }
    get continueButton() {
         return cy.get('#continue'); 
    }
    finis(){
        return cy.get('[data-test="finish"]')
    }
    Backtohome(){
        return cy.get('[data-test="back-to-products"]')
    }
    inputData(firstName, lastName, postalCode) {
        this.firstNameInput.type(firstName);
        this.lastNameInput.type(lastName);
        this.postalCodeInput.type(postalCode);
        this.continueButton.click();
    }
}
export default new Pagetrx();