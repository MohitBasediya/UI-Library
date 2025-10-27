import * as React from "react";
import * as RPNInput from "react-phone-number-input";
type PhoneInputProps = Omit<React.ComponentProps<'input'>, 'onChange' | 'value' | 'ref'> & Omit<RPNInput.Props<typeof RPNInput.default>, 'onChange' | 'country' | 'onCountryChange'> & {
    onChange?: (value: RPNInput.Value) => void;
    onCountryChange?: (code: string) => void;
    inputClassName?: string;
    countryButtonClassName?: string;
    dropdownClassName?: string;
    country?: RPNInput.Country;
};
declare const PhoneInput: React.ForwardRefExoticComponent<PhoneInputProps>;
export { PhoneInput };
