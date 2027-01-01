import type { ItemMediaCapability } from "./1c5f9fb567aa871b48d2e581";
import type { MediaIdentity } from "./7f4b42b3a4741c9d53102b4c";
import type { Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { ObservationRequest, AudioMediaRequest, PixelMediaRequest, BeatTrackingRequest, DepthGuideRequest, CameraMotionRequest, FaceIdentityRequest, FaceTrackingRequest, ObjectTrackingRequest, PlanarTrackingRequest, ProcessingInterval, ObjectMatteSelection } from "./59e183b5998478e592ba4402";
import type { BeatTrackingResult, CameraMotionContextResult, FaceAnalysisContextResult, FaceIdentityObservation, FaceTrackingContextResult, HandAnalysisContextResult, ObjectTrackingContextResult, PlanarTrackingContextResult, PoseAnalysisContextResult } from "./e0861ad707fadd51c1001513";
export type ProcessingImageCapability = "surface-normal" | "portrait-matte" | "depth-matte" | "object-matte";
/** One raw source-aligned result sample, never a frame sequence. */
export type ProcessingImageReadRequest = {
    source: MediaIdentity;
    timestamp: Microseconds;
} & ({
    processorType: "surface-normal" | "portrait-matte" | "depth-matte";
} | {
    processorType: "object-matte";
    selection: ObjectMatteSelection;
});
export interface ProcessingImageFile {
    contentSha256: string;
    height: number;
    kind: "image";
    mimeType: "image/png";
    path: string;
    pixelFormat: "gray8" | "rgb8" | "rgb16unorm";
    width: number;
}
export interface ProcessingReadSample<Value> {
    duration?: Microseconds;
    sourceTimestamp: Microseconds;
    value: Value;
}
interface ProcessingSampleValues {
    "camera-motion": CameraMotionContextResult;
    "face-analysis": FaceAnalysisContextResult;
    "face-identity": {
        faces: readonly FaceIdentityObservation[];
    };
    "face-tracking": FaceTrackingContextResult;
    "hand-analysis": HandAnalysisContextResult;
    "object-tracking": ObjectTrackingContextResult;
    "planar-tracking": PlanarTrackingContextResult;
    "pose-analysis": PoseAnalysisContextResult;
}
/** Completed media files can be used by ordinary readers and external tools. */
export type ProcessingMediaFile = {
    contentSha256: string;
    duration: Microseconds;
    path: string;
    sourceRanges: ProcessingInterval[];
} & ({
    frameRate: number;
    height: number;
    kind: "video";
    mimeType: "video/mp4" | "video/quicktime";
    width: number;
} | {
    channels: number;
    kind: "audio";
    mimeType: "audio/wav";
    sampleRate: number;
});
/** Whole-source analysis; gain is applied during playback and export. */
export type NormalizeLoudnessResult = {
    channels: number;
    gain: number;
    /** Absent when no blocks pass the integrated-loudness gate. */
    loudnessLufs?: number;
    /** Measured input sample peak, before applying gain. */
    peak: number;
    processorType: "normalize-loudness";
    sampleCount: number;
    sampleRate: number;
};
export type ProcessingReadResultMap = {
    [Capability in keyof ProcessingSampleValues]: {
        processorType: Capability;
        samples: ProcessingReadSample<ProcessingSampleValues[Capability]>[];
    };
} & {
    [Capability in Exclude<ItemMediaCapability, "normalize-loudness">]: {
        media: ProcessingMediaFile;
        processorType: Capability;
    };
} & {
    [Capability in ProcessingImageCapability]: {
        image: ProcessingImageFile;
        processorType: Capability;
        sourceTimestamp: Microseconds;
    };
} & {
    "beat-tracking": BeatTrackingResult & {
        processorType: "beat-tracking";
    };
    "depth-guide": {
        media: ProcessingMediaFile;
        processorType: "depth-guide";
    };
    "normalize-loudness": NormalizeLoudnessResult;
};
export type ProcessingReadCapability = keyof ProcessingReadResultMap;
export type ProcessingReadResult<Capability extends ProcessingReadCapability = ProcessingReadCapability> = ProcessingReadResultMap[Capability];
export type ProcessingReadRequest = Extract<ObservationRequest, {
    processorType: keyof ProcessingSampleValues;
}> | ProcessingImageReadRequest | AudioMediaRequest | PixelMediaRequest | BeatTrackingRequest | DepthGuideRequest | CameraMotionRequest | FaceIdentityRequest | FaceTrackingRequest | ObjectTrackingRequest | PlanarTrackingRequest;
export {};
