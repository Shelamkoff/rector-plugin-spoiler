import type {} from './locale/keys.js'
/**
 * Create the immutable Spoiler v2 definition with transient disclosure state.
 * @param {{injectStyles?: boolean, css?: string}} [config]
 * @returns {import('@shelamkoff/rector-model/plugin-kit/types').BlockPluginDefinition<{label:string,content:string}>}
 */
export function createSpoilerPlugin(config?: {
    injectStyles?: boolean;
    css?: string;
}): import("@shelamkoff/rector-model/plugin-kit/types.js").BlockPluginDefinition<{
    label: string;
    content: string;
}>;
