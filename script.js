const videos = [];

const grid = document.getElementById("video-grid");

document.getElementById("year").textContent = new Date().getFullYear();

if (videos.length === 0) {
  grid.innerHTML = '<div class="empty-state"><strong>作品即将上线</strong><br>后续可在此展示 TikTok 视频</div>'; 
} else {
  videos.forEach((video) => {
    const card = document.createElement("article");
    card.className = "video-card";

    if (video.type === "tiktok") {
      card.innerHTML = `<blockquote class="tiktok-embed" cite="${video.url}" data-video-id="${video.id}" style="max-width:100%;min-width:100%;"><section></section></blockquote>`;
    }

    grid.appendChild(card);
  });

  if (window.tiktokEmbedLoad) window.tiktokEmbedLoad();
}
