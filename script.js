document.addEventListener('DOMContentLoaded', function () {
    function getYouTubeID(url) {
        const regExp = /^.*(youtu\.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
        const match = url.match(regExp);
        return (match && match[2].length === 11) ? match[2] : null;
    }

    const videoItems = document.querySelectorAll('.video-item');

    videoItems.forEach(item => {
        const youtubeUrl = item.getAttribute('data-youtube');
        const tiktokUrl = item.getAttribute('data-tiktok');
        const img = item.querySelector('.video-thumbnail img');
        const videoLink = item.querySelector('.video-link');
        const footerLink = item.querySelector('.youtube-link'); // used for both YouTube and TikTok

        if (youtubeUrl) {
            const videoID = getYouTubeID(youtubeUrl);
            if (videoID && img) {
                img.src = `https://img.youtube.com/vi/${videoID}/hqdefault.jpg`;
            }
            if (videoLink) videoLink.href = youtubeUrl;
            if (footerLink) footerLink.href = youtubeUrl;
        }

        if (tiktokUrl) {
            if (img) {
                img.src = "https://via.placeholder.com/320x180?text=TikTok+Video";
                img.alt = "TikTok Video Thumbnail";
            }
            if (videoLink) videoLink.href = tiktokUrl;
            if (footerLink) footerLink.href = tiktokUrl;
        }
    });
});
