const baseUrl = process.env.LHCI_BASE_URL || 'http://127.0.0.1:4173';
const basePath = (process.env.NUXT_APP_BASE_URL || '/').replace(/\/$/, '');

module.exports = {
  ci: {
    collect: {
      startServerCommand: 'yarn serve:static',
      startServerReadyPattern: 'Static site ready',
      url: ['', 'work/', 'academic/', 'personal/'].map((path) => `${baseUrl}${basePath}/${path}`),
      numberOfRuns: 3,
    },
    upload: {
      target: 'filesystem',
      outputDir: './.lighthouseci',
      // LHCI writes the representative run last, leaving one stable report per route.
      reportFilenamePattern: '%%HOSTNAME%%-%%PATHNAME%%.report.%%EXTENSION%%',
    },
  },
};
