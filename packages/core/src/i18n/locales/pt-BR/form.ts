import type { FormMessages } from '../../messages/form';

export const ptBR: FormMessages = {
  summaryTitle: 'Há um problema',
  errors: {
    required: 'Preencha este campo.',
    email: 'Informe um endereço de e-mail.',
    min: 'Informe um valor igual ou maior que {min}.',
    max: 'Informe um valor igual ou menor que {max}.',
    minlength: 'Use pelo menos {length, plural, one {# caractere} other {# caracteres}}.',
    maxlength: 'Use no máximo {length, plural, one {# caractere} other {# caracteres}}.',
    pattern: 'Siga o formato solicitado.',
  },
  leave: {
    title: 'Sair sem salvar?',
    description:
      '{count, plural, one {# alteração não foi salva.} other {# alterações não foram salvas.}}',
    changes: 'Alterações não salvas',
    change: '{label}: de {before} para {after}',
    more: '{count, plural, one {mais # alteração} other {mais # alterações}}',
    empty: 'Vazio',
    on: 'Ativado',
    off: 'Desativado',
    secret: 'Alterado',
    stay: 'Continuar editando',
    discard: 'Descartar alterações',
    save: 'Salvar e sair',
    saveFailed: 'Não foi possível salvar as alterações. Tente de novo.',
  },
};
