import { URL } from 'url'
import Pool from './8f3af7a329b67dfcd920b2d8'
import Dispatcher from './6c253df35826d98b2741b9c6'
import TClientStats from './7c1cd35f9526de0df1aaa13e'
import TPoolStats from './0f2eda55bf6ff58578935db1'

export default Agent

declare class Agent extends Dispatcher {
  constructor (opts?: Agent.Options)
  /** `true` after `dispatcher.close()` has been called. */
  closed: boolean
  /** `true` after `dispatcher.destroyed()` has been called or `dispatcher.close()` has been called and the dispatcher shutdown has completed. */
  destroyed: boolean
  /** Dispatches a request. */
  dispatch (options: Agent.DispatchOptions, handler: Dispatcher.DispatchHandler): boolean
  /** Aggregate stats for a Agent by origin. */
  readonly stats: Record<string, TClientStats | TPoolStats>
}

declare namespace Agent {
  export interface Options extends Pool.Options {
    /** Default: `(origin, opts) => new Pool(origin, opts)`. */
    factory?(origin: string | URL, opts: Object): Dispatcher;

    interceptors?: { Agent?: readonly Dispatcher.DispatchInterceptor[] } & Pool.Options['interceptors']
    maxOrigins?: number
  }

  export interface DispatchOptions extends Dispatcher.DispatchOptions {
  }
}
