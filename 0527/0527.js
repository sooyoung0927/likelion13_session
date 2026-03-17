const post = document.getElementById('new'); //추가되는 덩어리
const postArray = {
  '어제 먹은 거': [],
  '오늘 먹을을 거': [],
  '먹고 싶은 거': [],
};

const nav1 = document.getElementById('nav1');
const nav2 = document.getElementById('nav2');
const nav3 = document.getElementById('nav3');

const add = document.getElementById('fixed'); // +칸은 add / 새로 생겨나는 건 new

const navigation = document.getElementById('navigation');
const nav = document.getElementById('nav'); //nav가 navigation의 부모임

function showPosts(category) {
  post.innerHTML = '';

  const posts = postArray[category];
  posts.forEach((postData) => {
    const titleDiv = document.createElement('div');
    titleDiv.textContent = postData.title;
    const contentDiv = document.createElement('div');
    contentDiv.textContent = postData.content;

    post.appendChild(titleDiv);
    post.appendChild(contentDiv);
  });
}

nav1.addEventListener('click', () => {
  showPosts('어제 먹은 거');
});

nav2.addEventListener('click', () => {
  showPosts('오늘 먹을 거');
});

nav3.addEventListener('click', () => {
  showPosts('먹고 싶은 거');
});

let selectedcate = '';
add.addEventListener('click', () => {
  // 이미 add 폼이 있으면 또 안 만들게
  // if (document.getElementById('add')) return;

  navigation.remove();

  const kk = document.createElement('div');
  kk.setAttribute('id', 'add');

  // 제목넣는 칸
  const title = document.createElement('div');
  title.textContent = '글 제목';

  const title_in = document.createElement('input');
  title_in.setAttribute('type', 'text');
  title_in.setAttribute('placeholder', '제목을 입력하세요');

  // 카테고리 넣는 칸
  const cate = document.createElement('div');
  cate.textContent = '카테고리';

  const cate_in = document.createElement('select');

  const option1 = document.createElement('option');
  option1.value = '어제 먹을 거';
  option1.textContent = '어제 먹을 거';

  const option2 = document.createElement('option');
  option2.value = '오늘 먹을 거';
  option2.textContent = '오늘 먹을 거';

  const option3 = document.createElement('option');
  option3.value = '먹고 싶은 거';
  option3.textContent = '먹고 싶은 거';

  cate_in.appendChild(option1);
  cate_in.appendChild(option2);
  cate_in.appendChild(option3);

  // 내용 넣는 칸
  const text = document.createElement('div');
  text.textContent = '글 내용';

  const text_in = document.createElement('textarea');
  text_in.setAttribute('rows', '5');
  text_in.setAttribute('placeholder', '내용을 입력하세요');

  // 버튼 div
  const btn = document.createElement('div');
  btn.style.marginTop = '10px';

  // 돌아가기 버튼
  const back = document.createElement('button');
  back.textContent = '🗑️';
  back.style.marginRight = '10px';

  // 돌아가기 버튼 클릭 시
  back.addEventListener('click', () => {
    kk.remove();
    nav.appendChild(navigation);
  });

  // 추가하기 버튼
  const submit = document.createElement('button');
  submit.textContent = '✔️';

  // 추가하기 버튼 클릭 시
  submit.addEventListener('click', () => {
    kk.remove();
    nav.appendChild(navigation);

    const title_add = document.createElement('div');
    const text_add = document.createElement('div'); //내가 입력한 제목이랑 글 내용 받아올 변수

    title_add.textContent = `${title_in.value}`;
    text_add.textContent = `${text_in.value}`; // 변수에 입력한 값 받아오기

    selectedcate = `${cate_in.value}`;

    const TITLE = title_in.value;
    const TEXT = text_in.value;
    const CATE = cate_in.value;

    const newPost = { title: TITLE, content: TEXT };
    postArray[CATE].push(newPost);

    nav1.addEventListener('click', () => {
      if (nav1.textContent === selectedcate) {
        post.appendChild(title_add);
        post.appendChild(text_add);
      }
    });
    nav2.addEventListener('click', () => {
      if (nav2.textContent === selectedcate) {
        post.appendChild(title_add);
        post.appendChild(text_add);
      }
    });
    nav3.addEventListener('click', () => {
      if (nav3.textContent === selectedcate) {
        post.appendChild(title_add);
        post.appendChild(text_add);
      }
    });
  });

  // div에 버튼들 붙이기
  btn.appendChild(back);
  btn.appendChild(submit);

  kk.appendChild(title);
  kk.appendChild(title_in);
  kk.appendChild(cate);
  kk.appendChild(cate_in);
  kk.appendChild(text);
  kk.appendChild(text_in);
  kk.appendChild(btn);

  // 마지막에 new div에 붙이기
  nav.appendChild(kk);
});
