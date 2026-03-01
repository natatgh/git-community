const form = document.getElementById("search-form");
const usernameInput = document.getElementById("username");
const statusEl = document.getElementById("status");
const resultEl = document.getElementById("result");

function setStatus(message, isError = false) {
  statusEl.textContent = message;
  statusEl.classList.toggle("error", isError);
}

function clearResult() {
  resultEl.innerHTML = "";
}

function formatBlogUrl(blog) {
  if (!blog) return "";
  return blog.startsWith("http://") || blog.startsWith("https://")
    ? blog
    : `https://${blog}`;
}

function formatJoinDate(dateString) {
  if (!dateString) return "";
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function renderProfile(user) {
  const blogUrl = formatBlogUrl(user.blog);
  const joinedAt = formatJoinDate(user.created_at);

  resultEl.innerHTML = `
    <article class="profile">
      <img src="${user.avatar_url}" alt="${user.login} avatar" />
      <div class="profile-main">
        <h2>${user.name || user.login}</h2>
        <p class="username">@${user.login}</p>
        ${user.bio ? `<p class="bio">${user.bio}</p>` : ""}

        <div class="stats">
          <span class="stat"><i class="ri-book-2-line" aria-hidden="true"></i><strong>${user.public_repos}</strong> repos</span>
          <span class="stat"><i class="ri-user-follow-line" aria-hidden="true"></i><strong>${user.followers}</strong> followers</span>
          <span class="stat"><i class="ri-user-add-line" aria-hidden="true"></i><strong>${user.following}</strong> following</span>
        </div>

        <div class="meta">
          ${user.location ? `<span class="meta-item"><i class="ri-map-pin-2-line" aria-hidden="true"></i><span class="meta-label">Location:</span> ${user.location}</span>` : ""}
          ${user.company ? `<span class="meta-item"><i class="ri-building-line" aria-hidden="true"></i><span class="meta-label">Company:</span> ${user.company}</span>` : ""}
          ${joinedAt ? `<span class="meta-item"><i class="ri-calendar-line" aria-hidden="true"></i><span class="meta-label">Joined:</span> ${joinedAt}</span>` : ""}
          ${user.public_gists !== undefined ? `<span class="meta-item"><i class="ri-code-box-line" aria-hidden="true"></i><span class="meta-label">Public gists:</span> ${user.public_gists}</span>` : ""}
          ${
            blogUrl
              ? `<span class="meta-item"><i class="ri-links-line" aria-hidden="true"></i><span class="meta-label">Website:</span> <a href="${blogUrl}" target="_blank" rel="noopener noreferrer">${user.blog}</a></span>`
              : ""
          }
          ${
            user.twitter_username
              ? `<span class="meta-item"><i class="ri-twitter-x-line" aria-hidden="true"></i><span class="meta-label">X/Twitter:</span> <a href="https://x.com/${user.twitter_username}" target="_blank" rel="noopener noreferrer">@${user.twitter_username}</a></span>`
              : ""
          }
        </div>

        <div class="cta-link">
          <a class="profile-link" href="${user.html_url}" target="_blank" rel="noopener noreferrer">
            <i class="ri-github-line" aria-hidden="true"></i>
            <span>View full profile on GitHub</span>
            <i class="ri-arrow-right-up-line" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </article>
  `;
}

async function fetchGitHubUser(username) {
  setStatus("Loading...");
  clearResult();

  try {
    const response = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`);

    if (response.status === 404) {
      setStatus("User not found.", true);
      return;
    }

    if (!response.ok) {
      const message =
        response.status === 403
          ? "Request blocked or rate limit reached. Please try again later."
          : "Unable to fetch profile right now.";
      setStatus(message, true);
      return;
    }

    const user = await response.json();
    setStatus("");
    renderProfile(user);
  } catch (error) {
    setStatus("Network error. Please check your connection and try again.", true);
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const username = usernameInput.value.trim();

  if (!username) {
    setStatus("Please enter a username.", true);
    clearResult();
    return;
  }

  fetchGitHubUser(username);
});

