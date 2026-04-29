beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();

	cy.visit("https://contrack.esw.dev.br/dashboard/agencias/veiculosDeComunicacao")
});

it('Detalhes', () => {

	cy.contains('button', 'Detalhar').click()

	cy.get('.modal-content').should('be.visible')
	cy.get('.modal-content').within(() => {
      cy.contains(/Veículo/i).should('exist')
      cy.get('p, td, span').first().should('not.be.empty')
    })

});