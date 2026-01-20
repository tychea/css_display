const blockBtn = document.getElementById('blockBtn');
const inlineBtn = document.getElementById('inlineBtn');
const inlineBlockBtn = document.getElementById('inlineBlockBtn');
const showBlockCenter = document.getElementById('showBlockCenter');
blockBtn.addEventListener('click', () => {
	blockBtn.classList.add('selectedBtn');
	inlineBlockBtn.classList.remove('selectedBtn');
	inlineBtn.classList.remove('selectedBtn');
	console.log('blockBtn is Clicked');
	showBlockCenter.classList.remove('showInline', 'showInlineBlock');
});
inlineBtn.addEventListener('click', () => {
	blockBtn.classList.remove('selectedBtn');
	inlineBlockBtn.classList.remove('selectedBtn');
	inlineBtn.classList.add('selectedBtn');
	console.log('inlineBtn is Clicked');
	showBlockCenter.classList.remove('showInlineBlock');
	showBlockCenter.classList.add('showInline');
});
inlineBlockBtn.addEventListener('click', () => {
	blockBtn.classList.remove('selectedBtn');
	inlineBlockBtn.classList.add('selectedBtn');
	inlineBtn.classList.remove('selectedBtn');
	console.log('inlineBlockBtn is Clicked');
	showBlockCenter.classList.remove('showInline');
	showBlockCenter.classList.add('showInlineBlock');
});
