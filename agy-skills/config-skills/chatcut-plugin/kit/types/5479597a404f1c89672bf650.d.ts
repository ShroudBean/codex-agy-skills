import type { ModelFileDefinition } from "./b0eb5193e397727be234d591";
import type { ScopedTaskCommand } from "./f223c3a6a13e216ceb9015f7";
import type { PlaybackModelReference, MemoryProjectSource } from "./7f4b42b3a4741c9d53102b4c";
import type { Microseconds, FluxError } from "./f7fb899fef59157bfa72fb3e";
import type { ProcessingRequest } from "./8cddc91542fdbf0a17296196";
import type { ProcessingReadRequest } from "./80df8f35cba096f94ea689e3";
import type { MediaProcessingEvent, ProcessingCapability, ProcessingRequestOptions } from "./59e183b5998478e592ba4402";
import type { CameraTrackingExecutionRequest } from "./cf60bc47c9cb9a5bfb8bcb67";
import type { ProcessingConsumptionOptions, ProcessingConfigurationInput, ProcessingRequirement } from "./86719c2172067a73f5663547";
import type { ProcessingResultQuery, ProcessingResultRetentionInput, ProcessingResultDiscardInput } from "./e0861ad707fadd51c1001513";
/** Shared C++ commands. Host adapters own only transport and file installation. */
export type ProcessingCommand = {
    command: "create";
} | {
    command: "cancel";
    id: string;
} | {
    command: "complete-models";
    error?: string;
    id: string;
} | {
    command: "run";
    id: string;
    options?: ProcessingRequestOptions;
    request: ProcessingRequest | CameraTrackingExecutionRequest;
} | {
    command: "prepare-once";
    consumption?: ProcessingConsumptionOptions;
    id: string;
    model: MemoryProjectSource;
    preview?: boolean;
} | {
    command: "sync-model";
    id?: string;
    model: MemoryProjectSource | PlaybackModelReference;
} | {
    command: "acquire-result";
    id: string;
    request: ProcessingReadRequest;
} | {
    command: "close" | "clear-project";
    id?: string;
} | {
    command: "cancel-consumer";
    consumerItemId: string;
} | {
    command: "retry-consumer";
    consumerItemId: string;
    processorType?: ProcessingCapability;
} | {
    command: "read-appearance";
    consumerItemId: string;
    preparationKey?: string;
    projectId: string;
    timestamp?: Microseconds;
} | {
    command: "resolve-requirements";
    consumption?: ProcessingConsumptionOptions;
    model: MemoryProjectSource;
} | {
    command: "media-definitions" | "color-grade-definitions" | "appearance-definitions";
} | {
    command: "resolve-configuration";
    input: ProcessingConfigurationInput;
} | {
    command: "read-result";
    query: ProcessingResultQuery;
} | {
    command: "retain-result";
    query: ProcessingResultRetentionInput;
} | {
    command: "discard-result";
    query: ProcessingResultDiscardInput;
};
export type ScopedProcessingCommand = ScopedTaskCommand<ProcessingCommand>;
export type ProcessingModelDownloadScope = Pick<ProcessingRequirement, "capabilityId" | "consumerItemId" | "processorType" | "timelineId"> & {
    /** Playback model being prepared. Persistent processing scopes can outlive a revision. */
    modelRevision?: number;
    projectId: string;
};
export type ProcessingModelDownload = {
    id: string;
    /** Null retires a batch when installation settles. Cache hits emit no progress. */
    progress: {
        downloadedBytes: number;
        totalBytes: number;
    } | null;
    scope: ProcessingModelDownloadScope;
};
export type ProcessingOperationEvent = MediaProcessingEvent | {
    files: ModelFileDefinition[];
    id: string;
    kind: "model-files-required";
    scope?: ProcessingModelDownloadScope;
} | {
    id: string;
    kind: "model-download-progress";
    progress: ProcessingModelDownload["progress"];
    scope?: ProcessingModelDownloadScope;
} | {
    kind: "task-submitted";
} | {
    kind: "work-required";
} | {
    kind: "scope-state";
    scope: ProcessingScopeSnapshot;
};
export type ProcessingScopeSnapshot = ProcessingRequirement & {
    cancelled: boolean;
    consumer: string;
    failure?: FluxError;
    inputs: Array<{
        done: boolean;
        event: {
            inferencePerformed?: boolean;
            kind?: string;
            modelDownloadId?: string;
            processedFrames?: number;
            sourceTimestamp?: Microseconds;
            taskId?: string;
            totalFrames?: number;
        } | null;
    }>;
    projectId: string;
    revision: number;
};
export interface ProcessingMeasurement {
    cachedFrames: number;
    capability: string;
    capabilityId: string;
    consumerItemId: string;
    elapsedMs: number;
    inference: {
        inferenceRuns: number;
        initializationMs: number;
        ortRunMs: number;
    };
    inferenceFrames: number;
    processedFrames: number;
    sourceEnd: Microseconds;
    sourceStart: Microseconds;
    status: number;
    timelineId: string;
    totalFrames: number;
}
export interface ProcessingPreparationResult {
    measurements: ProcessingMeasurement[];
    modelPreparationMs: number;
    requirements: ProcessingRequirement[];
}
