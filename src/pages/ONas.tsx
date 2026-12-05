import type { CSSProperties } from 'react'
import { CDN } from '../config'
import podpis from '../assets/podpis.png'

// The page's three text styles: small label, body text and large light display text
// (the same label/heading styles used on the other pages).
const eyebrow: CSSProperties = {
  fontSize: '0.65rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#a8a29e',
  margin: '0 0 1.5rem',
}
const text: CSSProperties = { fontSize: '1rem', color: '#57534e', lineHeight: 1.85, margin: 0 }
const display: CSSProperties = {
  fontSize: 'clamp(1.75rem, 3vw, 2.75rem)',
  fontWeight: 300,
  letterSpacing: '-0.02em',
  lineHeight: 1.25,
  color: '#1c1917',
  margin: 0,
}

// Narrow centered column, so lines stay a comfortable length to read
const narrow: CSSProperties = { maxWidth: '40rem', margin: '0 auto', padding: '0 2rem' }

const column: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1.5rem' }

export default function ONas() {
  return (
    <div className="m-pb" style={{ paddingBottom: '5rem' }}>

      {/* 1 — Story beside the portrait */}
      <section
        className="m-stack m-page"
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '6rem 2rem',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '6rem',
          alignItems: 'center',
        }}
      >
        <div style={column}>
          <div>
            <p style={eyebrow}>O nás</p>
            <h1 style={{ ...display, marginBottom: '1rem' }}>Můj příběh</h1>
          </div>
          <p style={text}>
            Jmenuji se Filip Kopáček a Truhlářstvím za štěstím jsem v myšlenkách začal tvořit již v roce 2021. V té době jsem měl za sebou dva roky v truhlářské dílně, kde jsem se řemeslu začal učit od nuly. Ale pojďme úplně na začátek.
          </p>
          <p style={text}>
            Narodil jsem se v Táboře a vyrůstal v Jihlavě, kde jsem vystudoval ochranu životního prostředí a ekologii. Následně jsem proplouval životem, žil v Praze i v Berlíně, až se v mých 26 letech vše otočilo.
          </p>
          <p style={text}>
            Po mnoha různých pracovních zkušenostech, které jsem do té doby prožil, jsem díky vánočnímu dárku zavítal do truhlářské dílny, abych si na jeden den zkusil práci se dřevem, která mě odjakživa lákala. Po tomto dni mi byla nabídnuta práce a já ji bez váhání přijal. To hlavní ale přišlo o rok později, kdy jsem nastoupil do dílny, ve které jsem strávil dalších pět let. Tam jsem se naučil vše, co truhlařina nabízí, a pochopil, že právě toto řemeslo je to, co jsem v životě hledal.
          </p>
          <p style={text}>
            Chtěl jsem vyrábět nábytek po svém – pečlivěji, kvalitněji a s využitím nových principů. Původní zázemí mi už v mém rozletu nestačilo, a tak jsem se rozhodl jít vlastní cestou.
          </p>
          <p style={text}>
            Vize, kterou jsem nosil v hlavě, se stala skutečností v roce 2024, kdy jsem otevřel vlastní dílnu.
          </p>
        </div>

        <div className="m-onas-side">
          <img
            src={`${CDN}/images/filipo.jpg`}
            alt="Filip Kopáček"
            className="m-onas-img"
            style={{ width: '100%', aspectRatio: '4 / 5', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </section>

      {/* 2 — The workshop today: laid out like "Čemu věřím" below (centered, framed by a thin line) */}
      <section style={{ borderTop: '1px solid #e7e5e4', padding: '5rem 0' }}>
        <div style={{ ...narrow, maxWidth: '44rem', textAlign: 'center' }}>
          <p style={eyebrow}>Dnes</p>
          <div style={column}>
            <p style={text}>
              Dnes pod značkou Truhlářstvím za štěstím vyrábíme veškerý vestavný nábytek na míru. Úzce spolupracujeme s architekty a designéry, kteří nám pomáhají porozumět prostoru tak, aby byl výsledný projekt šitý na míru konkrétním lidem i jejich domovu.
            </p>
            <p style={text}>
              Naši práci podtrhuje spolehlivost kování značky Hettich, které se po mnoha zkušenostech stalo pevným standardem všech našich realizací.
            </p>
            <p style={text}>
              Tvorba nábytku pro váš domov je pro mě srdeční záležitostí a každá realizace je zároveň i dalším krokem v budování mého snu.
            </p>
          </div>
        </div>
      </section>

      {/* 3 — What I believe: framed by thin lines, same background as the page */}
      <section
        style={{
          borderTop: '1px solid #e7e5e4',
          borderBottom: '1px solid #e7e5e4',
          padding: '5rem 0',
        }}
      >
        <div style={{ ...narrow, maxWidth: '44rem', textAlign: 'center' }}>
          <p style={eyebrow}>Čemu věřím</p>
          <p style={text}>
            V dnešní době, kdy je trh přesycen rychlými a levnými řešeními, se vracím k základům. Věřím, že nábytek by neměl být jen spotřebním zbožím, ale součást domova, která stárne s vámi. Moje práce není o tom vyrobit co nejvíce kusů za co nejkratší čas. Je o důkladnosti a jistotě, že nábytek, který jsem namontoval, bude fungovat hladce i za dvacet let.
          </p>
          {/* Short centered rule separating the text from the motto */}
          <div style={{ width: '2.5rem', height: '1px', backgroundColor: '#d6d3d1', margin: '2.5rem auto' }} />
          <p style={{ fontSize: '1.3rem', fontWeight: 300, lineHeight: 1.5, color: '#1c1917', margin: 0 }}>
            „Nedělám nic, pod co bych se nebyl ochoten podepsat vlastním jménem.“
          </p>
        </div>
      </section>

      {/* 4 — Thanks and signature */}
      <section style={{ ...narrow, paddingTop: '6rem', textAlign: 'center' }}>
        <p style={text}>
          Jsem vděčný, že mohu díky vám dělat práci, která mě naplňuje, a společně s vámi vytvářet místa, kam se budete rádi vracet.
        </p>
        <p style={{ ...text, marginTop: '1rem' }}>Děkuji vám za důvěru.</p>
        <img
          src={podpis}
          alt="Podpis Filip Kopáček"
          style={{ display: 'block', width: '132px', height: 'auto', margin: '2rem auto 0' }}
        />
      </section>

    </div>
  )
}
