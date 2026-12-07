(() => {
  const data = window.PORTFOLIO_PROJECTS || {};
  const key = new URLSearchParams(window.location.search).get('project') || 'final';
  const project = data[key];
  const title = document.getElementById('project-title');
  const summary = document.getElementById('project-summary');
  if (!project) {
    title.textContent = 'Project not found';
    summary.textContent = 'This project is not available in the portfolio data.';
    return;
  }
  document.title = `${project.title} | Annisa Marsha`;
  document.getElementById('project-category').textContent = project.category || 'Selected Work';
  title.textContent = project.title;
  summary.textContent = project.summary || '';
  const highlights = document.getElementById('project-highlights');
  (project.highlights || []).forEach(item => {
    const span = document.createElement('span'); span.className = 'highlight-chip'; span.textContent = item; highlights.appendChild(span);
  });
  const gallery = document.getElementById('project-gallery');
  (project.images || []).forEach((file, index) => {
    const figure = document.createElement('figure'); figure.className = 'detail-image reveal';
    const img = document.createElement('img');
    img.src = `https://form-tokens-17324564.figma.site/_assets/v11/${file}`;
    img.alt = `${project.title} visual ${index + 1}`; img.loading = 'lazy'; img.decoding = 'async';
    figure.appendChild(img); gallery.appendChild(figure);
  });
  const sections = document.getElementById('project-sections');
  (project.sections || []).forEach(([heading, body]) => {
    const article = document.createElement('article'); article.className = 'detail-section reveal';
    const h = document.createElement('h2'); h.textContent = heading;
    const p = document.createElement('p'); p.textContent = body;
    article.append(h, p); sections.appendChild(article);
  });
  if (window.refreshReveals) window.refreshReveals();
})();
