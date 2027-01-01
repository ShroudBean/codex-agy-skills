import type { AssetPropertyModel } from "./3ed40d6a923706c0a29ff2b9";
export interface TemplateAsset {
    code: string;
    description: string;
    durationInSeconds: number;
    height: number;
    id: string;
    name: string;
    properties: AssetPropertyModel[] | null;
    width: number;
}
