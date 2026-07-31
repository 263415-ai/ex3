// main.js - 자기소개 웹페이지 스크립트 (학생 실습용)
// 아래 코드는 푸터의 저작권 연도를 자동으로 표시해줍니다. (수정하지 않아도 됩니다)

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}

// TODO 11 (도전 과제 - 선택): 관심분야 카드를 클릭하면 alert() 창으로
// 카드 안의 글자를 보여주는 기능을 만들어보세요.
// 힌트: document.querySelectorAll('.card') 로 카드를 모두 선택한 뒤,
//       forEach 로 각 카드에 'click' 이벤트를 추가해보세요.
