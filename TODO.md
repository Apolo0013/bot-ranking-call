## OQUE É para FAZER

# VoiceTracker — To-do List

User(
    id
    name

)

## 1. Estrutura inicial
- [X] Criar projeto com TypeScript e Discord.js
- [X] Configurar variáveis de ambiente (.env)
- [ ] Configurar conexão com PostgreSQL
- [ ] Organizar estrutura de pastas

## 2. Sistema de sessões
- [X] Detectar entrada em canal de voz
- [X] Detectar saída de canal de voz
- [X] Detectar troca de canal
- [X] Registrar início e fim da sessão no banco
- [X] Calcular duração usando timestamps
- [X] Impedir sessões duplicadas
- [ ] Recuperar sessões abertas após reiniciar o bot // Faca

## 3. Comandos básicos
- [ ] /horas — consultar tempo total
- [ ] /perfil — visualizar estatísticas
- [ ] /historico — consultar sessões anteriores
- [ ] /ranking — mostrar usuários com mais horas
- [ ] /leaderboard — ranking geral ou por servidor

## 4. Regras e configurações
- [ ] Ignorar canais específicos
- [ ] Detectar e tratar canais AFK
- [ ] Consultar dados de outros usuários
- [ ] Adicionar paginação ao histórico
- [ ] Tratar fuso horário
- [ ] Permitir configurações por servidor

## 5. Sistema de progressão
- [ ] Criar sistema de XP por tempo em call
- [ ] Implementar níveis
- [ ] Criar conquistas e medalhas
- [ ] Adicionar metas semanais
- [ ] Enviar notificações de metas concluídas
- [ ] Criar recompensas configuráveis

## 6. Administração
- [ ] Criar comandos administrativos
- [ ] Permitir ajustes manuais de horas
- [ ] Registrar alterações em log de auditoria
- [ ] Exportar histórico em CSV
- [ ] Adicionar filtros por período e usuário

## 7. Recursos avançados
- [ ] Criar API REST
- [ ] Criar dashboard com React
- [ ] Atualizar estatísticas em tempo real com WebSocket
- [ ] Suportar múltiplos servidores
- [ ] Adicionar Redis para cache
- [ ] Implementar recuperação após falhas
- [ ] Criar testes automatizados para eventos e concorrência

## 8. Desafios técnicos
- [ ] Evitar registros inconsistentes em entradas e saídas rápidas
- [ ] Recuperar sessões após reinicialização
- [ ] Tratar troca de canal corretamente
- [ ] Evitar condições de corrida
- [ ] Lidar com indisponibilidade do banco de dados
- [ ] Garantir idempotência de eventos
- [ ] Separar dados por servidor
- [ ] Manter histórico de alterações administrativas

## Meta inicial
Registrar entrada, saída e troca de canal, persistindo tudo no PostgreSQL sem duplicações.

**Regra:** calcular a duração pela diferença entre timestamps. Não usar setInterval para incrementar segundos.

###FEITO


**DATA 16/12/2026**
- Testando como contabilizar o tempo em call.
- ENTRAR, TROCAR e SAIR da call capturada com sucesso.
- Criacao da module `callRecorder` o sera responsavel por registrar as entrada na call.
    - Aqui

- Fazendo os registro de tempo

**DATA 17/12/2026**
- Criar slash comandos
**DATA 18/12/2026**
- Mostrar o tempo total do usuario dentro da call
- com /tempo, 

