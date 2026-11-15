(function () {
  const footer = {
    title: "Platform engineering in your cloud.",
    description:
      'We design, build, and operate data platforms with your team, using open source tools and your existing infrastructure.<br/><br/>Former participant in <a href="https://www.sciencepark.at/de/p/versioneer/">ESA BIC</a> at Science Park Graz.',
  };

  const footerItems = [
    [
      {
        href: "knowledge.html",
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
        href: "blog.html",
        title: "Blog",
      },
    ],
    [
      {
        href: "about-terms-1.0.pdf",
        title: "About & Terms",
      },
      {
        href: "privacy-notice-1.0.pdf",
        title: "Privacy Notice",
      },
      {
        href: "terms-conditions-1.0.pdf",
        title: "Terms & Conditions",
      },
      {
        href: "disclaimer-1.0.pdf",
        title: "Disclaimer",
      },
    ],
  ];

  function createMenuItems(baseHref = "index.html") {
    return [
      {
        href: "sandboxes.html",
        title: "Sandboxes",
      },
      {
        href: "benchmarks.html",
        title: "Benchmarks",
      },
      {
        href: "knowledge.html",
        title: "Knowledge",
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

  function applyVersioneerSiteConfig({ menuBase = "index.html" } = {}) {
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
