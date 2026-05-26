import Head from 'next/head';
import Navbar from './Navbar';
import styles from '../styles/Layout.module.css';

export default function Layout({ title, children }) {
  return (
    <div className={styles.page}>
      <Head>
        <title>{title ? `${title} | Pinspire` : 'Pinspire'}</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Navbar />
      <main className={styles.main}>{children}</main>
    </div>
  );
}
