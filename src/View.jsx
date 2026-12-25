import { Fragment } from 'preact';
import { Panel } from './Panel.jsx';
import { Card } from './Card.jsx';
import { CH } from './content.js';

// Everything on the page except the panel. `v` comes from Site.values().
export const View = ({ v }) => (
  <div
    onKeyDown={v.keyDown}
    onKeyUp={v.keyUp}
    onWheel={v.wheel}
    style="position: relative; width: 100%; height: 100dvh; min-height: 500px; overflow: hidden; background: #12183a; color: #12183a; font-family: 'Readex Pro Variable', system-ui, sans-serif"
  >
    <canvas
      ref={v.scene}
      role="img"
      aria-label="Pixel art street that follows Mohamed from high school to today"
      onPointerDown={v.down}
      onPointerMove={v.move}
      onPointerUp={v.up}
      onPointerCancel={v.up}
      style="position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; touch-action: none; cursor: pointer"
    ></canvas>

    <div
      ref={v.mapRef}
      class="map"
      tabindex="0"
      role="region"
      aria-label="My story, newest first. Scroll to walk."
      style={`position: absolute; inset: 0; overflow-x: hidden; overflow-y: auto; background: #1f4a7c; display: ${v.mapShow}; isolation: isolate; outline: none`}
    >
      <div class="zoomer" ref={v.zoomRef} style={`position: relative; width: 100%; height: ${v.worldH}`}>
        <canvas
          ref={v.world}
          role="img"
          aria-label="One long pixel world. Mohamed today walks to a desert camp and offers a handshake to Mohamed the soldier, who salutes instead. The soldier walks on and shakes hands with Mohamed the graduate, who meets the Siemens intern, who meets the Enactus president in a busy senior year, who meets the new university student, who meets Mohamed in high school, where the road begins."
          style="position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated"
        ></canvas>
        <canvas
          ref={v.people}
          aria-hidden="true"
          style="position: absolute; inset: 0; width: 100%; height: 100%; image-rendering: pixelated; pointer-events: none"
        ></canvas>
        <section
          class="rc"
          ref={v.helloRef}
          aria-label="Hear the full story"
          style={`position: absolute; left: ${v.hello.x}; top: ${v.hello.y}; width: ${v.hello.w}; box-sizing: border-box; padding: 12px 14px 14px; background: #ffffff; box-shadow: 5px 5px 0 #12183a`}
        >
          <svg
            class="htail"
            width="16"
            height="24"
            viewBox="0 0 4 6"
            aria-hidden="true"
            shape-rendering="crispEdges"
            style="position: absolute; left: -16px; top: calc(100% - 66px)"
          >
            <path d="M3 0h1v6H3V5H2V4H1V3H0V2h1V1h2z" fill="#ffffff" />
          </svg>
          <p style="margin: 0; font-size: 15px; line-height: 1.4">Want the full story?</p>
          <button
            class="b2"
            onClick={v.playTop}
            style="margin-top: 10px; min-height: 44px; padding: 0 14px; border: 0; background: #12183a; color: #ffffff; font-size: 15px; font-weight: 500"
          >
            Play my story
          </button>
          <p style="margin: 10px 0 0; font-size: 14px; line-height: 1.4">Or just scroll, and I'll walk you through the short version.</p>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.camp.x}; top: ${v.camp.y}; width: ${v.camp.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">Jan 2026 to March 2027</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">
            Military service
          </h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">Nobody assigned me this. I offered.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b1"
              onClick={v.park}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
            >
              Open Family Park
            </button>
            <button
              class="b2"
              onClick={v.inCamp}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.grad.x}; top: ${v.grad.y}; width: ${v.grad.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">September 2025</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">Graduation</h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">First in my cohort, 4.5 out of 4.5.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b2"
              onClick={v.inGrad}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.siem.x}; top: ${v.siem.y}; width: ${v.siem.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">July to August 2025</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">Siemens</h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">They asked for a proof of concept. I delivered a working MVP.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b1"
              onClick={v.siemens}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
            >
              Open the agent
            </button>
            <button
              class="b2"
              onClick={v.inSiem}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.senior.x}; top: ${v.senior.y}; width: ${v.senior.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">2024 to 2025</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">Senior year</h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">One week in May: finals, an audit, a thesis and an Azure exam.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b1"
              onClick={v.senior_}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
            >
              See it all
            </button>
            <button
              class="b2"
              onClick={v.inSenior}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.uni.x}; top: ${v.uni.y}; width: ${v.uni.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">2021 to 2024</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">
            First years at university
          </h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">Good grades were never going to be the whole plan.</p>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">I didn’t know what Enactus was. I applied anyway.</p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b2"
              onClick={v.inUni}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          style={`position: absolute; left: ${v.school.x}; top: ${v.school.y}; width: ${v.school.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <p style="margin: 0; font-size: 14px; line-height: 1.4; color: #3a4170">Before university</p>
          <h2 style="margin: 2px 0 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 38px; line-height: 1">High school</h2>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">I was teaching maths while I was still taking it.</p>
          <p style="margin: 8px 0 0; font-size: 16px; line-height: 1.45">
            <b lang="ar" dir="rtl" style="font-weight: 600">
              العباقرة
            </b>
            : Round of 16, then the quarter finals.
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 8px; margin-top: 14px">
            <button
              class="b1"
              onClick={v.openQuiz}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #ffd35c; color: #12183a; font-size: 16px; font-weight: 600"
            >
              Try a question
            </button>
            <button
              class="b2"
              onClick={v.inSchool}
              style="min-height: 46px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Step inside
            </button>
          </div>
        </section>
        <section
          class="rc"
          aria-label="Where the story starts"
          style={`position: absolute; left: ${v.offer.x}; top: ${v.offer.y}; width: ${v.offer.w}; box-sizing: border-box; padding: 16px 20px 20px; background: #ffffff; box-shadow: 6px 6px 0 #12183a`}
        >
          <svg
            width="16"
            height="24"
            viewBox="0 0 4 6"
            aria-hidden="true"
            shape-rendering="crispEdges"
            style="position: absolute; right: -16px; top: 22px; transform: scaleX(-1)"
          >
            <path d="M3 0h1v6H3V5H2V4H1V3H0V2h1V1h2z" fill="#ffffff" />
          </svg>
          <p style="margin: 0; font-size: 17px; line-height: 1.45">You walked all the way back to me. Want to see how it really went?</p>
          <button
            class="b1"
            onClick={v.playStory}
            style="margin-top: 12px; min-height: 50px; padding: 8px 18px; border: 0; background: #ffd35c; color: #12183a; font-size: 17px; font-weight: 600; text-align: left"
          >
            Play my story from the start
          </button>
        </section>
      </div>
      <div
        class="side"
        ref={v.sideRef}
        style="z-index: 1; position: absolute; left: 48px; top: 96px; width: 380px; display: flex; flex-direction: column; gap: 24px; color: #ffffff; pointer-events: none"
      >
        <div>
          <h1
            class="hero"
            style="margin: 0; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: min(84px, 11.5vh); line-height: 0.86"
          >
            Hi, I'm Mohamed.
          </h1>
          <p class="sub" style="margin: 14px 0 0; font-size: 18px; line-height: 1.5">
            AI engineer. I build LLM agents, RAG pipelines and full-stack apps.
          </p>
          <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 16px; pointer-events: auto">
            <button
              class="b3"
              onClick={v.openCv}
              style="min-height: 46px; box-sizing: border-box; padding: 0 18px; border: 0; background: #ffffff; color: #12183a; font-size: 16px; font-weight: 600"
            >
              See my CV
            </button>
            <button
              class="b2"
              onClick={v.openAzure}
              style="min-height: 46px; box-sizing: border-box; padding: 0 16px; border: 2px solid #ffffff; background: transparent; color: #ffffff; font-size: 16px; font-weight: 500"
            >
              Azure certified
            </button>
          </div>
        </div>
        <div class="cards" style="display: flex; flex-direction: column; gap: 10px">
          <div class="pgroup" style="pointer-events: auto; background: #ffffff; box-shadow: 5px 5px 0 #12183a">
            <div style="display: flex">
              <button
                class="b3 pcard"
                onClick={v.openPark}
                style="flex: 1; min-width: 0; box-sizing: border-box; display: flex; align-items: center; gap: 14px; padding: 8px 14px 8px 8px; text-align: left; border: 0; background: #ffffff; color: #12183a"
              >
                <svg class="ico" width="52" height="52" viewBox="0 0 18 18" aria-hidden="true" shape-rendering="crispEdges" style="flex: none">
                  <path d="M0 0h18v18H0z" fill="#9fd3f0" />
                  <path d="M0 12h18v6H0z" fill="#5fae5a" />
                  <path d="M7 12h4v6H7z" fill="#f0dfb4" />
                  <path d="M2 5h3v11H2zM13 5h3v11h-3z" fill="#2f7d4f" />
                  <path d="M1 3h16v4H1z" fill="#12183a" />
                  <path d="M3 4h2v2H3zM7 4h1v2H7zM10 4h1v2h-1zM13 4h2v2h-2z" fill="#ffd35c" />
                  <path d="M2 1h1v2H2zM15 1h1v2h-1z" fill="#c23b22" />
                </svg>
                <span>
                  <span style="display: block; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 26px; line-height: 1.05">
                    Family Park platform
                  </span>
                  <span class="pline" style="display: block; margin-top: 2px; font-size: 14px; line-height: 1.35">
                    Sole engineer, 4 live apps, zero infrastructure cost
                  </span>
                </span>
              </button>
              <button
                class="b3 ptog"
                onClick={v.toggleApps}
                aria-expanded={v.appsOpen ? 'true' : 'false'}
                aria-controls="park-apps"
                aria-label="The four park apps"
              >
                <svg width="20" height="12" viewBox="0 0 5 3" aria-hidden="true" shape-rendering="crispEdges">
                  <path d="M0 0h1v1h1v1h1V1h1V0h1v1H4v1H3v1H2V2H1V1H0z" fill="#12183a" />
                </svg>
              </button>
            </div>
            <div id="park-apps" hidden={!v.appsOpen}>
              {[
                { h: 'AI assistant', t: 'facts checked by code', go: v.openAssistant },
                { h: 'Park map', t: 'A* routing in the browser', go: v.openMap },
                { h: 'Guest services', t: 'React and Supabase', go: v.openGuest },
                { h: 'Park website', t: 'static Astro, 1.3 KB of JS', go: v.openWebsite },
              ].map((a) => (
                <button key={a.h} class="b3 psub" onClick={a.go}>
                  <svg width="15" height="15" viewBox="0 0 5 5" aria-hidden="true" shape-rendering="crispEdges">
                    <path d="M0 2h3V1h1v1h1v1H4v1H3V3H0zM2 0h1v1H2zM2 4h1v1H2z" fill="#3d4aa3" />
                  </svg>
                  <span>
                    <b>{a.h}:</b> {a.t}
                  </span>
                </button>
              ))}
            </div>
          </div>
          <button
            class="b3 pcard"
            onClick={v.openSiemens}
            style="pointer-events: auto; display: flex; align-items: center; gap: 14px; padding: 8px 14px 8px 8px; text-align: left; border: 0; background: #ffffff; color: #12183a; box-shadow: 5px 5px 0 #12183a"
          >
            <svg class="ico" width="52" height="52" viewBox="0 0 18 18" aria-hidden="true" shape-rendering="crispEdges" style="flex: none">
              <path d="M0 0h18v18H0z" fill="#9bc8d0" />
              <path d="M2 3h14v10H2z" fill="#12183a" />
              <path d="M3 4h12v8H3z" fill="#eef1fd" />
              <path d="M3 4h3v8H3z" fill="#5059c9" />
              <path d="M7 5h5v1H7zM7 9h4v1H7z" fill="#aab2ee" />
              <path d="M9 7h5v1H9z" fill="#5059c9" />
              <path d="M8 13h2v2H8zM5 15h8v1H5z" fill="#12183a" />
            </svg>
            <span>
              <span style="display: block; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 26px; line-height: 1.05">
                Siemens Teams agent
              </span>
              <span class="pline" style="display: block; margin-top: 2px; font-size: 14px; line-height: 1.35">
                LLM agent, FastAPI, Azure, solo MVP
              </span>
            </span>
          </button>
          <button
            class="b3 pcard"
            onClick={v.openTrainer}
            style="pointer-events: auto; display: flex; align-items: center; gap: 14px; padding: 8px 14px 8px 8px; text-align: left; border: 0; background: #ffffff; color: #12183a; box-shadow: 5px 5px 0 #12183a"
          >
            <svg class="ico" width="52" height="52" viewBox="0 0 18 18" aria-hidden="true" shape-rendering="crispEdges" style="flex: none">
              <path d="M0 0h18v18H0z" fill="#e58f8c" />
              <path d="M4 1h10v16H4z" fill="#c23b22" />
              <path d="M4 1h10v2H4z" fill="#ffd35c" />
              <path d="M5 4h8v5H5z" fill="#101430" />
              <path d="M7 6h4v1H7z" fill="#ffffff" />
              <path d="M6 5h1v3H6zM11 5h1v3h-1z" fill="#5fe08a" />
              <path d="M3 10h12v1H3z" fill="#5a1a10" />
              <path d="M6 13h6v3H6z" fill="#a83019" />
            </svg>
            <span>
              <span style="display: block; font-family: 'Handjet Variable', monospace; font-weight: 600; font-size: 26px; line-height: 1.05">
                AI Personal Trainer
              </span>
              <span class="pline" style="display: block; margin-top: 2px; font-size: 14px; line-height: 1.35">
                Rules + RAG, 7/7 days on macro target
              </span>
            </span>
          </button>
        </div>
      </div>
    </div>

    <div
      class="top"
      style={`position: absolute; background: ${v.topBg}; top: 0; left: 0; right: 0; display: flex; justify-content: space-between; align-items: center; gap: 12px; padding: ${v.topPad}; pointer-events: none`}
    >
      <button
        class="b2"
        onClick={v.home}
        style="pointer-events: auto; min-height: 44px; padding: 0 16px; border: 0; background: #12183a; color: #ffffff; font-family: 'Handjet Variable', monospace; font-size: 26px; font-weight: 600"
      >
        Mohamed
      </button>
      <nav class="nav" aria-label="Main" style="display: flex; gap: 8px; pointer-events: auto">
        <button
          class="b3"
          onClick={v.openWork}
          style="min-height: 44px; padding: 0 16px; border: 0; background: #ffffff; color: #12183a; font-size: 15px; font-weight: 500"
        >
          The work
        </button>
        <button
          class="b1"
          onClick={v.openAsk}
          style="min-height: 44px; padding: 0 16px; border: 0; background: #ffd35c; color: #12183a; font-size: 15px; font-weight: 500"
        >
          Ask me
        </button>
        <button
          class="b3"
          onClick={v.openContact}
          style="min-height: 44px; padding: 0 16px; border: 0; background: #ffffff; color: #12183a; font-size: 15px; font-weight: 500"
        >
          Contact<span class="lbl">&nbsp;me</span>
        </button>
      </nav>
    </div>

    {v.inStory && (
      <>
        <div class={v.tight ? 'tight' : ''}>
          <Card c={v.ch} v={v} />
        </div>
        <div ref={v.rulerRef} class="ruler" aria-hidden="true" inert>
          {CH.slice(1).map((c) => (
            <Card key={c.title} c={c} />
          ))}
        </div>
      </>
    )}

    <div class="bar" style={`position: absolute; left: 48px; right: 48px; bottom: 26px; display: ${v.walkShow}; align-items: center; gap: 8px`}>
      <button
        class="walk"
        aria-label="Walk back"
        onPointerDown={v.holdL}
        onPointerUp={v.release}
        onPointerLeave={v.release}
        style="width: 52px; height: 52px; flex: none; align-items: center; justify-content: center; border: 0; background: #ffffff; color: #12183a; touch-action: none"
      >
        <svg width="22" height="22" viewBox="0 0 11 11" aria-hidden="true" shape-rendering="crispEdges">
          <path d="M7 1h1v9H7V9H6V8H5V7H4V6H3V5h1V4h1V3h1V2h1z" fill="currentColor" />
        </svg>
      </button>
      <button
        class="b2 back"
        onClick={v.home}
        style="flex: none; min-height: 52px; padding: 0 18px; border: 0; background: #12183a; color: #ffffff; font-size: 15px; font-weight: 500"
      >
        Back to the map
      </button>
      <nav aria-label="Chapters" style="flex: 1; min-width: 0; display: flex; gap: 6px">
        {v.chapters.map((c) => (
          <Fragment key={c.title || c.name || c.h || c.q || c.t}>
            <button
              class="chap"
              onClick={c.go}
              aria-label={c.title}
              aria-current={c.current}
              style={`flex: 1; min-width: 90px; min-height: 52px; padding: 0 8px; border: 0; background: ${c.bg}; color: ${c.fg}; font-size: 15px; font-weight: 500`}
            >
              <span class="lbl">{c.title}</span>
            </button>
          </Fragment>
        ))}
      </nav>
      <button
        class="walk"
        aria-label="Walk forward"
        onPointerDown={v.holdR}
        onPointerUp={v.release}
        onPointerLeave={v.release}
        style="width: 52px; height: 52px; flex: none; align-items: center; justify-content: center; border: 0; background: #ffd35c; color: #12183a; touch-action: none"
      >
        <svg width="22" height="22" viewBox="0 0 11 11" aria-hidden="true" shape-rendering="crispEdges">
          <path d="M4 1H3v9h1V9h1V8h1V7h1V6h1V5H7V4H6V3H5V2H4z" fill="currentColor" />
        </svg>
      </button>
    </div>

    {v.hasPanel && (
      <>
        <Panel v={v} />
      </>
    )}
  </div>
);
