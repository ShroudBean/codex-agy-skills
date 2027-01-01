import type { Microseconds, ObjectMatteBox, ObjectMattePoint, ObjectMatteRefinement, ObjectMatteSelection } from "./5e8c189cd30e67a3ba0eb14d";
import type { MatteSampleResult } from "./e0861ad707fadd51c1001513";
export type ObjectMattePreviewRequest = {
    capabilityId?: string;
    consumerItemId: string;
    contentSha256: string;
    maskId?: string;
    mediaKind: "image" | "video" | "gif";
    /** Selects the object inside the box; promptPoints then refine it. */
    promptBox?: ObjectMatteBox;
    promptPoints?: readonly ObjectMattePoint[];
    promptX: number;
    promptY: number;
    /**
     * Refines the confirmed selection at a later source time instead of
     * selecting at `timestamp`, which stays the source's selectable frame.
     */
    refine?: {
        selection: ObjectMatteSelection;
        timestamp: Microseconds;
    };
    requestId?: string;
    /**
     * Selects a video on this source time instead of at `timestamp`, which
     * stays the source's selectable frame; tracking runs both ways from it.
     */
    selectAt?: Microseconds;
    sourcePath: string;
    timestamp: Microseconds;
};
export type ObjectMattePreviewResult = MatteSampleResult & {
    objectCount?: number;
    selectionId: string;
};
export type ObjectMattePreviewReference = {
    capabilityId?: string;
    consumerItemId: string;
    contentSha256: string;
    maskId?: string;
    promptBox?: ObjectMatteBox;
    promptPoints?: readonly ObjectMattePoint[];
    promptX: number;
    promptY: number;
    refinements?: readonly ObjectMatteRefinement[];
    selectionId: string;
    timestamp: Microseconds;
};
