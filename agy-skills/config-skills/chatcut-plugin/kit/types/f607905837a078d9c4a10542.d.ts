import { z } from "./f1c0b9a9a4be52a509cb83f2";
export declare const mediaColorDescriptorSchema: z.ZodObject<{
    matrix: z.ZodString;
    primaries: z.ZodString;
    transfer: z.ZodString;
}, z.core.$strip>;
export declare const mediaVideoColorPrimariesSchema: z.ZodEnum<{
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
}>;
export declare const mediaVideoColorTransferSchema: z.ZodEnum<{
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
}>;
export declare const mediaVideoColorMatrixSchema: z.ZodEnum<{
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
}>;
export declare const mediaVideoColorRangeSchema: z.ZodEnum<{
    full: "full";
    limited: "limited";
}>;
export declare const mediaVideoColorSpaceSchema: z.ZodObject<{
    primaries: z.ZodOptional<z.ZodEnum<{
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
    transfer: z.ZodOptional<z.ZodEnum<{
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
    matrix: z.ZodOptional<z.ZodEnum<{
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
    range: z.ZodOptional<z.ZodEnum<{
        full: "full";
        limited: "limited";
    }>>;
}, z.core.$strip>;
export declare const mediaTimecodeSchema: z.ZodObject<{
    startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
    frameRate: z.ZodObject<{
        numerator: z.ZodNumber;
        denominator: z.ZodNumber;
    }, z.core.$strip>;
    dropFrame: z.ZodBoolean;
}, z.core.$strip>;
export declare const streamIndexSchema: z.ZodNumber;
export declare const videoStreamInfoSchema: z.ZodObject<{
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
}, z.core.$strip>;
export declare const audioStreamInfoSchema: z.ZodObject<{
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
}, z.core.$strip>;
export declare const storedImageInfoSchema: z.ZodObject<{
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
export declare const storedGifInfoSchema: z.ZodObject<{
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
export declare const storedAudioInfoSchema: z.ZodObject<{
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
export declare const storedVideoInfoSchema: z.ZodObject<{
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
export type VideoStreamInfo = z.infer<typeof videoStreamInfoSchema>;
export type AudioStreamInfo = z.infer<typeof audioStreamInfoSchema>;
export type StoredVideoInfo = z.infer<typeof storedVideoInfoSchema>;
export type StoredAudioInfo = z.infer<typeof storedAudioInfoSchema>;
export type StoredImageInfo = z.infer<typeof storedImageInfoSchema>;
export type StoredGifInfo = z.infer<typeof storedGifInfoSchema>;
export declare const pixelAspectRatioSchema: z.ZodNumber;
export declare const mediaStreamInfoSchema: z.ZodObject<{
    primaryVideoStreamIndex: z.ZodOptional<z.ZodNumber>;
    videoStreams: z.ZodOptional<z.ZodArray<z.ZodObject<{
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
    }, z.core.$strip>>>;
    audioChannels: z.ZodNullable<z.ZodNumber>;
    audioCodec: z.ZodNullable<z.ZodString>;
    audioSampleRate: z.ZodNullable<z.ZodNumber>;
    audioStreamEndTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
    audioStreamStartTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
    primaryAudioStreamIndex: z.ZodOptional<z.ZodNumber>;
    audioStreams: z.ZodOptional<z.ZodArray<z.ZodObject<{
        codecProfile: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        bitsPerSample: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
        sampleFormat: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
            float: "float";
            "signed-integer": "signed-integer";
            "unsigned-integer": "unsigned-integer";
        }>>>;
        language: z.ZodOptional<z.ZodNullable<z.ZodString>>;
        disposition: z.ZodOptional<z.ZodArray<z.ZodEnum<{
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
        }>>>;
        startTimestamp: z.ZodOptional<z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>>;
        endTimestamp: z.ZodOptional<z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>>;
        index: z.ZodNumber;
        channelLayout: z.ZodOptional<z.ZodEnum<{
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
        channels: z.ZodNumber;
        codec: z.ZodString;
        sampleRate: z.ZodNumber;
    }, z.core.$strip>>>;
    codedWidth: z.ZodOptional<z.ZodNumber>;
    codedHeight: z.ZodOptional<z.ZodNumber>;
    sampleAspectRatio: z.ZodOptional<z.ZodString>;
    rotation: z.ZodOptional<z.ZodUnion<readonly [z.ZodLiteral<0>, z.ZodLiteral<90>, z.ZodLiteral<180>, z.ZodLiteral<270>]>>;
    videoColorSpace: z.ZodOptional<z.ZodObject<{
        primaries: z.ZodOptional<z.ZodEnum<{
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
        transfer: z.ZodOptional<z.ZodEnum<{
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
        matrix: z.ZodOptional<z.ZodEnum<{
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
        range: z.ZodOptional<z.ZodEnum<{
            full: "full";
            limited: "limited";
        }>>;
    }, z.core.$strip>>;
    colorDescriptor: z.ZodOptional<z.ZodObject<{
        matrix: z.ZodString;
        primaries: z.ZodString;
        transfer: z.ZodString;
    }, z.core.$strip>>;
    timecode: z.ZodOptional<z.ZodObject<{
        startFrame: z.ZodPipe<z.ZodNumber, z.ZodCodec<z.ZodNumber, z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Frame, import("./f7fb899fef59157bfa72fb3e").Frame>>>;
        frameRate: z.ZodObject<{
            numerator: z.ZodNumber;
            denominator: z.ZodNumber;
        }, z.core.$strip>;
        dropFrame: z.ZodBoolean;
    }, z.core.$strip>>;
    containerFormat: z.ZodString;
    frameRate: z.ZodNumber;
    hasAlpha: z.ZodBoolean;
    videoCodec: z.ZodString;
    videoStreamEndTimestamp: z.ZodNullable<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>;
}, z.core.$strip>;
export declare const mediaImageInfoSchema: z.ZodObject<{
    orientation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hasIccProfile: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    hasGainMap: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    bitDepth: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    chromaSubsampling: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        "4:0:0": "4:0:0";
        "4:1:1": "4:1:1";
        "4:2:0": "4:2:0";
        "4:2:2": "4:2:2";
        "4:4:4": "4:4:4";
    }>>>;
    chromaLocation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        center: "center";
        left: "left";
        top: "top";
        bottom: "bottom";
        "bottom-left": "bottom-left";
        "top-left": "top-left";
    }>>>;
    alphaMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        straight: "straight";
        premultiplied: "premultiplied";
    }>>>;
    colorSpace: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    containerFormat: z.ZodString;
    hasAlpha: z.ZodBoolean;
    imageFormat: z.ZodString;
}, z.core.$strip>;
export declare const mediaGifInfoSchema: z.ZodObject<{
    orientation: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    hasIccProfile: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    hasGainMap: z.ZodOptional<z.ZodNullable<z.ZodBoolean>>;
    bitDepth: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
    chromaSubsampling: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        "4:0:0": "4:0:0";
        "4:1:1": "4:1:1";
        "4:2:0": "4:2:0";
        "4:2:2": "4:2:2";
        "4:4:4": "4:4:4";
    }>>>;
    chromaLocation: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        center: "center";
        left: "left";
        top: "top";
        bottom: "bottom";
        "bottom-left": "bottom-left";
        "top-left": "top-left";
    }>>>;
    alphaMode: z.ZodOptional<z.ZodNullable<z.ZodEnum<{
        straight: "straight";
        premultiplied: "premultiplied";
    }>>>;
    colorSpace: z.ZodOptional<z.ZodObject<{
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
    }, z.core.$strip>>;
    containerFormat: z.ZodString;
    frameEndTimestamps: z.ZodOptional<z.ZodArray<z.ZodCustom<import("./f7fb899fef59157bfa72fb3e").Microseconds, import("./f7fb899fef59157bfa72fb3e").Microseconds>>>;
    hasAlpha: z.ZodBoolean;
    imageFormat: z.ZodString;
    loopCount: z.ZodOptional<z.ZodNullable<z.ZodNumber>>;
}, z.core.$strip>;
export type MediaColorDescriptor = z.infer<typeof mediaColorDescriptorSchema>;
export type MediaVideoColorSpace = z.infer<typeof mediaVideoColorSpaceSchema>;
export type MediaTimecode = z.infer<typeof mediaTimecodeSchema>;
export type MediaStreamInfo = z.infer<typeof mediaStreamInfoSchema>;
export type MediaImageInfo = z.infer<typeof mediaImageInfoSchema>;
export type MediaGifInfo = z.infer<typeof mediaGifInfoSchema>;
