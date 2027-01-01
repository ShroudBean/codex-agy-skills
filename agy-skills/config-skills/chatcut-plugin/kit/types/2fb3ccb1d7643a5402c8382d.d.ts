import { z } from "zod";
export type ConnectorStorageToolName = "dropbox_import_file" | "dropbox_list_files" | "google_drive_import_file" | "google_drive_list_files";
export declare function normalizeConnectorStorageToolArgs(toolName: string, raw: unknown): unknown;
export declare function normalizeConnectorStorageOperationArgs(provider: string, operation: string, raw: unknown): unknown;
export declare function isConnectorStorageToolName(toolName: string): toolName is ConnectorStorageToolName;
/**
 * Wraps a cloud-storage connector tool's strict ZodObject so common LLM
 * parameter aliases (folderId, pageSize, url/id, fileRevision, stringified
 * booleans, null optionals) pass validation and normalize cleanly while
 * keeping the published JSON Schema unchanged and rejecting unrecognized
 * security-sensitive keys (projectId, accountId, localPath, etc.).
 */
export declare function withConnectorStorageInputCompat<Shape extends z.ZodRawShape>(toolName: string, schema: z.ZodObject<Shape>, options?: {
    folderSchema?: z.ZodType;
}): z.ZodObject<any>;
