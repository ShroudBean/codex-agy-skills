import * as core from "./eb1664c22b1778cf0c33ec02";
import { ZodISODate, ZodISODateTime, ZodISODuration, ZodISOTime } from "./0a6b2578e22aa81906e7bb0c";
export { ZodISODate, ZodISODateTime, ZodISODuration, ZodISOTime } from "./0a6b2578e22aa81906e7bb0c";
export declare function datetime(params?: string | core.$ZodISODateTimeParams): ZodISODateTime;
export declare function date(params?: string | core.$ZodISODateParams): ZodISODate;
export declare function time(params?: string | core.$ZodISOTimeParams): ZodISOTime;
export declare function duration(params?: string | core.$ZodISODurationParams): ZodISODuration;
