import Pool from './8f3af7a329b67dfcd920b2d8'
import Dispatcher from './6c253df35826d98b2741b9c6'
import { URL } from 'url'

export default BalancedPool

type BalancedPoolConnectOptions = Omit<Dispatcher.ConnectOptions, 'origin'>

declare class BalancedPool extends Dispatcher {
  constructor (url: string | string[] | URL | URL[], options?: Pool.Options)

  addUpstream (upstream: string | URL): BalancedPool
  removeUpstream (upstream: string | URL): BalancedPool
  upstreams: Array<string>

  /** `true` after `pool.close()` has been called. */
  closed: boolean
  /** `true` after `pool.destroyed()` has been called or `pool.close()` has been called and the pool shutdown has completed. */
  destroyed: boolean

  // Override dispatcher APIs.
  override connect (
    options: BalancedPoolConnectOptions
  ): Promise<Dispatcher.ConnectData>
  override connect (
    options: BalancedPoolConnectOptions,
    callback: (err: Error | null, data: Dispatcher.ConnectData) => void
  ): void
}
