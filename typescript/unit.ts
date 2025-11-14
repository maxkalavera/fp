

export const Unit = (() => {
  const unitKey = Symbol('Unit');

  class Unit {
    constructor(key: symbol) {
      if (key !== unitKey) {
        throw new Error("Unit is a Singleton and can't not be instanciated")
      }
    }
  }

  return Object.freeze(new Unit(unitKey));
})();


export namespace unit {
  export type Unit = typeof Unit;
}
