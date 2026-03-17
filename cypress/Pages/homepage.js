class HomePage {


    addtoCart() {
        return cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
    }
    remove() {
        return cy.get('[data-test="remove-sauce-labs-backpack"]')
    }
    shopingCart () {
        return cy.get('[data-test="shopping-cart-link"]')
    }
    shopingcartRemove () {
        return cy.get('[data-test="remove-sauce-labs-backpack"]')
    }
    checkOut(){
        return cy.get('[data-test="checkout"]')
    }
    sidebar(){
        return cy.get('#react-burger-menu-btn')
    }
    logout(){
        return cy.get('[data-test="logout-sidebar-link"]')
    }
    Productfilter() {
        return cy.get('[data-test="product-sort-container"]')
    }
}
export default new HomePage()