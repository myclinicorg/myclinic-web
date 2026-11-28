'use client';

import { type Mask, MASKS } from '@/app/lib/utils';
import { TextField } from '@/app/ui/form-fields';

type MaskedFieldProps = React.ComponentProps<typeof TextField> & {
  mask: Mask;
};

export default function MaskedField({ mask, ...rest }: MaskedFieldProps) {
  function handleInput(event: React.FormEvent<HTMLInputElement>) {
    const input = event.currentTarget;
    const { inputType } = event.nativeEvent as InputEvent;
    const masked = MASKS[mask](input.value);
    input.value =
      mask === 'currency' &&
      inputType?.startsWith('delete') &&
      masked === '0,00'
        ? ''
        : masked;
  }

  return <TextField {...rest} onInput={handleInput} />;
}
