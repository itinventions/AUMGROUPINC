import { useEffect } from 'react';

interface PageMetaProps {
  title: string;
  description: string;
  canonicalPath?: string;
}

export function PageMeta({ title, description, canonicalPath = '/' }: PageMetaProps) {
  useEffect(() => {
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', `https://aumgroupinc.com${canonicalPath}`);
    }
  }, [title, description, canonicalPath]);

  return null;
}
