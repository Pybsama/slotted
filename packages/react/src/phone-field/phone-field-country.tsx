import type { PhoneFieldMessages } from '@slotted/core/i18n';
import type { FamilyTranslator } from '@slotted/core/i18n';
import { phoneCountries, splitPreferred } from '@slotted/core/phone';
import type { CountryCode, PhoneCountry } from '@slotted/core/phone';
import type { ChangeReason } from '@slotted/core/state';
import { useMemo } from 'react';

import { FieldContext } from '../field/field-context';
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from '../select';
import type { TextFieldSize } from '../text-field';
import { PhoneFieldFlag } from './phone-field-flag';

export interface PhoneFieldCountryProps {
  countries: readonly string[] | undefined;
  country: CountryCode;
  disabled: boolean | undefined;
  flags: Readonly<Partial<Record<string, string>>> | undefined;
  locale: string;
  onChoose: (country: CountryCode, reason: ChangeReason, source: unknown) => void;
  preferred: readonly string[];
  readOnly: boolean | undefined;
  size: TextFieldSize | undefined;
  t: FamilyTranslator<PhoneFieldMessages>;
}

/**
 * The country picker at the frame's start: `select`, plain, with its search,
 * its keyboard and its sheet on a phone. It is taken out of the field's
 * wiring, because the field's label names the number, not the country; the
 * button names itself by the country it holds.
 */
export function PhoneFieldCountry(props: PhoneFieldCountryProps) {
  const { countries, country, flags, locale, preferred, t } = props;

  const all = useMemo(() => phoneCountries(locale, countries), [countries, locale]);
  const groups = useMemo(() => splitPreferred(all, preferred), [all, preferred]);
  const current = all.find((candidate) => candidate.code === country);
  const dial = current?.dial ?? '';

  return (
    <FieldContext.Provider value={undefined}>
      <Select
        disabled={props.disabled === true}
        fullWidth={false}
        highlightMatch={false}
        locale={locale}
        messages={{ search: t('search'), searchPlaceholder: t('search') }}
        readOnly={props.readOnly === true}
        search
        {...(props.size === undefined ? {} : { size: props.size })}
        value={country}
        variant="plain"
        onValueChange={(next, request) =>
          props.onChoose(next as CountryCode, request.reason, request.source)
        }
      >
        <SelectTrigger aria-label={t('country', { dial, name: current?.name ?? country })}>
          <SelectValue>
            {() => (
              <span data-country={country} data-part="country" data-part-country="">
                <PhoneFieldFlag code={country} svg={flags?.[country]} />
                <span data-part="dial" data-part-dial="">
                  +{dial}
                </span>
              </span>
            )}
          </SelectValue>
        </SelectTrigger>
        <SelectContent empty={t('empty')}>
          {groups.preferred.length > 0 && (
            <SelectGroup label={t('preferred')}>
              {groups.preferred.map((option) => (
                <CountryOption flags={flags} key={option.code} option={option} />
              ))}
            </SelectGroup>
          )}
          {groups.preferred.length > 0 && <SelectSeparator />}
          {groups.preferred.length > 0 && (
            <SelectGroup label={t('allCountries')}>
              {groups.rest.map((option) => (
                <CountryOption flags={flags} key={option.code} option={option} />
              ))}
            </SelectGroup>
          )}
          {groups.preferred.length === 0 &&
            groups.rest.map((option) => (
              <CountryOption flags={flags} key={option.code} option={option} />
            ))}
        </SelectContent>
      </Select>
    </FieldContext.Provider>
  );
}

interface CountryOptionProps {
  flags: Readonly<Partial<Record<string, string>>> | undefined;
  option: PhoneCountry;
}

/** A row: the flag, the name that gives way, the code on one vertical line. */
function CountryOption({ flags, option }: CountryOptionProps) {
  return (
    <SelectItem textValue={`${option.name} +${option.dial} ${option.code}`} value={option.code}>
      <PhoneFieldFlag code={option.code} svg={flags?.[option.code]} />
      <span data-part="option-name" data-part-option-name="">
        {option.name}
      </span>
      <span data-part="option-dial" data-part-option-dial="">
        +{option.dial}
      </span>
    </SelectItem>
  );
}
