import { ARABIC } from './arabic.js';

const Arabic = ({ word }) => {
  const a = ARABIC[word];
  return (
    <svg
      role="img"
      lang="ar"
      aria-label={word}
      width={a.w}
      height={a.h}
      viewBox={`0 0 ${a.w} ${a.h}`}
      style={`flex: none; margin: ${Math.min(0, 28 - a.h)}px 0 ${-a.below}px`}
    >
      <path d={a.d} fill="#3d4aa3" />
    </svg>
  );
};

// One chapter's card in the full story. On short phones (.tight in site.css) its text is one line with a "more" button,
// so the card never covers the character. Without `v` it is only there to be measured.
export const Card = ({ c, v }) => (
  <section
    class={v && v.open ? 'card open' : 'card'}
    aria-live={v && 'polite'}
    style="position: absolute; left: 48px; top: 16%; width: 380px; box-sizing: border-box; padding: 22px 24px 24px; background: #ffffff; box-shadow: 6px 6px 0 #12183a"
  >
    <div style="display: flex; justify-content: space-between; align-items: baseline; gap: 12px">
      <h2 class="title" style="margin: 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 50px; line-height: 0.95">
        {c.title}
      </h2>
      <Arabic word={c.ar} />
    </div>
    <p style="margin: 12px 0 0; font-size: 17px; line-height: 1.45; font-weight: 600">{c.lead}</p>
    <div class="body">
      <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.5">{c.text}</p>
      <button class="more" onClick={v && v.toggle} aria-expanded={v && v.open} aria-label={v && v.open ? 'Show less text' : 'Show all the text'}>
        {v && v.open ? 'less' : 'more'}
      </button>
    </div>
    <div class="acts" style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
      <button
        class="b2"
        onClick={v && v.act}
        style="min-height: 46px; padding: 0 18px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
      >
        {c.action}
      </button>
      {c.more && (
        <button
          class="b3"
          onClick={v && v.readMore}
          style="min-height: 46px; margin: 0; padding: 0 16px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font-size: 16px; font-weight: 500"
        >
          Read more
        </button>
      )}
    </div>
  </section>
);
