// Shared navigation works on any page that includes content.js and site.js.
const nav = document.getElementById("site-nav-inner");
if (nav) {
  site.pages.forEach((page) => {
    const link = document.createElement("a");
    link.href = page.url;
    link.textContent = page.label;
    if (location.pathname.endsWith("/" + page.url) ||
        (page.url === "index.html" && location.pathname.endsWith("/"))) {
      link.setAttribute("aria-current", "page");
    }
    nav.append(link);
  });
}

const name = document.getElementById("name");
if (name) {
  name.textContent = site.name;
  document.title = site.name;

  const photo = document.getElementById("profile-photo");
  if (site.photo) {
    photo.src = site.photo;
    photo.alt = site.photoAlt || `Portrait of ${site.name}`;
    photo.hidden = false;
  }

  const contact = document.getElementById("contact");
  site.contact.forEach((item) => {
    const line = document.createElement("li");
    const label = document.createElement("strong");
    label.textContent = `${item.label}: `;
    line.append(label);
    if (item.url) {
      const link = document.createElement("a");
      link.href = item.url;
      link.textContent = item.text;
      line.append(link);
    } else {
      line.append(document.createTextNode(item.text));
    }
    contact.append(line);
  });

  const about = document.getElementById("about");
  site.about.forEach((paragraph) => {
    const p = document.createElement("p");
    p.innerHTML = paragraph;
    about.append(p);
  });

  const experience = document.getElementById("experience");
  site.experience.forEach((exp) => {
    const item = document.createElement("li");
    item.className = "exp-item";

    const title = document.createElement("strong");
    title.textContent = exp.position + " @ " + exp.workplace;
    item.append(title);

    const inforow = document.createElement("p");
    inforow.textContent = exp.location + " · " + exp.duration;
    item.append(inforow);

    experience.append(item);
  });

  const ownNames = [site.name, ...(site.authorNames || [])].map((s) =>
    s.trim().replace(/\s+/g, " ").toLocaleLowerCase()
  );
  const publications = document.getElementById("publications");
  site.publications.forEach((publication) => {
    const item = document.createElement("li");
    item.className = "pub-item";

    if (publication.media?.src) {
      const media = publication.media;
      const element = document.createElement(media.type === "video" ? "video" : "img");
      element.className = "pub-thumbnail";
      element.src = media.src;
      if (media.type === "video") {
        element.controls = true;
        element.preload = "metadata";
        if (media.poster) element.poster = media.poster;
        element.setAttribute("aria-label", media.alt || publication.title);
      } else {
        element.alt = media.alt || publication.title;
        element.loading = "lazy";
      }
      item.append(element);
    } else {
      const blank = document.createElement("p");
      blank.className = "pub-thumbnail-blank";
      item.append(blank);
    }

    const sub = document.createElement("div");
    sub.className = "pub-info";

    const title = document.createElement("strong");
    title.textContent = publication.title;
    sub.append(title);

    const authors = document.createElement("p");
    authors.className = "authors";
    publication.authors.split(", ").forEach((author, index) => {
      if (index) authors.append(document.createTextNode(", "));
      const authorNode = document.createElement(ownNames.includes(
        author.trim().replace("*", "").replace(/\s+/g, " ").toLocaleLowerCase()
      ) ? "strong" : "span");
      authorNode.textContent = author;
      authors.append(authorNode);
    });
    sub.append(authors);

    const lastline = document.createElement("p");
    lastline.className = "pub-lastline";

    if (publication.venue) {
      const venue = document.createElement("p");
      venue.className = "pub-venue"
      venue.textContent = publication.venue;
      lastline.append(venue);
    }

    if (publication.links?.length) {
      const links = document.createElement("p");
      publication.links.forEach((entry, index) => {
        if (index) links.append(document.createTextNode(" · "));
        const link = document.createElement("a");
        link.href = entry.url;
        link.textContent = entry.label;
        links.append(link);
      });
      lastline.append(links);
    }

    sub.append(lastline);

    item.append(sub);

    publications.append(item);
  });
}
