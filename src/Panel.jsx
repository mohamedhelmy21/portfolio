import { Fragment } from 'preact';
import { Deep } from './Deep.jsx';
import cvPage from './assets/cv-page.webp';

// The panel on the right: contact, CV, work, one project, quiz, questions
export const Panel = ({ v }) => (
  <aside
    class={v.isDeep ? 'panel deep' : 'panel'}
    role="dialog"
    aria-label={v.panelName}
    style={`position: absolute; right: 48px; top: 88px; max-height: calc(100% - 200px); width: 440px; box-sizing: border-box; padding: 26px 28px 28px; overflow-y: auto; background: #ffffff; box-shadow: 6px 6px 0 #12183a; width: ${v.panelW}`}
  >
    <div style="display: flex; justify-content: space-between; align-items: center; gap: 12px; margin-bottom: 12px">
      <h2 style="margin: 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 42px; line-height: 1">{v.panelName}</h2>
      <button
        class="b3"
        ref={v.closeRef}
        onClick={v.close}
        style="flex: none; min-height: 44px; padding: 0 14px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font-size: 15px; font-weight: 500"
      >
        Close
      </button>
    </div>

    {v.isContact && (
      <>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
          <a
            class="b2"
            href="https://www.linkedin.com/in/mohamed-hossam-21o"
            target="_blank"
            rel="noopener"
            style="display: flex; align-items: center; min-height: 46px; box-sizing: border-box; padding: 0 18px; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500; text-decoration: none"
          >
            LinkedIn
          </a>
          <a
            class="b2"
            href="https://github.com/mohamedhelmy21"
            target="_blank"
            rel="noopener"
            style="display: flex; align-items: center; min-height: 46px; box-sizing: border-box; padding: 0 18px; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500; text-decoration: none"
          >
            GitHub
          </a>
        </div>
        <p style="margin: 12px 0 0; font-size: 16px; line-height: 1.5; overflow-wrap: anywhere">
          <a href="mailto:mohamedhossam211003@gmail.com" style="font-weight: 600">
            mohamedhossam211003@gmail.com
          </a>
        </p>
        <h3 style="margin: 20px 0 10px; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 28px; line-height: 1.1">
          Send me a message
        </h3>
        <form onSubmit={v.send} onInput={v.keep} style="display: flex; flex-direction: column; gap: 12px">
          <label style="display: flex; flex-direction: column; gap: 4px; font-size: 15px; font-weight: 500">
            Your name
            <input
              name="name"
              defaultValue={v.draft.name}
              type="text"
              autocomplete="name"
              required
              maxlength="100"
              style="box-sizing: border-box; width: 100%; padding: 10px 12px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font: inherit; font-size: 16px"
            />
          </label>
          <label style="display: flex; flex-direction: column; gap: 4px; font-size: 15px; font-weight: 500">
            Your email, so I can reply
            <input
              name="email"
              defaultValue={v.draft.email}
              type="email"
              autocomplete="email"
              required
              maxlength="200"
              style="box-sizing: border-box; width: 100%; padding: 10px 12px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font: inherit; font-size: 16px"
            />
          </label>
          <label style="display: flex; flex-direction: column; gap: 4px; font-size: 15px; font-weight: 500">
            Message
            <textarea
              name="message"
              defaultValue={v.draft.message}
              rows="4"
              required
              maxlength="4000"
              style="box-sizing: border-box; width: 100%; padding: 10px 12px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font: inherit; font-size: 16px; resize: vertical; line-height: 1.5"
            ></textarea>
          </label>
          <input name="botcheck" type="checkbox" tabindex="-1" aria-hidden="true" style="display: none" />
          <button
            class="b1"
            type="submit"
            aria-disabled={v.sending}
            style="min-height: 48px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
          >
            Send message
          </button>
          <p ref={v.noteRef} role="status" style="margin: 0; font-size: 15px; line-height: 1.5; color: #3a4170">
            {v.sendNote}
          </p>
        </form>
      </>
    )}
    {v.isCv && (
      <>
        <div style="display: flex; flex-wrap: wrap; gap: 8px">
          <a
            class="b1"
            href="./Mohamed_Hossam_CV.pdf"
            download="Mohamed_Hossam_CV.pdf"
            style="display: flex; align-items: center; box-sizing: border-box; min-height: 46px; padding: 0 18px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600; text-decoration: none"
          >
            Download PDF
          </a>
          <button
            class="b3"
            onClick={v.openContact}
            style="min-height: 46px; padding: 0 18px; border: 2px solid #12183a; background: #ffffff; color: #12183a; font-size: 16px; font-weight: 600"
          >
            Contact me
          </button>
        </div>
        <div
          tabindex="0"
          role="region"
          aria-label="CV page, scroll sideways on a small screen"
          style="overflow-x: auto; margin-top: 14px; border: 2px solid #12183a"
        >
          <img
            src={cvPage}
            width="1254"
            height="1832"
            alt="Mohamed Hossam's one-page CV: summary, education and certifications, experience, projects, skills and leadership"
            style="display: block; width: 100%; min-width: 660px; height: auto"
          />
        </div>
      </>
    )}
    {v.isWork && (
      <>
        <p style="margin: 0 0 18px; font-size: 16px; line-height: 1.55">What I've built, without the walk.</p>
        <div style="display: flex; flex-direction: column; gap: 10px">
          {v.projects.map((p) => (
            <Fragment key={p.title || p.name || p.h || p.q || p.t}>
              <button
                class="b3"
                onClick={p.open}
                style="text-align: left; padding: 16px 18px; border: 2px solid #12183a; background: #ffffff; color: #12183a"
              >
                <span style="display: block; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 28px; line-height: 1.1">
                  {p.name}
                </span>
                <span style="display: block; margin-top: 4px; font-size: 15px; line-height: 1.45">{p.short}</span>
              </button>
            </Fragment>
          ))}
        </div>
        <h3 style="margin: 22px 0 10px; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 28px; line-height: 1.1">
          Certification
        </h3>
        <button
          class="b3"
          onClick={v.openAzure}
          style="width: 100%; text-align: left; padding: 14px 18px; border: 2px solid #12183a; background: #ffffff; color: #12183a"
        >
          <span style="display: block; font-size: 16px; line-height: 1.4; font-weight: 600">
            Microsoft Certified: Azure Administrator Associate <span style="white-space: nowrap">(AZ-104)</span>
          </span>
          <span style="display: block; margin-top: 4px; font-size: 15px; line-height: 1.45">May 2025</span>
        </button>
        <h3 style="margin: 22px 0 4px; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 28px; line-height: 1.1">
          University projects
        </h3>
        {v.uniWork.map((u) => (
          <Fragment key={u.title || u.name || u.h || u.q || u.t}>
            <a
              href={u.url}
              target="_blank"
              rel="noopener"
              style="display: block; padding: 10px 0; border-bottom: 2px solid #dfe3f7; color: #12183a; text-decoration: none"
            >
              <span style="display: block; font-size: 16px; font-weight: 600; color: #3d4aa3">{u.h}</span>
              <span style="display: block; margin-top: 2px; font-size: 15px; line-height: 1.45">{u.t}</span>
            </a>
          </Fragment>
        ))}
        <p style="margin: 12px 0 0; font-size: 15px; line-height: 1.5">The rest are on GitHub.</p>
        <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 12px">
          <a
            class="b2"
            href="https://github.com/mohamedhelmy21"
            target="_blank"
            rel="noopener"
            style="display: flex; align-items: center; min-height: 46px; padding: 0 18px; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500; text-decoration: none"
          >
            GitHub
          </a>
          <a
            class="b2"
            href="https://www.linkedin.com/in/mohamed-hossam-21o"
            target="_blank"
            rel="noopener"
            style="display: flex; align-items: center; min-height: 46px; padding: 0 18px; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500; text-decoration: none"
          >
            LinkedIn
          </a>
          <button
            class="b1"
            onClick={v.openCv}
            style="min-height: 46px; box-sizing: border-box; padding: 0 18px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
          >
            See my CV
          </button>
        </div>
      </>
    )}

    {v.isDeep && <Deep v={v} />}
    {v.isCase && (
      <>
        <p style="margin: 0 0 16px; font-size: 17px; line-height: 1.55">{v.project.line}</p>
        <div style="display: flex; flex-direction: column; gap: 14px">
          {v.project.parts.map((q) => (
            <Fragment key={q.title || q.name || q.h || q.q || q.t}>
              <div>
                <h3 style="margin: 0 0 6px; font-size: 16px; font-weight: 600">{q.h}</h3>
                <p style={`margin: 0; padding: ${q.pad}; border: ${q.edge}; font-size: 15px; line-height: 1.55; color: ${q.ink}`}>{q.t}</p>
                {q.url && (
                  <>
                    <a
                      href={q.url}
                      target="_blank"
                      rel="noopener"
                      style="display: inline-flex; align-items: center; min-height: 44px; font-size: 15px; font-weight: 600; color: #3d4aa3"
                    >
                      {q.go}
                    </a>
                  </>
                )}
              </div>
            </Fragment>
          ))}
        </div>
        <button
          class="b2"
          onClick={v.openWork}
          style="margin-top: 20px; min-height: 46px; padding: 0 18px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
        >
          See all the work
        </button>
      </>
    )}

    {v.isQuiz && (
      <>
        <p style="margin: 0 0 18px; font-size: 20px; line-height: 1.45; font-weight: 500">Where did I build an AI agent for Teams?</p>
        <div style="display: flex; flex-direction: column; gap: 10px">
          {v.answers.map((a) => (
            <Fragment key={a.title || a.name || a.h || a.q || a.t}>
              <button
                onClick={a.pick}
                style={`min-height: 54px; padding: 0 18px; text-align: left; border: 2px solid #12183a; background: ${a.bg}; color: #12183a; font-size: 18px; font-weight: 500`}
              >
                {a.t}
              </button>
            </Fragment>
          ))}
        </div>
        <p aria-live="polite" style="margin: 18px 0 0; min-height: 52px; font-size: 17px; line-height: 1.5">
          {v.quizSay}
        </p>
      </>
    )}

    {v.isAsk && (
      <>
        <div style="display: flex; gap: 14px; align-items: flex-start">
          <canvas
            ref={v.face}
            width="44"
            height="44"
            role="img"
            aria-label="Mohamed's face"
            style="flex: none; width: 88px; height: 88px; image-rendering: pixelated; background: #cfe3fb"
          ></canvas>
          <p aria-live="polite" style="margin: 0; min-height: 88px; font-size: 17px; line-height: 1.5">
            {v.reply}
          </p>
        </div>
        <div style="display: flex; flex-direction: column; gap: 8px; margin: 18px 0">
          {v.questions.map((q) => (
            <Fragment key={q.title || q.name || q.h || q.q || q.t}>
              <button
                class="b3"
                onClick={q.ask}
                style="min-height: 46px; padding: 8px 14px; text-align: left; border: 2px solid #12183a; background: #ffffff; color: #12183a; font-size: 16px"
              >
                {q.q}
              </button>
            </Fragment>
          ))}
        </div>
      </>
    )}
  </aside>
);
