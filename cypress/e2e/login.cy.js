describe("Login", () => 
{
    it("Realizar login com sucesso", () =>
    {
        cy.login()

        cy.url().should("include", "/inventory.html")
        cy.get('.title').should("have.text", "Products")
    })

    it("Realizar login incorreto", () => 
    {
        // Arrange 
        cy.visit("https://www.saucedemo.com/")

        // Act
        cy.get('[data-test="username"]').type("standard")
        cy.get('[data-test="password"]').type("secret_sauce")
        cy.get('[data-test="login-button"]').click()

        // Assert
        cy.get('[data-test="error"]')
            .should("be.visible")
            .and("contain", "Username and password do not match")

        cy.url().should("eq", "https://www.saucedemo.com/")
    })
})
