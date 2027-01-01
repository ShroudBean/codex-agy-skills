import type { AssetPropertyModel } from "./ce5a8054789e11037f34d275";
import type { ItemMediaCapability } from "./1c5f9fb567aa871b48d2e581";
import type { Microseconds, ProcessingSourceBinding, ProcessingCapability, FluxError, MediaIdentity, ProcessingConsumer, ProcessingPipeline, JsonValue } from "./5e8c189cd30e67a3ba0eb14d";
export type ProcessingMediaMapping = {
    end: Microseconds;
    itemId: string;
    mediaEnd: Microseconds;
    mediaStart: Microseconds;
    start: Microseconds;
};
/** Processing output domains, independent of the source media kind. */
export type ProcessingConsumptionOptions = {
    audio: boolean;
    pixel: boolean;
};
export type ProcessingRequirementMapping = ProcessingMediaMapping & MediaIdentity & {
    endTimestamp: Microseconds;
    identity: JsonValue[];
    mediaKind: "audio" | "video" | "image" | "gif";
    reversed: boolean;
    startTimestamp: Microseconds;
};
export type ProcessingRequirement = {
    binding?: ProcessingSourceBinding;
    capabilityId: string;
    configuration?: ProcessingConfigurationResult;
    consumerItemId: string;
    consumerKind: "item" | "capability";
    consumerType: ProcessingConsumer | "item";
    duration: Microseconds;
    itemId?: string;
    mappings: ProcessingRequirementMapping[];
    processorType: ProcessingCapability;
    retainInput: boolean;
    start: Microseconds;
    timelineId: string;
} & ({
    error?: never;
    state: "ready";
} | {
    error?: never;
    state: "waiting-for-input";
} | {
    error: FluxError;
    state: "error";
});
export type ProcessingConfigurationInput = {
    pipeline: Exclude<ProcessingPipeline, "frame-index">;
    processing: MediaProcessingConfiguration;
};
export type ProcessingConfigurationResult = {
    configuration: string;
    processorType: string;
    resultKey: string;
};
/** Native descriptions for fixed Item media controls, in execution order. */
export interface MediaProcessingDefinition {
    readonly id: ItemMediaCapability;
    readonly name: string;
    readonly pipeline: Exclude<ProcessingPipeline, "frame-index">;
    readonly properties: readonly AssetPropertyModel[];
}
export declare const INSTRUMENT_SEPARATION_SOURCES: {
    readonly drums: number;
    readonly bass: number;
    readonly other: number;
    readonly vocals: number;
    readonly guitar: number;
    readonly piano: number;
    readonly violin: number;
    readonly viola: number;
    readonly cello: number;
    readonly doubleBass: number;
};
export type MediaProcessingConfiguration = Record<string, {
    enabled: boolean;
    propertyOverrides?: Record<string, JsonValue>;
}>;
