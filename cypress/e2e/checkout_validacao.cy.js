describe("Validações do Checkout", () =>
{
  beforeEach(() =>
  {
      cy.login()
      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get(".shopping_cart_link").click()
      cy.get('[data-test="checkout"]').click()
      cy.url().should("include", "/checkout-step-one.html")
  })

  it("Deve mostrar erro se tentar continuar sem preencher nada", () =>
  {
      cy.get('[data-test="continue"]').click()
      cy.get('[data-test="error"]').should("be.visible").and("contain", "Error:")
  })

  it("Deve mostrar erro se faltar o CEP", () =>
  {
      cy.get('[data-test="firstName"]').type("Nome")
      cy.get('[data-test="lastName"]').type("Sobrenome")
      cy.get('[data-test="continue"]').click()

      cy.get('[data-test="error"]').should("be.visible").and("contain", "Postal Code is required")
  })
})
