let inputBox = document.getElementById('inputField'); // 할 일 입력창
let addToDo = document.getElementById('addToDo'); // 버튼
let toDoList = document.getElementById('toDoList'); // 할 일 리스트창

addToDo.addEventListener('click', function () {
  const list = document.createElement('li'); // html 'li' 태그 만들기
  if (!inputBox.value)
    // 할 일 입력창에 내용이 입력되지 않으면 alert 발생
    alert('내용을 입력해 주세요!');
  else {
    list.innerText = inputBox.value; // <li>입력된 할 일</li>
    toDoList.appendChild(list); // 할 일 리스트창에 자식으로 붙이기
    inputBox.value = ''; // 할 일 입력창 초기화
  }

  list.addEventListener('click', function () {
    list.style.textDecoration = 'line-through';
  });
  list.addEventListener('dblclick', function () {
    toDoList.removeChild(list);
  });
});
