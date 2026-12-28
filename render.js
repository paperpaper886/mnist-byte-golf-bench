// Draws the page from the <template> in index.html and redraws it when the state changes.
// {{ name }} reads a value from renderVals(); <sc-for list="{{ items }}" as="item"> repeats its contents.
// Inside a table, write each="{{ items }}" as="item" on the row instead: browsers move unknown tags out of tables.
class DCLogic {
  constructor(props) { this.props = props || {}; }
  setState(next) { this.state = { ...this.state, ...next }; draw(); }
}
const EVENTS = { onclick: 'click', onmouseenter: 'mouseenter', onfocus: 'focus', onpointerdown: 'pointerdown', onpointermove: 'pointermove', onpointerup: 'pointerup', onpointercancel: 'pointercancel' };
const lookUp = (path, scope) => path.trim().split('.').reduce((v, key) => v == null ? v : v[key], scope);
const fill = (text, scope) => text.replace(/\{\{(.*?)\}\}/g, (_, path) => lookUp(path, scope) ?? '');

// The nodes a template node's children stand for: text, or an element with its own scope and children
function expand(parent, scope) {
  const out = [], list = (node, attr) => lookUp(node.getAttribute(attr).replace(/[{}]/g, ''), scope).map(item => ({ ...scope, [node.getAttribute('as')]: item }));
  for (const node of parent.childNodes) {
    if (node.nodeType === Node.TEXT_NODE) out.push({ text: fill(node.data, scope) });
    else if (node.nodeType !== Node.ELEMENT_NODE) continue;
    else if (node.localName === 'sc-for') for (const s of list(node, 'list')) out.push(...expand(node, s));
    else for (const s of node.hasAttribute('each') ? list(node, 'each') : [scope]) out.push({ node, scope: s, children: expand(node, s) });
  }
  return out;
}

// Update in place, so canvases keep their pixels and running animations carry on
function patch(el, list) {
  while (el.childNodes.length > list.length) el.lastChild.remove();
  list.forEach((want, i) => {
    let have = el.childNodes[i];
    const put = fresh => { have ? have.replaceWith(fresh) : el.append(fresh); have = fresh; };
    if (want.text !== undefined) {
      if (have?.nodeType !== Node.TEXT_NODE) put(document.createTextNode(want.text));
      else if (have.data !== want.text) have.data = want.text;
      return;
    }
    if (have?.source !== want.node) {
      const fresh = document.importNode(want.node, false);
      for (const a of [...fresh.attributes]) if (a.value.includes('{{') || a.name === 'as') fresh.removeAttribute(a.name);
      fresh.source = want.node; fresh.handlers = {};
      put(fresh);
    }
    for (const { name, value } of want.node.attributes) {
      if (!value.includes('{{') || name === 'each') continue;
      const whole = value.match(/^\{\{([^{}]*)\}\}$/), now = whole ? lookUp(whole[1], want.scope) : fill(value, want.scope);
      if (name === 'ref') now(have);
      else if (EVENTS[name]) {
        if (!have.handlers[name]) have.addEventListener(EVENTS[name], e => have.handlers[name](e));
        have.handlers[name] = now;
      } else if (name === 'disabled') have.disabled = Boolean(now);
      else if (have.getAttribute(name) !== String(now)) have.setAttribute(name, now);
    }
    patch(have, want.children);
  });
}
