let records = [
    {
        date: "1月15日",
        text: "今日は冷蔵庫の残り野菜（にんじん、キャベツ、玉ねぎ）を全部入れて、野菜スープ煮込みにしました。野菜の甘みが溶け出したスープは絶品！色々な味が混ざっていても嫌がらずに食べてくれました。好き嫌いなく何でも食べてくれるので本当に助かります。もうすぐ離乳食を開始して半月。これからも楽しく美味しく食べていこうね！"
    },
    {
        date: "1月14日",
        text: "今日はおかゆの代わりにうどん！塩分を含まない乾麺をくたくたに煮込んで、細かく刻んでとろとろに。お米とは違うツルッとした喉越しが気に入ったようで、あっという間に完食しました。だし汁の旨味も分かってきたのかな？麺類も食べられるようになると、外食時の取り分けもしやすくなるので、これからが楽しみです。"
    },
    {
        date: "1月13日",
        text: "今日はデザートにりんごのすりおろしをプラス。加熱して酸味を抑え、甘みを引き出しました。シャリシャリした食感と甘酸っぱい香りに大興奮！おかゆよりも先にりんごを食べたがって大変でした。風邪予防にもなるし、ビタミンたっぷりで嬉しいですね。果物の美味しさを知ってしまったので、ご飯を食べなくならないか少し心配です。"
    },
    {
        date: "1月12日",
        text: "ついに卵黄に挑戦。固ゆで卵の黄身を耳かき1杯分から。アレルギーが心配なので、平日の午前中に慎重に与えました。おかゆに混ぜてあげると、特に味の変化は感じなかったようで普通に食べてくれました。食後しばらく様子を見ましたが、湿疹なども出ず一安心。これから少しずつ量を増やしていって、卵料理も楽しめるようになりたいね。"
    },
    {
        date: "1月11日",
        text: "今日は白身魚の王様、鯛を使いました！刺身用の新鮮な鯛を茹でてほぐしました。上品な味で、しらすよりも食べやすそう。パサつき防止に少しだし汁を加えてのばしました。高級食材だと分かっているのか、とてもお行儀よく食べてくれました（笑）。魚のレパートリーが増えてきて、献立を考えるのが楽しくなってきました。"
    },
    {
        date: "1月10日",
        text: "ブロッコリーに挑戦。穂先だけを使って柔らかく茹でました。少し粒々した食感が残ってしまったせいか、口の中でモゴモゴして出しそうになりました。とろみをつけてあげると飲み込みやすくなったみたい。食感の変化にも少しずつ慣れていく必要がありますね。緑黄色野菜もしっかり食べて、風邪をひかない強い体を作ろう！"
    },
    {
        date: "1月9日",
        text: "今日は甘くて美味しいさつまいも。安納芋を使ったので、ねっとりと甘みが強くてデザートみたい。予想通り大ヒットで、スプーンを口に運ぶペースが早かったです！もっと頂戴と泣いて催促されるほど。食物繊維も豊富なので、お通じも良くなるといいな。甘いものばかり好きにならないように、明日は葉物野菜も頑張ろうね。"
    },
    {
        date: "1月8日",
        text: "今日の新食材はトマト。皮と種を取り除いて加熱し、酸味を飛ばしました。それでも少し酸っぱかったのか、食べた瞬間に「すっぱ！」というような顔をして身震い（笑）。そのリアクションが可愛くて思わず笑ってしまいました。苦手かなと思いましたが、おかゆと混ぜるとマイルドになったようで、最終的には完食してくれました。"
    },
    {
        date: "1月7日",
        text: "今日はしらすを茹でて塩抜きし、すり潰してあげてみました。少し磯の香りがするからどうかな？と思いましたが、意外と平気な顔で食べてくれました。豆腐より少しザラザラする食感も気にならない様子。カルシウムたっぷりで骨も強くなりそう！魚が好きになってくれると、将来の食事作りが楽になるので期待しています。"
    },
    {
        date: "1月6日",
        text: "今日からタンパク質デビュー！滑らかな絹ごし豆腐を加熱してペースト状に。クセがないので食べやすかったみたいで、パクパク食べてくれました。おかゆ、にんじん、豆腐の3品で彩りも豊かに。食べる量も少しずつ増えてきて、作る量も増えてきました。冷凍保存のストック作りが週末の仕事になりそうです。元気に大きくなあれ！"
    },
    {
        date: "1月5日",
        text: "今日はほうれん草にトライ。葉先だけを柔らかく茹でて丁寧にすり潰しました。緑色を見て少し警戒気味？口に入れると、少し苦かったのか眉間にしわを寄せて「べー」っと出してしまいました。やっぱり葉物はハードルが高いかな。おかゆに混ぜて誤魔化しながらなんとか半分食べました。焦らず少しずつ慣れていってくれればいいですね。"
    },
    {
        date: "1月4日",
        text: "今日はかぼちゃのペーストです。蒸して裏ごしすると、とても甘くて滑らかになりました。一口食べると目が輝いて、足をバタバタさせて喜びを表現！どうやらかなり気に入ったようです。おかゆよりも食いつきが良いかも？甘い野菜はやっぱり人気ですね。準備は少し大変だけど、こんなに喜んでくれるなら作り甲斐があります。明日も楽しみ！"
    },
    {
        date: "1月3日",
        text: "今日から野菜に挑戦！甘みのあるにんじんペーストを10倍粥に添えてみました。鮮やかなオレンジ色に興味津々。一口食べると、甘くて美味しかったのかニコニコ笑顔を見せてくれました。口の周りをオレンジ色にしながら完食！野菜が好きになってくれると嬉しいな。アレルギーの反応もなく、今のところ体調も良さそうで安心しました。"
    },
    {
        date: "1月2日",
        text: "離乳食2日目。昨日と同じ10倍粥ですが、今日は少しリラックスして食べてくれた気がします。スプーンを近づけると自分から口を開ける仕草も！食欲旺盛で、もっと欲しそうにしていましたが、規定量を守って終了。食後のミルクはあっという間に完食。お腹いっぱいになって、ご機嫌で手足をバタバタさせて遊んでいました。順調な滑り出しです。"
    },
    {
        date: "1月1日",
        text: "今日は記念すべき離乳食初日！10倍粥を小さじ1杯からスタートしました。最初はスプーンを不思議そうに見つめていましたが、口に入れると驚いたような表情。でも、しっかりとゴックンしてくれました！麦茶も少し飲ませてみましたが、こちらはあまりお気に召さない様子。焦らずゆっくり、食べる楽しさを伝えていければいいなと思います。"
    }
];

function getDailyRecords() {

    const textInput = document.getElementById('textInput');
    const dateBtn = document.getElementById('dateBtn');

    if (!textInput || !dateBtn) return;

    const text = textInput.value;
    const date = dateBtn.textContent;

    if (text === "") return;

    records.unshift({ date: date, text: text });

    console.log(records);

    textInput.value = "";

    localStorage.setItem('daily_records', JSON.stringify(records));

    displayRecords();

    showCustomAlert("記録しました");
}

function displayRecords() {
    let container = document.querySelector('.carousel-container');
    container.innerHTML = '';

    for (let i = 0; i < records.length; i++) {
        let record = records[i];

        let itemDiv = document.createElement('div');
        itemDiv.className = 'carousel-item';

        // 削除ボタンの追加
        let deleteBtn = document.createElement('button');
        deleteBtn.className = 'delete-btn';
        deleteBtn.textContent = '×';
        deleteBtn.onclick = () => deleteRecord(i);
        itemDiv.appendChild(deleteBtn);

        let infoDiv = document.createElement('div');
        infoDiv.className = 'carousel-info';

        let dateSpan = document.createElement('span');
        dateSpan.className = 'carousel-date';
        dateSpan.textContent = record.date;

        let textP = document.createElement('p');
        textP.className = 'carousel-text';
        textP.textContent = record.text;

        infoDiv.appendChild(dateSpan);
        infoDiv.appendChild(textP);
        itemDiv.appendChild(infoDiv);
        container.appendChild(itemDiv);
    }
}

function deleteRecord(index) {
    // 確認ダイアログを表示
    if (confirm("この記録を削除しますか？")) {
        records.splice(index, 1);
        localStorage.setItem('daily_records', JSON.stringify(records));
        displayRecords();
        showCustomAlert("削除しました");
    }
}

function showCustomAlert(message) {
    const alertOverlay = document.getElementById('customAlert');
    const alertMessage = document.getElementById('customAlertMessage');
    if (alertOverlay && alertMessage) {
        alertMessage.textContent = message;
        alertOverlay.style.display = 'flex';
    }
}

function displayDate() {
    // 日付の表示
    const dateButton = document.getElementById('dateBtn');
    if (dateButton) {
        const nowDate = new Date();
        const month = nowDate.getMonth() + 1;
        const day = nowDate.getDate();
        dateButton.textContent = month + "月" + day + "日";
    }

}

function setupNavigation() {

    const views = {
        record: document.getElementById('viewRecord'),
        history: document.getElementById('viewHistory'),
        nutrition: document.getElementById('viewNutrition')
    };


    const buttons = {
        record: document.getElementById('navUpload'),
        history: document.getElementById('navHistory'),
        nutrition: document.getElementById('navNutrition')
    };

    function switchView(viewName) {

        Object.values(views).forEach(view => {
            if (view) view.style.display = 'none';
        });

        if (views[viewName]) views[viewName].style.display = 'block';
    }

    if (buttons.record) buttons.record.addEventListener('click', () => switchView('record'));
    if (buttons.history) buttons.history.addEventListener('click', () => switchView('history'));
    if (buttons.nutrition) buttons.nutrition.addEventListener('click', () => switchView('nutrition'));
}

document.addEventListener('DOMContentLoaded', () => {
    // フェーズ6：起動処理（localStorageからデータを取得）
    const storedRecords = localStorage.getItem('daily_records');
    if (storedRecords) {
        const parsedRecords = JSON.parse(storedRecords);
        if (parsedRecords.length > 0) {
            records = parsedRecords;
        }
    }

    setupNavigation();
    displayDate();
    displayRecords();

    const confirmBtn = document.getElementById('confirmBtn');
    if (confirmBtn) {
        confirmBtn.addEventListener('click', getDailyRecords);
    }

    // カスタムアラートのOKボタン
    const alertOkBtn = document.getElementById('customAlertOkBtn');
    const alertOverlay = document.getElementById('customAlert');
    if (alertOkBtn && alertOverlay) {
        alertOkBtn.addEventListener('click', () => {
            alertOverlay.style.display = 'none';
        });
    }
});
