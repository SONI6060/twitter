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