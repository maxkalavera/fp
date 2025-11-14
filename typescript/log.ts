import { isAsync } from './utils';

type LogChannel = 'log' | 'info' | 'warn' | 'error' | 'debug';

export function log <
  Input extends any,
  Return extends string | Promise<string>,
> (
  arg: (input: Input) => Return,
  channel: LogChannel = 'log'
): (Input: Input) => (Return extends Promise<any> ? Promise<Input> : Input)
{
  if (isAsync(arg)) {
    return (async (
      input: Input
    ) => {
      const message = await arg(input);
      console[channel](message);
      return input;
    }) as any;
  } else {
    return ((
      input: Input
    ) => {
      const message = arg(input);
      console[channel](message);
      return input;
    }) as any;
  }
}

const test = log(() => 'hello world!')