/* Static sections of the home page, rendered on the server. */

export function Sections() {
  return (
    <>
      <section className="valley" id="valley">
        <svg className="wv down" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,73 C180,91 180,46 360,64 C540,46 540,52 720,34 C900,52 900,6 1080,24 C1260,6 1260,66 1440,48 V0 H0 Z"><animate attributeName="d" dur="15s" repeatCount="indefinite" values="M0,73 C180,91 180,46 360,64 C540,46 540,52 720,34 C900,52 900,6 1080,24 C1260,6 1260,66 1440,48 V0 H0 Z;M0,57 C180,75 180,9 360,27 C540,9 540,50 720,32 C900,50 900,37 1080,55 C1260,37 1260,94 1440,76 V0 H0 Z;M0,73 C180,91 180,46 360,64 C540,46 540,52 720,34 C900,52 900,6 1080,24 C1260,6 1260,66 1440,48 V0 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <picture><source type="image/webp" srcSet="/media/valley-960.webp 960w, /media/valley-1600.webp 1600w, /media/valley-2200.webp 2200w" sizes="100vw" /><img src="/media/valley-2200.jpg" srcSet="/media/valley-960.jpg 960w, /media/valley-1600.jpg 1600w, /media/valley-2200.jpg 2200w" sizes="100vw" alt="Snow peaks above deodar forest near Manali" loading="lazy" decoding="async" className="poster" /></picture>
        <video id="valleyVid" muted loop playsInline preload="none" poster="/media/valley-poster.jpg" aria-hidden="true"></video>
        <a className="credit" href="https://www.pexels.com/video/stunning-aerial-view-of-himalayan-mountains-at-sunset-30778289/" target="_blank" rel="noopener">Film: Ex Route Adventures, Pexels</a>
        <div className="cap wrap rv">
          <div className="label">Prini, Manali · 2,050 m</div>
          <h2>The valley, <em>at your window.</em></h2>
          <p>Wake to the river below and the Pir Panjal above. The light changes on the peaks all day long; the house is built to let you watch it.</p>
        </div>
      </section>
      <section className="house" id="house">
        <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,68 C180,86 180,20 360,38 C540,20 540,42 720,24 C900,42 900,20 1080,38 C1260,20 1260,91 1440,73 V100 H0 Z"><animate attributeName="d" dur="16s" repeatCount="indefinite" values="M0,68 C180,86 180,20 360,38 C540,20 540,42 720,24 C900,42 900,20 1080,38 C1260,20 1260,91 1440,73 V100 H0 Z;M0,30 C180,48 180,9 360,27 C540,9 540,69 720,51 C900,69 900,58 1080,76 C1260,58 1260,80 1440,62 V100 H0 Z;M0,68 C180,86 180,20 360,38 C540,20 540,42 720,24 C900,42 900,20 1080,38 C1260,20 1260,91 1440,73 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <div className="wrap">
          <div>
            <div className="label rv">The house</div>
            <h2 className="rv">Kept small, <em>on purpose.</em></h2>
            <p className="rv">The Regal Inn sits on the old Left Bank road to Naggar, a few minutes past the Green Tax Barrier and far enough from the Mall Road to hear the river. It is run like a family house: the same faces at the door each morning, tea brought before you ask, and a fire laid in the evening.</p>
            <p className="rv">Every stay is looked after by Suvin Hospitality, whose people know the valley by its seasons: when the apples ripen, when the passes open, and which road is quiet today.</p>
            <div className="facts rv">
              <div><b>2,050 m</b><span>above sea level</span></div>
              <div><b>Left Bank</b><span>of the Beas</span></div>
              <div><b>24 hrs</b><span>at the front desk</span></div>
            </div>
          </div>
          <figure className="rv">
            <img src="/media/crown-cushion.jpg" alt="Gold crown set with emeralds and rubies on a green velvet cushion" />
            <figcaption>The crown of the house, our emblem since the first guest.</figcaption>
          </figure>
        </div>
      </section>
      <section className="rooms" id="rooms">
        <svg className="contour" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1"><path d="M-50,120 C200,60 380,220 620,140 S1000,40 1260,150"/><path d="M-50,205 C200,145 380,305 620,225 S1000,125 1260,235"/><path d="M-50,290 C200,230 380,390 620,310 S1000,210 1260,320"/><path d="M-50,375 C200,315 380,475 620,395 S1000,295 1260,405"/><path d="M-50,460 C200,400 380,560 620,480 S1000,380 1260,490"/><path d="M-50,545 C200,485 380,645 620,565 S1000,465 1260,575"/><path d="M-50,630 C200,570 380,730 620,650 S1000,550 1260,660"/><path d="M-50,715 C200,655 380,815 620,735 S1000,635 1260,745"/></g></svg>
        <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,51 C180,69 180,7 360,25 C540,7 540,53 720,35 C900,53 900,49 1080,67 C1260,49 1260,92 1440,74 V100 H0 Z"><animate attributeName="d" dur="17s" repeatCount="indefinite" values="M0,51 C180,69 180,7 360,25 C540,7 540,53 720,35 C900,53 900,49 1080,67 C1260,49 1260,92 1440,74 V100 H0 Z;M0,24 C180,42 180,24 360,42 C540,24 540,93 720,75 C900,93 900,52 1080,70 C1260,52 1260,59 1440,41 V100 H0 Z;M0,51 C180,69 180,7 360,25 C540,7 540,53 720,35 C900,53 900,49 1080,67 C1260,49 1260,92 1440,74 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <div className="wrap">
          <div className="rooms-head">
            <div><div className="label rv">Rooms</div><h2 className="rv">Rooms that <em>hold the view.</em></h2></div>
            <p className="rv">Warm timber, Kullu wool throws and wide windows. Every room faces the mountains; none face the road.</p>
          </div>
          <div className="room-row">
            <article className="room rv"><div className="ph"><picture><source type="image/webp" srcSet="/media/room-1-600.webp 600w, /media/room-1-900.webp 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" /><img src="/media/room-1-900.jpg" srcSet="/media/room-1-600.jpg 600w, /media/room-1-900.jpg 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" alt="Mountain lodge bedroom with a wide window" loading="lazy" decoding="async" /></picture></div>
              <h3>The Regal Suite</h3><div className="meta">Valley view · private balcony · king</div>
              <p>A sitting room by the window, a deep bath, and a balcony that looks straight up at the snowline.</p></article>
            <article className="room rv"><div className="ph"><picture><source type="image/webp" srcSet="/media/room-2-600.webp 600w, /media/room-2-900.webp 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" /><img src="/media/room-2-900.jpg" srcSet="/media/room-2-600.jpg 600w, /media/room-2-900.jpg 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" alt="Calm bedroom with soft linen and a reading lamp" loading="lazy" decoding="async" /></picture></div>
              <h3>Beas Room</h3><div className="meta">River side · king or twin</div>
              <p>Fall asleep to the river; wake to orchards and the far ridge.</p></article>
            <article className="room rv"><div className="ph"><picture><source type="image/webp" srcSet="/media/room-3-600.webp 600w, /media/room-3-900.webp 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" /><img src="/media/room-3-900.jpg" srcSet="/media/room-3-600.jpg 600w, /media/room-3-900.jpg 900w" sizes="(max-width:600px) 92vw, (max-width:900px) 46vw, 30vw" alt="Cosy bedroom with cedar-panelled walls" loading="lazy" decoding="async" /></picture></div>
              <h3>Deodar Room</h3><div className="meta">Forest view · queen</div>
              <p>Snug and cedar-scented: the best seat in the house for a snowfall.</p></article>
          </div>
          <p className="note">Room photographs are stock images standing in for the hotel's own photography.</p>
        </div>
      </section>
      <section className="keyband" id="key">
        <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,29 C180,47 180,10 360,28 C540,10 540,78 720,60 C900,78 900,58 1080,76 C1260,58 1260,78 1440,60 V100 H0 Z"><animate attributeName="d" dur="18s" repeatCount="indefinite" values="M0,29 C180,47 180,10 360,28 C540,10 540,78 720,60 C900,78 900,58 1080,76 C1260,58 1260,78 1440,60 V100 H0 Z;M0,39 C180,57 180,54 360,72 C540,54 540,88 720,70 C900,88 900,24 1080,42 C1260,24 1260,43 1440,25 V100 H0 Z;M0,29 C180,47 180,10 360,28 C540,10 540,78 720,60 C900,78 900,58 1080,76 C1260,58 1260,78 1440,60 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <img src="/media/key.jpg" alt="Brass room key with an enamel fob engraved The Regal Inn, 108" loading="lazy" />
        <div className="cap rv">
          <div className="label">Arrival</div>
          <h2>Your key is <em>waiting.</em></h2>
          <p>Real keys, brass and heavy, handed to you at the door. We'll have the fire lit and the kahwa poured before you've taken your coat off.</p>
          <a className="btn" href="#reserve">Send an enquiry</a>
        </div>
      </section>
      <section className="days" id="days">
        <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,28 C180,46 180,39 360,57 C540,39 540,94 720,76 C900,94 900,40 1080,58 C1260,40 1260,48 1440,30 V100 H0 Z"><animate attributeName="d" dur="14s" repeatCount="indefinite" values="M0,28 C180,46 180,39 360,57 C540,39 540,94 720,76 C900,94 900,40 1080,58 C1260,40 1260,48 1440,30 V100 H0 Z;M0,68 C180,86 180,58 360,76 C540,58 540,69 720,51 C900,69 900,6 1080,24 C1260,6 1260,53 1440,35 V100 H0 Z;M0,28 C180,46 180,39 360,57 C540,39 540,94 720,76 C900,94 900,40 1080,58 C1260,40 1260,48 1440,30 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <div className="wrap">
          <div className="label rv">Days here</div>
          <h2 className="rv">Slow mornings, <em>long valley days.</em></h2>
          <div className="day-grid">
            <div className="day rv">
              <picture><source type="image/webp" srcSet="/media/dining-700.webp 700w, /media/dining-1200.webp 1200w" sizes="(max-width:900px) 92vw, 55vw" /><img src="/media/dining-1200.jpg" srcSet="/media/dining-700.jpg 700w, /media/dining-1200.jpg 1200w" sizes="(max-width:900px) 92vw, 55vw" alt="A bonfire glowing at dusk" loading="lazy" decoding="async" /></picture>
              <h3>At the table</h3>
              <p>River trout, siddu straight from the steamer, slow-cooked dham and apples from the orchards next door. We'll set your table by the window, in the garden or round the bonfire.</p>
              <ul><li>Kahwa at first light<span>Daily</span></li><li>Himachali dham<span>On request</span></li><li>Bonfire dinner<span>Evenings</span></li></ul>
            </div>
            <div className="day two rv">
              <picture><source type="image/webp" srcSet="/media/excursion-600.webp 600w, /media/excursion-1000.webp 1000w" sizes="(max-width:900px) 92vw, 42vw" /><img src="/media/excursion-1000.jpg" srcSet="/media/excursion-600.jpg 600w, /media/excursion-1000.jpg 1000w" sizes="(max-width:900px) 92vw, 42vw" alt="Manali town below snow peaks, framed by deodars" loading="lazy" decoding="async" /></picture>
              <h3>Out in the valley</h3>
              <p>Our front desk plans the days around you, with a car and a local guide whenever you want them.</p>
              <ul><li>Naggar Castle &amp; Roerich Estate<span>Upriver</span></li><li>Solang &amp; Atal Tunnel<span>Snow</span></li><li>Old Manali &amp; Hadimba<span>Heritage</span></li></ul>
            </div>
          </div>
        </div>
      </section>
      <section className="journey" id="journey">
        <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,51 C180,69 180,57 360,75 C540,57 540,85 720,67 C900,85 900,21 1080,39 C1260,21 1260,42 1440,24 V100 H0 Z"><animate attributeName="d" dur="15s" repeatCount="indefinite" values="M0,51 C180,69 180,57 360,75 C540,57 540,85 720,67 C900,85 900,21 1080,39 C1260,21 1260,42 1440,24 V100 H0 Z;M0,76 C180,94 180,39 360,57 C540,39 540,45 720,27 C900,45 900,11 1080,29 C1260,11 1260,79 1440,61 V100 H0 Z;M0,51 C180,69 180,57 360,75 C540,57 540,85 720,67 C900,85 900,21 1080,39 C1260,21 1260,42 1440,24 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
        <div className="wrap">
          <div><div className="label rv">Getting here</div><h2 className="rv">Just past the bustle, <em>on the road to Naggar.</em></h2></div>
          <div className="rv">
            <div className="addr">Near Old Green Tax Barrier,<br />Manali–Nagar Left Bank Main Road, Shuru,<br />V.P.O. Prini, Manali, Distt. Kullu,<br />Himachal Pradesh 175143</div>
            <div className="route">
              <div><b>From Manali</b><span>A short drive down the Left Bank road</span></div>
              <div><b>By air</b><span>Bhuntar Airport, Kullu</span></div>
              <div><b>By bus</b><span>Manali bus stand; we'll collect you</span></div>
              <div><b>Nearby</b><span>Jagatsukh, Naggar, Solang</span></div>
            </div>
            <a className="btn ink" href="https://maps.google.com/?q=Prini+Manali+Himachal+Pradesh+175143" target="_blank" rel="noopener">Open in Google Maps</a>
          </div>
        </div>
      </section>
    </>
  );
}

/* Decorative wave and contour art used by the reservation section and footer. */
export const ReserveContour = () => (
  <svg className="contour" viewBox="0 0 1200 800" preserveAspectRatio="none" aria-hidden="true"><g fill="none" stroke="currentColor" strokeWidth="1"><path d="M-50,120 C200,60 380,220 620,140 S1000,40 1260,150"/><path d="M-50,205 C200,145 380,305 620,225 S1000,125 1260,235"/><path d="M-50,290 C200,230 380,390 620,310 S1000,210 1260,320"/><path d="M-50,375 C200,315 380,475 620,395 S1000,295 1260,405"/><path d="M-50,460 C200,400 380,560 620,480 S1000,380 1260,490"/><path d="M-50,545 C200,485 380,645 620,565 S1000,465 1260,575"/><path d="M-50,630 C200,570 380,730 620,650 S1000,550 1260,660"/><path d="M-50,715 C200,655 380,815 620,735 S1000,635 1260,745"/></g></svg>
);
export const ReserveWave = () => (
  <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,69 C180,87 180,55 360,73 C540,55 540,59 720,41 C900,59 900,7 1080,25 C1260,7 1260,59 1440,41 V100 H0 Z"><animate attributeName="d" dur="16s" repeatCount="indefinite" values="M0,69 C180,87 180,55 360,73 C540,55 540,59 720,41 C900,59 900,7 1080,25 C1260,7 1260,59 1440,41 V100 H0 Z;M0,64 C180,82 180,18 360,36 C540,18 540,44 720,26 C900,44 900,29 1080,47 C1260,29 1260,93 1440,75 V100 H0 Z;M0,69 C180,87 180,55 360,73 C540,55 540,59 720,41 C900,59 900,7 1080,25 C1260,7 1260,59 1440,41 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
);
export const FooterWave = () => (
  <svg className="wv" viewBox="0 0 1440 100" preserveAspectRatio="none" aria-hidden="true"><path d="M0,75 C180,93 180,27 360,45 C540,27 540,45 720,27 C900,45 900,19 1080,37 C1260,19 1260,80 1440,62 V100 H0 Z"><animate attributeName="d" dur="17s" repeatCount="indefinite" values="M0,75 C180,93 180,27 360,45 C540,27 540,45 720,27 C900,45 900,19 1080,37 C1260,19 1260,80 1440,62 V100 H0 Z;M0,40 C180,58 180,8 360,26 C540,8 540,61 720,43 C900,61 900,56 1080,74 C1260,56 1260,87 1440,69 V100 H0 Z;M0,75 C180,93 180,27 360,45 C540,27 540,45 720,27 C900,45 900,19 1080,37 C1260,19 1260,80 1440,62 V100 H0 Z" calcMode="spline" keySplines=".45 0 .55 1;.45 0 .55 1"/></path></svg>
);
