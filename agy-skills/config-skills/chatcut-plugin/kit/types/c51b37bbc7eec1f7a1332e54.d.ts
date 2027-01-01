import Agent from './fe20c67374b102a3e5df5e5a'
import buildConnector from './a3d2d1e24940a408ba5e528f'
import Dispatcher from './6c253df35826d98b2741b9c6'
import { IncomingHttpHeaders } from './0b8f038d11ea3de5eab32b23'

export default ProxyAgent

declare class ProxyAgent extends Dispatcher {
  constructor (options: ProxyAgent.Options | string)

  dispatch (options: Agent.DispatchOptions, handler: Dispatcher.DispatchHandler): boolean
  close (): Promise<void>
}

declare namespace ProxyAgent {
  export interface Options extends Agent.Options {
    uri: string;
    /**
     * @deprecated use opts.token
     */
    auth?: string;
    token?: string;
    headers?: IncomingHttpHeaders;
    requestTls?: buildConnector.BuildOptions;
    proxyTls?: buildConnector.BuildOptions;
    clientFactory?(origin: URL, opts: object): Dispatcher;
    proxyTunnel?: boolean;
  }
}
