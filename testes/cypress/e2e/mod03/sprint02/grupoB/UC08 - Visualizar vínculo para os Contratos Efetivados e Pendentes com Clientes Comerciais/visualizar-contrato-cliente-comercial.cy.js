beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();

	cy.visit("https://contrack.esw.dev.br/dashboard/agencias/contratosClientesComerciais/vinculos/")
});

it('Visualizar Contrato com Cliente Comercial', () => {
	
	cy.contains("Visualizar").first().click()

	cy.url().should('include', '.pdf')

});