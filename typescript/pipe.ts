import { quit } from './quit';

export type ExcludeQuit<T> = Exclude<T, quit.Quit<any>>;

export type GetQuitReturns<
  Returns extends readonly any[],
> = 
  Returns extends [infer First, ...infer Rest]
    ? First extends quit.Quit<any>
      ? [quit.Flatten<First>, ...GetQuitReturns<Rest>]
      : GetQuitReturns<Rest>
    : [];

export type PipeReturn<
  T extends readonly any[],
  //Return
> = T extends [...infer Returns, infer Last]
  ? [Last, ...GetQuitReturns<Returns>][number]
  : []
//[Return, ...GetQuitReturns<Returns>][number];

export function pipe<A>(a: A): A;
export function pipe<A, B>(
  a: A, 
  ab: (a: A) => B
): PipeReturn<[A, B]>;
export function pipe<A, B, C>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C
): PipeReturn<[A, B, C]>;
export function pipe<A, B, C, D>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C,
  cd: (c: C) => D
): PipeReturn<[A, B, C, D]>;
export function pipe<A, B, C, D, E>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E
): PipeReturn<[A, B, C, D, E]>;
export function pipe<A, B, C, D, E, F>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E, 
  ef: (e: E) => F
): PipeReturn<[A, B, C, D, E, F]>;
export function pipe<A, B, C, D, E, F, G>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E, 
  ef: (e: E) => F, 
  fg: (f: F) => G
): PipeReturn<[A, B, C, D, E, F, G]>;
export function pipe<A, B, C, D, E, F, G, H>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E, 
  ef: (e: E) => F, 
  fg: (f: F) => G, 
  gh: (g: G) => H
): PipeReturn<[A, B, C, D, E, F, G, H]>;
export function pipe<A, B, C, D, E, F, G, H, I>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E, 
  ef: (e: E) => F, 
  fg: (f: F) => G, 
  gh: (g: G) => H, 
  hi: (h: H) => I
): PipeReturn<[A, B, C, D, E, F, G, H, I]>;
export function pipe<A, B, C, D, E, F, G, H, I, J>(
  a: A, 
  ab: (a: A) => B, 
  bc: (b: B) => C, 
  cd: (c: C) => D, 
  de: (d: D) => E, 
  ef: (e: E) => F, 
  fg: (f: F) => G, 
  gh: (g: G) => H, 
  hi: (h: H) => I, 
  ij: (i: I) => J
): PipeReturn<[A, B, C, D, E, F, G, H, I, J]>;


export function pipe(...args: [any, ...Function[]]): any {
  const [initial, ...fns] = args;
  let result = initial;
  for (let i = 0; i < fns.length; i++) {
    result = fns[i].call(null, result);
    if (result instanceof quit.Quit) {
      return result.get();
    }
  }
  return result;
}

// Usage
// const result = pipe(
//   5,
//   x => x + 1,      // 6
//   x => x * 2,      // 12
//   x => x.toString() // "12"
// );

