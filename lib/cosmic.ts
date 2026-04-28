import { createBucketClient } from '@cosmicjs/sdk';
import { Page, ContentBlock, NavigationMenu, SiteSettings, hasStatus } from '@/types';

export const cosmic = createBucketClient({
  bucketSlug: process.env.COSMIC_BUCKET_SLUG as string,
  readKey: process.env.COSMIC_READ_KEY as string,
  writeKey: process.env.COSMIC_WRITE_KEY as string,
});

export async function getAllPages(): Promise<Page[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'pages' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(2);
    return response.objects as Page[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch pages');
  }
}

export async function getPageBySlug(slug: string): Promise<Page | null> {
  try {
    const response = await cosmic.objects
      .findOne({ type: 'pages', slug })
      .depth(2);
    return response.object as Page;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch page');
  }
}

export async function getAllContentBlocks(): Promise<ContentBlock[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'content-blocks' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as ContentBlock[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch content blocks');
  }
}

export async function getNavigationMenus(): Promise<NavigationMenu[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'navigation-menus' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    return response.objects as NavigationMenu[];
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return [];
    throw new Error('Failed to fetch navigation menus');
  }
}

export async function getNavigationByLocation(location: string): Promise<NavigationMenu | null> {
  try {
    const menus = await getNavigationMenus();
    return menus.find(menu => {
      const menuLocation = menu.metadata?.menu_location;
      if (typeof menuLocation === 'string') return menuLocation === location;
      if (menuLocation && typeof menuLocation === 'object' && 'key' in menuLocation) {
        return menuLocation.key === location;
      }
      return false;
    }) || null;
  } catch (error) {
    return null;
  }
}

export async function getSiteSettings(): Promise<SiteSettings | null> {
  try {
    const response = await cosmic.objects
      .find({ type: 'site-settings' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1);
    const settings = response.objects as SiteSettings[];
    return settings.length > 0 && settings[0] ? settings[0] : null;
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return null;
    throw new Error('Failed to fetch site settings');
  }
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return '';
  if (typeof field === 'string') return field;
  if (typeof field === 'number' || typeof field === 'boolean') return String(field);
  if (typeof field === 'object' && field !== null && 'value' in field) {
    return String((field as { value: unknown }).value);
  }
  if (typeof field === 'object' && field !== null && 'key' in field) {
    return String((field as { key: unknown }).key);
  }
  return '';
}