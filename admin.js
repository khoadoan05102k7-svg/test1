let posts = JSON.parse(localStorage.getItem("forumPosts")) || [];
const list = document.getElementById("admin-posts");

function renderAdmin() {
  list.innerHTML = "";

  posts.forEach((p, i) => {
    list.innerHTML += `
      <div class="forum-post">
        <h4>${p.title}</h4>
        <p>${p.content}</p>
        <p class="meta">👤 ${p.author}</p>
        <button class="delete-btn" onclick="deletePost(${i})">🗑️ Xóa</button>
      </div>
    `;
  });

  document.getElementById("admin-stats").innerText =
    `📊 Tổng bài: ${posts.length}`;
}

function deletePost(i) {
  if (!confirm("Xóa bài viết này?")) return;
  posts.splice(i, 1);
  localStorage.setItem("forumPosts", JSON.stringify(posts));
  renderAdmin();
}

renderAdmin();
if (localStorage.getItem("isAdmin") !== "true") {
  alert("Bạn không có quyền truy cập!");
  window.location.href = "dien-dan.html";
}
