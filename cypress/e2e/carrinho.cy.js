describe('Carrinho', () => 
{
    beforeEach(() =>
    {
        cy.visit("https://www.saucedemo.com/")
        cy.get('[data-test="username"]').type("standard_user")
        cy.get('[data-test="password"]').type("secret_sauce")
        cy.get('[data-test="login-button"]').click()

        cy.url().should("include", "/inventory.html")
    })

    it("Deve adicionar produtos ao carrinho e acessar o carrinho", () => 
    {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        cy.get('.shopping_cart_link').click()

        cy.url().should("include", "/cart.html")
    })

    it("Adicionar produtos ao carrinho, acessar o carrinho e depois remover todos", () => 
    {
        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        cy.get('.shopping_cart_link').click()

        cy.url().should("include", "/cart.html")

        cy.get('[data-test="remove-sauce-labs-backpack"]').click()        
        cy.get('[data-test="remove-sauce-labs-bike-light"]').click()   
        
        cy.get('[data-test="continue-shopping"]').click()
    })
})
