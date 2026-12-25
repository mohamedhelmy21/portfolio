import { DEEP } from './content.js';

const H = ({ children }) => (
  <h3 style="margin: 30px 0 10px; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 30px; line-height: 1.1">{children}</h3>
);
const Arrow = () => (
  <svg class="arw" width="20" height="20" viewBox="0 0 5 5" aria-hidden="true" shape-rendering="crispEdges">
    <path d="M0 2h3V1h1v1h1v1H4v1H3V3H0z" fill="#12183a" />
    <path d="M2 0h1v1H2zM2 4h1v1H2z" fill="#12183a" />
  </svg>
);

const Pairs = ({ of }) => (
  <dl class="facts">
    {of.map((f) => (
      <div key={f.h + f.t}>
        <dt>{f.h}</dt>
        <dd>{f.t}</dd>
      </div>
    ))}
  </dl>
);

// "How I built it": the engineering behind one project
export const Deep = ({ v }) => {
  const d = DEEP[v.deep],
    park = ['assistant', 'map', 'website', 'guest'].includes(v.deep);
  return (
    <>
      <p style="margin: 0; max-width: 62ch; font-size: 17px; line-height: 1.55">{d.line}</p>
      <p style="margin: 8px 0 0; font-size: 15px; line-height: 1.5; color: #3a4170">{d.stack}</p>
      <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
        {(d.links || []).map((l) => (
          <a
            key={l.url}
            class="b1"
            href={l.url}
            target="_blank"
            rel="noopener"
            style="display: flex; align-items: center; min-height: 46px; box-sizing: border-box; padding: 0 18px; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600; text-decoration: none"
          >
            {l.go}
          </a>
        ))}
        <button
          class="b3"
          onClick={park ? v.openPark : v.openWork}
          style="min-height: 46px; padding: 0 18px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font-size: 16px; font-weight: 600"
        >
          {park ? 'All four park apps' : 'See all the work'}
        </button>
      </div>

      {d.apps && (
        <ul class="apps">
          {d.apps.map((a) => {
            const app = DEEP[a.deep];
            return (
              <li key={a.deep}>
                <h3>{app.name}</h3>
                <p>{a.t}</p>
                <div>
                  <button class="b2" onClick={v.openApp(a.deep)} aria-label={'How I built it: ' + app.name}>
                    How I built it
                  </button>
                  <a href={app.links[0].url} target="_blank" rel="noopener">
                    {app.links[0].go}
                  </a>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {d.routes && (
        <>
          <H>{d.routes.h}</H>
          <p style="margin: -4px 0 12px; font-size: 15px; line-height: 1.5; color: #3a4170">{d.routes.t}</p>
          <ul class="routes">
            {d.routes.list.map((r) => (
              <li key={r.from}>
                <span>{r.from}</span>
                <Arrow />
                <b>{r.to}</b>
              </li>
            ))}
          </ul>
        </>
      )}
      {d.flow && (
        <>
          <H>{d.how}</H>
          <ol class="flow">
            {d.flow.map((s, i) => (
              <li key={s.h}>
                {i > 0 && <Arrow />}
                <div class="box">
                  <b>{s.h}</b>
                  {s.t && <span>{s.t}</span>}
                  {s.chain && (
                    <ol class="chain">
                      {s.chain.map((c, k) => (
                        <li key={c}>
                          {k > 0 && <i>if that’s unavailable</i>}
                          <b>{c}</b>
                        </li>
                      ))}
                    </ol>
                  )}
                  {s.or && (
                    <>
                      <i>{s.orText}</i>
                      <b>{s.or}</b>
                    </>
                  )}
                </div>
              </li>
            ))}
          </ol>
        </>
      )}

      <H>{d.whyTitle || 'Why I built it this way'}</H>
      <Pairs of={d.why} />

      {d.facts && (
        <>
          <H>{d.factsTitle || 'The result'}</H>
          {d.factsNote && <p style="margin: -4px 0 12px; font-size: 15px; line-height: 1.5; color: #3a4170">{d.factsNote}</p>}
          <Pairs of={d.facts} />
        </>
      )}
      {d.note && <p style="margin: 22px 0 0; font-size: 14px; line-height: 1.5; color: #3a4170">{d.note}</p>}
    </>
  );
};
