import NavBar from '@/components/NavBar';
import Footer from '@/components/Footer';
import ContactForm from '@/components/ContactForm';
import { studio } from '@/data/studio';

export const metadata = { title: 'Contact · Neural Nexus Studios' };

export default function ContactPage() {
  return (
    <main>
      <NavBar />
      <section className="container py-16 sm:py-24">
        <h1 className="text-3xl font-bold text-foreground">Contact</h1>
        <p className="mt-4 max-w-2xl text-muted-foreground">
          Write to <a href={`mailto:${studio.email}`}>{studio.email}</a>, or fill this in and it opens in your email app, ready to send.
        </p>
        <ContactForm email={studio.email} />
      </section>
      <Footer />
    </main>
  );
}
