export { curry } from './curry';
export { Some, None, type maybe } from './maybe';
export { Left, Right, type either } from './either';
export { pipe } from './pipe';
export { Quit, quit } from './quit';
export { compose } from './compose';
export { tap } from './tap';
export { log } from './log';
export { Unit, type unit } from './unit';

import { curry } from './curry';
import { Some, None, type maybe } from './maybe';
import { Left, Right } from './either';
import { pipe } from './pipe';
import { Quit } from './quit';
import { compose } from './compose';
import { tap } from './tap';
import { log } from './log';
import { Unit } from './unit';

export default {
  curry,
  Some, None,
  Left, Right,
  pipe,
  Quit,
  compose,
  tap,
  log,
  Unit,
}