"use client";

import CommonLayout from "@/src/app/components/CommonLayout";
import "../styles/about-us.css";

export default function AboutUs() {
  return (
    <CommonLayout navbarTheme="white">
      <div className="about-us-container">
        {/* HERO SECTION: The Story */}
        <section className="about-hero">
          <header className="hero-header">
            <span className="eyebrow">Our Story</span>
            <h1 className="entry_title">Beyond the 9-to-5</h1>
            <h2 className="entry_sub_title">
              Two Engineers. One Camera. Endless Horizons.
            </h2>
          </header>

          <div className="section-content">
            <p>
              By day, we navigate the structured complexities of the corporate
              world, but our true North has always been defined by the thrill of
              the open road. What began as a shared hobby between two 9-to-5
              professionals has evolved into a mission to document the beauty we
              find beyond the office walls.
            </p>
            <p>
              Currently based in the vibrant heart of the{" "}
              <strong>San Francisco Bay Area</strong>, we’ve launched our{" "}
              <a href="https://www.youtube.com/@shubhaatales" target="_blank">
                YouTube
              </a>{" "}
              channel to showcase the diverse landscapes and hidden gems of the
              United States through our unique lenses. Our goal is to prove that
              even within the hustle of a career, there is always room for
              exploration, storytelling, and the pursuit of a life
              well-traveled.
            </p>
          </div>
        </section>

        {/* ORIGIN SECTION: The "Why" */}
        <section className="about-origin">
          <div className="origin-card">
            <div className="origin-text">
              <h3>The South India Chapters</h3>
              <p>
                Our journey truly took flight in 2023. After getting married and
                relocating from North India to the South, we were captivated by
                the region's beauty but faced a language barrier in travel
                content. Most vlogs were in local languages, leaving a gap for
                Hindi speakers. We decided to bridge that gap, providing
                insights on stays, logistics, and travel tips for anyone looking
                to explore the heritage of the South.
              </p>
            </div>
          </div>
        </section>

        {/* FOUNDERS SECTION */}
        <section className="about-section founder-section">
          <h2 className="section-title">Meet the Creators</h2>
          <div className="founder-grid">
            {/* Aastha */}
            <div className="founder-card">
              <div className="image-wrapper">
                <img src="/images/aastha.jpg" alt="Aastha" />
              </div>
              <div className="card-body">
                <h3>Aastha</h3>
                <p>
                  A Senior Software Engineer with a keen eye for scenic views
                  and cinematic compositions. Aastha is the architect of this
                  website and the primary author behind our travel guides,
                  blending technical precision with a wanderer’s soul. she
                  ensures our itineraries are packed with every must-see spot,
                  believing that every location has a story worth capturing. If
                  it’s on the map, it’s on her list.
                </p>
              </div>
            </div>

            {/* Shubham */}
            <div className="founder-card">
              <div className="image-wrapper">
                <img src="/images/shubham.jpg" alt="Shubham" />
              </div>
              <div className="card-body">
                <h3>Shubham</h3>
                <p>
                  A tech enthusiast who finds as much joy in videography as he
                  does in code. From DSLR mastery to piloting drones, Shubham is
                  the eye behind the lens, capturing every landscape in vivid
                  detail. He loves bike trips(see our Ladakh series) or car
                  trips or anything where he can drive. Also he is the investor
                  of all fancy gadgets we own.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* YOUTUBE SHOWCASE */}
        <section className="about-section video-showcase">
          <div className="video-header">
            <h2>See the World Through Our Lenses</h2>
            <p>Catch a glimpse of our latest adventures on YouTube.</p>
          </div>

          <div className="video-responsive-wrapper">
            <iframe
              width="100%"
              height="100%"
              src="https://www.youtube.com/embed/6t8ESGXnL9c"
              title="YouTube video player"
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowFullScreen
            ></iframe>
          </div>

          <div className="cta-wrapper">
            <a
              href="https://www.youtube.com/@YOUR_CHANNEL_HANDLE"
              target="_blank"
              rel="noopener noreferrer"
              className="youtube-btn"
            >
              Subscribe to our Channel
            </a>
          </div>
        </section>
      </div>
    </CommonLayout>
  );
}
