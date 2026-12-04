import { Header } from '@/components/Header';
import { LeadForm } from '@/components/LeadForm';
import { QuickForm } from '@/components/QuickForm';
import { FooterWave, ReserveContour, ReserveWave, Sections } from '@/components/Sections';
import { SiteEffects } from '@/components/SiteEffects';
import { EMAIL, WHATSAPP, WHATSAPP_DISPLAY } from '@/lib/site';

export default function Home() {
  return (
    <>
      <Header />

      <section className="hero" id="top">
        <div className="hero-stage">
          <div className="crown-film">
            <video id="crownVid" autoPlay muted loop playsInline poster="/media/crown-poster.jpg"><source src="/media/crown-spin.mp4" type="video/mp4" /></video>
          </div>
          <h1>The Regal <em>Inn</em></h1>
          <div className="place">Prini · Manali · Himachal Pradesh</div>
        </div>
        <div className="hero-foot">
          <div className="wrap">
            <figure className="hero-quote">
              <blockquote><p>&ldquo;We believe hospitality is about making people feel at home, through genuine care, thoughtful details and the warmth of a welcome that stays with them.&rdquo;</p></blockquote>
              <figcaption>The Suvin Hospitality Approach</figcaption>
            </figure>
            <QuickForm />
          </div>
        </div>
      </section>

      <Sections />

      <section className="reserve" id="reserve">
        <ReserveContour />
        <ReserveWave />
        <div className="wrap">
          <div className="intro">
            <div className="label rv">Reservations</div>
            <h2 className="rv">Tell us <em>when you&apos;ll come.</em></h2>
            <p className="rv">Share your dates and a way to reach you. Your message goes straight to our front desk on WhatsApp, and we&apos;ll come back to you with availability and the best rate, usually within the hour.</p>
            <ul className="perks rv">
              <li>Best rate when you book with us directly</li>
              <li>No payment now; nothing is charged online</li>
              <li>Prefer to talk? <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">WhatsApp {WHATSAPP_DISPLAY}</a> or write to <a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
            </ul>
            <img className="rv" src="/media/crown-mark.png" alt="" />
          </div>
          <LeadForm />
        </div>
      </section>

      <footer>
        <FooterWave />
        <div className="wrap">
          <div className="top">
            <div>
              <a className="mark" href="#top"><img src="/media/crown-mark.png" alt="" /><b>The Regal Inn</b></a>
              <p className="managed">Managed by Suvin Hospitality Pvt. Ltd.</p>
            </div>
            <div>
              <h4>Write or call</h4>
              <ul>
                <li><a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noopener">WhatsApp {WHATSAPP_DISPLAY}</a></li>
                <li><a href={`tel:+${WHATSAPP}`}>Call {WHATSAPP_DISPLAY}</a></li>
                <li><a href={`mailto:${EMAIL}`}>{EMAIL}</a></li>
                <li>Front desk, 24 hours</li>
              </ul>
            </div>
            <div>
              <h4>Find us</h4>
              <ul><li>Near Old Green Tax Barrier</li><li>V.P.O. Prini, Manali</li><li>Distt. Kullu, H.P. 175143</li></ul>
            </div>
          </div>
          <div className="bot"><span>© {new Date().getFullYear()} The Regal Inn, Manali</span><span>Suvin Hospitality Pvt. Ltd.</span></div>
        </div>
      </footer>

      <SiteEffects />
    </>
  );
}
