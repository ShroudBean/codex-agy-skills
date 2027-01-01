import type { ChatHiddenContextMessage } from "./ba9cceb6723219f805c7d091";
/** Local Skill identity is its canonical source file, never its display name. */
export interface LocalSkill {
    shipped?: boolean;
    /** The selected built-in ID stays independent of curated display names. */
    builtinSkillName?: string;
    sourcePath: string;
    sourceLabel: string;
    name: string;
    description: string;
    userInvocable: boolean;
}
export interface LocalSkillCatalog {
    skills: LocalSkill[];
    errors: {
        path: string;
        message: string;
    }[];
}
export type LocalSkillAttachment = Pick<LocalSkill, "name" | "sourcePath" | "builtinSkillName"> | {
    name?: string;
    builtinSkillName: string;
    sourcePath?: string;
};
export declare function skillAttachmentIdentity(skill: LocalSkillAttachment): string;
export declare function isSkillAttachment(value: unknown): value is LocalSkillAttachment;
/** A regular turn instruction, so selecting a Skill keeps project/attachment context. */
export declare function localSkillLoadInstruction(skill: Pick<LocalSkill, "name" | "sourcePath">): string;
/** Source execution context travels independently of the visible composer label. */
export declare function localSkillHiddenContext(skill: LocalSkillAttachment): ChatHiddenContextMessage;
export declare function buildBuiltinSkillContext(builtinSkillName: string): ChatHiddenContextMessage;
export declare function readLocalSkillAttachments(messages?: readonly ChatHiddenContextMessage[]): Pick<LocalSkill, "name" | "sourcePath">[];
export declare function readSkillAttachments(messages?: readonly ChatHiddenContextMessage[]): LocalSkillAttachment[];
