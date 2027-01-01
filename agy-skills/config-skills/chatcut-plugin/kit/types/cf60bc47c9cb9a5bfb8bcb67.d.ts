import type { MediaIdentity } from "./7f4b42b3a4741c9d53102b4c";
import type { Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { ProcessingInterval, ObjectTrackingRect } from "./59e183b5998478e592ba4402";
export type CameraTrackingPart = "head" | "body" | "leftHand" | "rightHand";
/** Person indexes refer to the candidates on this exact oriented source frame. */
export type CameraTrackingTarget = {
    timestamp: Microseconds;
} & ({
    part: CameraTrackingPart;
    personId: number;
} | {
    part: "custom";
    rect: ObjectTrackingRect;
});
/** Explicit corrections are ordered on the source clock, on either side of the seed. */
export type CameraTrackingSelection = CameraTrackingTarget & {
    refinements?: CameraTrackingTarget[];
};
export interface CameraTrackingPerson {
    bounds: ObjectTrackingRect;
    id: number;
    parts: Partial<Record<CameraTrackingPart, ObjectTrackingRect>>;
}
export interface CameraTrackingTargets {
    height: number;
    people: CameraTrackingPerson[];
    sourceTimestamp: Microseconds;
    width: number;
}
export interface CameraTrackingSample {
    rect: ObjectTrackingRect | null;
    /** Clockwise roll in the oriented source raster. */
    rotationDegrees?: number;
    sourceTimestamp: Microseconds;
    /** Tracked person's normalized skeleton height for constant-size wrist boxes. */
    subjectExtent?: number;
}
/** Source-time coverage of the bidirectional scan, end exclusive. */
export interface CameraTrackingResult {
    endTimestamp: Microseconds;
    height: number;
    lost: boolean;
    samples: CameraTrackingSample[];
    startTimestamp: Microseconds;
    width: number;
}
export type CameraTrackingDetectionRequest = {
    source: MediaIdentity;
    timestamp: Microseconds;
};
export type CameraTrackingRangeRequest = {
    ranges: ProcessingInterval[];
    selection: CameraTrackingSelection;
    source: MediaIdentity;
};
export type CameraTrackingExecutionRequest = {
    outputPath: string;
    processorType: "camera-tracking";
} & ({
    ranges: ProcessingInterval[];
    source: MediaIdentity;
} | CameraTrackingRangeRequest);
