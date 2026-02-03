const form = document.querySelector('form');
const liste = document.querySelector('.liste');
const input = document.querySelector('#item');

let toutesLesTaches = [];

form.addEventListener('submit', event => {
    event.preventDefault();

    const text = input.value.trim(); // ✅ correction ici
    if (text !== '') {
        rajouterTache(text);
        input.value = '';
    }
});

function rajouterTache(text) {
    const todo = {
        text,
        id: Date.now()
    };

    afficherListe(todo);
}

function afficherListe(todo) {
    const item = document.createElement('li');
    item.setAttribute('data-key', todo.id);

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.addEventListener('click', tacheFaite);
    item.appendChild(checkbox);

    const txt = document.createElement('span');
    txt.innerText = todo.text;
    item.appendChild(txt);

    const btn = document.createElement('button');
    btn.addEventListener('click', supprimerTache);

    const img = document.createElement('img');
    img.src = 'fermer.svg';
    btn.appendChild(img);

    item.appendChild(btn);
    liste.appendChild(item);

    toutesLesTaches.push(item);
}

function tacheFaite(e) {
    e.target.parentNode.classList.toggle('finDeTache');
}

function supprimerTache(e) {
    const li = e.target.closest('li');

    toutesLesTaches = toutesLesTaches.filter(el =>
        el.getAttribute('data-key') !== li.getAttribute('data-key')
    );

    li.remove();
}
