// main.js - 자기소개 웹페이지 스크립트 (완성본)
// 아주 간단한 기능 하나만 담당합니다: 푸터의 저작권 연도를 자동으로 표시합니다.
// 매년 코드를 수정하지 않아도 항상 올해 연도가 보이게 하기 위함입니다.

const yearEl = document.getElementById('year');
if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
}
