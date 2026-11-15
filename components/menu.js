customElements.define(
  "versioneer-menu",
  class extends HTMLElement {
    constructor() {
      super();
    }
    connectedCallback() {
      this.css = `
            #menu-close svg {
                width: 24px;
                height: 24px;
            }
        `;
      this.content = `

        `;
      this.innerHTML = `
            <style>${this.css}</style>
            <nav id="mobile-navigation" class="c-menu" aria-label="Mobile navigation" inert>
                <button id="menu-close" class="c-icon c-menu__close" aria-label="Close navigation">
                    <svg class="svg-inline--fa fa-times fa-w-11" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="times" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 352 512" data-fa-i2svg="">
                        <path fill="currentColor" d="M242.72 256l100.07-100.07c12.28-12.28 12.28-32.19 0-44.48l-22.24-22.24c-12.28-12.28-32.19-12.28-44.48 0L176 189.28 75.93 89.21c-12.28-12.28-32.19-12.28-44.48 0L9.21 111.45c-12.28 12.28-12.28 32.19 0 44.48L109.28 256 9.21 356.07c-12.28 12.28-12.28 32.19 0 44.48l22.24 22.24c12.28 12.28 32.2 12.28 44.48 0L176 322.72l100.07 100.07c12.28 12.28 32.2 12.28 44.48 0l22.24-22.24c12.28-12.28 12.28-32.19 0-44.48L242.72 256z"></path>
                    </svg>
                    <!-- <i class="fas fa-times"></i> -->
                </button>
                <ul id="mobile-navigation-list" class="l-list">
                ${this.menuItems
                  .map(
                    (item) => `
                    <li class="menu-item menu-item-type-post_type menu-item-object-page ${
                      item.current ? "current-menu-item" : ""
                    } l-list__item"><a href="${item.href}" ${
                      item.current ? 'aria-current="page"' : ""
                    } class="c-nav-link">${item.title}</a></li>
                `,
                  )
                  .join("")}
                </ul>
            </nav>
        `;

      this.querySelector("#menu-close").addEventListener("click", () => {
        this.close();
      });
      this.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => this.close());
      });
      this.addEventListener("keydown", (event) => {
        if (event.key === "Escape") this.close();
        if (event.key !== "Tab") return;
        const controls = [...this.querySelectorAll("button, a")];
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    }
    open() {
      this.returnFocus = document.activeElement;
      const navigation = this.querySelector("nav");
      navigation.inert = false;
      navigation.classList.add("is-open");
      document.body.classList.add("is-locked");
      document.querySelector(".l-wrapper").inert = true;
      document.querySelector("versioneer-navbar").inert = true;
      document
        .querySelector("#menu-open")
        .setAttribute("aria-expanded", "true");
      this.querySelector("#menu-close").focus();
    }
    close() {
      document.querySelector(".l-wrapper").inert = false;
      document.querySelector("versioneer-navbar").inert = false;
      document
        .querySelector("#menu-open")
        .setAttribute("aria-expanded", "false");
      this.returnFocus?.focus();
      const navigation = this.querySelector("nav");
      navigation.classList.remove("is-open");
      navigation.inert = true;
      document.body.classList.remove("is-locked");
    }
  },
);
