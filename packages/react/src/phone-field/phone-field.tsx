import '@slotted/styles/phone-field/phone-field.css';

import { phoneFieldMessages } from '@slotted/core/i18n';
import { phoneMask } from '@slotted/core/phone';
import type { ClipboardEvent } from 'react';

import { useField } from '../field';
import { useLocale, useMessages } from '../i18n';
import { TextField } from '../text-field';
import { PhoneFieldCountry } from './phone-field-country';
import type { PhoneFieldProps } from './phone-field.types';
import { usePhoneNumber } from './use-phone-number';

/**
 * A phone number and its country, held in E.164.
 *
 * The frame, the mask and the input are `text-field`'s and the country list
 * is `select`'s, so the field sizes, reads and searches as those two do. The
 * national number is formatted by the country's numbering plan as it is
 * typed, and a pasted `+55 …` or `0044 …` moves the field to its country.
 */
export function PhoneField({
  className,
  countries,
  country,
  defaultCountry,
  defaultValue,
  disabled,
  flags,
  invalid,
  locale,
  messages,
  onCountryChange,
  onPaste,
  onValueChange,
  preferredCountries = [],
  readOnly,
  size,
  style,
  value,
  ...textFieldProps
}: PhoneFieldProps) {
  const field = useField();
  const inForce = useLocale();
  const t = useMessages(phoneFieldMessages, messages);

  const resolvedLocale = locale ?? inForce;
  const phone = usePhoneNumber({
    country,
    defaultCountry,
    defaultValue,
    detected: (name, dial) => t('countryDetected', { dial, name }),
    locale: resolvedLocale,
    onCountryChange,
    onValueChange,
    value,
  });

  const resolvedDisabled = disabled ?? field?.disabled;
  const resolvedReadOnly = readOnly ?? field?.readOnly;
  const resolvedInvalid = invalid ?? field?.invalid;

  function handlePaste(event: ClipboardEvent<HTMLInputElement>) {
    onPaste?.(event);
    if (event.defaultPrevented) return;

    const text = event.clipboardData.getData('text');
    if (phone.paste(text, event.nativeEvent, event.currentTarget.ownerDocument)) {
      event.preventDefault();
    }
  }

  return (
    <div
      className={className}
      data-country={phone.country}
      data-part="root"
      data-part-root=""
      data-ui="phone-field"
      data-ui-phone-field=""
      style={style}
      {...(resolvedDisabled === true ? { 'data-disabled': '' } : {})}
      {...(resolvedInvalid === true ? { 'data-invalid': '' } : {})}
      {...(resolvedReadOnly === true ? { 'data-readonly': '' } : {})}
    >
      <TextField
        {...textFieldProps}
        dir="ltr"
        disabled={disabled}
        invalid={invalid}
        mask={phoneMask(phone.country)}
        readOnly={readOnly}
        size={size}
        start={
          <PhoneFieldCountry
            countries={countries}
            country={phone.country}
            disabled={resolvedDisabled}
            flags={flags}
            locale={resolvedLocale}
            onChoose={phone.chooseCountry}
            preferred={preferredCountries}
            readOnly={resolvedReadOnly}
            size={size ?? field?.size}
            t={t}
          />
        }
        type="tel"
        value={phone.national}
        onPaste={handlePaste}
        onValueChange={(digits, request) =>
          phone.typeNational(digits, request.reason, request.source)
        }
      />
    </div>
  );
}
