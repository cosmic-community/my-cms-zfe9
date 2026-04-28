export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
}

export interface MediaFile {
  url: string;
  imgix_url: string;
}

export type BlockType = 'hero' | 'feature' | 'testimonial' | 'cta' | 'text' | 'image';

export interface ContentBlock extends CosmicObject {
  type: 'content-blocks';
  metadata: {
    block_name?: string;
    block_type?: { key: string; value: string } | string;
    heading?: string;
    subheading?: string;
    content?: string;
    image?: MediaFile;
    button_text?: string;
    button_link?: string;
    block_data?: Record<string, any>;
  };
}

export interface Page extends CosmicObject {
  type: 'pages';
  metadata: {
    page_title?: string;
    subtitle?: string;
    hero_image?: MediaFile;
    body_content?: string;
    content_blocks?: ContentBlock[];
    seo_title?: string;
    seo_description?: string;
  };
}

export interface MenuItem {
  label: string;
  url: string;
  external?: boolean;
}

export interface NavigationMenu extends CosmicObject {
  type: 'navigation-menus';
  metadata: {
    menu_name?: string;
    menu_location?: { key: string; value: string } | string;
    menu_items?: MenuItem[];
  };
}

export interface SocialLinks {
  twitter?: string;
  facebook?: string;
  instagram?: string;
  youtube?: string;
  linkedin?: string;
  [key: string]: string | undefined;
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings';
  metadata: {
    site_name?: string;
    tagline?: string;
    logo?: MediaFile;
    favicon?: MediaFile;
    default_hero_image?: MediaFile;
    contact_email?: string;
    social_links?: SocialLinks;
    footer_text?: string;
    primary_brand_color?: string;
  };
}

export function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error;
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