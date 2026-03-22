function addPost() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("description").value;
  const file = document.getElementById("image").files[0];

  if (!file) {
    alert("Select image");
    return;
  }

  const reader = new FileReader();

  reader.onload = function () {
    const image = reader.result;

    const posts = JSON.parse(localStorage.getItem("posts")) || [];

    posts.push({ title, description, image });

    localStorage.setItem("posts", JSON.stringify(posts));

    alert("Uploaded!");
  };

  reader.readAsDataURL(file);
}