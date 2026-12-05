// Brand pages: the logo cards' Download buttons. The shell draws each card's <marin-actions context="image"> and says
// what happened; this gives it the card's files (data-logo-files: [{ href, label }]), each saved under its own name.

document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('marin-actions[data-logo-files]').forEach((group) => {
    const formats = {};
    JSON.parse(group.dataset.logoFiles).forEach(({ href, label }) => {
      const name = decodeURIComponent(href.split(/[?#]/)[0].split('/').pop());
      const dot = name.lastIndexOf('.');
      formats[label.toLowerCase()] = {
        label,
        as: name.slice(dot + 1).toLowerCase(),
        fileName: name.slice(0, dot),
        make: async () => {
          const response = await fetch(href);
          if (!response.ok) throw new Error(`${href}: ${response.status}`);
          return response.blob();
        },
      };
    });
    window.marinActions(group, { download: Object.keys(formats), formats });
  });
});
