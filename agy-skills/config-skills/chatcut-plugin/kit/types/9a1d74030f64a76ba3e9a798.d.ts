import { z } from "zod";
export { CONNECTOR_AUTHORIZATION_FAILED, CONNECTOR_REAUTHORIZATION_REQUIRED, CONNECTOR_TEMPORARILY_UNAVAILABLE, ConnectorReauthorizationError, connectorAccountName, connectorTarget, isConnectorReauthorization, isNonEmptyBoundedString, parseConnectorAccountTarget, TIKTOK_INBOX_UPLOAD_SCOPE, type ConnectorAccount, type ConnectorAccountTarget, type ConnectorAuthorizationFailure, type ConnectorAuthorizationFailureReason, type ConnectorConnectionStatus, type TikTokPublishMode, } from "./39c8b1fb79020fb86d477c96";
export declare const connectorAccountTarget: z.ZodObject<{
    accountId: z.ZodString;
    revision: z.ZodString;
}, z.core.$strict>;
