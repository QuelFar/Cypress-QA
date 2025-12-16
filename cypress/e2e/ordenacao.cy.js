describe("Ordenação de Produtos", () =>
{
    const getPricesAsNumbers = () =>
      cy.get(".inventory_item_price").then(($prices) =>
      {
          const values = [...$prices].map((p) => Number(p.innerText.replace("$", "")))
          return values
      })

    beforeEach(() =>
    {
        cy.login()
        cy.url().should("include", "/inventory.html")
    })

    it("Ordenar por preço (low to high) deve deixar os preços em ordem crescente", () =>
    {
        cy.get('[data-test="product-sort-container"]').select("lohi")

        getPricesAsNumbers().then((prices) =>
        {
            const sorted = [...prices].sort((a, b) => a - b)
            expect(prices).to.deep.equal(sorted)
        })
    })

    it("Ordenar por preço (high to low) deve deixar os preços em ordem decrescente", () =>
    {
        cy.get('[data-test="product-sort-container"]').select("hilo")

        getPricesAsNumbers().then((prices) =>
        {
            const sorted = [...prices].sort((a, b) => b - a)
            expect(prices).to.deep.equal(sorted)
        })
    })
})
