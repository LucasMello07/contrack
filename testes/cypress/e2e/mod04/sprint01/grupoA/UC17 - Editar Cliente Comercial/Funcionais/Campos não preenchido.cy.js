//UC#17 - Editar Cliente Comercial
//Objetivo: Garantir quo o sistema não realiza a ação "Editar" com campos obrigatórios não preenchidos.

describe('UC#17 - Editar Cliente Comercial', () => {
    it('Campo "CNPJ" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').focus().clear()
        cy.get('#inputCNPJ').focus()
        cy.contains('button', 'Salvar').click()
    }) 
    

    // ERRO: PERMITINDO CADASTRAR SEM PREENCHER O CAMPO
    it('Campo "Inscrição Estadual" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').focus().clear()
        cy.get('#inputInscricaoEstadual').focus
        cy.contains('button', 'Salvar').click()
    })

    it('Campo "Razão Social" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').focus().clear()
        cy.get('#inputRazaoSocial').focus()
        cy.contains('button', 'Salvar').click()
    })

    it('Campo "CEP" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').focus().clear()
        cy.get('#inputCEP').focus()
        cy.contains('button', 'Salvar').click()
    })
    
    it('Campo "Numero" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').type('06170450')
        cy.get('#inputNumero').focus().clear()
        cy.get('#inputNumero').focus()
        cy.contains('button', 'Salvar').click()
    })

    it('Campo "Data Fundação" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').type('06170450')
        cy.get('#inputNumero').type('000')
        cy.get('#inputDataFundacao').focus().clear()
        cy.get('#inputDataFundacao').focus()
        cy.contains('button', 'Salvar').click()
    })

    it('Campo "Email" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').type('06170450')
        cy.get('#inputNumero').type('000')
        cy.get('#inputDataFundacao').type('2025-01-01')
        cy.get('#inputEmail').focus().clear()
        cy.get('#inputEmail').focus()
        cy.contains('button', 'Salvar').click()
    })

    it('Campo "Telefone" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').type('06170450')
        cy.get('#inputNumero').type('000')
        cy.get('#inputDataFundacao').type('2025-01-01')
        cy.get('#inputEmail').type('testedecampos@contrack.com.br')
        cy.get('#inputTelefone').focus().clear()
        cy.get('#inputTelefone').focus()
        cy.contains('button', 'Salvar').click()
    })

        it('Campo "Pessoa Contato" não preenchido', () => {
        cy.visit('http://localhost:8000/dashboard/clientesComerciais/')     

        cy.get('tbody tr.odd td a').contains('a', 'Editar').click()
        cy.get('#inputCNPJ').type('00321897000122')
        cy.get('#inputInscricaoEstadual').type('123456789')
        cy.get('#inputRazaoSocial').type('Teste de campos')
        cy.get('#inputCEP').type('06170450')
        cy.get('#inputNumero').type('000')
        cy.get('#inputDataFundacao').type('2025-01-01')
        cy.get('#inputEmail').type('testedecampos@contrack.com.br')
        cy.get('#inputTelefone').type('12912345678')
        cy.get('#inputPessoaContato').focus().clear()
        cy.get('#inputPessoaContato').focus()
        cy.contains('button', 'Salvar').click()
    }) 

});