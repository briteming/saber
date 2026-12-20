exports.onCreatePage = function (page) {
  // Set the homepage size before the query-posts plugin creates /page/N.
  if (page.permalink === '/' && page.injectAllPosts === true) {
    page.injectAllPosts = { perPage: 5 };
  }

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

exports.onCreatePages = function () {
  for (const page of this.pages.values()) {
    if (!page.injectAllPosts || !page.pagination || !/^\/(?:page\/\d+)?$/.test(page.permalink)) {
      continue;
    }

    // Query-posts' prev/next refer to post age; Minima labels them as page navigation.
    const { hasPrev, hasNext, prevLink, nextLink } = page.pagination;
    Object.assign(page.pagination, {
      hasPrev: hasNext,
      hasNext: hasPrev,
      prevLink: nextLink,
      nextLink: prevLink
    });
  }
};
