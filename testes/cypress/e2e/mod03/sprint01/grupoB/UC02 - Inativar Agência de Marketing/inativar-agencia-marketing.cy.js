beforeEach(() => {
	cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();

	cy.visit("https://contrack.esw.dev.br/dashboard/agencias")
});

it('Inativar Agência de Marketing', () => {

    cy.get('[data-nome="MOD4 "] > :nth-child(4) > .btn-danger').click()
	cy.get('.swal2-confirm').click()

})