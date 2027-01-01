export interface ModelDefinition {
    bytes: number;
    /** Published artifact ID, used in download URLs and cache paths. */
    id: string;
    sha256: string;
    version: string;
}
export type ModelFileDefinition = ModelDefinition & {
    name: string;
};
