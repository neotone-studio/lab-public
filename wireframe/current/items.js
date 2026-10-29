"use strict";

var FACETS = [['ability', 'Ability'], ['scale', 'Scale'], ['technique', 'Technique'], ['person', 'Person']];

var ITEMS = [
  { kind: 'Tonefield', title: 'Transformation, Alchemy, Mystery', href: '#', maker: 'David Forrest',
    desc: 'The handpan has a whole spiritual, mysterious thing going on. There’s the exotic language around its different scales, and there’s the real sense that every instrument sounds totally unique.',
    tags: {} },
  { kind: 'Clip', title: '[Artist] plays [scale]', href: '#', maker: '[Artist]',
    desc: '[A performance, in one take]',
    tags: { scale: ['[Scale]'], person: ['[Artist]'] } },
  { kind: 'Course', title: '[Course title]', href: '#', maker: 'Dan Mulqueen, on his own platform',
    desc: '[In Dan’s words] Free for Neotone owners with a code.',
    external: true,
    tags: { technique: ['[Technique]'], person: ['Dan Mulqueen'] } },
  { kind: 'Scale', title: 'E Sabye 18', href: '#', maker: '[Curator]',
    desc: '[Why this family, in the curator’s words]',
    tags: { scale: ['E Sabye 18'] } },
  { kind: 'Walkthrough', title: 'Build your first scale', href: '#', maker: 'Neotone',
    desc: 'Scales, from the manual.',
    tags: { ability: ['Scales'] } },
  { kind: 'Interview', title: '[Artist], in conversation', href: '#', maker: '[Artist]',
    desc: '[In the artist’s words]',
    tags: { person: ['[Artist]'] } },
  { kind: 'Tonefield', title: 'A safe yet expansive possibility space', href: '#', maker: 'David Forrest',
    desc: 'A popular way for beginners to learn a piece of music these days is some version of scrolling piano roll notation. You know the YouTube video: little colored bars fall down the screen onto the keys you’re supposed to play.',
    tags: {} },
  { kind: 'Reference', title: 'The manual', href: '#', maker: 'Neotone',
    desc: 'Every control in detail.',
    tags: { ability: ['neOS'] } },
  { kind: 'Tonefield', title: 'Bach on a handpan?', href: '#', maker: 'David Forrest',
    desc: 'At the end of an unassuming street in Győrújbarát, a village in the northwest of Hungary, a very unusual instrument fills the living room of an otherwise unassuming house.',
    tags: {} },
  { kind: 'Video', title: '[Title]', href: '#', maker: 'Marci, a Neotone builder',
    desc: '[In Marci’s words]',
    tags: { ability: ['Tuning', 'Effects'], person: ['Marci'] } },
  { kind: 'Tonefield', title: 'Accidentally microtonal', href: '#', maker: 'David Forrest',
    desc: 'The harmonics hammered into a handpan’s tonefield are perfect ratios: 2:1 for the octave, 3:2 for the fifth above it. But they aren’t naturally occurring harmonics, so they aren’t perfect.',
    tags: { ability: ['Tuning'] } },
  { kind: 'Introduction', title: 'The Scale Wizard', href: '#', maker: 'Amy Naylor',
    desc: '[In Amy’s words]',
    tags: { ability: ['Scale Wizard'], person: ['Amy Naylor'] } },
  { kind: 'Going deeper', title: 'The Harmony Wizard', href: '#', maker: 'Neotone',
    desc: 'Fine tune harmonics.',
    tags: { ability: ['Harmony Wizard'] } },
  { kind: 'Tonefield', title: 'Integrating Integral', href: '#', maker: 'David Forrest',
    desc: 'The first Hang scale was called Integral. PanART’s name for it connotes wholeness, consonance, integration, and I think it also connotes an intention: that the notes of the instrument, and the harmonics inside each note, were meant to fit together as one resonant system.',
    tags: { scale: ['Integral'] } },
  { kind: 'Tonefield', title: 'Three journeys of discovery', href: '#', maker: 'David Forrest',
    desc: 'Nobody was shown how to make a handpan. Not the second time it was discovered, and not the third.',
    tags: {} }
];

function escAttr(s) { return String(s).replace(/"/g, '&quot;'); }

function tagButton(f, v, active) {
  return '<button class="tag' + (active && active[0] === f && active[1] === v ? ' active' : '') +
    '" data-facet="' + f + '" data-value="' + escAttr(v) + '">' + v + '</button>';
}

function itemRow(i, active, withTags) {
  var link = '<a href="' + i.href + '"' + (i.external ? ' target="_blank" rel="noopener"' : '') +
    (i.href === '#' ? ' onclick="pieceLink(event)"' : '') + '>' + i.title + (i.external ? ' &nearr;' : '') + '</a>';
  var tags = withTags ? FACETS.map(function (f) {
    return (i.tags[f[0]] || []).map(function (v) { return tagButton(f[0], v, active); }).join('');
  }).join('') : '';
  return '<article class="item">' +
    '<div class="item-media"></div>' +
    '<div class="item-body">' +
      '<span class="item-kind">' + i.kind + '</span>' +
      '<h2 class="item-title">' + link + '</h2>' +
      '<p class="item-maker">' + i.maker + '</p>' +
      '<p class="item-desc">' + i.desc + '</p>' +
      (tags ? '<div class="item-tags">' + tags + '</div>' : '') +
    '</div></article>';
}

function pieceLink(e) { e.preventDefault(); alert("Piece not staged yet."); }
function handleSearch(e) { e.preventDefault(); alert("Site search. Not mocked up yet."); }
function socialLink(name) { alert("Neotone on " + name + "."); }
function utilityLink(name) { alert(name + ". Not staged yet."); }
function handleSubscribe(e) { e.preventDefault(); alert("Mailing list sign-up."); }
