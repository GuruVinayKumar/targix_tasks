const button = document.getElementById("load-posts-btn");
const statusDiv = document.getElementById("status");
const postsDiv = document.getElementById("posts-container");

async function loadPosts() {
  statusDiv.textContent = "Loading...";
  postsDiv.innerHTML = "";

  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("Network response was not ok");
    }

    const data = await response.json();

    data.slice(0, 5).forEach((post) => {
      const p = document.createElement("p");
      p.textContent = post.title;
      postsDiv.appendChild(p);
    });

    statusDiv.textContent = "Loaded 5 posts.";
  } catch (error) {
    statusDiv.textContent = "Error loading posts. Please try again.";
    statusDiv.classList.add("error");
  }
}

if (button) {
  button.addEventListener("click", loadPosts);
}

