const navLinks = document.querySelectorAll('.site-nav a');
const revealElements = document.querySelectorAll('.reveal');

navLinks.forEach(link => {
  link.addEventListener('click', event => {
    const targetId = link.getAttribute('href');
    if (targetId.startsWith('#')) {
      event.preventDefault();
      document.querySelector(targetId)?.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.2,
});

revealElements.forEach(el => observer.observe(el));

const sections = document.querySelectorAll('main section[id]');
const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    const id = entry.target.getAttribute('id');
    const activeLink = document.querySelector(`.site-nav a[href="#${id}"]`);
    if (!activeLink) return;

    if (entry.isIntersecting) {
      navLinks.forEach(link => link.classList.remove('active'));
      activeLink.classList.add('active');
    }
  });
}, {
  threshold: 0.55,
});

sections.forEach(section => navObserver.observe(section));

const featureLinks = document.querySelectorAll('.feature-link');
const demoVideos = document.querySelectorAll('.video-demo-item video');

featureLinks.forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();

    const targetId = link.getAttribute('href');
    const targetSection = document.querySelector(targetId);
    if (!targetSection) return;

    targetSection.scrollIntoView({ behavior: 'smooth', block: 'center' });

    demoVideos.forEach(video => {
      video.pause();
      video.currentTime = 0;
    });

    const targetVideo = targetSection.querySelector('video');
    if (!targetVideo) return;

    targetVideo.play().catch(() => {
      // Playback may still require explicit user interaction in some browsers.
    });
  });
});
