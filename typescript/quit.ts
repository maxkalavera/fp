
export namespace quit {
  export type Flatten<
    T
  > = T extends quit.Quit<infer U> ? U : T;

  export class Quit<
    T
  > {
    private value: T;
    constructor (value?: T) {
      this.value = value as T;
    }

    public get() {
      return this.value;
    }
  }
}

export const Quit = <
  T=undefined
> (value?: T) => {
  return new quit.Quit(value);
}
