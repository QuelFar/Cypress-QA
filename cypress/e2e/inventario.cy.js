describe("Inventário", () =>
{
  beforeEach(() =>
  {
      cy.login()
      cy.url().should("include", "/inventory.html")
  })

  it("Deve exibir a página de produtos com lista visível", () =>
  {
      cy.get(".title").should("have.text", "Products")
      cy.get(".inventory_list").should("be.visible")
      cy.get(".inventory_item").should("have.length.at.least", 1)
  })

  it("Deve navegar para detalhes do produto ao clicar no nome", () =>
  {
      cy.get(".inventory_item_name").first().click()
      cy.url().should("include", "/inventory-item.html")
      cy.get(".inventory_details_name").should("be.visible")
      cy.get(".inventory_details_desc").should("be.visible")
      cy.get(".inventory_details_price").should("be.visible")
  })

  it("Deve voltar para a listagem ao clicar em Back to products", () =>
  {
      cy.get(".inventory_item_name").first().click()
      cy.get('[data-test="back-to-products"]').click()
      cy.url().should("include", "/inventory.html")
  })
})
