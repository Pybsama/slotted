import type { SessionTimeoutMessages } from '../../messages/session-timeout';

export const ptBR: SessionTimeoutMessages = {
  title: 'Sua sessão está prestes a expirar',
  description: 'Você está inativo. Por segurança, sua sessão será encerrada.',
  timeLeft: 'Tempo até o encerramento',
  remaining: 'Restantes',
  stay: 'Continuar conectado',
  signOut: 'Sair',
  extendFailed: 'Não foi possível renovar a sessão. Tente de novo.',
  announcement: 'Encerrando em {duration}',
};
