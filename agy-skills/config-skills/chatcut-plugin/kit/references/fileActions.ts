/** The original bytes to save or copy. read() is useful for Blob-backed content. */
export type FileActionSource = Readonly<{ name?: string; mediaType?: string }> &
  (
    | Readonly<{ path: string; url?: never; read?: never }>
    | Readonly<{
        url: string;
        path?: never;
        read?: (signal: AbortSignal) => Promise<Blob>;
      }>
    | Readonly<{
        read: (signal: AbortSignal) => Promise<Blob>;
        path?: never;
        url?: never;
      }>
  );
export type FileSaveResult =
  | Readonly<{ status: "cancelled" }>
  | Readonly<{ status: "requested" }>
  | Readonly<{ status: "saved"; path: string }>;
export interface FileActions {
  readonly canSaveAs: boolean;
  /** Pick local files without importing. Returns absolute paths or [] on cancel.
   * Single selection by default. Use extensions without dots, e.g. ["mov", "mp4"]. */
  open(options?: {
    multiple?: boolean;
    extensions?: readonly string[];
  }): Promise<string[]>;
  /** Pick one local directory. Returns its absolute path or null on cancel. */
  openDirectory(): Promise<string | null>;
  /** Save original bytes; a completed Desktop save returns its actual destination. */
  save(
    source: FileActionSource,
    mode: "download" | "saveAs",
  ): Promise<FileSaveResult>;
  /** Decode an image and copy pasteable PNG pixels. */
  copyImage(source: FileActionSource): Promise<void>;
}
