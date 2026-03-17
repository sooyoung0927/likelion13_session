function signup() {
  const id = document.getElementById('id').value;
  const pw = document.getElementById('password').value;

  // 로컬스토리지에 저장 (id 기준)
  localStorage.setItem(id, pw);
  alert('회원가입 완료');
}
document.getElementById('btn_signup').addEventListener('click', signup);

let todolist = [];

function login() {
  const id = document.getElementById('loginid').value;
  const pw = document.getElementById('loginpassword').value;

  const userData = localStorage.getItem(id); //저장된 id키의 정보 가져옴,pw반환

  if (!userData) {
    alert('존재하지 않는 아이디입니다.');
    return;
  }

  if (userData === pw) {
    const logindiv = document.getElementById('login');
    const signupdiv = document.getElementById('signup');
    logindiv.remove();
    signupdiv.remove();

    const h1 = document.getElementById('h1');
    const h11 = document.getElementById('h11');
    h1.remove();
    h11.remove();
    //기존 것들 안 보이게

    const welcomediv = document.createElement('div');

    const welcomeh2 = document.createElement('h1');
    welcomeh2.textContent = `${id}님 환영합니다!`;

    const list = document.createElement('h2');
    list.textContent = `${id}님의 todo List!`;

    const alertMessage = document.createElement('span');

    const input = document.createElement('input');
    input.setAttribute('id', 'todo');

    const addButton = document.createElement('button');
    addButton.setAttribute('id', 'add-button');
    addButton.textContent = '+';

    const todoList = document.createElement('div');
    todoList.setAttribute('id', 'todo-list');

    welcomediv.appendChild(list);
    welcomediv.appendChild(welcomeh2);
    welcomediv.appendChild(alertMessage);
    welcomediv.appendChild(input);
    welcomediv.appendChild(addButton);
    welcomediv.appendChild(todoList);

    document.body.appendChild(welcomediv);

    //버튼 눌렀을 때
    const addTodo = function () {
      if (input.value !== '') {
        if (localStorage.getItem('Todos') !== null) {
          const getList = localStorage.getItem('Todos');
          todolist = JSON.parse(getList);
        }

        const newTodo = {
          id: userData,
          todo: input.value,
        };

        todolist.push(newTodo);

        localStorage.setItem('Todos', JSON.stringify(todolist));

        const List = JSON.parse(localStorage.getItem('Todos'));

        const filterLists = List.filter((list) => userData === list.id);
        todoList.innerHTML = '';
        filterLists.forEach((filterList) => {
          const item = document.createElement('div');
          // 체크박스
          const checkbox = document.createElement('input');
          checkbox.type = 'checkbox';
          // 입력
          const text = document.createElement('span');
          // 제거버튼
          const deleteButton = document.createElement('button');
          deleteButton.textContent = '제거하기';

          text.textContent = filterList.todo;

          item.appendChild(checkbox);
          item.appendChild(text);
          item.appendChild(deleteButton);
          todoList.appendChild(item);

          // 체크박스
          checkbox.addEventListener('change', function (event) {
            if (event.currentTarget.checked) {
              text.style.textDecoration = 'line-through';
            } else {
              text.style.textDecoration = 'none';
            }
          });

          // 제거버튼
          deleteButton.addEventListener('click', function (event) {
            todoList.removeChild(event.currentTarget.parentNode);
          });
          input.value = '';
          alertMessage.textContent = '';
        });
      } else alertMessage.textContent = '할 일을 입력하세요!';
    };

    addButton.addEventListener('click', addTodo);
  } else {
    alert('비밀번호가 틀렸습니다.');
  }
}
document.getElementById('btn_login').addEventListener('click', login);
