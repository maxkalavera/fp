type Length<T extends readonly any[]> = 
  T extends { length: infer L } 
    ? L 
    : never;

type RemoveFromStart<T extends any[], N extends number> = 
  T extends [...TupleOf<any, N>, ...infer Rest] 
    ? Rest 
    : [];

type TupleOf<T, N extends number, R extends any[] = []> = 
  R['length'] extends N 
    ? R 
    : TupleOf<T, N, [...R, T]>;

export type CurryParams <
  P extends any[]
> = P extends [...infer Rest, infer Last] 
  ? CurryParams<Rest> | P
  : never;

export function curry <
  Fn extends (...args: any[]) => any
> (
  fn: Fn
) {
  const helper = <
    HelperArgs extends CurryParams<Parameters<Fn>>,
    
  > (
    fn: Fn,
    helperArgs: HelperArgs,
    prevArgs: any[]
  ): Length<HelperArgs> extends Length<Parameters<Fn>> 
    ? ReturnType<Fn>  
    : (...args: CurryParams<RemoveFromStart<Parameters<Fn>, Length<HelperArgs>>>) => ReturnType<Fn> => 
  {
    if (helperArgs.length + prevArgs.length >= fn.length) {
      return fn(...prevArgs, ...helperArgs);
    }
    return ((...nextArgs: any[]) => helper(
      fn,
      nextArgs as any,
      [...prevArgs, ...helperArgs]
    )) as any;
  };

  return <
    InitialArgs extends CurryParams<Parameters<Fn>>
  > (
    ...args: InitialArgs
  ) => helper(
    fn,
    args,
    []
  );
}