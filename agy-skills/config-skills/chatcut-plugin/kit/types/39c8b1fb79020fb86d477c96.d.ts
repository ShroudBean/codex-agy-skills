export declare const TIKTOK_INBOX_UPLOAD_SCOPE = "video.upload";
export type TikTokPublishMode = "direct" | "inbox";
export type ConnectorAccountTarget = {
    accountId: string;
    revision: string;
};
export declare function isNonEmptyBoundedString(value: unknown, maxLength: number): value is string;
export declare function parseConnectorAccountTarget(value: unknown): ConnectorAccountTarget;
export type ConnectorAccount = ConnectorAccountTarget & {
    connected: boolean;
    username?: string;
    displayName?: string;
    avatarUrl?: string;
    analyticsAvailable?: boolean;
    uploadAvailable?: boolean;
    inboxUploadAvailable?: boolean;
    statisticsAvailable?: boolean;
    profileStatisticsAvailable?: boolean;
    mediaAvailable?: boolean;
    publishingAvailable?: boolean;
    insightsConfigured?: boolean;
    providerAccountId?: string;
};
/**
 * The error code every surface uses when an account's authorization expired,
 * was revoked or can no longer be refreshed: the user must reconnect it.
 */
export declare const CONNECTOR_REAUTHORIZATION_REQUIRED = "CONNECTOR_REAUTHORIZATION_REQUIRED";
/**
 * Signing an account in did not complete: the platform rejected the sign-in,
 * it expired or was already used, the user declined it, or the platform was
 * unavailable. `details.reason` says which; the account is not connected.
 */
export declare const CONNECTOR_AUTHORIZATION_FAILED = "CONNECTOR_AUTHORIZATION_FAILED";
export type ConnectorAuthorizationFailureReason = "account_mismatch" | "denied" | "expired" | "missing_permissions" | "multiple_channels" | "no_channel" | "no_page" | "rejected" | "state_mismatch" | "unavailable";
/** The platform could not be reached for a moment; retrying may succeed. */
export declare const CONNECTOR_TEMPORARILY_UNAVAILABLE = "CONNECTOR_TEMPORARILY_UNAVAILABLE";
/** An account that is still listed but must sign in again. */
export declare class ConnectorReauthorizationError extends Error {
    readonly target?: ConnectorAccountTarget | undefined;
    readonly code = "CONNECTOR_REAUTHORIZATION_REQUIRED";
    constructor(target?: ConnectorAccountTarget | undefined, message?: string);
}
/** Whether an error (also one restored across a process boundary) asks to reconnect. */
export declare function isConnectorReauthorization(error: unknown): boolean;
/** The latest sign-in that failed, by the authorizationId its start returned. */
export type ConnectorAuthorizationFailure = {
    authorizationId: string;
    reason: ConnectorAuthorizationFailureReason;
};
export type ConnectorConnectionStatus = {
    configured: boolean;
    connected: boolean;
    revision: string | null;
    primaryAccountId: string | null;
    primaryRevision: string | null;
    accounts: ConnectorAccount[];
    analyticsAvailable?: boolean;
    inboxUploadEnabled?: boolean;
    inboxUploadAvailable?: boolean;
    statisticsAvailable?: boolean;
    /** Lets a client that only polls status (the Web) stop waiting and say why. */
    authorizationFailure?: ConnectorAuthorizationFailure;
};
/** How a draft card names an account: @username, else its display name. */
export declare function connectorAccountName(status: Pick<ConnectorConnectionStatus, "accounts">, target: ConnectorAccountTarget): string | undefined;
export declare function connectorTarget(status: ConnectorConnectionStatus, target?: ConnectorAccountTarget): ConnectorAccountTarget;
