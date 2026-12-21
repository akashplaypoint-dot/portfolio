import { createClient } from '@sanity/client';
import { createImageUrlBuilder } from '@sanity/image-url';

// AKASH EXPRESS portfolio: external CMS is disabled on purpose.
// All site content (projects, studio, highlights) comes from local data
// files in this repository, so nothing is fetched from a third-party CMS.
// The placeholder project id below is what useSanityData checks to stay offline.
export const sanityClient = createClient({
    projectId: 'YOUR_PROJECT_ID',
    dataset: 'production',
    useCdn: true,
    apiVersion: '2024-03-01',
});

const builder = createImageUrlBuilder(sanityClient);

export const urlFor = (source) => builder.image(source);

export const getProxyUrl = (imageBuilder) => {
    if (!imageBuilder) return null;
    return imageBuilder.url();
};
