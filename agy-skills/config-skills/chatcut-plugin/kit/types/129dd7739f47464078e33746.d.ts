import Dispatcher from './6c253df35826d98b2741b9c6'
import { setGlobalDispatcher, getGlobalDispatcher } from './f4ddbaa1aa796fc0c2f86c18'
import { setGlobalOrigin, getGlobalOrigin } from './d72afb29c507278b4d1e06d3'
import Pool from './8f3af7a329b67dfcd920b2d8'
import { RedirectHandler, DecoratorHandler } from './b10e33becc89b2c806f63e6a'

import BalancedPool from './f87339a0443a0f810d3edfcc'
import Client from './19a8cf1a024a2db53e8f3ed6'
import H2CClient from './d9428dcb98ea3a3f72239eeb'
import buildConnector from './a3d2d1e24940a408ba5e528f'
import errors from './bdb2d61faa002e3d5f9fcf35'
import Agent from './fe20c67374b102a3e5df5e5a'
import MockClient from './94d0646b510daed576c5337d'
import MockPool from './2c8552b05df55cdfce3c6d25'
import MockAgent from './8ff6605f318e3c5ae6c4901a'
import { SnapshotAgent } from './c5e1b4f1c25a506190b8030e'
import { MockCallHistory, MockCallHistoryLog } from './c0f0a3a216d8e3b67fe59b62'
import mockErrors from './855d256b4eda92d61b51dac2'
import ProxyAgent from './c51b37bbc7eec1f7a1332e54'
import EnvHttpProxyAgent from './6c61bf552adba8eae529df09'
import RetryHandler from './8563010aeb07426c23204251'
import RetryAgent from './da0e325dfbaf6bfc3c8a2b3f'
import { request, pipeline, stream, connect, upgrade } from './d25f14568961e329eafd0543'
import interceptors from './f2824bc312b013afdeffebaa'

export * from './9e020f2013b5e406a8796d4d'
export * from './bd5de6234194911bfbdf6059'
export * from './a92ed506e3e05f362d2d5071'
export * from './6170bb90a4b2a0e0a05b2d55'
export * from './31232a0bbec2493597ad839d'
export * from './7a07135009ad1a7f7c12856e'
export * from './ef89d20b96a4c2ba0992e67a'
export * from './eed9eafe513b16cc8e1da450'
export * from './d16c9a5b601a5a9320788251'
export { Interceptable } from './d4ddc0a93bae37bd7a8f6253'

declare function globalThisInstall (): void

export { Dispatcher, BalancedPool, Pool, Client, buildConnector, errors, Agent, request, stream, pipeline, connect, upgrade, setGlobalDispatcher, getGlobalDispatcher, setGlobalOrigin, getGlobalOrigin, interceptors, MockClient, MockPool, MockAgent, SnapshotAgent, MockCallHistory, MockCallHistoryLog, mockErrors, ProxyAgent, EnvHttpProxyAgent, RedirectHandler, DecoratorHandler, RetryHandler, RetryAgent, H2CClient, globalThisInstall as install }
export default Undici

declare namespace Undici {
  const Dispatcher: typeof import('./6c253df35826d98b2741b9c6').default
  const Pool: typeof import('./8f3af7a329b67dfcd920b2d8').default
  const RedirectHandler: typeof import ('./b10e33becc89b2c806f63e6a').RedirectHandler
  const DecoratorHandler: typeof import ('./b10e33becc89b2c806f63e6a').DecoratorHandler
  const RetryHandler: typeof import ('./8563010aeb07426c23204251').default
  const BalancedPool: typeof import('./f87339a0443a0f810d3edfcc').default
  const Client: typeof import('./19a8cf1a024a2db53e8f3ed6').default
  const H2CClient: typeof import('./d9428dcb98ea3a3f72239eeb').default
  const buildConnector: typeof import('./a3d2d1e24940a408ba5e528f').default
  const errors: typeof import('./bdb2d61faa002e3d5f9fcf35').default
  const Agent: typeof import('./fe20c67374b102a3e5df5e5a').default
  const setGlobalDispatcher: typeof import('./f4ddbaa1aa796fc0c2f86c18').setGlobalDispatcher
  const getGlobalDispatcher: typeof import('./f4ddbaa1aa796fc0c2f86c18').getGlobalDispatcher
  const request: typeof import('./d25f14568961e329eafd0543').request
  const stream: typeof import('./d25f14568961e329eafd0543').stream
  const pipeline: typeof import('./d25f14568961e329eafd0543').pipeline
  const connect: typeof import('./d25f14568961e329eafd0543').connect
  const upgrade: typeof import('./d25f14568961e329eafd0543').upgrade
  const MockClient: typeof import('./94d0646b510daed576c5337d').default
  const MockPool: typeof import('./2c8552b05df55cdfce3c6d25').default
  const MockAgent: typeof import('./8ff6605f318e3c5ae6c4901a').default
  const SnapshotAgent: typeof import('./c5e1b4f1c25a506190b8030e').SnapshotAgent
  const MockCallHistory: typeof import('./c0f0a3a216d8e3b67fe59b62').MockCallHistory
  const MockCallHistoryLog: typeof import('./c0f0a3a216d8e3b67fe59b62').MockCallHistoryLog
  const mockErrors: typeof import('./855d256b4eda92d61b51dac2').default
  const fetch: typeof import('./6170bb90a4b2a0e0a05b2d55').fetch
  const Headers: typeof import('./6170bb90a4b2a0e0a05b2d55').Headers
  const Response: typeof import('./6170bb90a4b2a0e0a05b2d55').Response
  const Request: typeof import('./6170bb90a4b2a0e0a05b2d55').Request
  const FormData: typeof import('./31232a0bbec2493597ad839d').FormData
  const caches: typeof import('./d16c9a5b601a5a9320788251').caches
  const interceptors: typeof import('./f2824bc312b013afdeffebaa').default
  const cacheStores: {
    MemoryCacheStore: typeof import('./e9533aba271bf00ec85eec27').default.MemoryCacheStore,
    SqliteCacheStore: typeof import('./e9533aba271bf00ec85eec27').default.SqliteCacheStore
  }
  const install: typeof globalThisInstall
}
