import clsx from 'clsx';
import Link from '@docusaurus/Link';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';
import styles from './index.module.css';

function HomepageHeader() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <header className={clsx('hero hero--primary', styles.heroBanner)}>
      <div className="container">
        <Heading as="h1" className="hero__title">
          {siteConfig.title}
        </Heading>
        <p className="hero__subtitle">{siteConfig.tagline}</p>
        <div className={styles.buttons}>
          <Link
            className="button button--secondary button--lg"
            to="/docs/intro">
            Docusaurus Tutorial - 5min ⏱️
          </Link>
        </div>
      </div>
    </header>
  );
}

export default function Home() {
  const {siteConfig} = useDocusaurusContext();
  return (
    <Layout
      title={`Hello from ${siteConfig.title}`}
      description="Description will go into a meta tag in <head />">
      <HomepageHeader />
      <main>
        <div className={styles.page}>
          <div className={styles.hero}>
            <h2 className={styles.heading}>Welcome to My Knowledge Hub</h2>
            <p className={styles.subheading}>
              This is your personal knowledge management system built with Docusaurus. 
              Organize your thoughts, share your learnings, and build your digital garden.
            </p>
            <div className={styles.links}>
              <Link
                className={styles.primaryLink}
                to="/docs/intro">
                Get Started →
              </Link>
              <Link
                className={styles.secondaryLink}
                to="/blog">
                Read Blog
              </Link>
            </div>
          </div>
        </div>
      </main>
    </Layout>
  );
}
