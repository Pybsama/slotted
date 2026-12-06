import type { DateRangePickerMessages } from '../../messages/date-range-picker';

export const ptBR: DateRangePickerMessages = {
  change: 'Alterar período, {start} – {end}, {length}',
  choose: 'Escolher período',
  clear: 'Limpar período',
  end: 'Fim',
  start: 'Início',
  bounds: 'Fora do intervalo permitido',
  order: 'O fim deve vir depois do início',
  unavailable: 'Passa por um dia indisponível',
  days: {
    length: '{count, plural, one {# dia} other {# dias}}',
    between: 'de {min} a {max, plural, one {# dia} other {# dias}}',
    atLeast: 'pelo menos {min, plural, one {# dia} other {# dias}}',
    atMost: 'no máximo {max, plural, one {# dia} other {# dias}}',
  },
  nights: {
    length: '{count, plural, one {# noite} other {# noites}}',
    between: 'de {min} a {max, plural, one {# noite} other {# noites}}',
    atLeast: 'pelo menos {min, plural, one {# noite} other {# noites}}',
    atMost: 'no máximo {max, plural, one {# noite} other {# noites}}',
  },
  weeks: {
    length: '{count, plural, one {# semana} other {# semanas}}',
    between: 'de {min} a {max, plural, one {# semana} other {# semanas}}',
    atLeast: 'pelo menos {min, plural, one {# semana} other {# semanas}}',
    atMost: 'no máximo {max, plural, one {# semana} other {# semanas}}',
  },
  months: {
    length: '{count, plural, one {# mês} other {# meses}}',
    between: 'de {min} a {max, plural, one {# mês} other {# meses}}',
    atLeast: 'pelo menos {min, plural, one {# mês} other {# meses}}',
    atMost: 'no máximo {max, plural, one {# mês} other {# meses}}',
  },
  quarters: {
    length: '{count, plural, one {# trimestre} other {# trimestres}}',
    between: 'de {min} a {max, plural, one {# trimestre} other {# trimestres}}',
    atLeast: 'pelo menos {min, plural, one {# trimestre} other {# trimestres}}',
    atMost: 'no máximo {max, plural, one {# trimestre} other {# trimestres}}',
  },
  years: {
    length: '{count, plural, one {# ano} other {# anos}}',
    between: 'de {min} a {max, plural, one {# ano} other {# anos}}',
    atLeast: 'pelo menos {min, plural, one {# ano} other {# anos}}',
    atMost: 'no máximo {max, plural, one {# ano} other {# anos}}',
  },
};
