import type { AudioBus, AudioMixer, AudioRoute } from "./79a0a95c1529864d655ac4ee";
export declare function hasAudioRouteSources(mixer: AudioMixer, tracks: readonly {
    id: string;
}[]): boolean;
export interface AudioRouting {
    destinations(source: AudioRoute["source"]): readonly AudioBus[];
    main: AudioBus;
    output(source: AudioRoute["source"]): AudioBus;
    trackOutputLevel(id: string): {
        gainDb: number;
        muted: boolean;
    };
}
export declare function resolveAudioRouting(mixer: AudioMixer): AudioRouting | undefined;
