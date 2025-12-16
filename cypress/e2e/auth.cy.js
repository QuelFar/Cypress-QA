describe("Rotas protegidas", () =>
{
    it("Não deve permitir acessar o inventário sem login", () =>
    {
        cy.visit("https://www.saucedemo.com/inventory.html", { failOnStatusCode: false })

        cy.get('[data-test="login-button"]').should("be.visible")
    })

    it("Não deve permitir acessar o carrinho sem login", () =>
    {
        cy.visit("https://www.saucedemo.com/cart.html", { failOnStatusCode: false })
        cy.get('[data-test="login-button"]').should("be.visible")
    })
})
