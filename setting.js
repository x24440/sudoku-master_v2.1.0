// 背景設定

document.addEventListener('DOMContentLoaded', () => {

    const body = document.body;



    // 初期グラデーション

    body.style.background = "linear-gradient(135deg, #f5f5f5, #dfe9f3)";



    // 背景カラー変更関数（オプションで拡張可能）

    window.setBackground = (color1, color2) => {

        body.style.background = `linear-gradient(135deg, ${color1}, ${color2})`;

    };



    // メモ表示トグル

    const memoToggle = document.getElementById('memoToggle');

    if (memoToggle) {

        memoToggle.addEventListener('change', (e) => {

            window.memoVisible = e.target.checked;

            // メモ表示更新（必要に応じて拡張）

        });

    }

});

