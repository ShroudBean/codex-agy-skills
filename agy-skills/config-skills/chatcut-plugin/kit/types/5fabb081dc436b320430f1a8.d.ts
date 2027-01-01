export declare const connectorProviders: readonly ["pinterest", "google-drive", "dropbox", "youtube", "tiktok", "x", "instagram", "facebook", "threads"];
export declare const releasedConnectorProviders: readonly string[];
export declare function isReleasedConnector(provider: string): boolean;
export declare const publicConnectorProviders: readonly string[];
export declare function isPublicConnector(provider?: string): boolean;
