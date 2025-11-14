
export namespace maybe {
  export type Maybe<T> = maybe.Some<T> | maybe.None<T>;

  export abstract class Generic {
    public isSome () {
      return this instanceof Some;
    }

    public isNone () {
      return this instanceof None;
    }

    public match <NoneReturn, SomeReturn>(
      none: () => NoneReturn,
      some: (value: any) => SomeReturn,
    ): NoneReturn | SomeReturn {
      throw('match method should be defined');
    }
  }

  export class Some<T> extends Generic {
    private value: T;
    constructor (value: T) {
      super();
      this.value = value;
    }

    public get () {
      return this.value;
    }

    public match <NoneReturn, SomeReturn>(
      none: () => NoneReturn,
      some: (value: T) => SomeReturn,
    ): NoneReturn | SomeReturn 
    {
      return some(this.value);
    }
  }

  export class None<T=any> extends Generic {
    public match <NoneReturn, SomeReturn>(
      none: () => NoneReturn,
      some: (value: T) => SomeReturn,
    ): NoneReturn | SomeReturn 
    {
      return none();
    }
  }
}

export const Some = <T>(value: T) => {
  return new maybe.Some(value);
};

export const None = () => {
  return new maybe.None();
}

