const commands = [
  ['experience', 'Broadcom & Goldman Sachs', 'work'],
  ['projects', 'Hackathon wins', 'folder'],
  ['skills', 'Languages & tools', 'code'],
  ['education', 'Degree & GPA', 'cap'],
  ['certifications', 'Courses & credentials', 'cert'],
  ['contact', 'Email, phone & links', 'mail'],
  ['search', 'Find a technology or skill'],
  ['all', 'Read the full résumé'],
  ['download', 'Save a PDF copy'],
  ['about', 'Back to the introduction'],
  ['help', 'Commands & shortcuts'],
  ['clear', 'Reset command history'],
];
const pages = {
  experience: [
    'Experience',
    [
      'Broadcom · Frontend & AI Engineer',
      'Sep 2024 — Present · Futurist Global · Hyderabad, India',
      [
        'Built server-side Java exports for Clarity so teams could share paginated PDFs and PowerPoint slides without reformatting.',
        'Developed Model Context Protocol (MCP) services so AI agents could search and summarize <strong>500,000+ ICE and Clarity records</strong> in plain language.',
        'Cut token costs by <strong>40%</strong> and sped up reporting with Vertex AI, retrieval-augmented generation (RAG) and agent-to-agent workflows.',
        'Migrated <strong>16+ AngularJS components and workflows</strong> to reusable StencilJS web components.',
        'Fixed high-severity stored cross-site scripting vulnerabilities in saved content.',
      ],
    ],
    [
      'Goldman Sachs · STEM Intern',
      'Jan 2024 — Jun 2024 · Middle Office, CD Operations · Bangalore, India',
      [
        'Built Python ETL pipelines to combine the internal data lake and trading terminal into datasets for middle-office reporting.',
        'Automated recurring data preparation and reporting, saving internal teams a combined <strong>195+ hours per day</strong>.',
      ],
    ],
  ],
  projects: [
    'Hackathon wins',
    [
      'Cache-Augmented Generation',
      'Winner · Broadcom Clarity AI Hackathon',
      'I built a Java CLI that answers AI agent queries with passages from cached documentation. It uses semantic chunks, Vertex AI’s text-embedding-005 and cosine similarity to find relevant passages. It also summarizes chat history and tracks token costs.',
      'Java · Python · Vertex AI',
      'report.mp4',
    ],
    [
      'Reportly for Clarity PPM',
      'Winner · Broadcom ValueOps AI Hackathon',
      'I built an agent workflow that turns a natural-language request into a Jaspersoft report. It retrieves enterprise data and generates a React interface to display the results.',
      'Python · Google ADK · Vertex AI · React',
      'caghack.mp4',
    ],
    [
      'Binary Star System Simulation',
      'Winner · VIT Vellore Gravathon 2023',
      'I used Runge–Kutta integration to simulate a planet orbiting two stars and visualize stable and chaotic trajectories.',
      'Python · NumPy · Matplotlib',
    ],
  ],
  skills: [
    'Skills',
    ['Backend & data', '', 'Java, Python, SQL, Node.js, REST APIs, ETL, Pandas, Jaspersoft'],
    ['AI & cloud', '', 'Vertex AI, Google ADK, MCP, RAG, CAG, Google Cloud Platform'],
    ['Frontend & tools', '', 'JavaScript (ES6+), React, AngularJS, StencilJS, HTML, CSS, Tailwind CSS, Git'],
  ],
  education: [
    'Education',
    [
      'B.Tech. in Computer Science',
      '2020 — 2024 · Vellore Institute of Technology, Vellore',
      'GPA <strong>8.16/10</strong>',
    ],
  ],
  certifications: [
    'Certifications',
    [
      'Machine Learning Specialization',
      'DeepLearning.AI & Stanford University',
      '',
      '',
      'https://coursera.org/share/ce426408ec16186b03fcf5f4c16d5645',
    ],
    [
      'Google Cloud Skills Boost',
      'Google Cloud',
      '',
      '',
      'https://www.cloudskillsboost.google/public_profiles/58b2fd36-2dc5-4dd7-b08b-a2f864e9c605',
    ],
    [
      'The Web Developer Bootcamp',
      'Udemy',
      '',
      '',
      'https://www.udemy.com/certificate/UC-6ce12db2-b423-46ef-ada3-ea335902ec7a/',
    ],
    [
      '100 Days of Code: Python',
      'Udemy',
      '',
      '',
      'https://www.udemy.com/certificate/UC-6e3073b2-e41b-406a-8e9c-8f157cba6ed8/',
    ],
  ],
  contact: [
    'Contact',
    [
      'Krishna Gundimeda',
      'Software Engineer · Hyderabad, India',
      '<a href="mailto:gkrishnaprabhat@gmail.com">gkrishnaprabhat@gmail.com</a> · <a href="tel:+917032297414">+91 70322 97414</a>',
    ],
    [
      'Online',
      '',
      '<a href="https://github.com/kris225">GitHub ↗</a> · <a href="https://www.linkedin.com/in/krishna-prabhat-gundimeda/">LinkedIn ↗</a> · <a href="portfolio.html">Portfolio ↗</a>',
    ],
  ],
};
const $ = (selector) => document.querySelector(selector);
const input = $('#command'),
  menu = $('#menu'),
  output = $('#output');
let options = [],
  active = 0,
  pointer = 0,
  queries = [],
  historyMode = false;
const icon = (id) => '<svg aria-hidden="true"><use href="#' + id + '"/></svg>';
const commandButton = ([id, description, symbol], quick = false) =>
  '<button class="cmd" data-run="' +
  id +
  '">' +
  (quick ? icon(symbol) : '') +
  '<span>/' +
  id +
  '</span><small>' +
  description +
  '</small><svg class="enter" aria-hidden="true"><use href="#return"/></svg></button>';
$('#quick').innerHTML = commands
  .slice(0, 6)
  .map((item) => commandButton(item, true))
  .join('');
const clock = new Intl.DateTimeFormat('en-GB', {
  timeZone: 'Asia/Kolkata',
  hour: '2-digit',
  minute: '2-digit',
  second: '2-digit',
});
function tick() {
  $('time').textContent = clock.format(new Date());
}
tick();
setInterval(tick, 1000);

function entry([title, meta, description, stack, url]) {
  const content = Array.isArray(description)
    ? '<ul>' + description.map((line) => '<li>' + line + '</li>').join('') + '</ul>'
    : description
      ? '<p>' + description + '</p>'
      : '';
  let name = title;
  if (url && !stack)
    name = '<a target="_blank" rel="noopener" href="' + url + '">' + name + icon('open') + '</a>';
  return (
    '<article class="entry"><h3>' +
    name +
    '</h3>' +
    (meta ? '<small>' + meta + '</small>' : '') +
    content +
    (stack ? '<p>' + stack + '</p>' : '') +
    (url && stack
      ? '<p><a target="_blank" rel="noopener" href="' + url + '">Watch demo ' + icon('open') + '</a></p>'
      : '') +
    '</article>'
  );
}
const renderPage = ([title, ...items]) => '<h2>' + title + '</h2>' + items.map(entry).join('');
function search(term) {
  if (!term)
    return '<h2>Search the résumé</h2><div class="entry">Add a topic after /search. Try <button data-run="search java">/search java</button> or <button data-run="search vertex ai">/search vertex ai</button>.</div>';
  const results = [];
  for (const [title, ...entries] of Object.values(pages)) {
    const matches = entries.filter((item) =>
      item
        .slice(0, 4)
        .flat()
        .join(' ')
        .replace(/<[^>]*>/g, '')
        .toLowerCase()
        .includes(term),
    );
    if (matches.length) results.push(renderPage([title, ...matches]));
  }
  return (
    results.join('') ||
    '<h2>No matches</h2><div class="entry">Try another topic, or browse <button data-run="skills">/skills</button>.</div>'
  );
}

function display(value) {
  const [id, ...args] = value.split(' ');
  const isHome = id === 'about';
  $('#home').hidden = !isHome;
  $('#result').hidden = isHome;
  $('#route').textContent = '/' + value;
  if (isHome) output.replaceChildren();
  else if (Object.hasOwn(pages, id)) {
    const next = commands[(commands.findIndex((item) => item[0] === id) + 1) % 6][0];
    output.innerHTML =
      renderPage(pages[id]) + '<button class="next" data-run="' + next + '">Next → /' + next + '</button>';
  } else if (id === 'all') output.innerHTML = Object.values(pages).map(renderPage).join('');
  else if (id === 'help')
    output.innerHTML =
      '<h2>Command reference</h2><div class="entry">Type / to filter commands. Use ↑ ↓ to select, Tab to complete, Enter to run and Esc to dismiss. With the input empty, ↑ ↓ recalls previous commands.</div>' +
      commands.map((item) => commandButton(item)).join('');
  else if (id === 'search') output.innerHTML = search(args.join(' '));
  else
    output.innerHTML =
      '<h2>Unknown command</h2><div class="entry">Type <button data-run="help">/help</button> to browse all commands.</div>';
  $('#status').textContent = isHome ? 'Résumé home' : output.querySelector('h2').textContent;
  window.scrollTo(0, 0);
}
function dismiss() {
  menu.hidden = true;
  input.setAttribute('aria-expanded', 'false');
  input.removeAttribute('aria-activedescendant');
}
function run(raw) {
  let value = raw.trim().toLowerCase().replace(/^\/+/, '').replace(/\s+/g, ' ');
  if (value === 'whoami') value = 'about';
  if (!value) {
    input.value = '/';
    input.focus();
    suggest();
    return;
  }
  dismiss();
  input.value = '';
  historyMode = false;
  if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true });
  else input.blur();
  if (value === 'clear') {
    value = 'about';
    queries = [];
  } else if (value !== queries.at(-1)) queries.push(value);
  pointer = queries.length;
  if (value === 'download') {
    $('#pdf').click();
    return;
  }
  if (value === 'search') {
    input.value = '/search ';
    input.focus({ preventScroll: true });
  }
  const url = '#/' + encodeURIComponent(value);
  if (location.hash !== url) history.pushState(null, '', url);
  display(value);
}
function select(index) {
  active = (index + options.length) % options.length;
  Array.from(menu.children).forEach((el, i) => el.setAttribute('aria-selected', String(i === active)));
  const child = menu.children[active];
  input.setAttribute('aria-activedescendant', child.id);
  if (child.offsetTop < menu.scrollTop) menu.scrollTop = child.offsetTop;
  else if (child.offsetTop + child.offsetHeight > menu.scrollTop + menu.clientHeight)
    menu.scrollTop = child.offsetTop + child.offsetHeight - menu.clientHeight;
}
function suggest() {
  const query = input.value.trimStart().toLowerCase().replace(/^\//, '');
  options = commands.filter(([id]) => id.startsWith(query));
  if (!input.value || !options.length) {
    dismiss();
    return;
  }
  menu.innerHTML = options
    .map(
      ([id, label], i) =>
        '<div class="option" role="option" id="opt-' +
        i +
        '" data-run="' +
        id +
        '"><span>/' +
        id +
        '</span><small>' +
        label +
        '</small>' +
        icon('return') +
        '</div>',
    )
    .join('');
  menu.hidden = false;
  input.setAttribute('aria-expanded', 'true');
  select(0);
}
input.oninput = () => {
  historyMode = false;
  pointer = queries.length;
  suggest();
};
input.onkeydown = (e) => {
  if (e.isComposing) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    dismiss();
    input.value = '';
    historyMode = false;
    pointer = queries.length;
  }
  if (!menu.hidden && e.key === 'Tab' && !e.shiftKey) {
    e.preventDefault();
    const id = options[active][0];
    input.value = '/' + id + (id === 'search' ? ' ' : '');
    dismiss();
  }
  if (['ArrowDown', 'ArrowUp'].includes(e.key)) {
    const move = e.key === 'ArrowUp' ? -1 : 1;
    if (!menu.hidden) {
      e.preventDefault();
      select(active + move);
    } else if ((!input.value || historyMode) && queries.length) {
      e.preventDefault();
      historyMode = true;
      pointer = Math.min(queries.length, Math.max(pointer + move, 0));
      input.value = pointer === queries.length ? '' : '/' + queries[pointer];
    }
  }
};
$('#prompt').onsubmit = (e) => {
  e.preventDefault();
  run(menu.hidden ? input.value : options[active][0]);
};
function toggle() {
  input.focus({ preventScroll: true });
  if (menu.hidden) {
    input.value = '/';
    suggest();
  } else {
    dismiss();
    input.value = '';
  }
}
$('#toggle').onclick = toggle;
document.addEventListener('click', (e) => {
  const trigger = e.target.closest('[data-run]');
  if (trigger) run(trigger.dataset.run);
  else if (!e.target.closest('.dock')) dismiss();
});
document.addEventListener('keydown', (e) => {
  if (e.target === input || e.ctrlKey || e.altKey || e.metaKey) return;
  if (e.key === '/') {
    e.preventDefault();
    toggle();
  }
  if (e.key === 'Escape') {
    dismiss();
    input.value = '';
  }
});
function restore() {
  input.value = '';
  dismiss();
  // Keep bookmarks to the previous portfolio's sections usable.
  if (location.hash === '#blogs') {
    location.replace('portfolio.html#blogs');
    return;
  }
  let route = 'about';
  try {
    const hash = decodeURIComponent(location.hash.replace(/^#\/?/, ''));
    if (hash === 'jobs') route = 'experience';
    else if (hash && hash !== 'top') route = hash;
  } catch {}
  display(route);
}
window.addEventListener('hashchange', restore);
restore();
if (matchMedia('(pointer:fine)').matches) input.focus({ preventScroll: true });
