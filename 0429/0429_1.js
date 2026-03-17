const nameinput = document.querySelector('#name');
const ageinput = document.querySelector('#age');
const introinput = document.querySelector('#intro');

const btn = document.querySelector('button');
const add = document.querySelector('#add');
const section = document.querySelector('section');

const ff = document.querySelector('#delete');

function addinformation() {
  console.log(nameinput);
  const kk = document.createElement('div');
  kk.setAttribute('class', 'add');
  const name = document.createElement('div');
  const age = document.createElement('div');
  const intro = document.createElement('div');
  const ff = document.createElement('button');

  ff.setAttribute('id', 'delete');

  name.textContent = `이름: ${nameinput.value}`;
  age.textContent = `나이: ${ageinput.value}`;
  intro.textContent = `자기소개: ${introinput.value}`;
  ff.textContent = '삭제';

  kk.appendChild(name);
  kk.appendChild(age);
  kk.appendChild(intro);
  kk.appendChild(ff);
  section.appendChild(kk);

  function removeinformation() {
    kk.removeAttribute('class', 'add');
    kk.remove();
  }

  ff.addEventListener('click', removeinformation);
}

btn.addEventListener('click', addinformation);
