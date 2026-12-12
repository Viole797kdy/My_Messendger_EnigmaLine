/* Первичная настройка профиля: имя и флаг страны (один раз, дальше из localStorage) */

const PROFILE_KEY = 'enigma-line:profile';
const MAX_NAME_LENGTH = 24;

/* Флаги рисуются инлайн-SVG, чтобы не тянуть внешние картинки */
const svg = (body) =>
    `<svg class="flag" viewBox="0 0 24 16" aria-hidden="true" focusable="false">${body}</svg>`;

const COUNTRIES = [
    {
        code: 'ru',
        name: 'Россия',
        flag: svg(
            '<rect width="24" height="16" fill="#fff"/>' +
            '<rect y="5.33" width="24" height="5.34" fill="#0039a6"/>' +
            '<rect y="10.67" width="24" height="5.33" fill="#d52b1e"/>'
        )
    },
    {
        code: 'by',
        name: 'Беларусь',
        flag: svg(
            '<rect width="24" height="16" fill="#007c30"/>' +
            '<rect width="24" height="10.7" fill="#ce1720"/>' +
            '<rect width="3.4" height="16" fill="#fff"/>'
        )
    },
    {
        code: 'kz',
        name: 'Казахстан',
        flag: svg(
            '<rect width="24" height="16" fill="#00afca"/>' +
            '<circle cx="12" cy="7.6" r="3.2" fill="#fec50c"/>' +
            '<rect y="14.6" width="24" height="1.4" fill="#fec50c"/>'
        )
    },
    {
        code: 'ua',
        name: 'Украина',
        flag: svg(
            '<rect width="24" height="16" fill="#0057b7"/>' +
            '<rect y="8" width="24" height="8" fill="#ffd700"/>'
        )
    },
    {
        code: 'de',
        name: 'Германия',
        flag: svg(
            '<rect width="24" height="5.33" fill="#000"/>' +
            '<rect y="5.33" width="24" height="5.34" fill="#dd0000"/>' +
            '<rect y="10.67" width="24" height="5.33" fill="#ffce00"/>'
        )
    },
    {
        code: 'fr',
        name: 'Франция',
        flag: svg(
            '<rect width="8" height="16" fill="#0055a4"/>' +
            '<rect x="8" width="8" height="16" fill="#fff"/>' +
            '<rect x="16" width="8" height="16" fill="#ef4135"/>'
        )
    },
    {
        code: 'it',
        name: 'Италия',
        flag: svg(
            '<rect width="8" height="16" fill="#009246"/>' +
            '<rect x="8" width="8" height="16" fill="#fff"/>' +
            '<rect x="16" width="8" height="16" fill="#ce2b37"/>'
        )
    },
    {
        code: 'es',
        name: 'Испания',
        flag: svg(
            '<rect width="24" height="16" fill="#aa151b"/>' +
            '<rect y="4" width="24" height="8" fill="#f1bf00"/>'
        )
    },
    {
        code: 'pl',
        name: 'Польша',
        flag: svg(
            '<rect width="24" height="16" fill="#fff"/>' +
            '<rect y="8" width="24" height="8" fill="#dc143c"/>'
        )
    },
    {
        code: 'gb',
        name: 'Великобритания',
        flag: svg(
            '<rect width="24" height="16" fill="#012169"/>' +
            '<path d="M0 0 24 16M24 0 0 16" stroke="#fff" stroke-width="3.2"/>' +
            '<path d="M0 0 24 16M24 0 0 16" stroke="#c8102e" stroke-width="1.6"/>' +
            '<rect x="9.6" width="4.8" height="16" fill="#fff"/>' +
            '<rect y="5.6" width="24" height="4.8" fill="#fff"/>' +
            '<rect x="10.8" width="2.4" height="16" fill="#c8102e"/>' +
            '<rect y="6.8" width="24" height="2.4" fill="#c8102e"/>'
        )
    },
    {
        code: 'us',
        name: 'США',
        flag: svg(
            '<rect width="24" height="16" fill="#b22234"/>' +
            '<rect y="3.08" width="24" height="3.08" fill="#fff"/>' +
            '<rect y="9.23" width="24" height="3.08" fill="#fff"/>' +
            '<rect width="10" height="8.6" fill="#3c3b6e"/>'
        )
    },
    {
        code: 'tr',
        name: 'Турция',
        flag: svg(
            '<rect width="24" height="16" fill="#e30a17"/>' +
            '<circle cx="10" cy="8" r="4" fill="#fff"/>' +
            '<circle cx="11.4" cy="8" r="3.2" fill="#e30a17"/>' +
            '<circle cx="15.8" cy="8" r="1.6" fill="#fff"/>'
        )
    },
    {
        code: 'cn',
        name: 'Китай',
        flag: svg(
            '<rect width="24" height="16" fill="#de2910"/>' +
            '<circle cx="5" cy="4.6" r="2.4" fill="#ffde00"/>'
        )
    },
    {
        code: 'jp',
        name: 'Япония',
        flag: svg(
            '<rect width="24" height="16" fill="#fff"/>' +
            '<circle cx="12" cy="8" r="4.6" fill="#bc002d"/>'
        )
    },
    {
        code: 'ae',
        name: 'ОАЭ',
        flag: svg(
            '<rect width="24" height="16" fill="#fff"/>' +
            '<rect width="24" height="5.33" fill="#00732f"/>' +
            '<rect y="10.67" width="24" height="5.33" fill="#000"/>' +
            '<rect width="6" height="16" fill="#f00"/>'
        )
    },
    {
        code: 'in',
        name: 'Индия',
        flag: svg(
            '<rect width="24" height="16" fill="#fff"/>' +
            '<rect width="24" height="5.33" fill="#ff9933"/>' +
            '<rect y="10.67" width="24" height="5.33" fill="#138808"/>' +
            '<circle cx="12" cy="8" r="2.2" fill="#000080"/>'
        )
    }
];

const findCountry = (code) => COUNTRIES.find((country) => country.code === code);

/* Инициалы для кнопки профиля: первые буквы двух слов */
function getInitials(name) {
    return name
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((word) => word[0].toUpperCase())
        .join('');
}

/* Читает профиль из localStorage; повреждённые данные считает отсутствующими */
function readStoredProfile() {
    try {
        const raw = localStorage.getItem(PROFILE_KEY);
        if (!raw) return null;

        const data = JSON.parse(raw);
        const name = typeof data.name === 'string' ? data.name.trim().slice(0, MAX_NAME_LENGTH) : '';
        const countryCode = typeof data.countryCode === 'string' ? data.countryCode : '';

        if (!name || !findCountry(countryCode)) return null;

        return { name, countryCode };
    } catch {
        return null;
    }
}

function createProfile() {
    const overlay = document.querySelector('#onboarding');
    const form = document.querySelector('#onboarding_form');
    const nameInput = document.querySelector('#name_input');
    const flagGrid = document.querySelector('#flag_grid');
    const submitButton = document.querySelector('#onboarding_submit');
    const errorEl = document.querySelector('#onboarding_error');

    let current = readStoredProfile();
    let draftCountry = '';
    let resolvePending = null;

    function renderFlags() {
        flagGrid.innerHTML = '';

        COUNTRIES.forEach((country) => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'flag-option';
            button.dataset.code = country.code;
            button.setAttribute('role', 'radio');
            button.setAttribute('aria-checked', String(country.code === draftCountry));
            button.setAttribute('aria-label', country.name);
            button.title = country.name;
            button.innerHTML = country.flag;

            button.addEventListener('click', () => {
                draftCountry = country.code;
                syncState();
            });

            flagGrid.append(button);
        });
    }

    function syncState() {
        const nameFilled = nameInput.value.trim().length > 0;

        [...flagGrid.children].forEach((button) => {
            button.setAttribute('aria-checked', String(button.dataset.code === draftCountry));
        });

        submitButton.disabled = !(nameFilled && draftCountry);
        if (nameFilled && draftCountry) hideError();
    }

    function showError(message) {
        errorEl.textContent = message;
        errorEl.hidden = false;
    }

    function hideError() {
        errorEl.hidden = true;
        errorEl.textContent = '';
    }

    function open() {
        nameInput.value = current ? current.name : '';
        draftCountry = current ? current.countryCode : '';

        renderFlags();
        hideError();
        syncState();

        overlay.hidden = false;
        nameInput.focus();
    }

    function close(result) {
        overlay.hidden = true;
        current = result;

        const resolve = resolvePending;
        resolvePending = null;
        if (resolve) resolve(result);
    }

    function save(event) {
        event.preventDefault();

        const name = nameInput.value.trim().slice(0, MAX_NAME_LENGTH);
        if (!name) return showError('Введите имя.');
        if (!draftCountry) return showError('Выберите флаг страны.');

        const result = { name, countryCode: draftCountry };

        try {
            localStorage.setItem(PROFILE_KEY, JSON.stringify(result));
        } catch {
            showError('Не удалось сохранить профиль в браузере.');
            return;
        }

        close(result);
    }

    form.addEventListener('submit', save);
    nameInput.addEventListener('input', syncState);

    return {
        /* Текущий профиль или null, если настройка ещё не пройдена */
        current() {
            return current;
        },

        /* Показывает настройку, если профиля нет; резолвится готовым профилем */
        ensure() {
            if (current) return Promise.resolve(current);

            return new Promise((resolve) => {
                resolvePending = resolve;
                open();
            });
        },

        /* Повторное открытие из кнопки профиля */
        edit() {
            return new Promise((resolve) => {
                resolvePending = resolve;
                open();
            });
        },

        flagSvg(code) {
            const country = findCountry(code);
            return country ? country.flag : '';
        },

        initials(name) {
            return getInitials(name);
        }
    };
}

window.profile = createProfile();