import { isPromise, isAsyncFunction } from 'util/types';

export const isAsync = 
  (object: unknown) => isPromise(object) || isAsyncFunction(object);