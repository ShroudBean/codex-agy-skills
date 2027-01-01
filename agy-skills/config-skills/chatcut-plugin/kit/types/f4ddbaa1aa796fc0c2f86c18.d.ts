import Dispatcher from './6c253df35826d98b2741b9c6'

declare function setGlobalDispatcher<DispatcherImplementation extends Dispatcher> (dispatcher: DispatcherImplementation): void
declare function getGlobalDispatcher (): Dispatcher

export {
  getGlobalDispatcher,
  setGlobalDispatcher
}
