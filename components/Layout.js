import Head from 'next/head';
import Header from './Header';
import Footer from './Footer';

export default function Layout({ children }) {
  return (
    <>
      <Head>
        <title>Mahendrwada Sri Rama Chandra Murthy</title>
        <meta name="description" content="Official site of Mahendrwada Sri Rama Chandra Murthy — musician, teacher, artist." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      <Header />
      <main className="container">{children}</main>
      <Footer />
    </>
  );
}