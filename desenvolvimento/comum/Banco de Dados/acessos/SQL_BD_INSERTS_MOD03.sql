###############################################################
#                                                             #
#                INSERTS DE ACESSO – MÓDULO 3                 #
#                                                             #
###############################################################

/* ============================================================
   PERFIL: ADMINISTRADOR
   -----------------------------------------------------------
Listagem de Agências de Marketing
Exclusão/Inativação de Agências de Marketing
Listagem de Veículos de Comunicação
Visualizar Detalhes do Veículo de Comunicação
Gerar Relatório Tabular e Gráfico com base nos Contratos Comerciais Firmados e Pendentes
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(32, 1), -- agenciasListagem
(98, 1), -- agenciasInativar
(93, 1), -- agenciaVinculoVeiculoListagem
(95, 1), -- agenciaVinculoVeiculoEdicao
(85, 1); -- gerarGraficos

/* ============================================================
   PERFIL: OPERADOR
   -----------------------------------------------------------
Listagem de Agências de Marketing
Listagem de Veículos de Comunicação
Visualizar Detalhes do Veículo de Comunicação
Gerar Relatório Tabular e Gráfico com base nos Contratos Comerciais Firmados e Pendentes
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(32, 2), -- agenciasListagem
(93, 2), -- agenciaVinculoVeiculoListagem
(95, 2), -- agenciaVinculoVeiculoEdicao
(85, 2); -- gerarGraficos

/* ============================================================
   PERFIL: VEÍCULO DE COMUNICAÇÃO / GESTOR
   -----------------------------------------------------------
Listagem de Agências de Marketing
Listagem de Veículos de Comunicação
Visualizar Detalhes do Veículo de Comunicação
Visualizar vínculo para os Contratos Efetivados (Veículos de Comunicação)
Visualizar vínculo para os Contratos Pendentes (Veículos de Comunicação)
Gerar Relatório Tabular e Gráfico com base nos Contratos Comerciais Firmados e Pendentes
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(32, 3), -- agenciasListagem
(67, 3), -- veiculosDeComunicacaoListagem
(93, 3), -- agenciaVinculoVeiculoListagem
(85, 3); -- gerarGraficos

/* ============================================================
   PERFIL: AGÊNCIA DE MARKETING / GESTOR
   -----------------------------------------------------------
Edição de Agências de Marketing
Exclusão/Inativação de Agências de Marketing
Listagem de Clientes Comerciais com Contratos com participação da Agência
Visualizar Detalhes do Cliente Comercial
Visualizar vínculo para os Contratos Efetivados (Clientes Comerciais)
Visualizar vínculo para os Contratos Pendentes (Clientes Comerciais)
Listagem de Veículos de Comunicação
Visualizar Detalhes do Veículo de Comunicação
Gerar Relatório Tabular e Gráfico com base nos Contratos Comerciais Firmados e Pendentes
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(65, 4), -- agenciasVinculoClienteComercialEdicao
(66, 4), -- agenciasVinculoClienteComercialAlterar
(35, 4), -- agenciasListagemContratosClientesComerciais
(61, 4), -- agenciasClientesVisualizarVinculos
(62, 4), -- agenciasClientesDetalhar
(93, 4), -- agenciaVinculoVeiculoListagem
(95, 4), -- agenciaVinculoVeiculoEdicao
(67, 4), -- veiculosDeComunicacaoListagem
(86, 4), -- agenciasVisualizarPerfil
(63, 4), -- agenciasEdicao
(87, 4), -- agenciasAlterar
(85, 4); -- gerarGraficos

/* ============================================================
   PERFIL: FUNCIONÁRIOS DE VEÍCULO DE COMUNICAÇÃO
   -----------------------------------------------------------
Visualizar vínculo para os Contratos Efetivados (Veículos de Comunicação)
Visualizar vínculo para os Contratos Pendentes (Veículos de Comunicação)
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(93, 5), -- agenciaVinculoVeiculoListagem
(95, 5), -- agenciaVinculoVeiculoEdicao
(67, 5); -- veiculosDeComunicacaoListagem

/* ============================================================
   PERFIL: FUNCIONÁRIOS DA AGÊNCIA
   -----------------------------------------------------------
Nenhuma funcionalidade atribuída
------------------------------------------------------------ */

/* ============================================================
   PERFIL: CLIENTE
   -----------------------------------------------------------
Gerar Relatório Tabular e Gráfico com base nos Contratos Comerciais Firmados e Pendentes
------------------------------------------------------------ */
INSERT INTO PERFIL_ACESSO (FK_ROUTES, FK_TIPOS) VALUES
(85, 7); -- gerarGraficos

###############################################################
#                    FIM DO SCRIPT                            #
###############################################################
