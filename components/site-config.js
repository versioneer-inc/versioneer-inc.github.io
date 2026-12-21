(function () {
  const footer = {
    title: "Work with Versioneer",
    description:
      'For a <a href="/benchmarks.html">benchmark study</a>, describe one job you run regularly, a case that’s easy to get wrong and the result you expect. For <a href="/sandboxes.html">platform engineering</a>, tell us where the data lives and who needs to work with it.<br/><br/>Former participant in <a href="https://www.sciencepark.at/de/p/versioneer/">ESA BIC</a> at Science Park Graz.',
  };

  const footerItems = [
    [
      {
        href: "/knowledge.html",
        title: "Knowledge",
      },
      {
        href: "https://research.versioneer.at",
        title: "Research",
      },
      {
        href: "https://github.com/versioneer-tech/",
        title: "Open Source",
      },
      {
        href: "/blog.html",
        title: "Blog",
      },
      {
        href: "/feed.xml",
        title: "RSS feed",
      },
    ],
    [
      {
        href: "/about-terms-1.0.pdf",
        title: "About & Terms",
      },
      {
        href: "/privacy-notice-1.0.pdf",
        title: "Privacy Notice",
      },
      {
        href: "/terms-conditions-1.0.pdf",
        title: "Terms & Conditions",
      },
      {
        href: "/disclaimer-1.0.pdf",
        title: "Disclaimer",
      },
    ],
  ];

  function createMenuItems(baseHref = "/index.html") {
    return [
      {
        href: "/benchmarks.html",
        title: "Benchmark studies",
      },
      {
        href: "/sandboxes.html",
        title: "Platform engineering",
      },
      {
        href: "/knowledge.html",
        title: "Knowledge",
      },
      {
        href: "/blog.html",
        title: "Blog",
      },
      {
        href: `${baseHref}#about`,
        title: "About",
      },
    ].map((item) => {
      const target = new URL(item.href, window.location.href);
      const currentPath = window.location.pathname.replace(/index\.html$/, "");
      const targetPath = target.pathname.replace(/index\.html$/, "");
      return {
        ...item,
        current:
          currentPath === targetPath &&
          (!target.hash || window.location.hash === target.hash),
      };
    });
  }

  function applyVersioneerSiteConfig({ menuBase = "/index.html" } = {}) {
    const menuItems = createMenuItems(menuBase);
    const navbar = document.querySelector("versioneer-navbar");
    const menu = document.querySelector("versioneer-menu");
    const footerElement = document.querySelector("versioneer-footer");

    if (navbar) {
      navbar.menuItems = menuItems;
    }

    if (menu) {
      menu.menuItems = menuItems;
    }

    if (footerElement) {
      footerElement.footerItems = footerItems;
      footerElement.setAttribute("title", footer.title);
      footerElement.setAttribute("description", footer.description);
    }
  }

  window.versioneerSiteConfig = {
    createMenuItems,
    footer,
    footerItems,
  };
  window.applyVersioneerSiteConfig = applyVersioneerSiteConfig;
})();
