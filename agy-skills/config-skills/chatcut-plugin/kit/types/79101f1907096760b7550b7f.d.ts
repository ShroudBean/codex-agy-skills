import type { AudioEffectCodeInput, MotionGraphicCodeInput, PixelEffectCodeInput, ThumbnailRequest, AudioTransitionCodeInput, PixelTransitionCodeInput, AudioEffectRuntimeValidationResult, AudioTransitionRuntimeValidationResult, MotionGraphicRuntimeValidationResult, PixelEffectRuntimeValidationResult, PixelTransitionRuntimeValidationResult } from "./5e8c189cd30e67a3ba0eb14d";
import type { RenderProcessingCapability } from "./1c5f9fb567aa871b48d2e581";
export type PreparedAudioEffectCodeInput = AudioEffectCodeInput & {
    resolvedCapabilities: RenderProcessingCapability<"audio-effect">[];
};
export type PreparedMotionGraphicCodeInput = MotionGraphicCodeInput & {
    resolvedCapabilities: RenderProcessingCapability<"motion-graphic">[];
};
export type PreparedPixelEffectCodeInput = PixelEffectCodeInput & {
    resolvedCapabilities: RenderProcessingCapability<"pixel-effect">[] | undefined;
};
export type PreparedThumbnailRequest = ThumbnailRequest;
export interface RuntimeValidationServices {
    validateAudioEffectCode(input: PreparedAudioEffectCodeInput): Promise<AudioEffectRuntimeValidationResult>;
    validateAudioTransitionCode(input: AudioTransitionCodeInput): Promise<AudioTransitionRuntimeValidationResult>;
    validateMotionGraphicCode(input: PreparedMotionGraphicCodeInput): Promise<MotionGraphicRuntimeValidationResult>;
    validatePixelEffectCode(input: PreparedPixelEffectCodeInput): Promise<PixelEffectRuntimeValidationResult>;
    validatePixelTransitionCode(input: PixelTransitionCodeInput): Promise<PixelTransitionRuntimeValidationResult>;
}
