describe('Carrinho', () => 
{
    beforeEach(() =>
    {
        cy.login()
    })

    it("Deve adicionar produtos ao carrinho e acessar o carrinho", () =>
    {
        cy.url().should("include", "/inventory.html")

        cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
        cy.get('[data-test="add-to-cart-sauce-labs-bike-light"]').click()

        cy.get('[data-test="shopping-cart-badge"]')
            .should('have.text', '2')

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
