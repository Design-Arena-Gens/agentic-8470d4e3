import Typewriter from '../components/Typewriter';

const STORY = `BLOOD RUN 02:00 Agent Slade crouched behind the burning wreckage, the smell of gasoline and gunpowder thick in the air. His left arm screamed in pain - the bullet wound bleeding through the makeshift bandage. The extraction point was 500 meters through enemy territory. He checked his ammo: 3 rounds left, plus the combat knife sheathed at his side. A burst of automatic gunfire ripped through the metal above him. They were closing in. Slade took a deep breath, then rolled from cover. Two shots - two enemies down. He sprinted to the next position as bullets kicked up dirt at his heels. Suddenly, a shadow moved to his right. Slade pivoted just as the attacker lunged. Steel flashed - too close for gunplay. His knife found the man's throat before the enemy's blade could find his heart. No time to think. The perimeter wall loomed ahead. Almost there. Then the explosion rocked the ground. Slade was airborne, then crashing hard onto concrete. Ears ringing, vision blurred. He saw four figures ap`;

export default function Page() {
  return (
    <main>
      <div className="container">
        <div className="badge" role="status" aria-label="Status">
          <span style={{ width: 8, height: 8, background: 'var(--accent)', display: 'inline-block', borderRadius: 9999 }} />
          LIVE TRANSMISSION // 02:00 ZULU
        </div>
        <h1 className="headline">BLOOD RUN 02:00</h1>
        <div className="byline">Agent Slade ? Field Debrief Extract</div>
        <section className="panel" aria-label="Story content">
          <Typewriter text={STORY} speed={10} />
          <div className="metaRow">
            <span>Ammo: 3 rounds ? Knife: ready</span>
            <span className="kicker">Perimeter breach in progress</span>
          </div>
        </section>
        <div className="footer">
          <a className="cta" href="#">
            Resume at 02:01
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </a>
          <span className="badge">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden>
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5" opacity=".5"/>
              <path d="M8 12l3 3 5-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            Mission Integrity: 87%
          </span>
        </div>
      </div>
    </main>
  );
}
