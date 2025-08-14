(function(){
	const screens = {
		welcome: document.getElementById('screen-welcome'),
		owner: document.getElementById('screen-register-owner'),
		pet: document.getElementById('screen-register-pet'),
		greeting: document.getElementById('screen-greeting'),
		home: document.getElementById('screen-home'),
		people: document.getElementById('screen-people'),
		profile: document.getElementById('screen-profile'),
		addplace: document.getElementById('screen-add-place')
	};

	const langSwitcher = document.getElementById('langSwitcher');
	const toastEl = document.getElementById('toast');

	// i18n dictionary
	const i18n = {
		ru: {
			'welcome.title': 'Город в лапе у вашей собаки',
			'welcome.subtitle': "A city in your dog's paw",
			'welcome.register': 'Регистрация',
			'welcome.login': 'Вход',
			'welcome.hint': 'Двухъязычный прототип RU/EN. Нажмите на 🌐 для смены языка.',
			'register.ownerTitle': 'Регистрация — Владелец',
			'register.ownerName': 'Имя владельца',
			'register.password': 'Пароль',
			'register.ownerPhoto': 'Фото (по желанию)',
			'register.petTitle': 'Регистрация — Питомец',
			'register.dogName': 'Имя собаки',
			'register.breed': 'Порода',
			'register.age': 'Возраст',
			'register.gender': 'Пол',
			'register.male': 'Мальчик',
			'register.female': 'Девочка',
			'register.dogPhoto': 'Фото собаки',
			'common.next': 'Далее',
			'common.finish': 'Завершить',
			'greeting.subtitle': 'Готовы к прогулке и открытиям?',
			'greeting.start': 'Начать',
			'home.mapTab': 'Карта',
			'home.peopleTab': 'Ищу компанию',
			'home.profileTab': 'Профиль',
			'home.walking': 'Я на прогулке',
			'home.addPlace': 'Добавить место',
			'map.locating': 'Определяем местоположение…',
			'map.located': 'Местоположение найдено',
			'map.error': 'Не удалось получить геолокацию',
			'filters.all': 'Все категории',
			'filters.vet': 'Ветклиника',
			'filters.pharmacy': 'Аптека',
			'filters.grooming': 'Груминг',
			'filters.shop': 'Зоомагазин',
			'filters.park': 'Парк',
			'filters.dogpark': 'Собачья площадка',
			'filters.cafe': 'Dog-friendly кафе',
			'filters.hotel': 'Отель/загород',
			'people.title': 'Ищу компанию',
			'people.message': 'Скоро здесь появятся собачники поблизости',
			'profile.title': 'Профиль',
			'profile.edit': 'Редактировать',
			'addplace.title': 'Добавить место',
			'addplace.name': 'Название',
			'addplace.category': 'Категория',
			'addplace.desc': 'Описание',
			'addplace.coords': 'Координаты',
			'addplace.save': 'Сохранить',
			'addplace.tap': 'Нажмите на карту, чтобы выбрать точку',
			'addplace.saved': 'Место сохранено'
		},
		en: {
			'welcome.title': "A city in your dog's paw",
			'welcome.subtitle': 'Город в лапе у вашей собаки',
			'welcome.register': 'Sign up',
			'welcome.login': 'Log in',
			'welcome.hint': 'Bilingual prototype RU/EN. Tap 🌐 to switch language.',
			'register.ownerTitle': 'Sign up — Owner',
			'register.ownerName': 'Owner name',
			'register.password': 'Password',
			'register.ownerPhoto': 'Photo (optional)',
			'register.petTitle': 'Sign up — Pet',
			'register.dogName': 'Dog name',
			'register.breed': 'Breed',
			'register.age': 'Age',
			'register.gender': 'Gender',
			'register.male': 'Male',
			'register.female': 'Female',
			'register.dogPhoto': 'Dog photo',
			'common.next': 'Next',
			'common.finish': 'Finish',
			'greeting.subtitle': 'Ready to explore and walk?',
			'greeting.start': 'Start',
			'home.mapTab': 'Map',
			'home.peopleTab': 'Find buddies',
			'home.profileTab': 'Profile',
			'home.walking': "I'm walking",
			'home.addPlace': 'Add place',
			'map.locating': 'Locating…',
			'map.located': 'Location found',
			'map.error': 'Failed to get geolocation',
			'filters.all': 'All categories',
			'filters.vet': 'Vet',
			'filters.pharmacy': 'Pharmacy',
			'filters.grooming': 'Grooming',
			'filters.shop': 'Pet shop',
			'filters.park': 'Park',
			'filters.dogpark': 'Dog park',
			'filters.cafe': 'Dog-friendly cafe',
			'filters.hotel': 'Hotel / getaway',
			'people.title': 'Find buddies',
			'people.message': 'Nearby dog owners will appear here soon',
			'profile.title': 'Profile',
			'profile.edit': 'Edit',
			'addplace.title': 'Add place',
			'addplace.name': 'Name',
			'addplace.category': 'Category',
			'addplace.desc': 'Description',
			'addplace.coords': 'Coordinates',
			'addplace.save': 'Save',
			'addplace.tap': 'Tap the map to choose a point',
			'addplace.saved': 'Place saved'
		}
	};

	let currentLang = localStorage.getItem('lang') || 'ru';
	applyLanguage(currentLang);
	langSwitcher.textContent = currentLang.toUpperCase();

	langSwitcher.addEventListener('click', () => {
		currentLang = currentLang === 'ru' ? 'en' : 'ru';
		localStorage.setItem('lang', currentLang);
		langSwitcher.textContent = currentLang.toUpperCase();
		applyLanguage(currentLang);
		showToast(currentLang === 'ru' ? 'Язык: Русский' : 'Language: English');
	});

	function applyLanguage(lang){
		document.querySelectorAll('[data-i18n]').forEach(node => {
			const key = node.getAttribute('data-i18n');
			const value = i18n[lang][key];
			if (value) node.textContent = value;
		});
		document.documentElement.lang = lang === 'ru' ? 'ru' : 'en';
	}

	let mapInstance = null;
	let addMap = null;

	function showScreen(name){
		Object.values(screens).forEach(s => s.classList.remove('active'));
		screens[name].classList.add('active');
		if (name === 'home') {
			setTimeout(() => {
				initMapOnce();
				if (mapInstance) mapInstance.invalidateSize();
			}, 0);
		}
		if (name === 'people') {
			renderPeople();
		}
		if (name === 'profile') {
			renderProfile();
		}
		if (name === 'addplace') {
			setTimeout(() => {
				initAddMapOnce();
				if (addMap) addMap.invalidateSize();
			}, 0);
		}
	}

	function showToast(text){
		toastEl.textContent = text;
		toastEl.classList.add('show');
		clearTimeout(showToast._t);
		showToast._t = setTimeout(() => toastEl.classList.remove('show'), 1800);
	}

	// Navigation from welcome
	document.getElementById('btn-start-register').addEventListener('click', () => {
		showScreen('owner');
	});
	// login placeholder
	document.getElementById('btn-start-login').addEventListener('click', () => {
		showToast(currentLang === 'ru' ? 'Экран входа будет на следующем шаге' : 'Login screen is coming next');
	});

	// Back buttons (secondary screens)
	document.getElementById('owner-back').addEventListener('click', () => showScreen('welcome'));
	document.getElementById('pet-back').addEventListener('click', () => showScreen('owner'));
	document.getElementById('people-back').addEventListener('click', () => showScreen('home'));
	document.getElementById('profile-back').addEventListener('click', () => showScreen('home'));
	document.getElementById('addplace-back').addEventListener('click', () => showScreen('home'));

	// Top tabs
	document.querySelectorAll('.home-nav .pill').forEach(btn => {
		btn.addEventListener('click', () => {
			document.querySelectorAll('.home-nav .pill').forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			const tab = btn.getAttribute('data-tab');
			if (tab === 'map') showScreen('home');
			if (tab === 'people') showScreen('people');
			if (tab === 'profile') showScreen('profile');
		});
	});

	// Owner form
	const ownerForm = document.getElementById('form-owner');
	ownerForm.addEventListener('submit', (e) => {
		e.preventDefault();
		const data = new FormData(ownerForm);
		const owner = {
			ownerName: (data.get('ownerName') || '').toString().trim(),
			email: (data.get('email') || '').toString().trim(),
			password: (data.get('password') || '').toString(),
			ownerPhoto: null
		};
		const file = data.get('ownerPhoto');
		if (file && typeof file !== 'string' && file.size) {
			const reader = new FileReader();
			reader.onload = () => {
				owner.ownerPhoto = reader.result;
				persistPartial({ owner });
				showScreen('pet');
			};
			reader.readAsDataURL(file);
		} else {
			persistPartial({ owner });
			showScreen('pet');
		}
	});

	// Pet form
	const petForm = document.getElementById('form-pet');
	const genderHidden = petForm.querySelector('input[name="gender"]');
	petForm.querySelectorAll('.chip').forEach(btn => {
		btn.addEventListener('click', () => {
			petForm.querySelectorAll('.chip').forEach(b => b.classList.remove('active'));
			btn.classList.add('active');
			genderHidden.value = btn.getAttribute('data-gender');
		});
	});

	petForm.addEventListener('submit', (e) => {
		e.preventDefault();
		if (!genderHidden.value) {
			showToast(currentLang === 'ru' ? 'Выберите пол' : 'Choose gender');
			return;
		}
		const data = new FormData(petForm);
		const pet = {
			dogName: (data.get('dogName') || '').toString().trim(),
			breed: (data.get('breed') || '').toString().trim(),
			age: Number(data.get('age') || 0),
			gender: (data.get('gender') || '').toString(),
			dogPhoto: null
		};
		const file = data.get('dogPhoto');
		if (file && typeof file !== 'string' && file.size) {
			const reader = new FileReader();
			reader.onload = () => {
				pet.dogPhoto = reader.result;
				saveProfileAndGreet(pet);
			};
			reader.readAsDataURL(file);
		} else {
			saveProfileAndGreet(pet);
		}
	});

	function persistPartial(part){
		const profile = JSON.parse(localStorage.getItem('profile') || '{}');
		const merged = { ...profile, ...part };
		localStorage.setItem('profile', JSON.stringify(merged));
	}

	function saveProfileAndGreet(pet){
		persistPartial({ pet });
		const title = document.getElementById('greetingTitle');
		const name = pet.dogName || (currentLang === 'ru' ? 'друг' : 'buddy');
		title.textContent = currentLang === 'ru' ? `Добро пожаловать, ${name}!` : `Welcome, ${name}!`;
		showScreen('greeting');
	}

	document.getElementById('btn-go-home').addEventListener('click', () => {
		showScreen('home');
	});

	// Map init (Leaflet)
	let userMarker = null;
	let placeMarkers = [];
	function initMapOnce(){
		if (mapInstance) return;
		const mapEl = document.getElementById('map');
		if (!mapEl) return;
		mapInstance = L.map(mapEl).setView([55.751244, 37.618423], 12);
		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 19,
			attribution: '&copy; OpenStreetMap'
		}).addTo(mapInstance);

		// Render saved places
		renderPlaces();

		// Walking button
		const walkingBtn = document.getElementById('btn-walking');
		if (walkingBtn) {
			walkingBtn.addEventListener('click', () => {
				showToast(i18n[currentLang]['map.locating']);
				if (!navigator.geolocation) {
					showToast(i18n[currentLang]['map.error']);
					return;
				}
				navigator.geolocation.getCurrentPosition((pos) => {
					const { latitude, longitude } = pos.coords;
					if (!userMarker) {
						userMarker = L.marker([latitude, longitude], { title: 'me' }).addTo(mapInstance);
					} else {
						userMarker.setLatLng([latitude, longitude]);
					}
					mapInstance.setView([latitude, longitude], 15);
					showToast(i18n[currentLang]['map.located']);
				}, () => {
					showToast(i18n[currentLang]['map.error']);
				}, { enableHighAccuracy: true, timeout: 10000 });
			});
		}

		// Filter select
		const filterSelect = document.getElementById('filterSelect');
		if (filterSelect) {
			filterSelect.addEventListener('change', renderPlaces);
		}

		// Add place btn
		const addBtn = document.getElementById('btn-add-place');
		if (addBtn) {
			addBtn.addEventListener('click', () => {
				showScreen('addplace');
			});
		}
	}

	function getPlaces(){
		try { return JSON.parse(localStorage.getItem('places') || '[]'); } catch { return []; }
	}
	function setPlaces(arr){
		localStorage.setItem('places', JSON.stringify(arr));
	}

	function renderPlaces(){
		placeMarkers.forEach(m => mapInstance.removeLayer(m));
		placeMarkers = [];
		const filter = (document.getElementById('filterSelect') || { value:'all' }).value;
		const places = getPlaces().filter(p => filter === 'all' ? true : p.category === filter);
		places.forEach(p => {
			const marker = L.marker([p.lat, p.lng]).addTo(mapInstance).bindPopup(`<strong>${p.name}</strong><br>${p.desc || ''}`);
			placeMarkers.push(marker);
		});
	}

	// Add Place map
	let addPoint = null;
	function initAddMapOnce(){
		if (addMap) return;
		const el = document.getElementById('map-add');
		if (!el) return;
		addMap = L.map(el).setView([55.751244, 37.618423], 12);
		L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
			maxZoom: 19,
			attribution: '&copy; OpenStreetMap'
		}).addTo(addMap);

		showToast(i18n[currentLang]['addplace.tap']);
		const coordsInput = document.querySelector('#form-add-place input[name="coords"]');
		addMap.on('click', (e) => {
			if (addPoint) addMap.removeLayer(addPoint);
			addPoint = L.marker(e.latlng).addTo(addMap);
			coordsInput.value = `${e.latlng.lat.toFixed(6)}, ${e.latlng.lng.toFixed(6)}`;
		});

		const formAdd = document.getElementById('form-add-place');
		formAdd.addEventListener('submit', (ev) => {
			ev.preventDefault();
			const data = new FormData(formAdd);
			const coords = (data.get('coords') || '').toString();
			if (!coords) { showToast('Pick a point'); return; }
			const [lat, lng] = coords.split(',').map(v => Number(v.trim()));
			const place = {
				name: (data.get('name') || '').toString().trim(),
				category: (data.get('category') || '').toString(),
				desc: (data.get('desc') || '').toString().trim(),
				lat, lng
			};
			const all = getPlaces();
			all.push(place);
			setPlaces(all);
			showToast(i18n[currentLang]['addplace.saved']);
			formAdd.reset();
			if (addPoint) { addMap.removeLayer(addPoint); addPoint = null; }
			renderPlaces();
			showScreen('home');
		});
	}

	// People list placeholder
	function renderPeople(){
		const ul = document.getElementById('people-list');
		ul.innerHTML = '';
		const mock = [
			{ name: 'Анна и Рокки', breed: 'Бультерьер', distance: '0.8 км' },
			{ name: 'Олег и Фокс', breed: 'Корги кардиган', distance: '1.2 км' }
		];
		const mockEn = [
			{ name: 'Anna & Rocky', breed: 'Bull Terrier', distance: '0.8 km' },
			{ name: 'Oleg & Fox', breed: 'Cardigan Corgi', distance: '1.2 km' }
		];
		const list = currentLang === 'ru' ? mock : mockEn;
		list.forEach(p => {
			const li = document.createElement('li');
			li.innerHTML = `<div><strong>${p.name}</strong><div>${p.breed}</div></div><button class="btn btn-primary">Chat</button>`;
			ul.appendChild(li);
		});
		if (!list.length) {
			const li = document.createElement('li');
			li.textContent = i18n[currentLang]['people.message'];
			ul.appendChild(li);
		}
	}

	// Profile render
	function renderProfile(){
		const card = document.getElementById('profileCard');
		const profile = JSON.parse(localStorage.getItem('profile') || '{}');
		const owner = profile.owner || {};
		const pet = profile.pet || {};
		card.innerHTML = `
			<div style="display:flex; gap:12px; align-items:center;">
				<div style="width:64px;height:64px;border-radius:12px;background:#FFEAD1;overflow:hidden;display:flex;align-items:center;justify-content:center;">
					${owner.ownerPhoto ? `<img src="${owner.ownerPhoto}" alt="owner" style="width:100%;height:100%;object-fit:cover;"/>` : '👤'}
				</div>
				<div>
					<div><strong>${owner.ownerName || '-'}</strong></div>
					<div>${owner.email || ''}</div>
				</div>
			</div>
			<hr style="border:none;border-top:1px solid rgba(0,0,0,0.08);margin:12px 0;" />
			<div style="display:flex; gap:12px; align-items:center;">
				<div style="width:64px;height:64px;border-radius:12px;background:#FFF8F0;overflow:hidden;display:flex;align-items:center;justify-content:center;">
					${pet.dogPhoto ? `<img src="${pet.dogPhoto}" alt="dog" style="width:100%;height:100%;object-fit:cover;"/>` : '🐶'}
				</div>
				<div>
					<div><strong>${pet.dogName || '-'}</strong></div>
					<div>${pet.breed || ''} ${pet.age ? `• ${pet.age}` : ''} ${pet.gender ? `• ${pet.gender}` : ''}</div>
				</div>
			</div>
		`;
	}

	// Restore language on load
	applyLanguage(currentLang);
})();