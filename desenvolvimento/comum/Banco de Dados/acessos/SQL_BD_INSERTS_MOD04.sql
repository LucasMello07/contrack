###############################################################
#                                                             #
#                INSERTS DE ACESSO – MÓDULO 4                 #
#                                                             #
###############################################################

/* ============================================================
   PERFIL: ADMINISTRADOR
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerar novo Contrato
Gerenciamento de Clientes
Notificações
Coletar Assinaturas
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,1), -- contratosListagem
(58,1), -- contratosRenovar
(59,1), -- contratosDuplicacao
(60,1), -- contratosCancelamento
(70,1), -- contratosAlterar
(137,1), -- contratosRenovacao
(24,1), -- clientesComerciaisListagem
(25,1), -- clientesComerciaisCadastro
(26,1), -- clientesComerciaisCadastrar
(27,1), -- clientesComerciaisEdicao
(28,1), -- clientesComerciaisAlterar
(29,1), -- clientesComerciaisDesativar
(37,1), -- clientesComerciaisConfirmacao
(43,1), -- clientesComerciaisConfirmar
(54,1), -- contratosTermosCadastro
(56,1), -- contratosAssinaturasCadastro
(97,1), -- clientesComerciaisReenviarEmailConfirmacao
(99,1), -- contratosCadastroClienteComercialID
(100,1), -- contratosCadastroClienteComercial
(101,1), -- contratosCadastroVeiculacao
(102,1), -- contratosCadastroFaturamento
(103,1), -- contratosCadastroTermos
(104,1), -- contratosCadastroAssinatura
(105,1), -- buscarPorCNPJContratoClienteComercial
(111,1), -- contratosCadastroFaturamentoSalvar
(112,1), -- contratosCadastroFirmar
(114,1), -- contratosWebhooksAutentique
(118,1), -- contratosCadastroTermosSalvar
(119,1), -- contratosCadastroVeiculacaoSalvar
(121,1), -- contratosCadastroSalvarDataContrato
(122,1), -- contratosVisualizarPDF
(123,1), -- contratosCadastroAgenciaSalvar
(125,1), -- contratosEditarClienteComercial
(126,1), -- contratosEditarVeiculacao
(127,1), -- contratosEditarFaturamento
(128,1), -- contratosEditarAssinatura
(129,1), -- contratosEditarTermos
(135,1), -- contratosValidarVencimento
(138,1); -- notificacaoExcluir

/* ============================================================
   PERFIL: OPERADOR
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerenciamento de Clientes
Notificações
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,2), -- contratosListagem
(70,2), -- contratosAlterar
(24,2), -- clientesComerciaisListagem
(25,2), -- clientesComerciaisCadastro
(26,2), -- clientesComerciaisCadastrar
(27,2), -- clientesComerciaisEdicao
(28,2), -- clientesComerciaisAlterar
(29,2), -- clientesComerciaisDesativar
(37,2), -- clientesComerciaisConfirmacao
(43,2), -- clientesComerciaisConfirmar
(125,2), -- contratosEditarClienteComercial
(126,2), -- contratosEditarVeiculacao
(127,2), -- contratosEditarFaturamento
(128,2), -- contratosEditarAssinatura
(129,2), -- contratosEditarTermos
(135,2), -- contratosValidarVencimento
(138,2); -- notificacaoExcluir

/* ============================================================
   PERFIL: VEÍCULO DE COMUNICAÇÃO / GESTOR
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerenciamento de Clientes
Notificações
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,3), -- contratosListagem
(70,3), -- contratosAlterar
(24,3), -- clientesComerciaisListagem
(25,3), -- clientesComerciaisCadastro
(26,3), -- clientesComerciaisCadastrar
(27,3), -- clientesComerciaisEdicao
(28,3), -- clientesComerciaisAlterar
(29,3), -- clientesComerciaisDesativar
(37,3), -- clientesComerciaisConfirmacao
(43,3), -- clientesComerciaisConfirmar
(125,3), -- contratosEditarClienteComercial
(126,3), -- contratosEditarVeiculacao
(127,3), -- contratosEditarFaturamento
(128,3), -- contratosEditarAssinatura
(129,3), -- contratosEditarTermos
(135,3), -- contratosValidarVencimento
(138,3); -- notificacaoExcluir

/* ============================================================
   PERFIL: FUNCIONÁRIOS DE VEÍCULO DE COMUNICAÇÃO
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerar novo Contrato
Gerenciamento de Clientes
Notificações
Coletar Assinaturas
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,5), -- contratosListagem
(58,5), -- contratosRenovar
(59,5), -- contratosDuplicacao
(60,5), -- contratosCancelamento
(24,5), -- clientesComerciaisListagem
(25,5), -- clientesComerciaisCadastro
(26,5), -- clientesComerciaisCadastrar
(27,5), -- clientesComerciaisEdicao
(28,5), -- clientesComerciaisAlterar
(29,5), -- clientesComerciaisDesativar
(37,5), -- clientesComerciaisConfirmacao
(43,5), -- clientesComerciaisConfirmar
(56,5), -- contratosAssinaturasCadastro
(99,5), -- contratosCadastroClienteComercialID
(100,5), -- contratosCadastroClienteComercial
(101,5), -- contratosCadastroVeiculacao
(102,5), -- contratosCadastroFaturamento
(103,5), -- contratosCadastroTermos
(104,5), -- contratosCadastroAssinatura
(105,5), -- buscarPorCNPJContratoClienteComercial
(111,5), -- contratosCadastroFaturamentoSalvar
(112,5), -- contratosCadastroFirmar
(114,5), -- contratosWebhooksAutentique
(118,5), -- contratosCadastroTermosSalvar
(119,5), -- contratosCadastroVeiculacaoSalvar
(121,5), -- contratosCadastroSalvarDataContrato
(122,5), -- contratosVisualizarPDF
(123,5), -- contratosCadastroAgenciaSalvar
(125,5), -- contratosEditarClienteComercial
(126,5), -- contratosEditarVeiculacao
(127,5), -- contratosEditarFaturamento
(128,5), -- contratosEditarAssinatura
(129,5), -- contratosEditarTermos
(135,5), -- contratosValidarVencimento
(138,5); -- notificacaoExcluir

/* ============================================================
   PERFIL: AGÊNCIA DE MARKETING / GESTOR
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerar novo Contrato
Gerenciamento de Clientes
Notificações
Coletar Assinaturas
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,4), -- contratosListagem
(58,4), -- contratosRenovar
(59,4), -- contratosDuplicacao
(60,4), -- contratosCancelamento
(24,4), -- clientesComerciaisListagem
(25,4), -- clientesComerciaisCadastro
(26,4), -- clientesComerciaisCadastrar
(27,4), -- clientesComerciaisEdicao
(28,4), -- clientesComerciaisAlterar
(29,4), -- clientesComerciaisDesativar
(37,4), -- clientesComerciaisConfirmacao
(43,4), -- clientesComerciaisConfirmar
(56,4), -- contratosAssinaturasCadastro
(99,4), -- contratosCadastroClienteComercialID
(100,4), -- contratosCadastroClienteComercial
(101,4), -- contratosCadastroVeiculacao
(102,4), -- contratosCadastroFaturamento
(103,4), -- contratosCadastroTermos
(104,4), -- contratosCadastroAssinatura
(105,4), -- buscarPorCNPJContratoClienteComercial
(111,4), -- contratosCadastroFaturamentoSalvar
(112,4), -- contratosCadastroFirmar
(114,4), -- contratosWebhooksAutentique
(118,4), -- contratosCadastroTermosSalvar
(119,4), -- contratosCadastroVeiculacaoSalvar
(121,4), -- contratosCadastroSalvarDataContrato
(122,4), -- contratosVisualizarPDF
(123,4), -- contratosCadastroAgenciaSalvar
(125,4), -- contratosEditarClienteComercial
(126,4), -- contratosEditarVeiculacao
(127,4), -- contratosEditarFaturamento
(128,4), -- contratosEditarAssinatura
(129,4), -- contratosEditarTermos
(135,4), -- contratosValidarVencimento
(138,4); -- notificacaoExcluir

/* ============================================================
   PERFIL: FUNCIONÁRIOS DA AGÊNCIA
   -----------------------------------------------------------
Gerenciamento de Contratos
Gerar novo Contrato
Gerenciamento de Clientes
Notificações
Coletar Assinaturas
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,6), -- contratosListagem
(58,6), -- contratosRenovar
(59,6), -- contratosDuplicacao
(60,6), -- contratosCancelamento
(24,6), -- clientesComerciaisListagem
(25,6), -- clientesComerciaisCadastro
(26,6), -- clientesComerciaisCadastrar
(27,6), -- clientesComerciaisEdicao
(28,6), -- clientesComerciaisAlterar
(29,6), -- clientesComerciaisDesativar
(37,6), -- clientesComerciaisConfirmacao
(43,6), -- clientesComerciaisConfirmar
(56,6), -- contratosAssinaturasCadastro
(99,6), -- contratosCadastroClienteComercialID
(100,6), -- contratosCadastroClienteComercial
(101,6), -- contratosCadastroVeiculacao
(102,6), -- contratosCadastroFaturamento
(103,6), -- contratosCadastroTermos
(104,6), -- contratosCadastroAssinatura
(105,6), -- buscarPorCNPJContratoClienteComercial
(111,6), -- contratosCadastroFaturamentoSalvar
(112,6), -- contratosCadastroFirmar
(114,6), -- contratosWebhooksAutentique
(118,6), -- contratosCadastroTermosSalvar
(119,6), -- contratosCadastroVeiculacaoSalvar
(121,6), -- contratosCadastroSalvarDataContrato
(122,6), -- contratosVisualizarPDF
(123,6), -- contratosCadastroAgenciaSalvar
(125,6), -- contratosEditarClienteComercial
(126,6), -- contratosEditarVeiculacao
(127,6), -- contratosEditarFaturamento
(128,6), -- contratosEditarAssinatura
(129,6), -- contratosEditarTermos
(135,6), -- contratosValidarVencimento
(138,6); -- notificacaoExcluir

/* ============================================================
   PERFIL: CLIENTE
   -----------------------------------------------------------
Gerenciamento de Contratos
Notificações
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(55,7), -- contratosListagem
(138,7); -- notificacaoExcluir

###############################################################
#                    FIM DO SCRIPT                            #
###############################################################
