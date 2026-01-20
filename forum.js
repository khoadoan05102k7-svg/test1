/* =========================
   CẤU HÌNH CHUNG
========================= */
const ADMIN_PASSWORD = "admin123";
const bannedWords = ["spam", "quảng cáo", "xxx"];

/* =========================
   DỮ LIỆU & TRẠNG THÁI
========================= */
let posts = JSON.parse(localStorage.getItem("forumPosts")) || [];
let isAdmin = localStorage.getItem("isAdmin") === "true";
let role = localStorage.getItem("role") || "student";

const forumList = document.getElementById("forum-list");

/* =========================
   LƯU DỮ LIỆU
========================= */
function savePosts() {
  localStorage.setItem("forumPosts", JSON.stringify(posts));
}

/* =========================
   RENDER THỐNG KÊ
========================= */
function renderStats() {
  const statsBox = document.getElementById("forum-stats");
  if (!statsBox) return;

  // ❌ Không phải admin → ẩn
  if (!isAdmin) {
    statsBox.style.display = "none";
    return;
  }

  // ✅ Admin → hiện thống kê
  statsBox.style.display = "block";

  const totalPosts = posts.length;
  const totalLikes = posts.reduce((sum, p) => sum + p.likes, 0);
  const adminPosts = posts.filter(p => p.role === "admin").length;

  statsBox.innerHTML = `
    📊 <strong>Thống kê:</strong>
    ${totalPosts} bài · ❤️ ${totalLikes} tim · 🛡️ ${adminPosts} bài admin
  `;
}


/* =========================
   RENDER BÀI VIẾT
========================= */
function renderPosts(list = posts) {
  forumList.innerHTML = "";

  if (list.length === 0) {
    forumList.innerHTML = "<p>📭 Chưa có bài viết nào.</p>";
    renderStats();
    return;
  }

  list.forEach((post, index) => {
    const div = document.createElement("div");
    div.className = "forum-post";

    div.innerHTML = `
      <h3>${post.title}</h3>
      <p class="meta">👤 ${post.author} (${post.role}) · 📅 ${post.date}</p>
      <p>${post.content}</p>

      <button class="like-btn ${post.liked ? "liked" : ""}"
              onclick="likePost(${index})">
        ❤️ ${post.likes}
      </button>

      ${
        isAdmin
          ? `<button class="delete-btn" onclick="deletePost(${index})">🗑️ Xóa</button>`
          : ""
      }
    `;

    forumList.appendChild(div);
  });

  renderStats();
}

/* =========================
   ĐĂNG BÀI (CÓC AI DUYỆT)
========================= */
function addPost() {
  const title = document.getElementById("post-title").value.trim();
  const content = document.getElementById("post-content").value.trim();

  if (!title || !content) {
    alert("Vui lòng nhập đầy đủ tiêu đề và nội dung!");
    return;
  }

  const text = (title + content).toLowerCase();
  if (bannedWords.some(word => text.includes(word))) {
    alert("🤖 Cóc AI: Nội dung không phù hợp nội quy.");
    return;
  }

  alert("🤖 Cóc AI đang duyệt bài...");

  setTimeout(() => {
    posts.unshift({
      title,
      content,
      date: new Date().toLocaleDateString("vi-VN"),
      likes: 0,
      liked: false,
      author: role === "admin" ? "Admin" : "Sinh viên",
      role: role
    });

    savePosts();
    renderPosts();

    document.getElementById("post-title").value = "";
    document.getElementById("post-content").value = "";
  }, 1200);
}

/* =========================
   TIM / BỎ TIM (1 NGƯỜI 1 LẦN)
========================= */
function likePost(index) {
  if (posts[index].liked) {
    posts[index].likes--;
    posts[index].liked = false;
  } else {
    posts[index].likes++;
    posts[index].liked = true;
  }

  savePosts();
  renderPosts();
}

/* =========================
   XÓA BÀI (ADMIN)
========================= */
function deletePost(index) {
  if (!confirm("Admin muốn xóa bài viết này?")) return;
  posts.splice(index, 1);
  savePosts();
  renderPosts();
}

/* =========================
   ADMIN LOGIN / LOGOUT
========================= */
function loginAdmin() {
  const pass = document.getElementById("admin-pass").value;

  if (pass === ADMIN_PASSWORD) {
    isAdmin = true;
    role = "admin";
    localStorage.setItem("isAdmin", "true");
    localStorage.setItem("role", "admin");
   alert("Đăng nhập Admin thành công");
window.location.href = "admin.html";

  } else {
    alert("Sai mật khẩu admin");
  }
}

function logoutAdmin() {
  isAdmin = false;
  role = "student";
  localStorage.removeItem("isAdmin");
  localStorage.setItem("role", "student");
  alert("Đã đăng xuất Admin");
  renderPosts();
}

/* =========================
   TÌM KIẾM BÀI VIẾT
========================= */
function searchPost() {
  const key = document.getElementById("search").value.toLowerCase();

  const filtered = posts.filter(p =>
    p.title.toLowerCase().includes(key) ||
    p.content.toLowerCase().includes(key)
  );

  renderPosts(filtered);
}

/* =========================
   PHÍM TẮT ADMIN (CTRL + SHIFT + A)
========================= */
document.addEventListener("keydown", function (e) {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    const box = document.getElementById("admin-box");
    if (!box) return;
    box.style.display = box.style.display === "none" ? "block" : "none";
  }
});

/* =========================
   KHỞI TẠO
========================= */
renderPosts();
