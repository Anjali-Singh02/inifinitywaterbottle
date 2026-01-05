document.addEventListener('DOMContentLoaded', () => {
	const hamburger = document.getElementById('hamburger');
	const navLinks = document.getElementById('navLinks'); // ✅ CAPITAL L

	if (!hamburger || !navLinks) return;

	hamburger.addEventListener('click', () => {
		navLinks.classList.toggle('open');
	});

	navLinks.querySelectorAll('a').forEach((link) => {
		link.addEventListener('click', () => {
			navLinks.classList.remove('open');
		});
	});
});

// FILTER SYSTEM
document.querySelectorAll('.filter-btn').forEach((btn) => {
	btn.addEventListener('click', () => {
		document
			.querySelector('.filter-btn.active')
			?.classList.remove('active');
		btn.classList.add('active');

		const filter = btn.dataset.filter;
		document.querySelectorAll('.bottle-card').forEach((card) => {
			card.style.display =
				filter === 'all' || card.classList.contains(filter)
					? 'block'
					: 'none';
		});
	});
});

function openBottle(name, desc, img) {
	const url = `bottle-detail.html?name=${encodeURIComponent(
		name,
	)}&desc=${encodeURIComponent(desc)}&img=${encodeURIComponent(img)}`;
	window.location.href = url;
}

const filterBtns = document.querySelectorAll('.filter-btn');
const cards = document.querySelectorAll('.bottle-card');

filterBtns.forEach((btn) => {
	btn.addEventListener('click', () => {
		filterBtns.forEach((b) => b.classList.remove('active'));
		btn.classList.add('active');

		const filter = btn.dataset.filter;

		cards.forEach((card) => {
			if (filter === 'all' || card.classList.contains(filter)) {
				card.style.display = 'block';
			} else {
				card.style.display = 'none';
			}
		});
	});
});
