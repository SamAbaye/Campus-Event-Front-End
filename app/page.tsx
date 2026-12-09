import Link from "next/link";

export default function HomePage() {
  return (
    <main className="hero-wrap">
      <section className="hero">
        <div className="hero-copy">
          <span className="eyebrow"><span className="live-dot" /> YOUR CAMPUS, YOUR CALENDAR</span>
          <h1>Make room for<br /><span>something great.</span></h1>
          <p>Find your people, learn something new, and make the most of every moment on campus.</p>
          <div className="hero-actions"><Link className="button button-dark" href="/events">Explore events <span>↗</span></Link><Link className="text-link" href="/create">Host an event <span>→</span></Link></div>
          <div className="hero-note"><span className="avatar-stack"><i>✦</i><i>↗</i><i>●</i></span><span>Good things happen when we get together.</span></div>
        </div>
        <div className="hero-art" aria-label="Illustration of campus event posters">
          <div className="sun-disc" /><div className="art-sticker sticker-one">MAKE<br />SOME<br />NOISE</div><div className="art-sticker sticker-two">CAMPUS<br /><b>AFTER<br />HOURS</b></div><div className="art-orbit">✳</div><div className="art-caption">GOOD<br />VIBRATIONS <span>✹</span></div><div className="art-ground" /><div className="art-plant plant-a">♣</div><div className="art-plant plant-b">♣</div>
        </div>
      </section>
      <section className="home-lower"><div><span className="eyebrow">THE CAMPUS IS YOURS</span><h2>Pick your next<br />favorite thing.</h2></div><p>From big ideas to little moments, there’s always something worth showing up for.</p><Link href="/events" className="round-arrow" aria-label="Browse events">↗</Link></section>
    </main>
  );
}
