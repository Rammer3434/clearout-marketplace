/**
 * HOMEPAGE
 * 
 * The main landing page for Clearout.
 * Shows hero, features, how it works, pricing, etc.
 * 
 * AI Agents: This is pure presentation - easy to modify!
 */

import Link from 'next/link'
import styles from './page.module.css'

export default function Home() {
  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <div className={styles.heroIllustration}>👋</div>
          <h1>Clearout Your Space.</h1>
          <h2>Surrey & Vancouver's Verified Digital Yard Sale.</h2>
          <p>List for free. Just $1 when you sell. No resellers. Just everyday people, locally.</p>
          
          <div className={styles.heroButtons}>
            <Link href="/create" className="btn-primary">Start Clearing Out</Link>
            <Link href="/browse" className="btn-secondary">Browse Listings</Link>
          </div>

          <div className={styles.trustLine}>
            <span>✓ Verified users only</span>
            <span>•</span>
            <span>✓ Local meetups</span>
            <span>•</span>
            <span>✓ Just $1 per sale</span>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className={styles.problemSection}>
        <div className={styles.problemContent}>
          <h2>Selling locally shouldn't feel sketchy.</h2>
          <p>Marketplace apps are crowded with resellers, spam, and ghosting. Clearout was built differently.</p>
          <p>Every user is verified.<br/>
          Every listing is personal.<br/>
          Every meetup stays local.</p>
          <p><strong>No chaos. No corporate sellers. Just $1 when you sell.</strong></p>
        </div>
      </section>

      {/* How It Works */}
      <section className={styles.howItWorks}>
        <h2>Simple. Local. Done.</h2>
        <div className={styles.steps}>
          <div className={styles.step}>
            <div className={styles.stepIcon}>✅</div>
            <div className={styles.stepNumber}>1</div>
            <h3>Verify</h3>
            <p>Create an account and verify your identity. Students can use their school email.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>📸</div>
            <div className={styles.stepNumber}>2</div>
            <h3>Post</h3>
            <p>List everyday items in seconds. Personal items only. Under $500.</p>
          </div>
          <div className={styles.step}>
            <div className={styles.stepIcon}>🤝</div>
            <div className={styles.stepNumber}>3</div>
            <h3>Meet</h3>
            <p>Connect, meet locally, and mark as sold. That's it.</p>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className={styles.features}>
        <h2>Not another marketplace.</h2>
        <div className={styles.featuresGrid}>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🔒</div>
            <h3>Verified Community</h3>
            <p>ID required. No anonymous accounts.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>🚫</div>
            <h3>No Resellers</h3>
            <p>No businesses. No bulk sellers.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>💸</div>
            <h3>Simple Pricing</h3>
            <p>Free to list. Just $1 when you sell. Boost listings for $1.</p>
          </div>
          <div className={styles.feature}>
            <div className={styles.featureIcon}>📍</div>
            <h3>Local Only</h3>
            <p>Surrey & Vancouver. Always.</p>
          </div>
        </div>
      </section>

      {/* Brand Statement */}
      <section className={styles.brandStatement}>
        <h2>Clear space. Pass it forward.</h2>
        <p>That chair you don't use.</p>
        <p>The jacket you forgot about.</p>
        <p>The desk you're replacing.</p>
        <p><strong>Someone nearby could use it.</strong></p>
        <p>Clearout helps everyday people turn clutter into value — safely, locally, simply.</p>
      </section>

      {/* Pricing Section */}
      <section className={styles.pricingSection}>
        <h2>Simple, Transparent Pricing.</h2>
        <div className={styles.pricingSteps}>
          <div className={styles.pricingStep}>
            <div className={styles.pricingNumber}>$0</div>
            <h3>List for Free</h3>
            <p>Post as many items as you want. No upfront costs. No hidden fees.</p>
          </div>
          <div className={styles.pricingStep}>
            <div className={styles.pricingNumber}>$1</div>
            <h3>Featured Boost</h3>
            <p>Make your listing stand out at the top of search results for 24 hours.</p>
          </div>
          <div className={styles.pricingStep}>
            <div className={styles.pricingNumber}>$1</div>
            <h3>Per Sale</h3>
            <p>Only pay $1 when your item sells. No listing fees. No percentages.</p>
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className={styles.trustSection}>
        <h2>Built for Trust.</h2>
        <p>We manually review new accounts.</p>
        <p>We limit active listings.</p>
        <p>We remove business sellers.</p>
        <p><strong>Clearout stays clean because we keep it that way.</strong></p>
      </section>

      {/* Safety Message */}
      <section className={styles.safetyMessage}>
        <div className={styles.safetyIcons}>
          <div className={styles.safetyItem}>
            <div className={styles.safetyIcon}>☕</div>
            <div className={styles.safetyLabel}>Meet in Public</div>
            <div className={styles.safetyDescription}>Coffee shops, libraries, community centers</div>
          </div>
          <div className={styles.safetyItem}>
            <div className={styles.safetyIcon}>✅</div>
            <div className={styles.safetyLabel}>Verified Sellers</div>
            <div className={styles.safetyDescription}>Every user is ID verified before posting</div>
          </div>
          <div className={styles.safetyItem}>
            <div className={styles.safetyIcon}>💬</div>
            <div className={styles.safetyLabel}>Stay Connected</div>
            <div className={styles.safetyDescription}>Message through the app, arrange safely</div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className={styles.finalCta}>
        <h2>Ready to Clearout?</h2>
        <p>Join Surrey & Vancouver's verified digital yard sale.</p>
        
        <div className={styles.heroButtons}>
          <Link href="/login" className="btn-primary">Create Account</Link>
          <Link href="/browse" className="btn-secondary">Browse Listings</Link>
        </div>

        <p className={styles.footerNote}>Clearout is currently local to Surrey & Vancouver.</p>
      </section>

      {/* Footer */}
      <footer className={styles.footer}>
        <p>&copy; 2026 Clearout. Surrey & Vancouver's Verified Digital Yard Sale.</p>
      </footer>
    </div>
  )
}
