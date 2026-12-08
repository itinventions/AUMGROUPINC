import { PageMeta } from '../components/PageMeta';
import { CustomEnquiryForm } from '../components/CustomEnquiryForm';
import { CUSTOM_JEWELLERY_CONTENT } from '../data/siteContent';
import { CraftToolsIcon, DesignScreenIcon, LightbulbIcon } from '../components/Icons';

export function CustomJewelleryPage() {
  return (
    <>
      <PageMeta
        title="Custom Jewellery | AUM GROUP INC."
        description="Commission bespoke custom jewellery with AUM GROUP INC. Share your idea, review and approve your design, and let our artisans craft your piece."
        canonicalPath="/custom-jewellery"
      />

      <section className="page-hero-band">
        <div className="container">
          <p className="page-eyebrow">
            <span className="page-eyebrow-line" aria-hidden="true" />
            <span>YOUR IDEA &bull; OUR DESIGN &bull; YOUR JEWELLERY</span>
            <span className="page-eyebrow-line" aria-hidden="true" />
          </p>
          <h1 className="page-title" style={{ color: '#D8B579' }}>
            Custom Jewellery
          </h1>
          <p className="page-subtitle">
            Transform your personal vision into an heirloom piece crafted exclusively for you by
            AUM GROUP INC.
          </p>
        </div>
      </section>

      <section className="page-section-alt">
        <div className="container">
          <div className="custom-stage" style={{ maxWidth: '1160px' }}>
            <div>
              <h2 style={{ fontSize: 'var(--fs-secondary)', fontWeight: 400, marginBottom: '22px' }}>
                Three Steps From Vision to Creation
              </h2>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <div className="custom-step-row">
                  <div
                    className="custom-step-diamond"
                    style={{ color: 'var(--navy-primary)' }}
                    aria-hidden="true"
                  >
                    <LightbulbIcon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '21px', fontWeight: 500 }}>1. Share Your Idea</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      Send us a sketch, reference photograph, or stone and metal preferences.
                    </p>
                  </div>
                </div>

                <div className="custom-step-row">
                  <div
                    className="custom-step-diamond"
                    style={{ color: 'var(--navy-primary)' }}
                    aria-hidden="true"
                  >
                    <DesignScreenIcon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '21px', fontWeight: 500 }}>2. Design &amp; Approve</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      Review bespoke design layouts and stone selections before crafting begins.
                    </p>
                  </div>
                </div>

                <div className="custom-step-row">
                  <div
                    className="custom-step-diamond"
                    style={{ color: 'var(--navy-primary)' }}
                    aria-hidden="true"
                  >
                    <CraftToolsIcon size={22} />
                  </div>
                  <div>
                    <h3 style={{ fontSize: '21px', fontWeight: 500 }}>3. Wear Your Creation</h3>
                    <p style={{ color: 'var(--text-secondary)' }}>
                      Hand-finished by master goldsmiths with attentive detail and presentation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: 'var(--navy-primary)',
                padding: '28px',
                display: 'flex',
                justifyContent: 'center',
              }}
            >
              <img
                src={CUSTOM_JEWELLERY_CONTENT.image}
                alt={CUSTOM_JEWELLERY_CONTENT.imageAlt}
                style={{ maxWidth: '520px', width: '100%', height: 'auto' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="page-section" id="enquiry-form">
        <div className="container" style={{ maxWidth: '920px' }}>
          <div style={{ textAlign: 'center', marginBottom: '32px' }}>
            <h2 style={{ fontSize: 'var(--fs-secondary)', fontWeight: 400 }}>
              Design Your Own Piece
            </h2>
            <p style={{ color: 'var(--text-secondary)', marginTop: '8px' }}>
              Complete the bespoke enquiry brief below and our design team will respond with
              consultation availability.
            </p>
          </div>

          <CustomEnquiryForm />
        </div>
      </section>
    </>
  );
}
