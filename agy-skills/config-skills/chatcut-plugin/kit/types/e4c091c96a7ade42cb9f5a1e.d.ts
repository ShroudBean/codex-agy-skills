import type { Microseconds } from "./f7fb899fef59157bfa72fb3e";
import type { CameraTrackingSelection } from "./cf60bc47c9cb9a5bfb8bcb67";
import type { ObjectTrackingSelection, PlanarTrackingSelection, ObjectMatteSelection } from "./59e183b5998478e592ba4402";
export interface ProcessingConfiguration {
    "beat-tracking"?: {};
    "beauty-analysis"?: {};
    "body-analysis"?: {};
    "camera-motion"?: {};
    "camera-tracking"?: {
        selection?: CameraTrackingSelection & {
            contentSha256: string;
        };
    };
    "depth-matte"?: {};
    "face-analysis"?: {};
    "face-tracking"?: {};
    "hair-segmentation"?: {};
    "hand-analysis"?: {};
    "object-matte"?: {
        selection?: ObjectMatteSelection & {
            assetId: string;
            contentSha256: string;
            id: string;
            itemId: string;
            sourceIn: Microseconds;
        };
    };
    "object-tracking"?: {
        selection?: ObjectTrackingSelection & {
            contentSha256: string;
        };
    };
    "person-segmentation"?: {};
    "planar-tracking"?: {
        selection?: PlanarTrackingSelection & {
            contentSha256: string;
        };
    };
    "portrait-matte"?: {};
    "pose-analysis"?: {};
    "surface-normal"?: {};
}
