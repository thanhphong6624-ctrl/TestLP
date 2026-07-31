// HTMLの要素を取得
const title = document.getElementById('title');
const button = document.getElementById('btn');

// ボタンがクリックされた時の処理
button.addEventListener('click', () => {
    title.textContent = 'こんにちは、世界！';
    title.style.color = '#28a745'; // 文字色を緑に変更
});