import Dispatcher from './6c253df35826d98b2741b9c6'
import RetryHandler from './8563010aeb07426c23204251'

export default RetryAgent

declare class RetryAgent extends Dispatcher {
  constructor (dispatcher: Dispatcher, options?: RetryHandler.RetryOptions)
}
