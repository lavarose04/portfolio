// Repeated panels open the same four originals in the shared viewer.
(() => {
  const wall = document.querySelector('.mt-wall');
  const rooms = wall.querySelectorAll('[data-zoom="rooms"]');
  wall.querySelectorAll('[data-room]').forEach(tile => {
    tile.addEventListener('click', () => rooms[Number(tile.dataset.room)].click());
  });
})();
