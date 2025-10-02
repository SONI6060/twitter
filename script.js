import { FaTwitter, FaRetweet, FaHeart } 
from 'react-icons/fa';
// Replace with desired icons for "gork" or custom icons
// Example JSX:
<FaTwitter />;
<FaRetweet />;
<FaHeart />;

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', function() {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    this.classList.add('active');
  });
});


const forYouTab = document.getElementById('forYouTab');
const followingTab = document.getElementById('followingTab');
const feedContent = document.getElementById('feedContent');

forYouTab.addEventListener('click', () => {
  forYouTab.classList.add('active');
  followingTab.classList.remove('active');
  feedContent.innerHTML = '<!-- Your "For You" feed HTML here -->';
});
followingTab.addEventListener('click', () => {
  followingTab.classList.add('active');
  forYouTab.classList.remove('active');
  feedContent.innerHTML = '<!-- Your "Following" feed HTML here -->';
});



document.getElementById('showMoreTrends').addEventListener('click', function(e) {
  e.preventDefault();
  // Logic to load and append more trend items via API or from your data source
});




const forYouBtn = document.getElementById('forYouBtn');
const followingBtn = document.getElementById('followingBtn');
const forYouFeed = document.getElementById('forYouFeed');
const followingFeed = document.getElementById('followingFeed');

forYouBtn.onclick = function() {
  forYouBtn.classList.add('active');
  followingBtn.classList.remove('active');
  forYouFeed.style.display = '';
  followingFeed.style.display = 'none';
};

followingBtn.onclick = function() {
  followingBtn.classList.add('active');
  forYouBtn.classList.remove('active');
  forYouFeed.style.display = 'none';
  followingFeed.style.display = '';
};