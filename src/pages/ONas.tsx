import { useState, type CSSProperties } from 'react'
import { CDN } from '../config'
import podpis from '../assets/podpis.png'

// The page's text styles: small label and body text (the same label style used on the other pages).
const eyebrow: CSSProperties = {
  fontSize: '0.65rem',
  letterSpacing: '0.2em',
  textTransform: 'uppercase',
  color: '#a8a29e',
  margin: '0 0 1.5rem',
}
const text: CSSProperties = { fontSize: '1rem', color: '#57534e', lineHeight: 1.85, margin: 0 }

// Narrow centered column, so lines stay a comfortable length to read
const narrow: CSSProperties = { maxWidth: '40rem', margin: '0 auto', padding: '0 2rem' }

const column: CSSProperties = { display: 'flex', flexDirection: 'column', gap: '1.5rem' }

export default function ONas() {
  // Section 2 layout: stacked (one under the other) or side by side (the previous version)
  const [stacked, setStacked] = useState(true)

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
          // Stretch so the photo spans exactly from the "O nás" label to the last line of text
          alignItems: 'stretch',
        }}
      >
        <div style={column}>
          <h1 style={{ ...eyebrow, fontWeight: 400, lineHeight: 1, margin: 0 }}>O nás</h1>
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

        <div className="m-onas-side" style={{ position: 'relative' }}>
          {/* Absolutely positioned, so the text column alone sets the row height and the photo fills it */}
          <img
            src={`${CDN}/images/filipo.jpg`}
            alt="Filip Kopáček"
            className="m-onas-img"
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
          />
        </div>
      </section>

      {/* 2 — The workshop today and what I believe, stacked or side by side (toggle), closed by a thin line */}
      <section style={{ borderTop: '1px solid #e7e5e4', borderBottom: '1px solid #e7e5e4' }}>
        <div
          className="m-stack m-page"
          style={{
            position: 'relative',
            maxWidth: '1280px',
            margin: '0 auto',
            padding: '5rem 2rem',
            display: 'grid',
            gridTemplateColumns: stacked ? '1fr' : '1fr 1fr',
            gap: stacked ? '4rem' : '6rem',
          }}
        >
          <button
            type="button"
            onClick={() => setStacked((s) => !s)}
            title={stacked ? 'Zobrazit vedle sebe' : 'Zobrazit pod sebou'}
            aria-label={stacked ? 'Zobrazit vedle sebe' : 'Zobrazit pod sebou'}
            style={{
              position: 'absolute',
              top: '1.25rem',
              right: '1.25rem',
              width: '22px',
              height: '22px',
              padding: 0,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: 'none',
              border: '1px solid #d6d3d1',
              color: '#a8a29e',
              cursor: 'pointer',
            }}
          >
            {/* Icon shows the layout you switch to */}
            <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor" aria-hidden="true">
              {stacked ? (
                <>
                  <rect x="0" y="0" width="4" height="10" />
                  <rect x="6" y="0" width="4" height="10" />
                </>
              ) : (
                <>
                  <rect x="0" y="0" width="10" height="4" />
                  <rect x="0" y="6" width="10" height="4" />
                </>
              )}
            </svg>
          </button>
          <div>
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

          <div>
            <p style={eyebrow}>Čemu věřím</p>
            <p style={text}>
              V dnešní době, kdy je trh přesycen rychlými a levnými řešeními, se vracím k základům. Věřím, že nábytek by neměl být jen spotřebním zbožím, ale součást domova, která stárne s vámi. Moje práce není o tom vyrobit co nejvíce kusů za co nejkratší čas. Je o důkladnosti a jistotě, že nábytek, který jsem namontoval, bude fungovat hladce i za dvacet let.
            </p>
          </div>
        </div>
      </section>

      {/* 3 — Thanks and signature */}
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
