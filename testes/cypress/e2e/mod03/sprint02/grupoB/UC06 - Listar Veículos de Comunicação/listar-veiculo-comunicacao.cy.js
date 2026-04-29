beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();
});

it('Listar Veículos de Comunicação', () => {
	
	cy.contains("Agências").click()
	cy.get('#agencias > .nav > :nth-child(3) > .nav-link').click();

	cy.get('table tbody tr').should('have.length.greaterThan', 0)

});