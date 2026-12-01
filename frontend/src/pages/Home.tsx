
import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home-page">
      <section className="home-hero page-wrap">
        <div className="hero-copy">
          <p className="eyebrow"><span className="eyebrow-dot" /> A marketplace that starts with you</p>
          <h1>What you have could be <em>exactly</em> what someone needs.</h1>
          <p className="hero-description">Trade skills, share what you own, and find the people who make a fair exchange feel easy.</p>
          <div className="hero-actions">
            <Link className="button button-dark" to="/listings">Explore the marketplace <span aria-hidden="true">↗</span></Link>
            <Link className="text-link" to="/create-requirement">Post what you need <span aria-hidden="true">→</span></Link>
          </div>
          <div className="hero-proof"><div className="avatar-stack"><span>J</span><span>M</span><span>A</span><span>+</span></div><p><strong>Good things move both ways.</strong><br />Find a match for what you can offer.</p></div>
        </div>
        <div className="hero-visual">
          <img src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?auto=format&fit=crop&w=1100&q=85" alt="People collaborating around a table" />
          <div className="visual-tag tag-top"><span className="tag-icon">↗</span><span><strong>Skill for skill</strong><small>Make an exchange</small></span></div>
          <div className="visual-tag tag-bottom"><span className="online-dot" /><span><strong>A better kind of trade</strong><small>Built on what we can share</small></span></div>
          <span className="visual-sun" aria-hidden="true">✳</span>
        </div>
      </section>

      <section className="quick-start page-wrap" aria-label="Get started">
        <div className="section-heading">
          <div><p className="eyebrow">MAKE YOUR FIRST MOVE</p><h2>Start with what’s on your side.</h2></div>
          <Link className="text-link" to="/listings">See everything <span aria-hidden="true">→</span></Link>
        </div>
        <div className="start-grid">
          <Link className="start-tile tile-offer" to="/create-listing"><span className="tile-number">01 / OFFER</span><span className="tile-icon" aria-hidden="true">↗</span><h3>Share what you have</h3><p>A useful skill, a spare item, or a service you love providing.</p><span className="tile-link">Post an offer <b>→</b></span></Link>
          <Link className="start-tile tile-need" to="/create-requirement"><span className="tile-number">02 / NEED</span><span className="tile-icon" aria-hidden="true">⌕</span><h3>Say what you need</h3><p>Be clear about what would help. The right person may be nearby.</p><span className="tile-link">Post a need <b>→</b></span></Link>
          <Link className="start-tile tile-match" to="/matches"><span className="tile-number">03 / MATCH</span><span className="tile-icon" aria-hidden="true">⟷</span><h3>Meet in the middle</h3><p>Explore people with something to offer and a reason to connect.</p><span className="tile-link">See matches <b>→</b></span></Link>
        </div>
      </section>

      <section className="home-note">
        <div className="page-wrap note-inner"><span className="note-mark" aria-hidden="true">“</span><p>Not everything valuable needs a price tag.<br /><strong>Sometimes the best deal is a good match.</strong></p><Link className="button button-outline" to="/register">Join the exchange <span aria-hidden="true">→</span></Link></div>
      </section>
    </div>
  );
}

export default Home;
