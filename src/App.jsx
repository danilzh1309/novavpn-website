import './App.css'

const plans = [
  {
    name: 'Free',
    price: '$0',
    period: 'forever',
    description: 'A simple way to get started.',
    features: ['Basic VPN access', 'Standard connection', 'Essential protection'],
    button: 'Get started',
    featured: false,
  },
  {
    name: 'Premium',
    price: '$4.50',
    period: '/ month',
    description: 'More freedom for everyday browsing.',
    features: ['Premium server access', 'Enhanced connection', 'More server locations', 'Priority support'],
    button: 'Choose Premium',
    featured: true,
  },
  {
    name: 'Gaming',
    price: '$5.99',
    period: '/ month',
    description: 'Built with gamers in mind.',
    features: ['Gaming server access', 'Latency-focused routing', 'Stable connection', 'Gaming profiles'],
    button: 'Choose Gaming',
    featured: false,
  },
]

function App() {
  return (
    <div className="site">
      <header className="navbar">
        <a className="brand" href="#">
          <span className="brand-icon">N</span>
          <span>NOVA<span className="brand-light">VPN</span></span>
        </a>

        <nav>
          <a href="#features">Features</a>
          <a href="#servers">Servers</a>
          <a href="#pricing">Pricing</a>
        </nav>

        <a className="nav-button" href="#pricing">Get started <span>↗</span></a>
      </header>

      <main>
        <section className="hero">
          <div className="hero-glow"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="live-dot"></span>
              YOUR CONNECTION, YOUR CONTROL
            </div>

            <h1>
              The internet,<br />
              without <span>limits.</span>
            </h1>

            <p className="hero-description">
              Discover a better way to connect. NovaVPN is designed
              for everyday browsing, digital freedom and gaming.
            </p>

            <div className="hero-actions">
              <a className="primary-button" href="#pricing">Explore plans <span>→</span></a>
              <a className="secondary-button" href="#features">Discover NovaVPN</a>
            </div>

            <div className="hero-note">
              <span>✦</span> One service. More possibilities.
            </div>
          </div>

          <div className="orbital">
            <div className="orbit orbit-one"></div>
            <div className="orbit orbit-two"></div>
            <div className="orbit orbit-three"></div>
            <div className="planet">
              <div className="planet-inner">N</div>
            </div>
            <span className="orbit-label label-one">PRIVACY</span>
            <span className="orbit-label label-two">FREEDOM</span>
            <span className="orbit-label label-three">GAMING</span>
          </div>

          <div className="hero-bottom">
            <span>01 / NOVA EXPERIENCE</span>
            <span>SCROLL TO EXPLORE ↓</span>
          </div>
        </section>

        <section className="features section" id="features">
          <div className="section-heading">
            <span className="section-tag">WHY NOVAVPN</span>
            <h2>Connection made <span>simple.</span></h2>
            <p>Everything you need for a more flexible online experience.</p>
          </div>

          <div className="feature-grid">
            <article className="feature-card">
              <div className="feature-icon">◈</div>
              <h3>Privacy first</h3>
              <p>A service designed with your online privacy in mind.</p>
              <span className="card-number">01</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">◎</div>
              <h3>Global network</h3>
              <p>Explore planned server locations across multiple regions.</p>
              <span className="card-number">02</span>
            </article>

            <article className="feature-card">
              <div className="feature-icon">ϟ</div>
              <h3>Gaming ready</h3>
              <p>Gaming-focused profiles designed around stable connections.</p>
              <span className="card-number">03</span>
            </article>
          </div>
        </section>

        <section className="servers section" id="servers">
          <div className="server-panel">
            <div>
              <span className="section-tag">EXPLORE THE NETWORK</span>
              <h2>Your world.<br /><span>More connected.</span></h2>
              <p>
                NovaVPN is preparing server locations in Europe,
                North America and other regions.
              </p>
              <a href="#pricing" className="text-link">Explore membership <span>→</span></a>
            </div>

            <div className="network-visual">
              <div className="network-ring ring-a"></div>
              <div className="network-ring ring-b"></div>
              <div className="network-center">N</div>
              <span className="node node-a"></span>
              <span className="node node-b"></span>
              <span className="node node-c"></span>
              <span className="node node-d"></span>
              <span className="node node-e"></span>
              <span className="network-caption">NOVA NETWORK</span>
            </div>
          </div>
        </section>

        <section className="pricing section" id="pricing">
          <div className="section-heading">
            <span className="section-tag">SIMPLE MEMBERSHIP</span>
            <h2>Choose your <span>connection.</span></h2>
            <p>Find the plan that fits your everyday needs.</p>
          </div>

          <div className="pricing-grid">
            {plans.map((plan) => (
              <article className={`price-card ${plan.featured ? 'featured' : ''}`} key={plan.name}>
                {plan.featured && <div className="popular">MOST POPULAR</div>}
                <h3>{plan.name}</h3>
                <p className="plan-description">{plan.description}</p>
                <div className="price">{plan.price}<span>{plan.period}</span></div>
                <div className="price-divider"></div>
                <ul>
                  {plan.features.map((feature) => (
                    <li key={feature}><span>✓</span>{feature}</li>
                  ))}
                </ul>
                <a className={plan.featured ? 'primary-button plan-button' : 'secondary-button plan-button'} href="#download">
                  {plan.button} <span>→</span>
                </a>
              </article>
            ))}
          </div>
          <p className="pricing-note">Displayed prices are planned USD pricing. Payments and subscription activation are not available yet.</p>
        </section>

        <section className="download section" id="download">
          <div className="download-box">
            <span className="section-tag">THE NEXT STEP</span>
            <h2>Welcome to the <span>Nova era.</span></h2>
            <p>NovaVPN is under development. Follow our progress as we prepare the service.</p>
            <a className="primary-button" href="mailto:support@novavpn.com">Contact us <span>↗</span></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <a className="brand" href="#">
          <span className="brand-icon">N</span>
          <span>NOVA<span className="brand-light">VPN</span></span>
        </a>
        <span>© 2026 NovaVPN. All rights reserved.</span>
        <a href="mailto:support@novavpn.com">Support</a>
      </footer>
    </div>
  )
}

export default App
