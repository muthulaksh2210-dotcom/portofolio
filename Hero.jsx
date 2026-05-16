function Hero() {
    return (
        <section className="hero" id="about">
            <div>
                <div className="hero-badge">available for hire</div>
                <h1 className="hero-name">
                    <span className="grad">Muthu lakshmi</span><br />
                    Full Stack Dev.
                </h1>
                <p className="hero-bio">
                    I build fast, scalable web apps — from pixel-perfect UIs to APIs.
                </p>

                <div className="hero-cta">
                    <a href="#contact" className="btn-glow">Get in touch</a>
                    <a href="/resume.pdf" className="btn-glass">Download CV</a>
                </div>
            </div>

            <div className="hero-avatar">ML</div>
        </section>
    );
}

export default Hero;