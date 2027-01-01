import type { ObservationRequest, AudioMediaRequest, PixelMediaRequest, BeatTrackingRequest, DepthGuideRequest, CameraMotionRequest, FaceIdentityRequest, FaceTrackingRequest, ObjectTrackingRequest, PlanarTrackingRequest, PortraitMatteRequest, DepthMatteRequest, ObjectMatteRequest } from "./5e8c189cd30e67a3ba0eb14d";
import type { CameraTrackingRangeRequest } from "./cf60bc47c9cb9a5bfb8bcb67";
export type ProcessingRequest = (CameraTrackingRangeRequest & {
    processorType: "camera-tracking";
    selection: CameraTrackingRangeRequest["selection"] & {
        contentSha256: string;
    };
}) | ObservationRequest | AudioMediaRequest | PixelMediaRequest | BeatTrackingRequest | DepthGuideRequest | CameraMotionRequest | FaceIdentityRequest | FaceTrackingRequest | PlanarTrackingRequest | ObjectTrackingRequest | PortraitMatteRequest | DepthMatteRequest | ObjectMatteRequest;
