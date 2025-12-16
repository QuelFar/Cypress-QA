describe("Menu e Logout", () =>
{
    beforeEach(() =>
    {
        cy.login()
        cy.url().should("include", "/inventory.html")
    })

    it("Deve fazer logout com sucesso", () =>
    {
        cy.get("#react-burger-menu-btn").click()
        cy.get('[data-test="logout-sidebar-link"]').should("be.visible").click()

        cy.url().should("eq", "https://www.saucedemo.com/")
        cy.get('[data-test="login-button"]').should("be.visible")
    })
})
