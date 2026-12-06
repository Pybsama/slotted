export interface PhoneFieldFlagProps {
  code: string;
  svg: string | undefined;
}

/** The country's flag from the consumer's SVG string, or its ISO code in the flag's place. */
export function PhoneFieldFlag({ code, svg }: PhoneFieldFlagProps) {
  if (svg === undefined) {
    return (
      <span aria-hidden="true" data-part="flag" data-part-flag="">
        {code}
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      dangerouslySetInnerHTML={{ __html: svg }}
      data-part="flag"
      data-part-flag=""
    />
  );
}
