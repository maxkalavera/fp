export namespace either {
  export type Either<T, E extends Error> = either.Left<T, E> | either.Right<T, E>;

  export abstract class Generic {
    public isLeft () {
      return this instanceof Left;
    }

    public isRight () {
      return this instanceof Right;
    }

    public match () {}

  }

  export class Left<
    T, 
    E extends Error,
  > extends Generic {
    private error: E;
    constructor (error: E) {
      super();
      this.error = error;
    }

    public get() {
      return this.error;
    }

    public match<
      Input extends { 
        left?: ((error: E) => any),
        right?: ((value: T) => any), 
      }
    > (
      input: Input = {} as Input,
    ): (Input['left'] extends (...args: any) => any ? ReturnType<Input['left']> : E)
    | (Input['right'] extends (...args: any) => any ? ReturnType<Input['right']> : T)
    {
      return typeof input.left === 'function' 
        ? input.left(this.error)
        : this.error as any;
    }
  }

  export class Right<T, E extends Error> extends Generic {
    private value: T;
    constructor (value: T) {
      super();
      this.value = value;
    }

    public get() {
      return this.value;
    }

    public match<
      Input extends { 
        left?: ((error: E) => any),
        right?: ((value: T) => any), 
      }
    > (
      input: Input = {} as Input,
    ): (Input['left'] extends (...args: any) => any ? ReturnType<Input['left']> : E)
    | (Input['right'] extends (...args: any) => any ? ReturnType<Input['right']> : T)
    {
      return typeof input.right === 'function' 
        ? input.right(this.value)
        : this.value as any;
    }
  }
}

export const Left = <T extends Error>(error: T) => {
  return new either.Left(error);
}

export const Right = <T>(value: T) => {
  return new either.Right(value);
};
