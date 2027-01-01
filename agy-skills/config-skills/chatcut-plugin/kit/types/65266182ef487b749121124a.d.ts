export interface SkillSubmissionDisplay {
    text: string[];
    settings: Array<{
        key: string;
        label: string;
        value: string;
    }>;
    media: Array<{
        id: string;
        name?: string;
        label?: string;
        category: "audio" | "file" | "gif" | "image" | "motion-graphic" | "svg" | "video";
    }>;
}
/** The form's label is how the agent tells which media is which; other client fields on a media item stay out. */
export declare function readSkillMediaLabel(value: unknown): {
    label?: string;
};
/** Structured inputs repeat only what the message text does not already say, such as media IDs and routing fields. */
export declare function omitValuesShownInText(values: Record<string, unknown>, text: string): Record<string, unknown>;
export declare function formatSkillSubmissionText(values: Record<string, unknown>, options?: {
    skillName?: string;
}): string;
export declare function describeSkillSubmission(values: Record<string, unknown>, options?: {
    skillName?: string;
}): SkillSubmissionDisplay;
export declare function readSkillSubmissionDisplay(value: unknown): SkillSubmissionDisplay | undefined;
export declare function formatSkillSubmissionSettings(submission: SkillSubmissionDisplay, display?: {
    off: string;
    on: string;
    labels?: Readonly<Record<string, string>>;
}): string;
