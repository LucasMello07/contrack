beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();

	cy.visit("https://contrack.esw.dev.br/dashboard/agencias/veiculosDeComunicacao")
});

it('Visualizar Vínculo com Veículo de Comunicação', () => {

	cy.contains("Visualizar").first().click()

});