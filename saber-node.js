exports.onCreatePage = function (page) {
  // The older page reader may not provide an mtime on a clean build.
  // Preserve a valid update date; otherwise use the post's publish date.
  if (page.type === 'post' && !Number.isFinite(+page.updatedAt) && Number.isFinite(+page.createdAt)) {
    page.updatedAt = page.createdAt;
  }
};

exports.beforePlugins = function () {
  // Use the deployment's real hostname in feed entries, not the template URL.
  const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (host && /^[a-z0-9.-]+$/i.test(host)) {
    this.config.siteConfig.url = `https://${host}`;
  }
};
