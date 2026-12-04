interface RollingDigitProps {
  digit: number;
  digits: readonly string[];
  place: string;
}

/** One column: the resting glyph gives it width and baseline; the strip rolls over it. */
export function RollingDigit({ digit, digits, place }: RollingDigitProps) {
  return (
    <span
      data-digit={digit}
      data-glyph={digits[digit]}
      data-key={place}
      data-part="digit"
      data-part-digit=""
    >
      <span data-part="strip" data-part-strip="">
        {[...digits, ...digits].map((glyph, cell) => (
          <span key={cell}>{glyph}</span>
        ))}
      </span>
    </span>
  );
}
