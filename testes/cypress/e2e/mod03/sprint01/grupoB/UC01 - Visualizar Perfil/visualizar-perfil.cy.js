beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();
});

it('Visualizar Perfil', () => {
	
	cy.get('#profileDropdown').click()

	cy.contains('Visualizar perfil').click()

});