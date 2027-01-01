export type ToolResultImage = {
    data: string;
    mimeType: string;
};
export type ToolResultImageSource = {
    mimeType: string;
    src: string;
};
export interface ToolResultImageInspection {
    images: ToolResultImage[];
    omittedCount: number;
}
export declare const MAX_TOOL_RESULT_IMAGE_TOTAL_LENGTH: number;
/** Only image content delivered by a tool counts; paths, URLs and text are not evidence. */
export declare function getToolResultImageInspection(result: unknown): ToolResultImageInspection;
export declare function readToolResultImageInspection(value: unknown): ToolResultImageInspection;
export declare function toolResultImagesToSources(images: readonly ToolResultImage[]): ToolResultImageSource[];
export declare class ToolResultImageBudget {
    private retainedLength;
    retain(result: unknown): ToolResultImageInspection;
    /** The model retains the original result; the human-facing copy retains image bytes once. */
    project(content: Record<string, unknown>): Record<string, unknown>;
}
