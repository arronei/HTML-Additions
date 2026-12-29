// Real pointer input for the rating tests. Load it after testdriver.js, testdriver-actions.js, testdriver-vendor.js, and
// fixture.js. A fraction counts from an input's left edge, so 0.5 is its middle; with no padding or border and five
// symbols, 0.7 is the middle of the fourth.
'use strict';

const offsetTo = (input, fraction) => Math.round((fraction - 0.5) * input.getBoundingClientRect().width);

// Clicks the input at a fraction of its width, and returns its value.
async function clickAt(input, fraction) {
  await new test_driver.Actions()
    .pointerMove(offsetTo(input, fraction), 0, { origin: input })
    .pointerDown().pointerUp().send();
  return input.value;
}

// Taps the input with a finger at a fraction of its width, and returns its value. A browser may hold the click back for a
// moment, to see whether a second tap follows, so this waits for it, but no longer than a second.
async function tapAt(t, input, fraction) {
  const click = new Promise((resolve) => {
    input.addEventListener('click', resolve, { once: true });
    t.step_timeout(resolve, 1000);
  });
  await new test_driver.Actions().addPointer('finger', 'touch')
    .pointerMove(offsetTo(input, fraction), 0, { origin: input }).pointerDown().pointerUp().send();
  await click;
  await rendered();
  return input.value;
}

// Moves the mouse to a fraction of the input's width, with no button pressed.
async function hoverAt(input, fraction) {
  await new test_driver.Actions().pointerMove(offsetTo(input, fraction), 0, { origin: input }).send();
  await rendered();
}

// Moves the mouse to the bottom of the page, where no test puts a rating. The pointer stays where the last test left
// it, and a browser may hover whatever is put there next.
async function moveAway() {
  await new test_driver.Actions().pointerMove(780, 580).send();
  await rendered();
}

// Presses the mouse at one fraction of the input's width, moves it to each of the others in turn, waits a moment, and
// lets go there, all in one sequence. Returns what `sample` returned in each frame while the pointer rested at the
// last point with the button down.
async function pressAndMove(input, fractions, sample = () => {}) {
  const [first, ...rest] = fractions;
  const samples = [];
  let failure = null; // What `sample` threw, if it did.
  let pressed = false;
  let arrived = !rest.length; // Whether the pointer has reached the last point. Slow browsers may merge moves.
  const box = input.getBoundingClientRect();
  const last = box.left + box.width / 2 + offsetTo(input, fractions.at(-1));
  const listeners = new AbortController();
  const listen = (type, listener) => addEventListener(type, listener, { capture: true, signal: listeners.signal });
  listen('pointerdown', () => { pressed = true; });
  listen('pointermove', (event) => { if (pressed && Math.abs(event.clientX - last) <= 2) arrived = true; });
  listen('pointerup', () => { pressed = false; });
  const frame = () => {
    if (listeners.signal.aborted) return;
    try {
      if (pressed && !failure && arrived) samples.push(sample());
    } catch (error) {
      failure = error;
    }
    requestAnimationFrame(frame);
  };
  requestAnimationFrame(frame);
  const actions = new test_driver.Actions().pointerMove(offsetTo(input, first), 0, { origin: input }).pointerDown();
  for (const fraction of rest) actions.pointerMove(offsetTo(input, fraction), 0, { origin: input });
  try {
    await actions.pause(300).pointerUp().send();
    await rendered();
  } finally {
    listeners.abort();
  }
  if (failure) throw failure;
  return samples;
}
