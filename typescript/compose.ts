import { isAsync } from './utils';
import { quit } from './quit';

export type ExcludeQuit<T> = Exclude<T, quit.Quit<any>>;

type FlattenPromise<T> =
  T extends Promise<any>
    ? Awaited<T>
    : T;

type Promesify<Items extends readonly any[]> =
  Items extends [infer First, ...infer Rest]
    ? First extends Promise<any>
      ? [First, ...Promesify<Rest>]
      : [Promise<First>, ...Promesify<Rest>]
    : []

// Check if at least one item in the list is a tuple
type SomePromise<T extends readonly any[]> = 
  T extends readonly [infer First, ...infer Rest]
    ? First extends Promise<any>
      ? true
      : SomePromise<Rest>
    : false;

export type GetQuitReturns<
  Returns extends readonly any[],
> = 
  Returns extends [infer First, ...infer Rest]
    ? First extends Promise<infer PromisedFirst>
      ? PromisedFirst extends quit.Quit<any>
        ? [quit.Flatten<PromisedFirst>, ...GetQuitReturns<Rest>]
        : GetQuitReturns<Rest>
    : First extends quit.Quit<any>
      ? [quit.Flatten<First>, ...GetQuitReturns<Rest>]
      : GetQuitReturns<Rest>
  : [];

type ComposeReturn<
  T extends readonly any[],
> =
  T extends [...infer Returns, infer Last]
    ? SomePromise<Returns> extends true 
      ? Promise<[Last, ...GetQuitReturns<Returns>][number]>
      : [Last, ...GetQuitReturns<Returns>][number]
    : [];

export function compose<A extends ReadonlyArray<unknown>, B>(
  ab: (...a: A) => B
): (...a: A) => ComposeReturn<[B]>;
export function compose<A extends ReadonlyArray<unknown>, B, C>(
  ab: (...a: A) => B, 
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C
): (...a: A) => ComposeReturn<[B, C]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D
): (...a: A) => ComposeReturn<[B, C, D]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E
): (...a: A) => ComposeReturn<[B, C, D, E]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E, F>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E,
  ef: (e: ExcludeQuit<FlattenPromise<E>>) => F
): (...a: A) => ComposeReturn<[B, C, D, E, F]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E, F, G>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E,
  ef: (e: ExcludeQuit<FlattenPromise<E>>) => F,
  fg: (f: ExcludeQuit<FlattenPromise<F>>) => G
): (...a: A) => ComposeReturn<[B, C, D, E, F, G]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E, F, G, H>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E,
  ef: (e: ExcludeQuit<FlattenPromise<E>>) => F,
  fg: (f: ExcludeQuit<FlattenPromise<F>>) => G,
  gh: (g: ExcludeQuit<FlattenPromise<G>>) => H
): (...a: A) => ComposeReturn<[B, C, D, E, F, G, H]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E, F, G, H, I>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E,
  ef: (e: ExcludeQuit<FlattenPromise<E>>) => F,
  fg: (f: ExcludeQuit<FlattenPromise<F>>) => G,
  gh: (g: ExcludeQuit<FlattenPromise<G>>) => H,
  hi: (h: ExcludeQuit<FlattenPromise<H>>) => I
): (...a: A) => ComposeReturn<[B, C, D, E, F, G, H, I]>;
export function compose<A extends ReadonlyArray<unknown>, B, C, D, E, F, G, H, I, J>(
  ab: (...a: A) => B,
  bc: (b: ExcludeQuit<FlattenPromise<B>>) => C,
  cd: (c: ExcludeQuit<FlattenPromise<C>>) => D,
  de: (d: ExcludeQuit<FlattenPromise<D>>) => E,
  ef: (e: ExcludeQuit<FlattenPromise<E>>) => F,
  fg: (f: ExcludeQuit<FlattenPromise<F>>) => G,
  gh: (g: ExcludeQuit<FlattenPromise<G>>) => H,
  hi: (h: ExcludeQuit<FlattenPromise<H>>) => I,
  ij: (i: ExcludeQuit<FlattenPromise<I>>) => J
): (...a: A) => ComposeReturn<[B, C, D, E, F, G, H, I, J]>;


export function compose<
  Functions extends readonly (
    | ((...args: any[]) => any)
    | ((...args: any[]) => Promise<any>)
  )[]> (...fns: Functions) {
  const hasAsync = fns.some(isAsync);
  if (hasAsync) {
    return async (...args: any[]) => {
      let result = await fns[0].apply(null, args); 
      for (let i = 1; i < fns.length; i++) {
        result = await fns[i].call(null, result);
        if (result instanceof quit.Quit) {
          return result.get();
        }
      }
      return result;
    };
  } else {
    return (...args: any[]) => {
      let result = fns[0].apply(null, args);
      for (let i = 1; i < fns.length; i++) {
        result = fns[i].call(null, result);
        if (result instanceof quit.Quit) {
          return result.get();
        }
      }
      return result;
    };
  }
}

// usage
// const composed = compose(
//   (x: number) => x + 1, // add1
//   async (x) => x * 2,   // double
//   (x) => x.toString()   // toString
// );
// const result = await composed(5); // "12" - ((5 + 1) * 2).toString()
