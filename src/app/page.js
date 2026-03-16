import Header from '@/components/Header/header';
import Footer from '@/components/Footer/footer';

export default function Home() {
  return (
    <main>
      <Header />
      <div style={{ minHeight: '100px', backgroundColor: '#0d1b2a' }}></div>
      <Footer />
    </main>
  );
}
