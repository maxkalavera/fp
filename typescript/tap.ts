import { isAsync } from './utils';

export function tap <
  Input extends any,
  Return extends any | Promise<any>,
> (
  fn: (input: Input) => Return,
): (Input: Input) => (Return extends Promise<any> ? Promise<Input> : Input)
{
  if (isAsync(fn)) {
    return (async (
      input: Input
    ) => {
      await fn(input);
      return input;
    }) as any;
  }

  return ((
    input: Input
  ) => {
    fn(input);
    return input;
  }) as any;
}