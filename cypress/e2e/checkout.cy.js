describe("Checkout", () =>
{
  beforeEach(() =>
  {
      cy.login()
      cy.url().should("include", "/inventory.html")

      cy.get('[data-test="add-to-cart-sauce-labs-backpack"]').click()
      cy.get(".shopping_cart_link").click()
      cy.url().should("include", "/cart.html")
  })

  it("Finalizar compra com sucesso", () =>
  {
      cy.get('[data-test="checkout"]').click()
      cy.url().should("include", "/checkout-step-one.html")

      cy.get('[data-test="firstName"]').type("Ezequiel")
      cy.get('[data-test="lastName"]').type("Farias")
      cy.get('[data-test="postalCode"]').type("01000-000")
      cy.get('[data-test="continue"]').click()

      cy.url().should("include", "/checkout-step-two.html")
      cy.get(".summary_info").should("be.visible")

      cy.get('[data-test="finish"]').click()
      cy.url().should("include", "/checkout-complete.html")

      cy.get(".complete-header").should("contain", "Thank you for your order")
  })
})
