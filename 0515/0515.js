// app.js

// API에서 사용자 데이터를 가져오는 함수
async function fetchData() {
  try {
    // API 호출 (예시 URL, 실제 URL로 변경 필요)
    const response = await axios.get(
      'https://jsonplaceholder.typicode.com/posts'
    );

    // 가져온 데이터
    const users = response.data;

    // 사용자 정보를 화면에 출력
    const userListDiv = document.getElementById('user-list');
    userListDiv.innerHTML = ''; // 기존 내용을 비우기
    users.forEach((user) => {
      const userDiv = document.createElement('div');
      userDiv.classList.add('user');

      userDiv.innerHTML = `
        <h2>${user.userId}</h2>
        <p>userId: ${user.id}</p>
        <p>Id: ${user.id}</p>
        <p>title: ${user.title}</p>
        <p>body: ${user.body}</p>
      `;

      userListDiv.appendChild(userDiv);
    });
  } catch (error) {
    console.error('데이터 가져오기 오류:', error);
  }
}

// 페이지 로드 후 데이터 가져오기 실행
fetchData();
