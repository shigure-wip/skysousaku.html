// 共通html読込********************************************************************************
document.addEventListener("DOMContentLoaded", async () => {
  // @ts-ignore
  const loadHTML = async (selector, file) => {
    const target = document.querySelector(selector);
    // もしセレクターが存在しなければ中止
    if (!target) return;
    try {
      // fileをファッチするまで待つ動作を代入
      const response = await fetch(file);
      // ファッチ出来たらファッチしたファイルをテキストに変換しhtmlに代入
      if (response.ok) {
        const data = await response.text();
        target.innerHTML = data;
      }
    } catch (error) {
      console.error("HTMLの読み込みに失敗しました", error);
    }
  };

  // 読み込みhtml内にjs動作を置かなければいけないので、それらの処理はhtmlを読み込むまで待たせる
  await loadHTML("#header", "./common/header.html");
  await loadHTML("#footer", "./common/footer.html");

  hum();
  // toTop();
});

// ハンバーガーメニューの開閉***************************************************
function hum() {
  const menu = document.getElementById("hummenu");
  const nav = document.getElementById("humnav");

  // メニューボタンがクリックされるたびにボタンとナビにopenクラスを付けたり外したりするだけのシンプルな機構。頑張るのはcssだけ。
  menu.addEventListener("click", function () {
    menu.classList.toggle("open");
    nav.classList.toggle("open");
  });
}
