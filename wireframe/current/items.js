"use strict";

var FEATURE = { headline: '[Headline]', text: '[Text]', href: '#' };

function kindLabel(id) { return KINDS.find(function (k) { return k[0] === id; })[1]; }

var SCALES = ['A Mystic Phrygian Mutant 19', 'C Aegean', 'C# Pygmy', 'D Bayati 15 (12:11 just)', 'D Kurd'];

function scalePiece(n) {
  return { id: 'scale-played-by-artist-' + (n + 1), kind: 'artists', title: SCALES[n] + ' played by [Artist]', href: '#', maker: '[Artist]',
    desc: '[Performance]',
    tags: { scale: [SCALES[n]], person: ['[Artist]'] } };
}

var ITEMS = [
  { id: 'transformation-alchemy-mystery', kind: 'tonefield', title: 'Transformation, Alchemy, Mystery', href: '#', maker: 'David Forrest',
    desc: 'The handpan has a whole spiritual, mysterious thing going on. There’s the exotic language around its different scales, and there’s the real sense that every instrument sounds totally unique.',
    tags: {} },
  { id: 'making-the-neotone', kind: 'workshop', title: 'Making the Neotone', href: '#',
    desc: '[Production process]',
    tags: {} },
  scalePiece(0),
  { id: 'neotone-foundations', kind: 'guides', title: 'Neotone Foundations course', byline: true, href: 'neotone-foundations.html', maker: 'Dan Mulqueen',
    desc: '[Course description]',
    tags: { technique: ['[Technique]'], person: ['Dan Mulqueen'] } },
  { id: 'what-is-a-handpan-scale', kind: 'tonefield', title: 'What is a handpan scale?', href: '#', maker: '[Author]',
    desc: '[Description]',
    tags: { ability: ['Scales'] } },
  { id: 'scales-menu', kind: 'guides', title: 'The Scales Menu', href: 'scales-menu.html',
    desc: '[Walkthrough description]',
    tags: { ability: ['Scales'] },
    next: ['scales-deeper-dive', 'what-is-a-handpan-scale', 'the-kurd-scale-family'] },
  { id: 'artist-on-tour', kind: 'artists', title: '[Artist] brings the Neotone on tour', href: '#', maker: '[Artist]',
    desc: '[Two sentences from the conversation. What the Neotone gives a touring player.]',
    tags: { person: ['[Artist]'] } },
  { id: 'the-kurd-scale-family', kind: 'tonefield', title: 'The Kurd scale family', href: '#', maker: '[Author]',
    desc: '[Description]',
    tags: { scale: ['Kurd'] } },
  { id: 'neotone-manual', kind: 'guides', title: 'Neotone Manual', pageTitle: 'Neotone Manual: One and Mutant', href: 'neotone-manual.html',
    desc: 'Every control in detail.',
    tags: { ability: ['neOS'] } },
  scalePiece(1),
  { id: 'bach-on-a-handpan', kind: 'tonefield', title: 'Bach on a handpan?', href: '#', maker: 'David Forrest',
    desc: 'At the end of an unassuming street in Győrújbarát, a village in the northwest of Hungary, a very unusual instrument fills the living room of an otherwise unassuming house.',
    tags: {} },
  { id: 'artist-studio', kind: 'artists', title: 'The Neotone at the center of [Artist]’s studio', href: '#', maker: '[Artist]',
    desc: '[Two sentences from the conversation. How the Neotone runs the studio.]',
    tags: { person: ['[Artist]'] } },
  { id: 'marci-video', kind: 'guides', title: '[Title]', href: '#', maker: 'Marci, a Neotone builder',
    desc: '[Ambient music with pedals]',
    tags: { ability: ['Effects'], person: ['Marci'] } },
  { id: 'midi-and-control', kind: 'guides', title: 'MIDI and control', href: '#',
    desc: '[MIDI and pedal input]',
    tags: { ability: ['MIDI'] } },
  scalePiece(2),
  { id: 'accidentally-microtonal', kind: 'tonefield', title: 'Accidentally microtonal', href: '#', maker: 'David Forrest',
    desc: 'The harmonics hammered into a handpan’s tonefield are perfect ratios: 2:1 for the octave, 3:2 for the fifth above it. But they aren’t naturally occurring harmonics, so they aren’t perfect.',
    tags: { ability: ['Tuning'] } },
  { id: 'gesture-and-neomidi', kind: 'guides', title: 'Gesture and NeoMIDI', href: '#',
    desc: '[Body sensing and MIDI control surfaces]',
    tags: { ability: ['NeoMIDI'] } },
  { id: 'tone-and-touch', kind: 'guides', title: 'Tone and touch', href: '#',
    desc: '[Sound and touch settings]',
    tags: { ability: ['Tone and touch'] } },
  { id: 'integrating-integral', kind: 'tonefield', title: 'Integrating Integral', href: '#', maker: 'David Forrest',
    desc: 'The first Hang scale was called Integral. PanART’s name for it connotes wholeness, consonance, integration, and I think it also connotes an intention: that the notes of the instrument, and the harmonics inside each note, were meant to fit together as one resonant system.',
    tags: { scale: ['Integral'] } },
  { id: 'artist-first-instrument', kind: 'artists', title: 'The Neotone as my first musical instrument', href: '#', maker: '[Artist]',
    desc: '[Two sentences from the conversation. What it is like to start on a Neotone.]',
    tags: { person: ['[Artist]'] } },
  { id: 'three-journeys', kind: 'tonefield', title: 'Three journeys of discovery', href: '#', maker: 'David Forrest',
    desc: 'Nobody was shown how to make a handpan. Not the second time it was discovered, and not the third.',
    tags: {} },
  scalePiece(3),
  { id: 'scales-deeper-dive', kind: 'guides', title: 'Scales deeper dive', href: '#',
    desc: '[Second scales walkthrough]',
    tags: { ability: ['Scales'] } },
  { id: 'e-sabye-18', kind: 'tonefield', title: 'E Sabye 18', href: '#', maker: '[Curator]',
    desc: '[Scale family history]',
    tags: { scale: ['E Sabye 18'] } },
  scalePiece(4),
  { id: 'from-the-editor', kind: 'tonefield', title: 'From the editor', href: '#', maker: '[Editor]',
    desc: '[What Tonefield is]',
    tags: {} },
  { id: 'about', kind: 'workshop', title: 'Neotone at a glance', href: 'about.html',
    desc: '[Description]',
    tags: {} }
];

var PINNED = {
  tonefield: ['from-the-editor', 'bach-on-a-handpan', 'three-journeys'],
  guides: ['neotone-manual']
};

function itemText(i) {
  var tags = Object.keys(i.tags).map(function (f) { return i.tags[f].join(' '); });
  return [i.title, i.maker || '', i.desc, kindLabel(i.kind)].concat(tags).join(' ').toLowerCase();
}

function libraryItems(kind, tag, q) {
  var items = ITEMS;
  if (tag) items = items.filter(function (i) { return (i.tags[tag[0]] || []).indexOf(tag[1]) >= 0; });
  if (q) items = items.filter(function (i) { return itemText(i).indexOf(q.toLowerCase()) >= 0; });
  if (kind && kind !== 'all') items = items.filter(function (i) { return i.kind === kind; });
  var pinned = (PINNED[kind] || []).map(function (id) {
    return items.find(function (i) { return i.id === id; });
  }).filter(Boolean);
  return pinned.concat(items.filter(function (i) { return pinned.indexOf(i) < 0; }));
}

function searchLibrary(e) {
  e.preventDefault();
  var v = e.target.q.value.trim();
  location.href = 'library.html' + (v ? '?q=' + encodeURIComponent(v) : '');
}

function linkAttrs(i) {
  return hrefAttrs(i.href) + (i.external ? ' target="_blank" rel="noopener"' : '');
}

function tileHtml(label, title, attrs, text) {
  return '<a class="tile" ' + attrs + '>' +
    '<div class="tile-media"></div>' +
    '<div class="tile-text">' +
      (label ? '<span class="label">' + label + '</span>' : '') +
      '<span class="head">' + title + '</span>' +
      (text ? '<span class="caption">' + text + ' Read more &rarr;</span>' : '') +
    '</div></a>';
}

function tileTitle(i) {
  return i.title + (i.byline ? ' by ' + i.maker : '') + (i.external ? ' &nearr;' : '');
}

function itemTile(i) {
  return tileHtml(kindLabel(i.kind), tileTitle(i), linkAttrs(i));
}

function introTile(i) {
  return tileHtml('', tileTitle(i), linkAttrs(i), i.desc);
}

function plainTile(i) {
  return tileHtml('', tileTitle(i), linkAttrs(i));
}

function productTile() {
  return tileHtml('Instrument', PRODUCT.name, hrefAttrs(PRODUCT.href));
}

function tilesFor(ids, tile) {
  return ids.map(function (id) {
    return (tile || itemTile)(ITEMS.find(function (i) { return i.id === id; }));
  }).join('');
}

function pieceHead(item, page) {
  var label = page
    ? '<a class="link" href="' + item.href + '">' + item.title + '</a> ' + page.n
    : kindLabel(item.kind);
  return '<span class="label">' + label + '</span>' +
    '<h1 class="title">' + (page ? page.title : item.pageTitle || item.title) + '</h1>' +
    (item.maker ? '<span class="caption">' + item.maker + '</span>' : '');
}

var CONTAINERS = {
  'neotone-manual': [
    { title: 'Part 1. The Instrument', pages: [
      ['Tonefields and the body'], ['Connections and controls'], ['Turning on and off, and charging'], ['Handling']] },
    { title: 'Part 2. Playing', pages: [
      ['Select a scale'], ['Quick Load']] },
    { title: 'Part 3. Connecting to the Interface', pages: [
      ['Connecting to a WiFi hotspot'], ['Login to the interface'], ['Using the interface']] },
    { title: 'Part 4. The Interface Menus', pages: [
      ['Instrument Menu'], ['Connection Menu'], ['Scales Menu', 'neotone-manual-4-3.html', 'scales-menu'], ['Tone and Touch Menu'],
      ['MIDI Mapping Menu'], ['External Control Menu'], ['Audio Recording Menu'], ['Effects Menu']] },
    { title: 'Part 5. Reference', pages: [
      ['Included accessories'], ['Technical specifications'], ['Troubleshooting']] }
  ],
  'neotone-foundations': [
    { title: 'Module 1. Introduction to the Neotone and instrument fundamentals', pages: [['[Lesson]', 'foundations-1-1.html'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 2. Proper striking technique and tone production', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 3. Hand independence and coordination', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 4. Fundamental rhythms and rhythmic development', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 5. Musical phrasing, dynamics, and expression', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 6. Introduction to improvisation and composition', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] },
    { title: 'Module 7. Building a sustainable practice routine', pages: [['[Lesson]'], ['[Lesson]'], ['[Lesson]']] }
  ]
};

function containerPages(id) {
  var pages = [];
  CONTAINERS[id].forEach(function (part, p) {
    part.pages.forEach(function (page, n) {
      pages.push({ n: (p + 1) + '.' + (n + 1), title: page[0], href: page[1] || '#', guide: page[2] });
    });
  });
  return pages;
}

function containerPage(id, n) {
  var pages = containerPages(id);
  var at = pages.findIndex(function (p) { return p.n === n; });
  pages[at].next = pages[at + 1];
  return pages[at];
}

function contentsHtml(id) {
  return CONTAINERS[id].map(function (part, p) {
    return '<section class="part"><h2 class="head">' + part.title + '</h2><div class="contents">' +
      part.pages.map(function (page, n) {
        return '<a class="entry" ' + hrefAttrs(page[1] || '#') + '>' +
          '<span class="caption">' + (p + 1) + '.' + (n + 1) + '</span><span class="head">' + page[0] + '</span></a>';
      }).join('') +
    '</div></section>';
  }).join('');
}

function pageTiles(q) {
  var tiles = [];
  Object.keys(CONTAINERS).forEach(function (id) {
    var item = ITEMS.find(function (i) { return i.id === id; });
    containerPages(id).forEach(function (page) {
      if (page.title.toLowerCase().indexOf(q.toLowerCase()) >= 0) {
        tiles.push(tileHtml(item.title + ' ' + page.n, page.title, hrefAttrs(page.href)));
      }
    });
  });
  return tiles;
}

function nextHtml(item, page) {
  if (page) return page.next ? tileHtml(item.title + ' ' + page.next.n, page.next.title, hrefAttrs(page.next.href)) : '';
  return tilesFor(item.next || []);
}

document.addEventListener('DOMContentLoaded', function () {
  var item = ITEMS.find(function (i) { return i.id === document.body.dataset.item; });
  if (!item) return;
  var page = document.body.dataset.page && containerPage(item.id, document.body.dataset.page);
  document.title = (page ? page.title + ' · ' : '') + item.title + ' · Neotone';
  var fill = function (id, html) {
    var el = document.getElementById(id);
    if (el) el.innerHTML = html();
  };
  fill('piece-head', function () { return pieceHead(item, page); });
  fill('guide-media', function () { return page && page.guide ? '<div class="media"><span class="caption">Video</span></div>' : ''; });
  fill('contents', function () { return contentsHtml(item.id); });
  fill('next-tiles', function () { return nextHtml(item, page); });
});
