'use strict';

// A polyfill can only react to a change of attribute on a mutation observer, which runs at the end of the task. The
// spec has the change take effect at once, so tests wait a task after changing an attribute. A browser that
// implements the spec is unaffected.
const settle = () => new Promise((resolve) => setTimeout(resolve));

// Inserts a form with one textarea and removes it afterward. `content` is the textarea's child text, so it holds
// source: use text() to write markup in it.
async function field(t, attributes = 'richtext="html"', content = '') {
  const form = document.createElement('form');
  form.innerHTML = `<textarea name="body" ${attributes}>${content}</textarea>`;
  document.body.append(form);
  t.add_cleanup(() => form.remove());
  await settle();
  return form.firstChild;
}

// Escapes markup so it can be the child text of a textarea.
const text = (source) => source.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Sets the value of a rich text field and returns the value it reads back.
const roundTrip = (ta, source) => {
  ta.value = source;
  return ta.value;
};
