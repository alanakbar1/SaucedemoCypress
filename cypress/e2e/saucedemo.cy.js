import homepage from "../Pages/homepage"
import LoginPage from "../Pages/LoginPage"
import Pagetrx from "../Pages/Pagetrx"

describe('Saucedemo', () => {

    beforeEach(() => {
        cy.visit('https://www.saucedemo.com/')
    })

    it('TC001-Login user valid', () => {

        cy.fixture('data').then((data) => {

            LoginPage.login(data.username, data.password)

        })

    })
    
    it('TC002-Login user invalid', () => {
    cy.fixture('data').then((data) => {
        LoginPage.login(data.username, data.passwordsalah)
        
        LoginPage.errorMessage()
            .should('be.visible')
            .and('contain', 'Epic sadface: Username and password do not match any user in this service')
        })
    })

    it('TC003-Login and logout', () => {

        cy.fixture('data').then((data) => {

            LoginPage.login(data.username, data.password)
            homepage.sidebar().click()
            homepage.logout().click()
        })

    })

    it('TC004-Add to cart', () => {

        cy.fixture('data').then((data) => {

            LoginPage.login(data.username, data.password)
            homepage.addtoCart().click ()
        })

    })

     it('TC005-Remove to cart', () => {

        cy.fixture('data').then((data) => {

            LoginPage.login(data.username, data.password)
            homepage.addtoCart().click ()
            homepage.remove().click ()

        })
    
    })

    it('TC006-Shoping cart remove', () => {

        cy.fixture('data').then((data) => {

            LoginPage.login(data.username, data.password)
            homepage.addtoCart().click ()
            homepage.shopingCart().click ()
            homepage.shopingcartRemove().click
        })
    })

    it('TC007-Filter product', () => {
        cy.fixture('data').then((data) => {
            LoginPage.login(data.username, data.password);
            homepage.Productfilter().select('Name (Z to A)')
        });
    
    });

   it('TC008-Checkout', () => {
        cy.fixture('data').then((data) => {
            LoginPage.login(data.username, data.password);
            homepage.addtoCart().click()
            homepage.shopingCart().click()
            homepage.checkOut().click()
            Pagetrx.inputData(data.firstname, data.lastname, data.portalcode)
            Pagetrx.finis().click()
            Pagetrx.Backtohome().click()
            homepage.sidebar().click()
            homepage.logout().click()
        });
    
    });

})