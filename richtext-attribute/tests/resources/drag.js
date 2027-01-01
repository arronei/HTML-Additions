'use strict';

// Shared by the tests that drag and drop, which are in several files because each drag takes a second or more. The page
// has an element with the id "source" that can be dragged, and loads testdriver-actions.js and fixture.js first.
const source = document.getElementById('source');
const frames = () => new Promise((resolve) => requestAnimationFrame(() => requestAnimationFrame(resolve)));

// Where the text is drawn in the field isn't specified, so this clicks along the first line until the caret is at the
// given offset, and returns that point. It tries the point of the last search for that offset first, because each click
// takes time.
const points = new Map();
async function pointAt(ta, offset) {
  await frames();
  const click = async (point) => {
    await new test_driver.Actions().pointerMove(...point).pointerDown().pointerUp().send();
    return ta.selectionStart === offset && ta.selectionEnd === offset;
  };
  const box = ta.getBoundingClientRect();
  const known = points.get(offset);
  if (known) {
    const point = [Math.round(box.left + known[0]), Math.round(box.top + known[1])];
    if (await click(point)) return point;
  }
  for (const y of [30, 15, 45]) {
    for (let x = 4; x < 200; x += 9) {
      const point = [Math.round(box.left + x), Math.round(box.top + y)];
      if (await click(point)) {
        points.set(offset, [x, y]);
        return point;
      }
    }
  }
  throw new Error(`precondition: a click can put the caret at ${offset}`);
}

// Presses at one point, and lets go at another. A drag starts after a small move with the button down. The last click
// before it has to be somewhere else: a second press at the same point is a double-click, which selects a word instead.
async function dragBetween(t, [x, y], [toX, toY]) {
  await new test_driver.Actions()
    .pointerMove(x, y).pointerDown()
    .pointerMove(x + 6, y).pointerMove(x + 12, y + 4)
    .pointerMove(Math.round((x + toX) / 2), Math.round((y + toY) / 2))
    .pointerMove(toX - 1, toY).pointerMove(toX, toY)
    .pointerUp().send();
  await tasks(t);
}

// Drops data from another element of the page in a field, at an offset.
async function drop(t, ta, offset, data) {
  const point = await pointAt(ta, offset);
  source.ondragstart = (event) => {
    event.dataTransfer.effectAllowed = 'all';
    for (const [type, value] of Object.entries(data)) event.dataTransfer.setData(type, value);
  };
  const { left, top } = source.getBoundingClientRect();
  await dragBetween(t, [Math.round(left + 10), Math.round(top + 10)], point);
}
