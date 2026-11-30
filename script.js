const repositoryList = document.querySelector("#repository-list");
const dateFormatter = new Intl.DateTimeFormat(undefined, {
  dateStyle: "medium",
  timeZone: "UTC",
});

function formatDate(value) {
  const date = new Date(value);
  return Number.isNaN(date.getTime()) ? "Date unavailable" : dateFormatter.format(date);
}

function createRepositoryItem(repository, index) {
  const item = document.createElement("li");
  item.className = "repository-item";
  item.style.animationDelay = `${index * 70}ms`;

  const link = document.createElement("a");
  link.className = "repository-link";
  link.href = repository.url;
  link.target = "_blank";
  link.rel = "noopener noreferrer";
  link.textContent = repository.name;

  const fullName = document.createElement("span");
  fullName.className = "repository-full-name";
  fullName.textContent = repository.fullName;
  link.append(fullName);

  const date = document.createElement("time");
  date.className = "repository-date";
  date.dateTime = repository.starredAt || "";
  date.textContent = formatDate(repository.starredAt);

  const description = document.createElement("p");
  description.className = "repository-description";
  description.textContent = repository.description || "No description provided.";

  const meta = document.createElement("div");
  meta.className = "repository-meta";
  if (repository.language) {
    const language = document.createElement("span");
    language.textContent = repository.language;
    meta.append(language);
  }
  meta.append(document.createTextNode("Starred"));

  item.append(link, date, description, meta);
  return item;
}

async function loadRepositories() {
  try {
    const response = await fetch("events.json");
    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const repositories = await response.json();
    if (!Array.isArray(repositories)) {
      throw new Error("Repository data must be a list");
    }

    repositoryList.replaceChildren();
    if (repositories.length === 0) {
      const message = document.createElement("li");
      message.className = "list-message";
      message.textContent = "No starred repositories yet.";
      repositoryList.append(message);
      return;
    }

    repositories.forEach((repository, index) => {
      repositoryList.append(createRepositoryItem(repository, index));
    });
  } catch (error) {
    const message = document.createElement("li");
    message.className = "list-message";
    message.textContent = "Repositories could not be loaded. Please try again later.";
    repositoryList.replaceChildren(message);
    console.error("Unable to load starred repositories:", error);
  }
}

loadRepositories();