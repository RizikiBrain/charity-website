const postsDiv = document.getElementById("posts");

function loadPosts() {
  const posts = JSON.parse(localStorage.getItem("posts")) || [];

  postsDiv.innerHTML = "";

  posts.forEach(post => {
    const div = document.createElement("div");
    div.className = "card";

    div.innerHTML = `
      <img src="${post.image}">
      <h3>${post.title}</h3>
      <p>${post.description}</p>
    `;

    postsDiv.appendChild(div);
  });
}

loadPosts();