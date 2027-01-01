import type { TranscriptionStatus } from "./7f4b42b3a4741c9d53102b4c";
import { z } from "./f1c0b9a9a4be52a509cb83f2";
import type { AssetPropertyModel, AudioEffectAssetPropertyModel } from "./ce5a8054789e11037f34d275";
export declare const rasterValueSchema: z.ZodObject<{
    format: z.ZodLiteral<"rg8-kb-rle">;
    width: z.ZodNumber;
    height: z.ZodNumber;
    revision: z.ZodString;
    data: z.ZodString;
}, z.core.$strict>;
export declare const pathPointSchema: z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strip>;
export declare function pathPropertyPointsSchema(property: {
    closed: boolean;
}): z.ZodArray<z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
    in: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
    out: z.ZodOptional<z.ZodTuple<[z.ZodNumber, z.ZodNumber], null>>;
}, z.core.$strip>>;
export declare const assetPropertySchema: z.ZodType<AssetPropertyModel>;
export declare const assetPropertiesSchema: z.ZodArray<z.ZodType<AssetPropertyModel, unknown, z.core.$ZodTypeInternals<AssetPropertyModel, unknown>>>;
export declare const audioEffectAssetPropertiesSchema: z.ZodType<AudioEffectAssetPropertyModel[]>;
/** Validate the authored curve against its declared boundary semantics. */
export declare function curvePropertyPointsSchema(property: {
    periodic?: boolean;
}): z.ZodArray<z.ZodObject<{
    x: z.ZodNumber;
    y: z.ZodNumber;
}, z.core.$strip>>;
/** Validate authored instances without using array positions as property addresses. */
export declare function listPropertyValuesSchema(property: Extract<AssetPropertyModel, {
    type: "list";
}>): z.ZodArray<z.ZodObject<{
    id: z.ZodString;
    kind: z.ZodString;
    properties: z.ZodRecord<z.ZodString, z.ZodJSONSchema>;
}, z.core.$strict>>;
export * from "./f607905837a078d9c4a10542";
export declare const audioAssetSchema: z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        timecode: z.ZodOptional<z.ZodObject<{
            startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
            frameRate: z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>;
            dropFrame: z.ZodBoolean;
        }, z.core.$strip>>;
        containerFormat: z.ZodNullable<z.ZodString>;
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        audioStreams: z.ZodArray<z.ZodObject<{
            codecProfile: z.ZodNullable<z.ZodNumber>;
            bitsPerSample: z.ZodNullable<z.ZodNumber>;
            sampleFormat: z.ZodNullable<z.ZodEnum<{
                float: "float";
                "signed-integer": "signed-integer";
                "unsigned-integer": "unsigned-integer";
            }>>;
            language: z.ZodNullable<z.ZodString>;
            disposition: z.ZodArray<z.ZodEnum<{
                default: "default";
                descriptions: "descriptions";
                original: "original";
                dub: "dub";
                comment: "comment";
                lyrics: "lyrics";
                karaoke: "karaoke";
                forced: "forced";
                "hearing-impaired": "hearing-impaired";
                "visual-impaired": "visual-impaired";
                "clean-effects": "clean-effects";
                dependent: "dependent";
                "non-diegetic": "non-diegetic";
            }>>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            channels: z.ZodNullable<z.ZodNumber>;
            channelLayout: z.ZodNullable<z.ZodEnum<{
                MONO: "MONO";
                STEREO: "STEREO";
                2.1: "2.1";
                SURROUND: "SURROUND";
                "4.0": "4.0";
                QUAD_SIDE: "QUAD_SIDE";
                QUAD: "QUAD";
                "5.0": "5.0";
                5.1: "5.1";
                "5.0_BACK": "5.0_BACK";
                "5.1_BACK": "5.1_BACK";
                "7.0": "7.0";
                7.1: "7.1";
                "7.1_WIDE": "7.1_WIDE";
                STEREO_DOWNMIX: "STEREO_DOWNMIX";
                "2POINT1": "2POINT1";
                3.1: "3.1";
                4.1: "4.1";
                "6.0": "6.0";
                "6.0_FRONT": "6.0_FRONT";
                HEXAGONAL: "HEXAGONAL";
                6.1: "6.1";
                "6.1_BACK": "6.1_BACK";
                "6.1_FRONT": "6.1_FRONT";
                "7.0_FRONT": "7.0_FRONT";
                "7.1_WIDE_BACK": "7.1_WIDE_BACK";
                OCTAGONAL: "OCTAGONAL";
                DISCRETE: "DISCRETE";
                STEREO_AND_KEYBOARD_MIC: "STEREO_AND_KEYBOARD_MIC";
                "4.1_QUAD_SIDE": "4.1_QUAD_SIDE";
                BITSTREAM: "BITSTREAM";
                "5.1.4 DOWNMIX": "5.1.4 DOWNMIX";
                1.1: "1.1";
                "3.1_BACK": "3.1_BACK";
                "5.1.4": "5.1.4";
                "7.1.4": "7.1.4";
            }>>;
            sampleRate: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        primaryAudioStreamIndex: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"audio">;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>;
export declare const gifAssetSchema: z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        frameEndTimestamps: z.ZodOptional<z.ZodArray<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>>;
        loopCount: z.ZodNullable<z.ZodNumber>;
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"gif">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>;
export declare const imageAssetSchema: z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"image">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>;
export declare const storedMotionGraphicAssetSchema: z.ZodObject<{
    analysis: z.ZodOptional<z.ZodObject<{
        version: z.ZodLiteral<1>;
        status: z.ZodOptional<z.ZodEnum<{
            error: "error";
            ready: "ready";
        }>>;
        error: z.ZodOptional<z.ZodString>;
        providerDecisions: z.ZodOptional<z.ZodArray<z.ZodObject<{
            protocol: z.ZodString;
            provider: z.ZodLiteral<"artifact">;
            reason: z.ZodString;
            executionCandidate: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>>;
        prepared: z.ZodOptional<z.ZodLazy<z.ZodArray<z.ZodObject<{
            consumerId: z.ZodString;
            inputTracks: z.ZodOptional<z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                hidden: z.ZodBoolean;
                items: z.ZodArray<z.ZodString>;
            }, z.core.$strict>>>;
            frameRate: z.ZodNumber;
            consumerStartFrame: z.ZodNumber;
            consumerDurationFrames: z.ZodNumber;
            consumerPlaybackRate: z.ZodNumber;
            space: z.ZodObject<{
                designWidth: z.ZodNumber;
                designHeight: z.ZodNumber;
                left: z.ZodNumber;
                top: z.ZodNumber;
                width: z.ZodNumber;
                height: z.ZodNumber;
                rotation: z.ZodNumber;
            }, z.core.$strict>;
            bindings: z.ZodArray<z.ZodObject<{
                protocol: z.ZodString;
                sourceItemId: z.ZodString;
                sourceAssetId: z.ZodString;
                sourceKey: z.ZodString;
                fromFrame: z.ZodOptional<z.ZodNumber>;
                toFrame: z.ZodOptional<z.ZodNumber>;
                sourceStartFrame: z.ZodNumber;
                sourceDurationFrames: z.ZodNumber;
                sourceInSeconds: z.ZodNumber;
                sourcePath: z.ZodOptional<z.ZodString>;
                sourceContentSha256: z.ZodOptional<z.ZodString>;
                playbackRate: z.ZodNumber;
                image: z.ZodOptional<z.ZodBoolean>;
                item: z.ZodObject<{
                    left: z.ZodNumber;
                    top: z.ZodNumber;
                    width: z.ZodNumber;
                    height: z.ZodNumber;
                    rotation: z.ZodNumber;
                    cropLeft: z.ZodNumber;
                    cropRight: z.ZodNumber;
                    cropTop: z.ZodNumber;
                    cropBottom: z.ZodNumber;
                }, z.core.$strict>;
                configuration: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
                artifactIds: z.ZodArray<z.ZodString>;
            }, z.core.$strict>>;
        }, z.core.$strict>>>>;
        originalCode: z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
        }, z.core.$strict>;
        override: z.ZodOptional<z.ZodObject<{
            path: z.ZodString;
            sha256: z.ZodString;
            adapter: z.ZodString;
            version: z.ZodNumber;
        }, z.core.$strict>>;
        declarations: z.ZodArray<z.ZodObject<{
            protocol: z.ZodString;
            configuration: z.ZodOptional<z.ZodRecord<z.ZodString, z.ZodJSONSchema>>;
            inputTrackId: z.ZodOptional<z.ZodString>;
        }, z.core.$strict>>;
        resources: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            kind: z.ZodLiteral<"web-analysis">;
            path: z.ZodString;
            sha256: z.ZodString;
            bytes: z.ZodNumber;
        }, z.core.$strict>>;
        bindings: z.ZodOptional<z.ZodArray<z.ZodObject<{
            consumerId: z.ZodString;
            sourceItemId: z.ZodString;
            sourceAssetId: z.ZodString;
            protocol: z.ZodString;
            sourceKey: z.ZodString;
        }, z.core.$strict>>>;
    }, z.core.$strict>>;
    description: z.ZodString;
    duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
    fileName: z.ZodString;
    height: z.ZodNumber;
    id: z.ZodString;
    type: z.ZodLiteral<"motion-graphic">;
    capabilities: z.ZodOptional<z.ZodArray<z.ZodType<{
        id: string;
        type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
        condition?: string | undefined;
    }, unknown, z.core.$ZodTypeInternals<{
        id: string;
        type: import("./1c5f9fb567aa871b48d2e581").ProcessingCapabilityFor<"motion-graphic">;
        condition?: string | undefined;
    }, unknown>>>>;
    name: z.ZodString;
    path: z.ZodString;
    properties: z.ZodNullable<z.ZodArray<z.ZodType<AssetPropertyModel, unknown, z.core.$ZodTypeInternals<AssetPropertyModel, unknown>>>>;
    runtime: z.ZodEnum<{
        html: "html";
        remotion: "remotion";
    }>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    width: z.ZodNumber;
}, z.core.$strip>;
export declare const svgAssetSchema: z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"svg">;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>;
export declare const videoAssetSchema: z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        videoStreams: z.ZodArray<z.ZodObject<{
            acquisitionColorSpace: z.ZodOptional<z.ZodObject<{
                primaries: z.ZodNullable<z.ZodString>;
                transfer: z.ZodNullable<z.ZodString>;
                matrix: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            masteringDisplay: z.ZodOptional<z.ZodObject<{
                chromaticities: z.ZodOptional<z.ZodObject<{
                    red: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    green: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    blue: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    whitePoint: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
                minimumLuminance: z.ZodOptional<z.ZodNumber>;
                peakLuminance: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            contentLightLevel: z.ZodOptional<z.ZodObject<{
                maxCLL: z.ZodNumber;
                maxFALL: z.ZodNumber;
            }, z.core.$strip>>;
            dynamicHdrFormats: z.ZodArray<z.ZodEnum<{
                "hdr10-plus": "hdr10-plus";
                "dolby-vision": "dolby-vision";
            }>>;
            timecode: z.ZodOptional<z.ZodObject<{
                startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
                frameRate: z.ZodObject<{
                    numerator: z.ZodNumber;
                    denominator: z.ZodNumber;
                }, z.core.$strip>;
                dropFrame: z.ZodBoolean;
            }, z.core.$strip>>;
            bitDepth: z.ZodNullable<z.ZodNumber>;
            chromaSubsampling: z.ZodNullable<z.ZodEnum<{
                "4:0:0": "4:0:0";
                "4:1:1": "4:1:1";
                "4:2:0": "4:2:0";
                "4:2:2": "4:2:2";
                "4:4:4": "4:4:4";
            }>>;
            chromaLocation: z.ZodNullable<z.ZodEnum<{
                center: "center";
                left: "left";
                top: "top";
                bottom: "bottom";
                "bottom-left": "bottom-left";
                "top-left": "top-left";
            }>>;
            alphaMode: z.ZodNullable<z.ZodEnum<{
                straight: "straight";
                premultiplied: "premultiplied";
            }>>;
            colorSpace: z.ZodObject<{
                primaries: z.ZodNullable<z.ZodEnum<{
                    bt470bg: "bt470bg";
                    bt709: "bt709";
                    smpte170m: "smpte170m";
                    bt470m: "bt470m";
                    smpte240m: "smpte240m";
                    film: "film";
                    bt2020: "bt2020";
                    smpte428: "smpte428";
                    smpte431: "smpte431";
                    smpte432: "smpte432";
                    ebu3213: "ebu3213";
                }>>;
                transfer: z.ZodNullable<z.ZodEnum<{
                    linear: "linear";
                    bt709: "bt709";
                    smpte170m: "smpte170m";
                    "iec61966-2-1": "iec61966-2-1";
                    smpte240m: "smpte240m";
                    smpte428: "smpte428";
                    gamma22: "gamma22";
                    gamma28: "gamma28";
                    log: "log";
                    "log-sqrt": "log-sqrt";
                    "iec61966-2-4": "iec61966-2-4";
                    "bt1361-ecg": "bt1361-ecg";
                    "bt2020-10": "bt2020-10";
                    "bt2020-12": "bt2020-12";
                    smpte2084: "smpte2084";
                    "arib-std-b67": "arib-std-b67";
                }>>;
                matrix: z.ZodNullable<z.ZodEnum<{
                    bt470bg: "bt470bg";
                    bt709: "bt709";
                    rgb: "rgb";
                    smpte170m: "smpte170m";
                    smpte240m: "smpte240m";
                    fcc: "fcc";
                    ycgco: "ycgco";
                    "bt2020-ncl": "bt2020-ncl";
                    "bt2020-cl": "bt2020-cl";
                    ydzdx: "ydzdx";
                    "chroma-derived-ncl": "chroma-derived-ncl";
                    "chroma-derived-cl": "chroma-derived-cl";
                    ictcp: "ictcp";
                    "ipt-c2": "ipt-c2";
                    "ycgco-re": "ycgco-re";
                    "ycgco-ro": "ycgco-ro";
                }>>;
                range: z.ZodNullable<z.ZodEnum<{
                    full: "full";
                    limited: "limited";
                }>>;
            }, z.core.$strip>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            width: z.ZodNumber;
            height: z.ZodNumber;
            rotation: z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<90>, z.ZodLiteral<180>, z.ZodLiteral<270>]>;
            sampleAspectRatio: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            frameRate: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            averageFrameRate: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            hasAlpha: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strip>>;
        primaryVideoStreamIndex: z.ZodNullable<z.ZodNumber>;
        containerFormat: z.ZodNullable<z.ZodString>;
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        audioStreams: z.ZodArray<z.ZodObject<{
            codecProfile: z.ZodNullable<z.ZodNumber>;
            bitsPerSample: z.ZodNullable<z.ZodNumber>;
            sampleFormat: z.ZodNullable<z.ZodEnum<{
                float: "float";
                "signed-integer": "signed-integer";
                "unsigned-integer": "unsigned-integer";
            }>>;
            language: z.ZodNullable<z.ZodString>;
            disposition: z.ZodArray<z.ZodEnum<{
                default: "default";
                descriptions: "descriptions";
                original: "original";
                dub: "dub";
                comment: "comment";
                lyrics: "lyrics";
                karaoke: "karaoke";
                forced: "forced";
                "hearing-impaired": "hearing-impaired";
                "visual-impaired": "visual-impaired";
                "clean-effects": "clean-effects";
                dependent: "dependent";
                "non-diegetic": "non-diegetic";
            }>>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            channels: z.ZodNullable<z.ZodNumber>;
            channelLayout: z.ZodNullable<z.ZodEnum<{
                MONO: "MONO";
                STEREO: "STEREO";
                2.1: "2.1";
                SURROUND: "SURROUND";
                "4.0": "4.0";
                QUAD_SIDE: "QUAD_SIDE";
                QUAD: "QUAD";
                "5.0": "5.0";
                5.1: "5.1";
                "5.0_BACK": "5.0_BACK";
                "5.1_BACK": "5.1_BACK";
                "7.0": "7.0";
                7.1: "7.1";
                "7.1_WIDE": "7.1_WIDE";
                STEREO_DOWNMIX: "STEREO_DOWNMIX";
                "2POINT1": "2POINT1";
                3.1: "3.1";
                4.1: "4.1";
                "6.0": "6.0";
                "6.0_FRONT": "6.0_FRONT";
                HEXAGONAL: "HEXAGONAL";
                6.1: "6.1";
                "6.1_BACK": "6.1_BACK";
                "6.1_FRONT": "6.1_FRONT";
                "7.0_FRONT": "7.0_FRONT";
                "7.1_WIDE_BACK": "7.1_WIDE_BACK";
                OCTAGONAL: "OCTAGONAL";
                DISCRETE: "DISCRETE";
                STEREO_AND_KEYBOARD_MIC: "STEREO_AND_KEYBOARD_MIC";
                "4.1_QUAD_SIDE": "4.1_QUAD_SIDE";
                BITSTREAM: "BITSTREAM";
                "5.1.4 DOWNMIX": "5.1.4 DOWNMIX";
                1.1: "1.1";
                "3.1_BACK": "3.1_BACK";
                "5.1.4": "5.1.4";
                "7.1.4": "7.1.4";
            }>>;
            sampleRate: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        primaryAudioStreamIndex: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    pixelAspectRatio: z.ZodOptional<z.ZodNumber>;
    type: z.ZodLiteral<"video">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>;
export declare const storedMediaAssetSchema: z.ZodUnion<readonly [z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        timecode: z.ZodOptional<z.ZodObject<{
            startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
            frameRate: z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>;
            dropFrame: z.ZodBoolean;
        }, z.core.$strip>>;
        containerFormat: z.ZodNullable<z.ZodString>;
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        audioStreams: z.ZodArray<z.ZodObject<{
            codecProfile: z.ZodNullable<z.ZodNumber>;
            bitsPerSample: z.ZodNullable<z.ZodNumber>;
            sampleFormat: z.ZodNullable<z.ZodEnum<{
                float: "float";
                "signed-integer": "signed-integer";
                "unsigned-integer": "unsigned-integer";
            }>>;
            language: z.ZodNullable<z.ZodString>;
            disposition: z.ZodArray<z.ZodEnum<{
                default: "default";
                descriptions: "descriptions";
                original: "original";
                dub: "dub";
                comment: "comment";
                lyrics: "lyrics";
                karaoke: "karaoke";
                forced: "forced";
                "hearing-impaired": "hearing-impaired";
                "visual-impaired": "visual-impaired";
                "clean-effects": "clean-effects";
                dependent: "dependent";
                "non-diegetic": "non-diegetic";
            }>>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            channels: z.ZodNullable<z.ZodNumber>;
            channelLayout: z.ZodNullable<z.ZodEnum<{
                MONO: "MONO";
                STEREO: "STEREO";
                2.1: "2.1";
                SURROUND: "SURROUND";
                "4.0": "4.0";
                QUAD_SIDE: "QUAD_SIDE";
                QUAD: "QUAD";
                "5.0": "5.0";
                5.1: "5.1";
                "5.0_BACK": "5.0_BACK";
                "5.1_BACK": "5.1_BACK";
                "7.0": "7.0";
                7.1: "7.1";
                "7.1_WIDE": "7.1_WIDE";
                STEREO_DOWNMIX: "STEREO_DOWNMIX";
                "2POINT1": "2POINT1";
                3.1: "3.1";
                4.1: "4.1";
                "6.0": "6.0";
                "6.0_FRONT": "6.0_FRONT";
                HEXAGONAL: "HEXAGONAL";
                6.1: "6.1";
                "6.1_BACK": "6.1_BACK";
                "6.1_FRONT": "6.1_FRONT";
                "7.0_FRONT": "7.0_FRONT";
                "7.1_WIDE_BACK": "7.1_WIDE_BACK";
                OCTAGONAL: "OCTAGONAL";
                DISCRETE: "DISCRETE";
                STEREO_AND_KEYBOARD_MIC: "STEREO_AND_KEYBOARD_MIC";
                "4.1_QUAD_SIDE": "4.1_QUAD_SIDE";
                BITSTREAM: "BITSTREAM";
                "5.1.4 DOWNMIX": "5.1.4 DOWNMIX";
                1.1: "1.1";
                "3.1_BACK": "3.1_BACK";
                "5.1.4": "5.1.4";
                "7.1.4": "7.1.4";
            }>>;
            sampleRate: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        primaryAudioStreamIndex: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"audio">;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>, z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        frameEndTimestamps: z.ZodOptional<z.ZodArray<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>>;
        loopCount: z.ZodNullable<z.ZodNumber>;
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"gif">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>, z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"image">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>, z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        width: z.ZodNumber;
        height: z.ZodNumber;
        containerFormat: z.ZodNullable<z.ZodString>;
        imageFormat: z.ZodNullable<z.ZodString>;
        hasAlpha: z.ZodNullable<z.ZodBoolean>;
        orientation: z.ZodNullable<z.ZodNumber>;
        hasIccProfile: z.ZodNullable<z.ZodBoolean>;
        hasGainMap: z.ZodNullable<z.ZodBoolean>;
        bitDepth: z.ZodNullable<z.ZodNumber>;
        chromaSubsampling: z.ZodNullable<z.ZodEnum<{
            "4:0:0": "4:0:0";
            "4:1:1": "4:1:1";
            "4:2:0": "4:2:0";
            "4:2:2": "4:2:2";
            "4:4:4": "4:4:4";
        }>>;
        chromaLocation: z.ZodNullable<z.ZodEnum<{
            center: "center";
            left: "left";
            top: "top";
            bottom: "bottom";
            "bottom-left": "bottom-left";
            "top-left": "top-left";
        }>>;
        alphaMode: z.ZodNullable<z.ZodEnum<{
            straight: "straight";
            premultiplied: "premultiplied";
        }>>;
        colorSpace: z.ZodObject<{
            primaries: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                smpte170m: "smpte170m";
                bt470m: "bt470m";
                smpte240m: "smpte240m";
                film: "film";
                bt2020: "bt2020";
                smpte428: "smpte428";
                smpte431: "smpte431";
                smpte432: "smpte432";
                ebu3213: "ebu3213";
            }>>;
            transfer: z.ZodNullable<z.ZodEnum<{
                linear: "linear";
                bt709: "bt709";
                smpte170m: "smpte170m";
                "iec61966-2-1": "iec61966-2-1";
                smpte240m: "smpte240m";
                smpte428: "smpte428";
                gamma22: "gamma22";
                gamma28: "gamma28";
                log: "log";
                "log-sqrt": "log-sqrt";
                "iec61966-2-4": "iec61966-2-4";
                "bt1361-ecg": "bt1361-ecg";
                "bt2020-10": "bt2020-10";
                "bt2020-12": "bt2020-12";
                smpte2084: "smpte2084";
                "arib-std-b67": "arib-std-b67";
            }>>;
            matrix: z.ZodNullable<z.ZodEnum<{
                bt470bg: "bt470bg";
                bt709: "bt709";
                rgb: "rgb";
                smpte170m: "smpte170m";
                smpte240m: "smpte240m";
                fcc: "fcc";
                ycgco: "ycgco";
                "bt2020-ncl": "bt2020-ncl";
                "bt2020-cl": "bt2020-cl";
                ydzdx: "ydzdx";
                "chroma-derived-ncl": "chroma-derived-ncl";
                "chroma-derived-cl": "chroma-derived-cl";
                ictcp: "ictcp";
                "ipt-c2": "ipt-c2";
                "ycgco-re": "ycgco-re";
                "ycgco-ro": "ycgco-ro";
            }>>;
            range: z.ZodNullable<z.ZodEnum<{
                full: "full";
                limited: "limited";
            }>>;
        }, z.core.$strip>;
    }, z.core.$strip>;
    type: z.ZodLiteral<"svg">;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>, z.ZodObject<{
    contentSha256: z.ZodOptional<z.ZodString>;
    mediaInfo: z.ZodObject<{
        videoStreams: z.ZodArray<z.ZodObject<{
            acquisitionColorSpace: z.ZodOptional<z.ZodObject<{
                primaries: z.ZodNullable<z.ZodString>;
                transfer: z.ZodNullable<z.ZodString>;
                matrix: z.ZodNullable<z.ZodString>;
            }, z.core.$strip>>;
            masteringDisplay: z.ZodOptional<z.ZodObject<{
                chromaticities: z.ZodOptional<z.ZodObject<{
                    red: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    green: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    blue: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                    whitePoint: z.ZodObject<{
                        x: z.ZodNumber;
                        y: z.ZodNumber;
                    }, z.core.$strip>;
                }, z.core.$strip>>;
                minimumLuminance: z.ZodOptional<z.ZodNumber>;
                peakLuminance: z.ZodOptional<z.ZodNumber>;
            }, z.core.$strip>>;
            contentLightLevel: z.ZodOptional<z.ZodObject<{
                maxCLL: z.ZodNumber;
                maxFALL: z.ZodNumber;
            }, z.core.$strip>>;
            dynamicHdrFormats: z.ZodArray<z.ZodEnum<{
                "hdr10-plus": "hdr10-plus";
                "dolby-vision": "dolby-vision";
            }>>;
            timecode: z.ZodOptional<z.ZodObject<{
                startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
                frameRate: z.ZodObject<{
                    numerator: z.ZodNumber;
                    denominator: z.ZodNumber;
                }, z.core.$strip>;
                dropFrame: z.ZodBoolean;
            }, z.core.$strip>>;
            bitDepth: z.ZodNullable<z.ZodNumber>;
            chromaSubsampling: z.ZodNullable<z.ZodEnum<{
                "4:0:0": "4:0:0";
                "4:1:1": "4:1:1";
                "4:2:0": "4:2:0";
                "4:2:2": "4:2:2";
                "4:4:4": "4:4:4";
            }>>;
            chromaLocation: z.ZodNullable<z.ZodEnum<{
                center: "center";
                left: "left";
                top: "top";
                bottom: "bottom";
                "bottom-left": "bottom-left";
                "top-left": "top-left";
            }>>;
            alphaMode: z.ZodNullable<z.ZodEnum<{
                straight: "straight";
                premultiplied: "premultiplied";
            }>>;
            colorSpace: z.ZodObject<{
                primaries: z.ZodNullable<z.ZodEnum<{
                    bt470bg: "bt470bg";
                    bt709: "bt709";
                    smpte170m: "smpte170m";
                    bt470m: "bt470m";
                    smpte240m: "smpte240m";
                    film: "film";
                    bt2020: "bt2020";
                    smpte428: "smpte428";
                    smpte431: "smpte431";
                    smpte432: "smpte432";
                    ebu3213: "ebu3213";
                }>>;
                transfer: z.ZodNullable<z.ZodEnum<{
                    linear: "linear";
                    bt709: "bt709";
                    smpte170m: "smpte170m";
                    "iec61966-2-1": "iec61966-2-1";
                    smpte240m: "smpte240m";
                    smpte428: "smpte428";
                    gamma22: "gamma22";
                    gamma28: "gamma28";
                    log: "log";
                    "log-sqrt": "log-sqrt";
                    "iec61966-2-4": "iec61966-2-4";
                    "bt1361-ecg": "bt1361-ecg";
                    "bt2020-10": "bt2020-10";
                    "bt2020-12": "bt2020-12";
                    smpte2084: "smpte2084";
                    "arib-std-b67": "arib-std-b67";
                }>>;
                matrix: z.ZodNullable<z.ZodEnum<{
                    bt470bg: "bt470bg";
                    bt709: "bt709";
                    rgb: "rgb";
                    smpte170m: "smpte170m";
                    smpte240m: "smpte240m";
                    fcc: "fcc";
                    ycgco: "ycgco";
                    "bt2020-ncl": "bt2020-ncl";
                    "bt2020-cl": "bt2020-cl";
                    ydzdx: "ydzdx";
                    "chroma-derived-ncl": "chroma-derived-ncl";
                    "chroma-derived-cl": "chroma-derived-cl";
                    ictcp: "ictcp";
                    "ipt-c2": "ipt-c2";
                    "ycgco-re": "ycgco-re";
                    "ycgco-ro": "ycgco-ro";
                }>>;
                range: z.ZodNullable<z.ZodEnum<{
                    full: "full";
                    limited: "limited";
                }>>;
            }, z.core.$strip>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            width: z.ZodNumber;
            height: z.ZodNumber;
            rotation: z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<90>, z.ZodLiteral<180>, z.ZodLiteral<270>]>;
            sampleAspectRatio: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            frameRate: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            averageFrameRate: z.ZodNullable<z.ZodObject<{
                numerator: z.ZodNumber;
                denominator: z.ZodNumber;
            }, z.core.$strip>>;
            hasAlpha: z.ZodNullable<z.ZodBoolean>;
        }, z.core.$strip>>;
        primaryVideoStreamIndex: z.ZodNullable<z.ZodNumber>;
        containerFormat: z.ZodNullable<z.ZodString>;
        duration: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        audioStreams: z.ZodArray<z.ZodObject<{
            codecProfile: z.ZodNullable<z.ZodNumber>;
            bitsPerSample: z.ZodNullable<z.ZodNumber>;
            sampleFormat: z.ZodNullable<z.ZodEnum<{
                float: "float";
                "signed-integer": "signed-integer";
                "unsigned-integer": "unsigned-integer";
            }>>;
            language: z.ZodNullable<z.ZodString>;
            disposition: z.ZodArray<z.ZodEnum<{
                default: "default";
                descriptions: "descriptions";
                original: "original";
                dub: "dub";
                comment: "comment";
                lyrics: "lyrics";
                karaoke: "karaoke";
                forced: "forced";
                "hearing-impaired": "hearing-impaired";
                "visual-impaired": "visual-impaired";
                "clean-effects": "clean-effects";
                dependent: "dependent";
                "non-diegetic": "non-diegetic";
            }>>;
            startTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            endTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
            index: z.ZodNullable<z.ZodNumber>;
            codec: z.ZodNullable<z.ZodString>;
            channels: z.ZodNullable<z.ZodNumber>;
            channelLayout: z.ZodNullable<z.ZodEnum<{
                MONO: "MONO";
                STEREO: "STEREO";
                2.1: "2.1";
                SURROUND: "SURROUND";
                "4.0": "4.0";
                QUAD_SIDE: "QUAD_SIDE";
                QUAD: "QUAD";
                "5.0": "5.0";
                5.1: "5.1";
                "5.0_BACK": "5.0_BACK";
                "5.1_BACK": "5.1_BACK";
                "7.0": "7.0";
                7.1: "7.1";
                "7.1_WIDE": "7.1_WIDE";
                STEREO_DOWNMIX: "STEREO_DOWNMIX";
                "2POINT1": "2POINT1";
                3.1: "3.1";
                4.1: "4.1";
                "6.0": "6.0";
                "6.0_FRONT": "6.0_FRONT";
                HEXAGONAL: "HEXAGONAL";
                6.1: "6.1";
                "6.1_BACK": "6.1_BACK";
                "6.1_FRONT": "6.1_FRONT";
                "7.0_FRONT": "7.0_FRONT";
                "7.1_WIDE_BACK": "7.1_WIDE_BACK";
                OCTAGONAL: "OCTAGONAL";
                DISCRETE: "DISCRETE";
                STEREO_AND_KEYBOARD_MIC: "STEREO_AND_KEYBOARD_MIC";
                "4.1_QUAD_SIDE": "4.1_QUAD_SIDE";
                BITSTREAM: "BITSTREAM";
                "5.1.4 DOWNMIX": "5.1.4 DOWNMIX";
                1.1: "1.1";
                "3.1_BACK": "3.1_BACK";
                "5.1.4": "5.1.4";
                "7.1.4": "7.1.4";
            }>>;
            sampleRate: z.ZodNullable<z.ZodNumber>;
        }, z.core.$strip>>;
        primaryAudioStreamIndex: z.ZodNullable<z.ZodNumber>;
    }, z.core.$strip>;
    pixelAspectRatio: z.ZodOptional<z.ZodNumber>;
    type: z.ZodLiteral<"video">;
    inputColorSpace: z.ZodOptional<z.ZodEnum<{
        "display-p3": "display-p3";
        srgb: "srgb";
        acescct: "acescct";
        "rec709-gamma-2.4": "rec709-gamma-2.4";
        "rec709-gamma-2.2": "rec709-gamma-2.2";
        "p3-d65-gamma-2.4": "p3-d65-gamma-2.4";
        "p3-d65-gamma-2.2": "p3-d65-gamma-2.2";
        "rec2020-gamma-2.4": "rec2020-gamma-2.4";
        "rec2020-gamma-2.2": "rec2020-gamma-2.2";
        "rec2100-pq": "rec2100-pq";
        "rec2100-hlg": "rec2100-hlg";
        "rec709-scene": "rec709-scene";
        "linear-rec709": "linear-rec709";
        "slog3-sgamut3cine": "slog3-sgamut3cine";
        "slog3-sgamut3": "slog3-sgamut3";
        "slog3-venice-cine": "slog3-venice-cine";
        "slog3-venice": "slog3-venice";
        logc3: "logc3";
        "logc3-ei160": "logc3-ei160";
        "logc3-ei200": "logc3-ei200";
        "logc3-ei250": "logc3-ei250";
        "logc3-ei320": "logc3-ei320";
        "logc3-ei400": "logc3-ei400";
        "logc3-ei500": "logc3-ei500";
        "logc3-ei640": "logc3-ei640";
        "logc3-ei1000": "logc3-ei1000";
        "logc3-ei1280": "logc3-ei1280";
        "logc3-ei1600": "logc3-ei1600";
        "logc3-ei2000": "logc3-ei2000";
        "logc3-ei2560": "logc3-ei2560";
        "logc3-ei3200": "logc3-ei3200";
        logc4: "logc4";
        clog2: "clog2";
        clog3: "clog3";
        redlog3g10: "redlog3g10";
        applelog: "applelog";
        "dlog-dgamut": "dlog-dgamut";
        "vlog-vgamut": "vlog-vgamut";
        bmdfilm5: "bmdfilm5";
        "flog-fgamut": "flog-fgamut";
        "flog2-fgamut": "flog2-fgamut";
        "flog2c-fgamutc": "flog2c-fgamutc";
        applelog2: "applelog2";
        "slog2-sgamut": "slog2-sgamut";
        clog: "clog";
        "clog-rec709": "clog-rec709";
        "clog-rec2020": "clog-rec2020";
        "clog2-rec709": "clog2-rec709";
        "clog2-rec2020": "clog2-rec2020";
        "clog3-rec709": "clog3-rec709";
        "clog3-rec2020": "clog3-rec2020";
        "nlog-rec2020": "nlog-rec2020";
        "davinci-wg-intermediate": "davinci-wg-intermediate";
        acescg: "acescg";
        "aces-2065-1": "aces-2065-1";
        "same-as-timeline": "same-as-timeline";
    }>>;
    inputLut: z.ZodOptional<z.ZodString>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    fileName: z.ZodString;
    id: z.ZodString;
    path: z.ZodString;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strip>]>;
export declare const storedLutAssetSchema: z.ZodObject<{
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    fileName: z.ZodString;
    path: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    contentSha256: z.ZodOptional<z.ZodString>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    type: z.ZodLiteral<"lut">;
}, z.core.$strip>;
export declare const storedCaptionsAssetSchema: z.ZodObject<{
    fileName: z.ZodOptional<z.ZodString>;
    path: z.ZodOptional<z.ZodString>;
    sizeBytes: z.ZodOptional<z.ZodNumber>;
    id: z.ZodString;
    type: z.ZodLiteral<"captions">;
}, z.core.$strip>;
export declare const storedAudioEffectAssetSchema: z.ZodObject<{
    capabilities: z.ZodOptional<z.ZodType<import("./3bde9eaf4be1bdbd8a0b511b").AudioCapabilityDeclaration[], unknown, z.core.$ZodTypeInternals<import("./3bde9eaf4be1bdbd8a0b511b").AudioCapabilityDeclaration[], unknown>>>;
    processingCapabilities: z.ZodOptional<z.ZodNever>;
    runtime: z.ZodOptional<z.ZodObject<{
        kind: z.ZodLiteral<"web">;
    }, z.core.$strip>>;
    path: z.ZodString;
    description: z.ZodString;
    id: z.ZodString;
    name: z.ZodString;
    properties: z.ZodType<AudioEffectAssetPropertyModel[], unknown, z.core.$ZodTypeInternals<AudioEffectAssetPropertyModel[], unknown>>;
    type: z.ZodLiteral<"audio-effect">;
}, z.core.$strip>;
export declare const storedPixelEffectAssetSchema: z.ZodObject<{
    capabilities: z.ZodOptional<z.ZodType<import("./3bde9eaf4be1bdbd8a0b511b").PixelCapabilityDeclaration[], unknown, z.core.$ZodTypeInternals<import("./3bde9eaf4be1bdbd8a0b511b").PixelCapabilityDeclaration[], unknown>>>;
    path: z.ZodString;
    description: z.ZodString;
    id: z.ZodString;
    name: z.ZodString;
    runtime: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            html: "html";
            remotion: "remotion";
            web: "web";
        }>;
    }, z.core.$strip>>;
    processingCapabilities: z.ZodOptional<z.ZodNever>;
    properties: z.ZodNullable<z.ZodArray<z.ZodType<AssetPropertyModel, unknown, z.core.$ZodTypeInternals<AssetPropertyModel, unknown>>>>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    type: z.ZodLiteral<"pixel-effect">;
}, z.core.$strip>;
export declare const storedAudioTransitionAssetSchema: z.ZodObject<{
    id: z.ZodString;
    path: z.ZodString;
    description: z.ZodString;
    name: z.ZodString;
    properties: z.ZodType<AudioEffectAssetPropertyModel[], unknown, z.core.$ZodTypeInternals<AudioEffectAssetPropertyModel[], unknown>>;
    type: z.ZodLiteral<"audio-transition">;
}, z.core.$strip>;
export declare const storedPixelTransitionAssetSchema: z.ZodObject<{
    runtime: z.ZodOptional<z.ZodObject<{
        kind: z.ZodEnum<{
            html: "html";
            remotion: "remotion";
            web: "web";
        }>;
    }, z.core.$strip>>;
    path: z.ZodString;
    description: z.ZodString;
    id: z.ZodString;
    name: z.ZodString;
    properties: z.ZodNullable<z.ZodArray<z.ZodType<AssetPropertyModel, unknown, z.core.$ZodTypeInternals<AssetPropertyModel, unknown>>>>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    type: z.ZodLiteral<"pixel-transition">;
}, z.core.$strip>;
export declare const storedTranscriptionSchema: z.ZodObject<{
    assetId: z.ZodString;
    languageCode: z.ZodNullable<z.ZodString>;
    status: z.ZodOptional<z.ZodCustom<TranscriptionStatus, TranscriptionStatus>>;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    utterances: z.ZodArray<z.ZodObject<{
        end: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        id: z.ZodString;
        speakerId: z.ZodNullable<z.ZodNumber>;
        start: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
        text: z.ZodString;
        tokens: z.ZodArray<z.ZodObject<{
            end: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
            id: z.ZodString;
            start: z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>;
            text: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const assetOriginSchema: z.ZodEnum<{
    template: "template";
    imported: "imported";
    generated: "generated";
    derived: "derived";
    recorded: "recorded";
    clipboard: "clipboard";
    library: "library";
}>;
export type AssetOrigin = z.infer<typeof assetOriginSchema>;
export declare const storedFileAssetSchema: z.ZodObject<{
    id: z.ZodString;
    fileName: z.ZodString;
    originalFilename: z.ZodOptional<z.ZodString>;
    sizeBytes: z.ZodNumber;
    mimeType: z.ZodString;
    path: z.ZodString;
    fullContentSha256: z.ZodOptional<z.ZodString>;
    sourceRevision: z.ZodOptional<z.ZodString>;
    type: z.ZodLiteral<"file">;
    error: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").FluxError, unknown>>>;
    status: z.ZodOptional<z.ZodType<import("./f7fb899fef59157bfa72fb3e").Status, unknown, z.core.$ZodTypeInternals<import("./f7fb899fef59157bfa72fb3e").Status, unknown>>>;
}, z.core.$strict>;
export type StoredFileAssetModel = z.infer<typeof storedFileAssetSchema>;
export declare const resourceReferenceSchema: z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    resourcePath: z.ZodString;
    sortOrder: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>;
export declare const inlineResourceSchema: z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    sortOrder: z.ZodOptional<z.ZodNumber>;
}, z.core.$loose>;
export declare const assetReferenceSchema: z.ZodUnion<readonly [z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    name: z.ZodOptional<z.ZodString>;
    resourcePath: z.ZodString;
    sortOrder: z.ZodOptional<z.ZodNumber>;
}, z.core.$strict>, z.ZodObject<{
    folderId: z.ZodOptional<z.ZodNullable<z.ZodString>>;
    hidden: z.ZodOptional<z.ZodBoolean>;
    id: z.ZodString;
    name: z.ZodOptional<z.ZodString>;
    origin: z.ZodOptional<z.ZodEnum<{
        template: "template";
        imported: "imported";
        generated: "generated";
        derived: "derived";
        recorded: "recorded";
        clipboard: "clipboard";
        library: "library";
    }>>;
    sortOrder: z.ZodOptional<z.ZodNumber>;
}, z.core.$loose>]>;
export declare const transcriptionReferenceSchema: z.ZodObject<{
    resourcePath: z.ZodString;
    statKey: z.ZodOptional<z.ZodString>;
}, z.core.$strict>;
export type StoredAudioAssetModel = z.infer<typeof audioAssetSchema>;
export type StoredGifAssetModel = z.infer<typeof gifAssetSchema>;
export type StoredImageAssetModel = z.infer<typeof imageAssetSchema>;
export type StoredSvgAssetModel = z.infer<typeof svgAssetSchema>;
export type StoredVideoAssetModel = z.infer<typeof videoAssetSchema>;
export type StoredMotionGraphicAssetModel = z.infer<typeof storedMotionGraphicAssetSchema>;
export type StoredLutAssetModel = z.infer<typeof storedLutAssetSchema>;
export type StoredAudioEffectAssetModel = z.infer<typeof storedAudioEffectAssetSchema>;
export type StoredPixelEffectAssetModel = z.infer<typeof storedPixelEffectAssetSchema>;
export type StoredAudioTransitionAssetModel = z.infer<typeof storedAudioTransitionAssetSchema>;
export type StoredPixelTransitionAssetModel = z.infer<typeof storedPixelTransitionAssetSchema>;
export type StoredTranscription = z.infer<typeof storedTranscriptionSchema>;
