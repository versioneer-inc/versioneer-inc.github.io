// Old article bookmarks use the query string, including the November edition.
const url = new URL(window.location.href);
const post = url.searchParams.get("post");
if (post) {
  const article = [...document.querySelectorAll("#post-list a")].find(
    (link) => link.id === `post-${post}` || link.dataset.previous === post,
  );
  if (article) {
    url.pathname = article.pathname;
    url.searchParams.delete("post");
    window.location.replace(url.href);
  }
}
