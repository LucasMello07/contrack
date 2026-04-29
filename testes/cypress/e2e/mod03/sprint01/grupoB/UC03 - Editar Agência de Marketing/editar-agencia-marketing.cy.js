beforeEach(() => {
    cy.visit("https://contrack.esw.dev.br/login")
	
	cy.get('input[name="email"]').type('admin@contrack.com');
	cy.get('input[name="senha"]').type('12345678');
	cy.get('button[type="submit"]').click();
    
	cy.visit("https://contrack.esw.dev.br/dashboard/agencias")
});

it('Editar Agência de Marketing', () => {

    cy.get('[data-nome="Agencia Nomeeee"] > :nth-child(4) > .btn-primary').click()
    cy.get('[name="AGM_NOME_FANTASIA"]').clear().type('Agência Editada Cypress')
    cy.contains('Cancelar').click()

	cy.get('[data-nome="Agencia Nomeeee"] > :nth-child(4) > .btn-primary').click()
    cy.get('[name="AGM_NOME_FANTASIA"]').clear().type('Agência Editada Cypress')
	cy.contains('Alterar').click()

})

