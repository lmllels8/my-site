console.log(document.querySelector('h1').textContent);

document.querySelectorAll('video.media, audio.media').forEach(function (media, index) {
    var controls = document.createElement('div');
    controls.className = 'media-controls';
    var btnPlay = document.createElement('button');
    btnPlay.textContent = 'Запустить';

    var btnPause = document.createElement('button');
    btnPause.textContent = 'Пауза';

    var btnBack = document.createElement('button');
    btnBack.textContent = '« 15 сек';

    var btnForward = document.createElement('button');
    btnForward.textContent = '15 сек »';

    controls.append(btnBack, btnPlay, btnPause, btnForward);
    media.after(controls);
    btnPlay.addEventListener('click', function () {
        media.play();
    });

    btnPause.addEventListener('click', function () {
        media.pause();
    });

    btnForward.addEventListener('click', function () {
        media.currentTime += 15;
    });

    btnBack.addEventListener('click', function () {
        media.currentTime = Math.max(0, media.currentTime - 15);
    });
});
