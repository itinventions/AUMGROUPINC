import { HOMEPAGE_CATEGORIES } from '../../data/siteContent';
import { CategoryCard } from '../CategoryCard';
import { MagneticLink } from '../MagneticButton';
import { RevealOnScroll } from '../RevealOnScroll';

export function CategoriesSection() {
  return (
    <section className="categories-section" aria-labelledby="categories-heading">
      <div className="container">
        <RevealOnScroll>
          <h2 id="categories-heading" className="categories-heading">
            CATEGORIES
          </h2>

          <div className="categories-grid">
            {HOMEPAGE_CATEGORIES.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>

          <div className="section-cta-center">
            <MagneticLink to="/collections" className="btn-primary">
              EXPLORE FULL COLLECTION
            </MagneticLink>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
}
