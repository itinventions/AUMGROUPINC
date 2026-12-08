import { Link } from 'react-router-dom';
import { CategoryShowcaseItem } from '../data/siteContent';
import { LivingPhoto, LightingTone } from './LivingPhoto';

interface CategoryCardProps {
  category: CategoryShowcaseItem;
}

const LIGHTING_MAP: Record<CategoryShowcaseItem['id'], LightingTone> = {
  diamond: 'diamond',
  gold: 'gold',
  silver: 'silver',
  gems: 'emerald',
};

export function CategoryCard({ category }: CategoryCardProps) {
  return (
    <article className={`category-card category-variant-${category.id}`}>
      <Link
        to={category.to}
        className="category-media-box"
        aria-label={`Explore ${category.name} collection`}
      >
        <LivingPhoto
          src={category.image}
          alt={category.imageAlt}
          altHoverSrc={category.altImage}
          lighting={LIGHTING_MAP[category.id]}
          cameraMode="float"
          className="category-living-wrap"
          imgClassName="category-img"
        />
      </Link>

      <div className="category-meta">
        <h3 className="category-name">
          <Link to={category.to}>{category.name}</Link>
        </h3>
        <Link to={category.to} className="category-view-link">
          View
        </Link>
      </div>
    </article>
  );
}
