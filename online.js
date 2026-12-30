/* ============================================================================
   Mutalesye Online Multiplayer v2 (Host-Authoritative Cloud WSS Relay, 2–8 Players)
   Works 100% across 4G/5G CGNAT, Wi-Fi, VPN, iOS Safari, Android, Mac, PC & TV
   (Zero STUN/TURN failures, automatic background-tab wake & broker failover)
   ============================================================================ */
(() => {
  'use strict';

  const CODE_ALPHABET = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
  const BROKERS = [
    'wss://broker.emqx.io:8084/mqtt',
    'wss://broker.hivemq.com:8884/mqtt'
  ];

  const I18N = {
    ru: {
      btnOnline: 'Онлайн',
      btnOnlineFull: 'Онлайн с другом',
      modalTitle: 'Онлайн-игра «Муталесье»',
      eyebrow: '🌐 2–8 игроков по сети · Ссылка или код',
      tabHost: '🏠 Создать комнату',
      tabJoin: '🔗 Войти по коду',
      yourName: 'Ваше имя в партии',
      namePlaceholder: 'Например, Алексей',
      maxPlayers: 'Макс. игроков',
      mapSize: 'Размер леса',
      tiles: 'тайлов',
      createBtn: 'Создать комнату',
      roomCodeLabel: 'Код комнаты',
      roomCodePh: 'Например, K7M4P2',
      joinBtn: 'Войти в комнату',
      copyLink: '📋 Скопировать ссылку',
      copied: '✅ Ссылка скопирована!',
      shareLink: '📤 Поделиться',
      shareText: 'Пошли играть в «Муталесье» онлайн! Код комнаты: {code}',
      startMatch: '▶ Начать онлайн-партию',
      resumeMatchBtn: '▶ Продолжить партию (Круг {round})',
      resumeOnlineMenu: '🌐 Продолжить эту партию онлайн (позвать друзей)',
      resumeRoomReady: '🟢 Комната открыта для продолжения партии (Круг {round})! Отправьте ссылку или код другу.',
      resumePickSeat: 'За кого вы играете в этой партии?',
      needTwo: 'Ждём хотя бы ещё 1 игрока по ссылке или коду…',
      waitingHost: '⏳ Подключено! Ждём, пока хост начнёт партию…',
      connecting: '🔄 Подключаемся к серверу комнат…',
      searchingHost: '🔄 Ищем комнату {code}…',
      hostSleeping: '⏳ Ждём ответа от хоста ({code})… Если хост переключился в мессенджер, попросите его вернуться на вкладку игры.',
      retryNow: '🔄 Попробовать ещё раз',
      roomReady: '🟢 Комната открыта! Отправьте ссылку или код другу.',
      reconnecting: '🟡 Восстанавливаем связь с комнатой…',
      disconnected: '🔴 Связь с сервером потеряна.',
      peerError: 'Не удалось подключиться: {msg}. Проверьте интернет и попробуйте снова.',
      roomFull: 'Комната уже заполнена.',
      matchInProgress: 'Партия уже идёт — подключаемся к вашему месту…',
      seatHost: 'Хост',
      seatYou: 'Вы',
      seatOnline: 'В сети',
      seatOffline: 'Отключился',
      seatEmpty: 'Свободное место…',
      leaveRoom: 'Выйти из комнаты',
      continueLocal: 'Продолжить локально',
      close: 'Закрыть',
      pillOnline: 'Онлайн',
      yourTurnToast: '✨ Ваш ход!',
      waitingTurn: '⏳ Ходит {name}…',
      waitingTurnSub: 'Наблюдайте за лесом, осматривайте открытые поляны или ждите свой ход.',
      notYourTurn: 'Сейчас ходит {name}. Дождитесь своего хода!',
      playerJoined: '🟢 {name} вошёл в комнату',
      playerLeft: '🟡 {name} временно отключился',
      playerBack: '🟢 {name} вернулся в партию',
      roomStatusTitle: 'Онлайн-комната {code}',
      inviteHint: 'Работает через любой Wi-Fi и мобильный 4G/5G на телефоне, Mac и ПК — без установки.'
    },
    en: {
      btnOnline: 'Online',
      btnOnlineFull: 'Play Online',
      modalTitle: 'Mutalesye Online',
      eyebrow: '🌐 2–8 Players Online · Link or Code',
      tabHost: '🏠 Create Room',
      tabJoin: '🔗 Join by Code',
      yourName: 'Your nickname',
      namePlaceholder: 'e.g. Alex',
      maxPlayers: 'Max players',
      mapSize: 'Forest size',
      tiles: 'tiles',
      createBtn: 'Create Room',
      roomCodeLabel: 'Room code',
      roomCodePh: 'e.g. K7M4P2',
      joinBtn: 'Join Room',
      copyLink: '📋 Copy Invite Link',
      copied: '✅ Link Copied!',
      shareLink: '📤 Share',
      shareText: 'Join my Mutalesye online game! Room code: {code}',
      startMatch: '▶ Start Online Match',
      resumeMatchBtn: '▶ Resume Match (Round {round})',
      resumeOnlineMenu: '🌐 Continue This Match Online (Invite Friends)',
      resumeRoomReady: '🟢 Room open to continue Round {round}! Share the link or code with your friend.',
      resumePickSeat: 'Which player are you in this saved match?',
      needTwo: 'Waiting for at least 1 more player via link or code…',
      waitingHost: '⏳ Connected! Waiting for host to start the match…',
      connecting: '🔄 Connecting to room server…',
      searchingHost: '🔄 Looking for room {code}…',
      hostSleeping: '⏳ Waiting for host ({code}) to respond… Ask the host to keep the game tab open.',
      retryNow: '🔄 Retry now',
      roomReady: '🟢 Room is live! Share the link or code with a friend.',
      reconnecting: '🟡 Reconnecting to room…',
      disconnected: '🔴 Connection lost.',
      peerError: 'Connection error: {msg}. Check internet and try again.',
      roomFull: 'This room is full.',
      matchInProgress: 'Match already in progress — restoring your seat…',
      seatHost: 'Host',
      seatYou: 'You',
      seatOnline: 'Online',
      seatOffline: 'Offline',
      seatEmpty: 'Open seat…',
      leaveRoom: 'Leave Room',
      continueLocal: 'Continue Locally',
      close: 'Close',
      pillOnline: 'Online',
      yourTurnToast: '✨ Your turn!',
      waitingTurn: '⏳ {name}\'s turn…',
      waitingTurnSub: 'Pan around the forest or inspect revealed tiles while waiting.',
      notYourTurn: 'It is {name}\'s turn. Please wait for your turn!',
      playerJoined: '🟢 {name} joined the room',
      playerLeft: '🟡 {name} disconnected',
      playerBack: '🟢 {name} reconnected',
      roomStatusTitle: 'Online Room {code}',
      inviteHint: 'Works over any Wi-Fi or 4G/5G on phone, Mac, or PC — no install needed.'
    },
    es: {
      btnOnline: 'Online', btnOnlineFull: 'Jugar Online', modalTitle: 'Mutalesye Online',
      eyebrow: '🌐 2–8 jugadores · Enlace o código', tabHost: '🏠 Crear sala', tabJoin: '🔗 Unirse',
      yourName: 'Tu nombre', namePlaceholder: 'Ej. Carlos', maxPlayers: 'Jugadores máx.', mapSize: 'Tamaño del bosque', tiles: 'losetas',
      createBtn: 'Crear sala', roomCodeLabel: 'Código de sala', roomCodePh: 'Ej. K7M4P2', joinBtn: 'Entrar a la sala',
      copyLink: '📋 Copiar enlace', copied: '✅ ¡Enlace copiado!', shareLink: '📤 Compartir',
      shareText: '¡Únete a mi partida de Mutalesye! Código: {code}', startMatch: '▶ Empezar partida online',
      needTwo: 'Esperando al menos 1 jugador más…', waitingHost: '⏳ ¡Conectado! Esperando a que el anfitrión inicie…',
      connecting: '🔄 Conectando con el servidor…', searchingHost: '🔄 Buscando sala {code}…',
      hostSleeping: '⏳ Esperando al anfitrión ({code})… Pídele que vuelva a la pestaña del juego.',
      retryNow: '🔄 Reintentar', roomReady: '🟢 ¡Sala abierta! Envía el enlace o código a tu amigo.',
      reconnecting: '🟡 Reconectando…', disconnected: '🔴 Conexión perdida.', peerError: 'Error: {msg}.',
      roomFull: 'La sala está llena.', matchInProgress: 'Partida en curso — recuperando tu turno…',
      seatHost: 'Anfitrión', seatYou: 'Tú', seatOnline: 'En línea', seatOffline: 'Desconectado', seatEmpty: 'Sitio libre…',
      leaveRoom: 'Salir de la sala', continueLocal: 'Seguir en local', close: 'Cerrar', pillOnline: 'Online',
      yourTurnToast: '✨ ¡Tu turno!', waitingTurn: '⏳ Turno de {name}…',
      waitingTurnSub: 'Explora el mapa mientras esperas tu turno.', notYourTurn: 'Es el turno de {name}. ¡Espera tu turno!',
      playerJoined: '🟢 {name} se unió a la sala', playerLeft: '🟡 {name} se desconectó', playerBack: '🟢 {name} volvió a conectarse',
      roomStatusTitle: 'Sala online {code}', inviteHint: 'Funciona con Wi-Fi o 4G/5G en móvil, Mac y PC sin instalar nada.'
    },
    de: {
      btnOnline: 'Online', btnOnlineFull: 'Online spielen', modalTitle: 'Mutalesye Online',
      eyebrow: '🌐 2–8 Spieler online · Link oder Code', tabHost: '🏠 Raum erstellen', tabJoin: '🔗 Beitreten',
      yourName: 'Dein Name', namePlaceholder: 'z. B. Lukas', maxPlayers: 'Max. Spieler', mapSize: 'Waldgröße', tiles: 'Felder',
      createBtn: 'Raum erstellen', roomCodeLabel: 'Raumcode', roomCodePh: 'z. B. K7M4P2', joinBtn: 'Beitreten',
      copyLink: '📋 Link kopieren', copied: '✅ Kopiert!', shareLink: '📤 Teilen', shareText: 'Spiele Mutalesye online mit mir! Code: {code}',
      startMatch: '▶ Online-Partie starten', needTwo: 'Warte auf mindestens 1 weiteren Spieler…',
      waitingHost: '⏳ Verbunden! Warte auf den Host…', connecting: '🔄 Verbinde…', searchingHost: '🔄 Suche Raum {code}…',
      hostSleeping: '⏳ Warte auf Host ({code})… Bitte den Host, den Spiel-Tab offen zu lassen.',
      retryNow: '🔄 Neu verbinden', roomReady: '🟢 Raum bereit! Teile Link oder Code.',
      reconnecting: '🟡 Verbinde erneut…', disconnected: '🔴 Verbindung getrennt.', peerError: 'Fehler: {msg}', roomFull: 'Raum ist voll.',
      matchInProgress: 'Partie läuft bereits…', seatHost: 'Host', seatYou: 'Du', seatOnline: 'Online', seatOffline: 'Offline',
      seatEmpty: 'Freier Platz…', leaveRoom: 'Raum verlassen', continueLocal: 'Lokal weiterspielen', close: 'Schließen',
      pillOnline: 'Online', yourTurnToast: '✨ Du bist dran!', waitingTurn: '⏳ {name} ist am Zug…',
      waitingTurnSub: 'Sieh dir die Karte an, während du wartest.', notYourTurn: '{name} ist gerade am Zug!',
      playerJoined: '🟢 {name} ist beigetreten', playerLeft: '🟡 {name} getrennt', playerBack: '🟢 {name} wieder da',
      roomStatusTitle: 'Online-Raum {code}', inviteHint: 'Funktioniert über WLAN & 4G/5G auf Handy, Mac und PC.'
    },
    fr: {
      btnOnline: 'En ligne', btnOnlineFull: 'Jouer en ligne', modalTitle: 'Mutalesye en ligne',
      eyebrow: '🌐 2–8 joueurs · Lien ou code', tabHost: '🏠 Créer une salle', tabJoin: '🔗 Rejoindre',
      yourName: 'Votre nom', namePlaceholder: 'Ex. Camille', maxPlayers: 'Joueurs max', mapSize: 'Taille de forêt', tiles: 'tuiles',
      createBtn: 'Créer la salle', roomCodeLabel: 'Code de salle', roomCodePh: 'Ex. K7M4P2', joinBtn: 'Rejoindre',
      copyLink: '📋 Copier le lien', copied: '✅ Lien copié !', shareLink: '📤 Partager', shareText: 'Rejoins ma partie de Mutalesye ! Code : {code}',
      startMatch: '▶ Lancer la partie', needTwo: 'En attente d’au moins 1 autre joueur…',
      waitingHost: '⏳ Connecté ! En attente de l’hôte…', connecting: '🔄 Connexion…', searchingHost: '🔄 Recherche de la salle {code}…',
      hostSleeping: '⏳ En attente de l’hôte ({code})… Demandez-lui de revenir sur l’onglet du jeu.',
      retryNow: '🔄 Réessayer', roomReady: '🟢 Salle prête ! Partagez le lien ou le code.',
      reconnecting: '🟡 Reconnexion…', disconnected: '🔴 Connexion perdue.', peerError: 'Erreur : {msg}', roomFull: 'Salle complète.',
      matchInProgress: 'Partie en cours…', seatHost: 'Hôte', seatYou: 'Vous', seatOnline: 'En ligne', seatOffline: 'Hors ligne',
      seatEmpty: 'Place libre…', leaveRoom: 'Quitter la salle', continueLocal: 'Continuer en local', close: 'Fermer',
      pillOnline: 'En ligne', yourTurnToast: '✨ À votre tour !', waitingTurn: '⏳ Tour de {name}…',
      waitingTurnSub: 'Explorez la carte en attendant votre tour.', notYourTurn: 'C’est le tour de {name} !',
      playerJoined: '🟢 {name} a rejoint', playerLeft: '🟡 {name} déconnecté', playerBack: '🟢 {name} reconnecté',
      roomStatusTitle: 'Salle {code}', inviteHint: 'Fonctionne en Wi-Fi ou 4G/5G sur mobile, Mac et PC.'
    },
    pt: {
      btnOnline: 'Online', btnOnlineFull: 'Jogar Online', modalTitle: 'Mutalesye Online',
      eyebrow: '🌐 2–8 jogadores · Link ou código', tabHost: '🏠 Criar sala', tabJoin: '🔗 Entrar',
      yourName: 'Seu nome', namePlaceholder: 'Ex. Pedro', maxPlayers: 'Máx. jogadores', mapSize: 'Tamanho da floresta', tiles: 'peças',
      createBtn: 'Criar sala', roomCodeLabel: 'Código da sala', roomCodePh: 'Ex. K7M4P2', joinBtn: 'Entrar na sala',
      copyLink: '📋 Copiar link', copied: '✅ Link copiado!', shareLink: '📤 Compartilhar', shareText: 'Jogue Mutalesye online comigo! Código: {code}',
      startMatch: '▶ Iniciar partida online', needTwo: 'Aguardando pelo menos mais 1 jogador…',
      waitingHost: '⏳ Conectado! Aguardando o anfitrião iniciar…', connecting: '🔄 Conectando…', searchingHost: '🔄 Procurando sala {code}…',
      hostSleeping: '⏳ Aguardando o anfitrião ({code})… Peça para ele voltar à aba do jogo.',
      retryNow: '🔄 Tentar de novo', roomReady: '🟢 Sala pronta! Envie o link ou código.',
      reconnecting: '🟡 Reconectando…', disconnected: '🔴 Conexão perdida.', peerError: 'Erro: {msg}', roomFull: 'Sala cheia.',
      matchInProgress: 'Partida em andamento…', seatHost: 'Anfitrião', seatYou: 'Você', seatOnline: 'Online', seatOffline: 'Offline',
      seatEmpty: 'Vaga livre…', leaveRoom: 'Sair da sala', continueLocal: 'Continuar local', close: 'Fechar',
      pillOnline: 'Online', yourTurnToast: '✨ Sua vez!', waitingTurn: '⏳ Vez de {name}…',
      waitingTurnSub: 'Explore o mapa enquanto aguarda sua vez.', notYourTurn: 'É a vez de {name}!',
      playerJoined: '🟢 {name} entrou', playerLeft: '🟡 {name} desconectou', playerBack: '🟢 {name} voltou',
      roomStatusTitle: 'Sala {code}', inviteHint: 'Funciona no Wi-Fi e 4G/5G no celular, Mac e PC.'
    },
    zh: {
      btnOnline: '联机', btnOnlineFull: '在线联机', modalTitle: '林野奇旅 · 在线联机',
      eyebrow: '🌐 2–8人在线联机 · 邀请链接或房间码', tabHost: '🏠 创建房间', tabJoin: '🔗 加入房间',
      yourName: '你的昵称', namePlaceholder: '例如：小明', maxPlayers: '最多人数', mapSize: '森林大小', tiles: '格',
      createBtn: '创建房间', roomCodeLabel: '房间码', roomCodePh: '例如：K7M4P2', joinBtn: '加入房间',
      copyLink: '📋 复制邀请链接', copied: '✅ 已复制链接！', shareLink: '📤 分享', shareText: '来和我联机玩《林野奇旅》！房间码：{code}',
      startMatch: '▶ 开始联机对局', needTwo: '等待至少 1 位好友加入…',
      waitingHost: '⏳ 已连接！等待房主开始游戏…', connecting: '🔄 正在连接房间…', searchingHost: '🔄 正在寻找房间 {code}…',
      hostSleeping: '⏳ 等待房主响应 ({code})… 请房主切回游戏页面。',
      retryNow: '🔄 重试连接', roomReady: '🟢 房间已创建！分享链接或房间码给好友。',
      reconnecting: '🟡 正在重新连接…', disconnected: '🔴 连接已断开。', peerError: '连接失败：{msg}', roomFull: '房间已满。',
      matchInProgress: '对局已开始…', seatHost: '房主', seatYou: '你', seatOnline: '在线', seatOffline: '离线',
      seatEmpty: '空位…', leaveRoom: '退出房间', continueLocal: '转为本地继续', close: '关闭',
      pillOnline: '联机中', yourTurnToast: '✨ 轮到你行动了！', waitingTurn: '⏳ 等待 {name} 行动…',
      waitingTurnSub: '等待期间可以自由查看森林地图。', notYourTurn: '当前是 {name} 的回合！',
      playerJoined: '🟢 {name} 加入了房间', playerLeft: '🟡 {name} 暂时掉线', playerBack: '🟢 {name} 已重连',
      roomStatusTitle: '在线房间 {code}', inviteHint: '支持任意 Wi-Fi 和 4G/5G，手机、Mac、电脑打开即玩。'
    },
    ja: {
      btnOnline: 'オンライン', btnOnlineFull: 'オンライン対戦', modalTitle: 'ムタレシエ オンライン',
      eyebrow: '🌐 2〜8人対戦 · リンクまたはルームコード', tabHost: '🏠 ルーム作成', tabJoin: '🔗 参加する',
      yourName: 'プレイヤー名', namePlaceholder: '例：タロウ', maxPlayers: '最大人数', mapSize: '森のサイズ', tiles: '枚',
      createBtn: 'ルームを作成', roomCodeLabel: 'ルームコード', roomCodePh: '例：K7M4P2', joinBtn: 'ルームに参加',
      copyLink: '📋 招待リンクをコピー', copied: '✅ コピーしました！', shareLink: '📤 共有', shareText: 'ムタレシエをオンラインで遊ぼう！コード：{code}',
      startMatch: '▶ オンライン対局を開始', needTwo: 'あと1人以上の参加を待っています…',
      waitingHost: '⏳ 接続しました！ホストの開始を待っています…', connecting: '🔄 接続中…', searchingHost: '🔄 ルーム {code} を検索中…',
      hostSleeping: '⏳ ホスト({code})の応答待ち… ホストにゲームタブへ戻ってもらってください。',
      retryNow: '🔄 再接続する', roomReady: '🟢 ルーム作成完了！リンクかコードを共有してください。',
      reconnecting: '🟡 再接続中…', disconnected: '🔴 接続が切れました。', peerError: '接続エラー：{msg}', roomFull: '満員です。',
      matchInProgress: '対局中です…', seatHost: 'ホスト', seatYou: 'あなた', seatOnline: 'オンライン', seatOffline: 'オフライン',
      seatEmpty: '空き枠…', leaveRoom: '退室する', continueLocal: 'ローカルで続行', close: '閉じる',
      pillOnline: 'オンライン', yourTurnToast: '✨ あなたのターンです！', waitingTurn: '⏳ {name} のターン…',
      waitingTurnSub: '待っている間もマップを見渡せます。', notYourTurn: '今は {name} のターンです！',
      playerJoined: '🟢 {name} が参加しました', playerLeft: '🟡 {name} が切断されました', playerBack: '🟢 {name} が復帰しました',
      roomStatusTitle: 'ルーム {code}', inviteHint: 'Wi-Fiや4G/5Gでスマホ・Mac・PCからすぐ遊べます。'
    }
  };

  function lang() { return (window.MutalesyeI18n?.lang || 'ru'); }
  function ot(key, params) {
    const dict = I18N[lang()] || I18N.ru;
    let s = dict[key] || I18N.en[key] || I18N.ru[key] || key;
    if (params) s = s.replace(/\{(\w+)\}/g, (_, k) => (params[k] !== undefined ? String(params[k]) : '{' + k + '}'));
    return s;
  }

  function genCode() {
    let out = '';
    const arr = new Uint8Array(6);
    if (globalThis.crypto?.getRandomValues) globalThis.crypto.getRandomValues(arr);
    else for (let i = 0; i < 6; i++) arr[i] = Math.floor(Math.random() * 256);
    for (let i = 0; i < 6; i++) out += CODE_ALPHABET[arr[i] % CODE_ALPHABET.length];
    return out;
  }

  function cleanCode(raw) {
    const str = String(raw || '').trim();
    const m = str.match(/[?&]room=([A-Za-z0-9]+)/i);
    const val = m ? m[1] : str;
    return val.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
  }

  function getClientId() {
    try {
      let id = sessionStorage.getItem('mutalesye.online.cid');
      if (!id) {
        id = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
        sessionStorage.setItem('mutalesye.online.cid', id);
      }
      return id;
    } catch {
      return 'c' + Math.random().toString(36).slice(2, 10);
    }
  }

  function savedNick() {
    try { return localStorage.getItem('mutalesye.online.nick') || ''; } catch { return ''; }
  }
  function saveNick(v) {
    try { localStorage.setItem('mutalesye.online.nick', String(v || '').trim().slice(0, 24)); } catch {}
  }

  function inviteUrl(code) {
    const base = window.location.origin && window.location.origin !== 'null'
      ? (window.location.origin + window.location.pathname)
      : 'https://paruvar.github.io/mutalesye/';
    const suffix = brokerIdx > 0 ? ('&b=' + brokerIdx) : '';
    return base.replace(/\/index\.html$/, '/') + '?room=' + encodeURIComponent(code) + suffix;
  }

  // ==================== COMPACT ZERO-DEPENDENCY MQTT 3.1.1 OVER WSS ====================
  const enc = new TextEncoder();
  const dec = new TextDecoder();

  function mqttStr(s) {
    const b = enc.encode(s);
    const out = new Uint8Array(2 + b.length);
    out[0] = (b.length >> 8) & 255; out[1] = b.length & 255;
    out.set(b, 2);
    return out;
  }
  function mqttRemLen(n) {
    const out = [];
    do { let d = n % 128; n = Math.floor(n / 128); if (n > 0) d |= 128; out.push(d); } while (n > 0);
    return new Uint8Array(out);
  }
  function u8cat(...arrs) {
    let len = 0; for (const a of arrs) len += a.length;
    const out = new Uint8Array(len);
    let o = 0; for (const a of arrs) { out.set(a, o); o += a.length; }
    return out;
  }
  function pktConnect(cid) {
    const vh = new Uint8Array([0, 4, 77, 81, 84, 84, 4, 2, 0, 40]); // MQTT 3.1.1, CleanSession, KeepAlive 40s
    const body = u8cat(vh, mqttStr(cid));
    return u8cat(new Uint8Array([0x10]), mqttRemLen(body.length), body);
  }
  function pktSubscribe(pid, topic) {
    const body = u8cat(new Uint8Array([(pid >> 8) & 255, pid & 255]), mqttStr(topic), new Uint8Array([0]));
    return u8cat(new Uint8Array([0x82]), mqttRemLen(body.length), body);
  }
  function pktPublish(topic, text) {
    const body = u8cat(mqttStr(topic), enc.encode(text));
    return u8cat(new Uint8Array([0x30]), mqttRemLen(body.length), body);
  }
  const PKT_PINGREQ = new Uint8Array([0xC0, 0x00]);
  const PKT_DISCONNECT = new Uint8Array([0xE0, 0x00]);

  class WssRoomClient {
    constructor(url, subTopic, onReady, onMsg, onDrop) {
      this.url = url;
      this.subTopic = subTopic;
      this.onReady = onReady;
      this.onMsg = onMsg;
      this.onDrop = onDrop;
      this.ws = null;
      this.ready = false;
      this.closed = false;
      this.buf = new Uint8Array(0);
      this.pingTimer = null;
      this.connectTimer = null;
      this.open();
    }
    open() {
      if (this.closed) return;
      this.connectTimer = setTimeout(() => {
        if (!this.ready && !this.closed) {
          this.close(false);
          this.onDrop('timeout');
        }
      }, 6500);
      try {
        this.ws = new WebSocket(this.url, ['mqtt']);
      } catch (e) {
        clearTimeout(this.connectTimer);
        this.onDrop(String(e));
        return;
      }
      this.ws.binaryType = 'arraybuffer';
      this.ws.onopen = () => {
        if (this.closed) return;
        const cid = 'mut-' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
        try { this.ws.send(pktConnect(cid)); } catch {}
      };
      this.ws.onmessage = ev => {
        if (this.closed) return;
        this.buf = u8cat(this.buf, new Uint8Array(ev.data));
        while (this.buf.length >= 2) {
          const type = this.buf[0] >> 4;
          let mult = 1, rem = 0, pos = 1, okLen = false;
          while (pos < this.buf.length) {
            const b = this.buf[pos++];
            rem += (b & 127) * mult;
            if ((b & 128) === 0) { okLen = true; break; }
            mult *= 128;
            if (pos > 5) break;
          }
          if (!okLen || this.buf.length < pos + rem) break;
          const pkt = this.buf.subarray(pos, pos + rem);
          this.buf = this.buf.subarray(pos + rem);
          if (type === 2) { // CONNACK
            try { this.ws.send(pktSubscribe(1, this.subTopic)); } catch {}
          } else if (type === 9) { // SUBACK
            clearTimeout(this.connectTimer);
            this.ready = true;
            this.pingTimer = setInterval(() => {
              if (this.ws && this.ws.readyState === 1) {
                try { this.ws.send(PKT_PINGREQ); } catch {}
              }
            }, 22000);
            this.onReady();
          } else if (type === 3) { // PUBLISH
            const tLen = (pkt[0] << 8) | pkt[1];
            const payload = dec.decode(pkt.subarray(2 + tLen));
            try {
              const obj = JSON.parse(payload);
              this.onMsg(obj);
            } catch {}
          }
        }
      };
      this.ws.onerror = () => {};
      this.ws.onclose = () => {
        clearTimeout(this.connectTimer);
        clearInterval(this.pingTimer);
        const wasReady = this.ready;
        this.ready = false;
        if (!this.closed) this.onDrop(wasReady ? 'closed' : 'failed');
      };
    }
    send(topic, obj) {
      if (!this.ready || !this.ws || this.ws.readyState !== 1) return false;
      try {
        this.ws.send(pktPublish(topic, JSON.stringify(obj)));
        return true;
      } catch {
        return false;
      }
    }
    close(sendDisc = true) {
      this.closed = true;
      this.ready = false;
      clearTimeout(this.connectTimer);
      clearInterval(this.pingTimer);
      if (this.ws) {
        try { if (sendDisc && this.ws.readyState === 1) this.ws.send(PKT_DISCONNECT); } catch {}
        try { this.ws.close(); } catch {}
        this.ws = null;
      }
    }
  }

  // ==================== SESSION STATE ====================
  const clientId = getClientId();
  let hooks = null;
  let transport = null;
  let brokerIdx = 0;
  let role = null;              // 'host' | 'guest' | null
  let roomCode = '';
  let myNick = '';
  let maxPlayers = 4;
  let mapSize = 117;
  let mySeat = -1;
  let matchStarted = false;
  let resumeSnapshot = null;    // { state, heroIndex, partyName } when resuming a saved match online
  let rev = 0;
  let authoritativeActive = 0;
  let roster = [];              // [{ seat, clientId, name, connected, isHost, lastSeen }]
  let statusText = '';
  let statusTone = 'info';      // info | ok | warn | err
  let reconnectTimer = null;
  let helloTimer = null;
  let helloAttempts = 0;
  let presenceTimer = null;
  let guestWelcomed = false;
  let modal = null;
  let activeTab = 'host';
  let toastTimer = null;
  const seenMsgs = new Set();

  function topicHost(code) { return 'mutalesye/r2/' + code + '/h'; }
  function topicGuests(code) { return 'mutalesye/r2/' + code + '/g'; }

  function isActive() { return !!(role && matchStarted); }
  function isInRoom() { return !!role; }
  function isMyTurn(state) {
    if (!isActive()) return true;
    if (!state) return false;
    return state.active === mySeat;
  }

  function showToast(text, tone = 'info') {
    let el = document.getElementById('onlineToast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'onlineToast';
      el.className = 'ol-toast';
      el.setAttribute('role', 'status');
      el.setAttribute('aria-live', 'polite');
      document.body.appendChild(el);
    }
    el.textContent = text;
    el.dataset.tone = tone;
    el.classList.add('is-show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('is-show'), 3600);
  }

  function setStatus(text, tone = 'info') {
    statusText = text;
    statusTone = tone;
    renderModalBody();
    updateOnlinePill();
  }

  function clearTimers() {
    clearTimeout(reconnectTimer); reconnectTimer = null;
    clearInterval(helloTimer); helloTimer = null;
    clearInterval(presenceTimer); presenceTimer = null;
  }

  function resetSession(silent = false) {
    clearTimers();
    try { if (transport) transport.close(); } catch {}
    transport = null;
    role = null;
    roomCode = '';
    mySeat = -1;
    matchStarted = false;
    resumeSnapshot = null;
    guestWelcomed = false;
    helloAttempts = 0;
    rev = 0;
    authoritativeActive = 0;
    roster = [];
    seenMsgs.clear();
    statusText = '';
    statusTone = 'info';
    updateOnlinePill();
    if (!silent) {
      renderModalBody();
      hooks?.onStatusChange?.();
    }
  }

  function makePacket(payload, to = '*') {
    return Object.assign({
      from: clientId,
      to,
      mid: clientId.slice(-4) + '-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 5)
    }, payload);
  }

  function isDuplicate(msg) {
    if (!msg || typeof msg !== 'object') return true;
    if (msg.from === clientId) return true;
    if (msg.to && msg.to !== '*' && msg.to !== clientId && !(role === 'host' && msg.to === 'host')) return true;
    if (msg.mid) {
      if (seenMsgs.has(msg.mid)) return true;
      seenMsgs.add(msg.mid);
      if (seenMsgs.size > 300) {
        const first = seenMsgs.values().next().value;
        seenMsgs.delete(first);
      }
    }
    return false;
  }

  function sendToGuests(payload, to = '*') {
    if (!transport || !transport.ready || !roomCode) return false;
    return transport.send(topicGuests(roomCode), makePacket(payload, to));
  }

  function sendToHost(payload) {
    if (!transport || !transport.ready || !roomCode) return false;
    return transport.send(topicHost(roomCode), makePacket(payload, 'host'));
  }

  function publicRoster() {
    return roster.map(({ seat, clientId: cid, name, connected, isHost }) => ({ seat, clientId: cid, name, connected, isHost }));
  }

  function broadcastRoster() {
    sendToGuests({ type: 'roster', roster: publicRoster(), maxPlayers, mapSize, roomCode });
    renderModalBody();
    updateOnlinePill();
  }

  // ==================== TRANSPORT CONNECT & AUTO-RECOVER ====================
  function openTransport(targetBrokerIdx) {
    if (!role || !roomCode) return;
    if (transport) { try { transport.close(false); } catch {} transport = null; }
    brokerIdx = ((targetBrokerIdx || 0) % BROKERS.length + BROKERS.length) % BROKERS.length;
    const url = BROKERS[brokerIdx];
    const sub = role === 'host' ? topicHost(roomCode) : topicGuests(roomCode);

    transport = new WssRoomClient(
      url,
      sub,
      () => {
        // Connected & subscribed!
        clearTimeout(reconnectTimer);
        if (role === 'host') {
          setStatus(resumeSnapshot ? ot('resumeRoomReady', { round: resumeSnapshot.state.round || 1 }) : ot('roomReady'), 'ok');
          broadcastRoster();
          if (matchStarted) {
            const snap = hooks?.getLocalState?.();
            if (snap?.state) {
              sendToGuests({ type: 'state', rev, state: snap.state, heroIndex: snap.heroIndex || 0 });
            }
          }
          startHostPresence();
        } else if (role === 'guest') {
          startGuestHelloLoop();
        }
      },
      msg => {
        if (isDuplicate(msg)) return;
        if (role === 'host') handleHostMessage(msg);
        else if (role === 'guest') handleGuestMessage(msg);
      },
      reason => {
        if (!role) return;
        // Failover to backup broker if initial connect failed; otherwise reconnect quickly
        const nextIdx = (reason === 'timeout' || reason === 'failed') ? (brokerIdx + 1) % BROKERS.length : brokerIdx;
        setStatus(ot('reconnecting'), 'warn');
        clearTimeout(reconnectTimer);
        reconnectTimer = setTimeout(() => {
          if (role) openTransport(nextIdx);
        }, reason === 'closed' ? 1200 : 1800);
      }
    );
  }

  function startHostPresence() {
    clearInterval(presenceTimer);
    presenceTimer = setInterval(() => {
      if (role !== 'host') return;
      const now = Date.now();
      let changed = false;
      roster.forEach(r => {
        if (r.isHost) return;
        if (r.connected && r.lastSeen && (now - r.lastSeen > 36000)) {
          r.connected = false;
          changed = true;
          showToast(ot('playerLeft', { name: r.name }), 'warn');
        }
      });
      if (changed) broadcastRoster();
    }, 10000);
  }

  function startGuestHelloLoop() {
    clearInterval(helloTimer);
    clearInterval(presenceTimer);
    helloAttempts = 0;

    const sendHello = () => {
      if (role !== 'guest' || !transport?.ready) return;
      if (!guestWelcomed) {
        helloAttempts++;
        sendToHost({ type: 'hello', clientId, name: myNick, rev });
        if (helloAttempts === 1) {
          setStatus(ot('searchingHost', { code: roomCode }), 'info');
        } else if (helloAttempts === 3) {
          setStatus(ot('hostSleeping', { code: roomCode }), 'warn');
        } else if (helloAttempts === 5 && BROKERS.length > 1) {
          // Maybe host failed over to backup broker — try the other broker too!
          openTransport((brokerIdx + 1) % BROKERS.length);
        }
      } else {
        // Keep-alive ping to host
        sendToHost({ type: 'ping', clientId, rev });
      }
    };

    sendHello();
    helloTimer = setInterval(() => {
      if (!guestWelcomed) sendHello();
    }, 2400);

    presenceTimer = setInterval(() => {
      if (role === 'guest' && guestWelcomed && transport?.ready) {
        sendToHost({ type: 'ping', clientId, rev });
      }
    }, 12000);
  }

  // ==================== HOST RESUME SAVED MATCH FLOW ====================
  function hostSavedMatch(snap, preferredHostSeat = 0) {
    if (!snap?.state || !Array.isArray(snap.state.players) || snap.state.players.length < 2) return;
    resetSession(true);
    const players = snap.state.players;
    const hostSeatIdx = Math.max(0, Math.min(players.length - 1, Number(preferredHostSeat) || 0));
    resumeSnapshot = {
      state: JSON.parse(JSON.stringify(snap.state)),
      heroIndex: Number(snap.heroIndex) || 0,
      partyName: snap.partyName || ''
    };
    // Reuse original 6-char room code from saved party name if present (e.g. "🌐 Муталесье · 4UZ6KR")!
    const mCode = String(snap.partyName || '').match(/[·•\s]([A-Z0-9]{6})\b/);
    roomCode = mCode ? mCode[1] : genCode();
    role = 'host';
    maxPlayers = players.length;
    mapSize = snap.state.tiles ? snap.state.tiles.length : 117;
    mySeat = hostSeatIdx;
    myNick = players[hostSeatIdx].name;
    matchStarted = false;
    rev = 0;
    roster = players.map((pl, idx) => ({
      seat: idx,
      clientId: idx === hostSeatIdx ? clientId : null,
      name: pl.name,
      connected: idx === hostSeatIdx,
      isHost: idx === hostSeatIdx,
      lastSeen: idx === hostSeatIdx ? Date.now() : 0
    }));
    setStatus(ot('connecting'), 'info');
    openModal();
    openTransport(0);
  }

  function switchResumeHostSeat(newSeat) {
    if (role !== 'host' || !resumeSnapshot || matchStarted) return;
    const idx = Math.max(0, Math.min(roster.length - 1, Number(newSeat) || 0));
    if (idx === mySeat) return;
    const oldEntry = roster[mySeat];
    const targetEntry = roster[idx];
    if (!oldEntry || !targetEntry) return;
    // Swap host assignment (if target already had a guest, move that guest to old seat)
    const prevGuestCid = targetEntry.clientId;
    const prevGuestConn = targetEntry.connected;
    oldEntry.isHost = false;
    oldEntry.clientId = prevGuestCid;
    oldEntry.connected = prevGuestConn && !!prevGuestCid;
    targetEntry.isHost = true;
    targetEntry.clientId = clientId;
    targetEntry.connected = true;
    targetEntry.lastSeen = Date.now();
    mySeat = idx;
    myNick = targetEntry.name;
    if (prevGuestCid) {
      sendToGuests({ type: 'welcome', seat: oldEntry.seat, roster: publicRoster(), maxPlayers, mapSize, roomCode, matchStarted: false }, prevGuestCid);
    }
    broadcastRoster();
  }

  // ==================== HOST FLOW ====================
  function createRoom(nick, playersLimit, chosenMapSize) {
    resetSession(true);
    myNick = (nick || '').trim().slice(0, 24) || (window.MutalesyeI18n?.t('squadN', { n: 1 }) || 'Игрок 1');
    saveNick(myNick);
    role = 'host';
    roomCode = genCode();
    maxPlayers = Math.max(2, Math.min(8, Number(playersLimit) || 4));
    mapSize = Number(chosenMapSize) || 117;
    mySeat = 0;
    matchStarted = false;
    rev = 0;
    roster = [{ seat: 0, clientId, name: myNick, connected: true, isHost: true, lastSeen: Date.now() }];
    setStatus(ot('connecting'), 'info');
    openTransport(0);
  }

  function handleHostMessage(msg) {
    const cid = String(msg.clientId || msg.from || '');
    const now = Date.now();

    if (msg.type === 'ping') {
      const entry = roster.find(r => r.clientId === cid);
      if (entry) {
        const wasOff = !entry.connected;
        entry.connected = true;
        entry.lastSeen = now;
        if (wasOff) {
          showToast(ot('playerBack', { name: entry.name }), 'ok');
          broadcastRoster();
        }
        // If guest missed a state update while in background, resync them immediately!
        if (matchStarted && typeof msg.rev === 'number' && msg.rev < rev) {
          const snap = hooks?.getLocalState?.();
          if (snap?.state) {
            sendToGuests({ type: 'state', rev, state: snap.state, heroIndex: snap.heroIndex || 0 }, cid);
          }
        }
      }
      return;
    }

    if (msg.type === 'hello') {
      const gName = String(msg.name || '').trim().slice(0, 24) || ('Player ' + (roster.length + 1));
      let existing = roster.find(r => r.clientId === cid);
      if (existing) {
        const wasOff = !existing.connected;
        existing.connected = true;
        existing.name = gName;
        existing.lastSeen = now;
        sendToGuests({ type: 'welcome', seat: existing.seat, roster: publicRoster(), maxPlayers, mapSize, roomCode, matchStarted }, cid);
        if (matchStarted) {
          const snap = hooks?.getLocalState?.();
          if (snap?.state) {
            sendToGuests({ type: 'start', state: snap.state, heroIndex: snap.heroIndex, partyName: snap.partyName, rev }, cid);
          }
        }
        if (wasOff) showToast(ot('playerBack', { name: existing.name }), 'ok');
        broadcastRoster();
        return;
      }

      if (resumeSnapshot) {
        // Assign joining guest to matching saved seat (by name first, else first unoccupied seat!)
        const norm = s => String(s || '').trim().toLowerCase();
        let target = roster.find(r => !r.isHost && !r.clientId && norm(r.name) === norm(gName))
          || roster.find(r => !r.isHost && !r.clientId)
          || roster.find(r => !r.isHost && !r.connected);
        if (!target) {
          sendToGuests({ type: 'reject', reason: ot('roomFull') }, cid);
          return;
        }
        target.clientId = cid;
        target.connected = true;
        target.lastSeen = now;
        sendToGuests({ type: 'welcome', seat: target.seat, roster: publicRoster(), maxPlayers, mapSize, roomCode, matchStarted }, cid);
        if (matchStarted) {
          const snap = hooks?.getLocalState?.();
          if (snap?.state) {
            sendToGuests({ type: 'start', state: snap.state, heroIndex: snap.heroIndex, partyName: snap.partyName, rev }, cid);
          }
        }
        showToast(ot('playerJoined', { name: target.name }), 'ok');
        broadcastRoster();
        return;
      }

      if (matchStarted || roster.length >= maxPlayers) {
        sendToGuests({ type: 'reject', reason: ot('roomFull') }, cid);
        return;
      }

      const seat = roster.length;
      roster.push({ seat, clientId: cid, name: gName, connected: true, isHost: false, lastSeen: now });
      sendToGuests({ type: 'welcome', seat, roster: publicRoster(), maxPlayers, mapSize, roomCode, matchStarted: false }, cid);
      showToast(ot('playerJoined', { name: gName }), 'ok');
      broadcastRoster();
      return;
    }

    if (msg.type === 'leave') {
      const entry = roster.find(r => r.clientId === cid);
      if (entry && entry.connected) {
        entry.connected = false;
        showToast(ot('playerLeft', { name: entry.name }), 'warn');
        broadcastRoster();
      }
      return;
    }

    if (msg.type === 'emote' && matchStarted) {
      const emoji = String(msg.emoji || '').slice(0, 4);
      const sender = roster.find(r => r.clientId === cid)?.name || ot('seatYou');
      if (emoji) {
        sendToGuests({ type: 'emote', emoji, sender, originCid: cid });
        showEmoteBubble(emoji, sender);
      }
      return;
    }

    if (msg.type === 'state' && matchStarted) {
      const entry = roster.find(r => r.clientId === cid);
      if (!entry || entry.seat !== authoritativeActive) return;
      entry.connected = true;
      entry.lastSeen = now;
      if (!msg.state || !window.ForestGame?.isValid?.(msg.state, window.MUTALESYE_DATA?.tiles)) return;
      rev += 1;
      authoritativeActive = msg.state.active;
      const packet = { type: 'state', rev, state: msg.state, heroIndex: msg.heroIndex || 0, fx: msg.fx || null, originCid: cid };
      sendToGuests(packet);
      hooks?.applyRemoteState?.(packet);
      updateOnlinePill();
    }
  }

  function hostStartMatch() {
    if (role !== 'host' || roster.filter(r => r.connected).length < 2) return;
    matchStarted = true;
    rev = 1;
    if (resumeSnapshot?.state) {
      const saved = resumeSnapshot.state;
      authoritativeActive = saved.active || 0;
      const partyName = resumeSnapshot.partyName || ('🌐 ' + (window.MutalesyeI18n?.t('title') || 'Муталесье') + ' · ' + roomCode);
      const initialState = hooks?.startOnlineGame?.({
        playersNames: saved.players.map(p => p.name),
        mapSize: saved.tiles.length,
        isHost: true,
        mySeat,
        initialState: saved,
        heroIndex: resumeSnapshot.heroIndex || 0,
        partyName,
        roomCode
      });
      if (!initialState) return;
      sendToGuests({ type: 'start', state: initialState, heroIndex: resumeSnapshot.heroIndex || 0, partyName, rev });
      closeModal();
      updateOnlinePill();
      return;
    }
    authoritativeActive = 0;
    const playerNames = roster.map(r => r.name);
    const chosenSize = mapSize === 64 ? 64 : Math.max(mapSize, playerNames.length <= 4 ? 117 : playerNames.length === 5 ? 200 : playerNames.length === 6 ? 220 : 300);
    const initialState = hooks?.startOnlineGame?.({
      playersNames: playerNames,
      mapSize: chosenSize,
      isHost: true,
      mySeat: 0,
      roomCode
    });
    if (!initialState) return;
    const partyName = '🌐 ' + (window.MutalesyeI18n?.t('title') || 'Муталесье') + ' · ' + roomCode;
    sendToGuests({ type: 'start', state: initialState, heroIndex: 0, partyName, rev });
    closeModal();
    updateOnlinePill();
  }

  // ==================== GUEST FLOW ====================
  function joinRoom(rawCode, nick, forcedBrokerIdx = null) {
    const code = cleanCode(rawCode);
    if (code.length < 4) {
      setStatus(ot('peerError', { msg: 'Invalid code' }), 'err');
      return;
    }
    resetSession(true);
    myNick = (nick || '').trim().slice(0, 24) || (window.MutalesyeI18n?.t('squadN', { n: 2 }) || 'Игрок 2');
    saveNick(myNick);
    role = 'guest';
    roomCode = code;
    mySeat = -1;
    matchStarted = false;
    resumeSnapshot = null;
    guestWelcomed = false;
    setStatus(ot('connecting'), 'info');
    let startB = 0;
    if (forcedBrokerIdx !== null && Number.isFinite(Number(forcedBrokerIdx))) startB = Number(forcedBrokerIdx);
    else {
      try {
        const bParam = new URLSearchParams(window.location.search).get('b');
        if (bParam !== null) startB = Number(bParam) || 0;
      } catch {}
    }
    openTransport(startB);
  }

  function handleGuestMessage(msg) {
    if (msg.type === 'reject') {
      clearInterval(helloTimer);
      setStatus(msg.reason || ot('roomFull'), 'err');
      return;
    }
    if (msg.type === 'welcome') {
      guestWelcomed = true;
      clearInterval(helloTimer);
      mySeat = msg.seat;
      roster = msg.roster || [];
      maxPlayers = msg.maxPlayers || 4;
      mapSize = msg.mapSize || 117;
      setStatus(msg.matchStarted ? ot('matchInProgress') : ot('waitingHost'), 'ok');
      return;
    }
    if (msg.type === 'roster') {
      roster = msg.roster || [];
      maxPlayers = msg.maxPlayers || maxPlayers;
      mapSize = msg.mapSize || mapSize;
      renderModalBody();
      updateOnlinePill();
      return;
    }
    if (msg.type === 'start') {
      guestWelcomed = true;
      clearInterval(helloTimer);
      matchStarted = true;
      rev = msg.rev || 1;
      authoritativeActive = msg.state?.active ?? 0;
      hooks?.startOnlineGame?.({
        isHost: false,
        mySeat,
        initialState: msg.state,
        heroIndex: msg.heroIndex || 0,
        partyName: msg.partyName || ('🌐 ' + roomCode),
        roomCode
      });
      closeModal();
      updateOnlinePill();
      if (msg.state?.active === mySeat) showToast(ot('yourTurnToast'), 'ok');
      return;
    }
    if (msg.type === 'emote') {
      if (msg.originCid === clientId) return;
      if (msg.emoji) showEmoteBubble(msg.emoji, msg.sender || '');
      return;
    }
    if (msg.type === 'state') {
      if (msg.originCid === clientId) {
        if ((msg.rev || 0) > rev) rev = msg.rev;
        return;
      }
      if ((msg.rev || 0) <= rev) return;
      rev = msg.rev;
      authoritativeActive = msg.state?.active ?? 0;
      hooks?.applyRemoteState?.(msg);
      updateOnlinePill();
    }
  }

  // ==================== MOBILE BACKGROUND RECOVERY ====================
  function wakeTransport() {
    if (!role || !roomCode) return;
    if (!transport || !transport.ready || !transport.ws || transport.ws.readyState !== 1) {
      setStatus(ot('reconnecting'), 'warn');
      openTransport(brokerIdx);
    } else if (role === 'guest') {
      sendToHost(guestWelcomed ? { type: 'ping', clientId, rev } : { type: 'hello', clientId, name: myNick, rev });
    } else if (role === 'host') {
      broadcastRoster();
    }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') wakeTransport();
  });
  window.addEventListener('online', wakeTransport);

  // ==================== PUSH LOCAL MOVE ====================
  function pushState(state, heroIndex, fx = null) {
    if (!isActive() || !state) return;
    if (role === 'host') {
      rev += 1;
      authoritativeActive = state.active;
      sendToGuests({ type: 'state', rev, state, heroIndex, fx });
    } else if (role === 'guest') {
      authoritativeActive = state.active;
      const ok = sendToHost({ type: 'state', clientId, seat: mySeat, state, heroIndex, fx });
      if (!ok) wakeTransport();
    }
    updateOnlinePill();
  }

  // ==================== UI & MODAL ====================
  function injectStyles() {
    if (document.getElementById('mutalesye-online-css')) return;
    const style = document.createElement('style');
    style.id = 'mutalesye-online-css';
    style.textContent = `
      .ol-overlay {
        position: fixed; inset: 0; z-index: 9700;
        background: rgba(6, 18, 16, 0.84);
        display: flex; align-items: center; justify-content: center;
        padding: max(10px, env(safe-area-inset-top)) 10px max(10px, env(safe-area-inset-bottom));
      }
      .ol-overlay[hidden] { display: none !important; }
      .ol-shell {
        width: min(560px, 100%); max-height: 92dvh;
        display: flex; flex-direction: column; overflow: hidden;
        background: linear-gradient(155deg, #1b3830 0%, #122622 58%, #0e1d1c 100%);
        border: 1.5px solid rgba(255, 232, 174, 0.45);
        border-radius: 20px; box-shadow: 0 28px 80px rgba(0, 0, 0, 0.75);
        color: #f4f8f0;
      }
      .ol-head {
        flex: none; position: relative; padding: 16px 20px 14px;
        background: url("assets/menu-banner.jpg") center 50% / cover no-repeat;
        border-bottom: 1px solid rgba(255, 234, 178, 0.28);
        display: flex; align-items: center; justify-content: space-between; gap: 12px;
      }
      .ol-head::before {
        content: ""; position: absolute; inset: 0;
        background: linear-gradient(90deg, rgba(10, 26, 22, 0.90) 0%, rgba(10, 26, 22, 0.65) 60%, rgba(10, 26, 22, 0.88) 100%);
      }
      .ol-head > * { position: relative; z-index: 1; }
      .ol-eyebrow { display: block; font: 700 0.72rem/1.2 system-ui, sans-serif; letter-spacing: 0.1em; text-transform: uppercase; color: #ffe49c; margin-bottom: 3px; }
      .ol-head h2 { margin: 0; font: 700 1.35rem/1.15 Georgia, serif; color: #fff6de; }
      .ol-close {
        min-width: 38px; min-height: 38px; border-radius: 50%;
        background: rgba(12, 28, 24, 0.78); border: 1px solid rgba(255, 234, 178, 0.45);
        color: #fff4d2; font-size: 1.1rem; cursor: pointer;
      }
      .ol-tabs {
        flex: none; display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
        padding: 10px 16px; background: rgba(10, 24, 22, 0.7);
        border-bottom: 1px solid rgba(255, 234, 178, 0.16);
      }
      .ol-tab {
        min-height: 42px; padding: 8px 12px; border-radius: 11px;
        background: rgba(255, 255, 255, 0.07); border: 1px solid rgba(226, 246, 232, 0.22);
        color: #e4f2e8; font: 700 0.88rem/1.2 system-ui, sans-serif; cursor: pointer;
      }
      .ol-tab.is-active {
        background: linear-gradient(135deg, #ffe394, #f0b254);
        color: #1c281e; border-color: #fff4c8;
      }
      .ol-body {
        flex: 1 1 auto; overflow-y: auto; -webkit-overflow-scrolling: touch;
        padding: 16px 18px 20px; display: flex; flex-direction: column; gap: 12px;
      }
      .ol-field { display: flex; flex-direction: column; gap: 5px; font: 600 0.86rem/1.2 system-ui, sans-serif; color: #dff0e6; }
      .ol-field input, .ol-field select {
        width: 100%; min-height: 44px; padding: 8px 12px; border-radius: 10px;
        background: rgba(12, 28, 24, 0.85); border: 1px solid rgba(255, 234, 178, 0.32);
        color: #fff8e6; font: 600 16px/1.2 system-ui, sans-serif;
      }
      .ol-code-input { text-transform: uppercase; letter-spacing: 0.22em; font-family: ui-monospace, monospace !important; font-size: 1.25rem !important; text-align: center; }
      .ol-row { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
      .ol-code-box {
        display: flex; flex-direction: column; align-items: center; gap: 8px;
        padding: 14px; border-radius: 14px;
        background: rgba(12, 30, 26, 0.8); border: 1.5px solid rgba(255, 224, 148, 0.45);
      }
      .ol-code-big {
        font: 800 2rem/1 ui-monospace, monospace; letter-spacing: 0.24em; color: #ffe7a4;
        text-shadow: 0 2px 16px rgba(255, 214, 114, 0.35);
      }
      .ol-code-actions { display: flex; gap: 8px; flex-wrap: wrap; justify-content: center; width: 100%; }
      .ol-btn {
        min-height: 44px; padding: 9px 14px; border-radius: 11px;
        font: 700 0.9rem/1.2 system-ui, sans-serif; cursor: pointer;
        border: 1px solid rgba(255, 234, 178, 0.36);
        background: rgba(255, 255, 255, 0.09); color: #fff4d6;
        display: inline-flex; align-items: center; justify-content: center; gap: 6px;
      }
      .ol-btn.primary {
        background: linear-gradient(135deg, #ffe394 0%, #f0b254 60%, #e0963e 100%);
        color: #1c281e; border-color: #fff4c8; width: 100%;
      }
      .ol-btn:disabled { opacity: 0.48; cursor: not-allowed; }
      .ol-status {
        padding: 10px 12px; border-radius: 11px; font: 600 0.86rem/1.35 system-ui, sans-serif;
        background: rgba(255, 255, 255, 0.07); border-left: 4px solid #ffd87d; color: #f2f8ef;
      }
      .ol-status[data-tone="ok"] { background: rgba(34, 82, 58, 0.45); border-left-color: #7ee898; }
      .ol-status[data-tone="warn"] { background: rgba(94, 72, 24, 0.48); border-left-color: #ffd06b; }
      .ol-status[data-tone="err"] { background: rgba(112, 34, 30, 0.55); border-left-color: #ff8c6b; }
      .ol-roster { list-style: none; margin: 0; padding: 0; display: grid; gap: 7px; }
      .ol-roster li {
        display: flex; align-items: center; justify-content: space-between; gap: 10px;
        padding: 9px 12px; border-radius: 10px;
        background: rgba(255, 255, 255, 0.06); border: 1px solid rgba(226, 246, 232, 0.16);
        font: 600 0.88rem/1.2 system-ui, sans-serif;
      }
      .ol-roster li.is-empty { opacity: 0.52; border-style: dashed; }
      .ol-badge {
        font: 700 0.72rem/1 system-ui, sans-serif; padding: 4px 8px; border-radius: 999px;
        background: rgba(126, 232, 152, 0.18); color: #a8f6bd; border: 1px solid rgba(126, 232, 152, 0.4);
      }
      .ol-badge.off { background: rgba(255, 160, 120, 0.18); color: #ffc0a6; border-color: rgba(255, 160, 120, 0.4); }
      .ol-hint { margin: 0; font: 500 0.78rem/1.35 system-ui, sans-serif; color: #bfe0d0; text-align: center; }
      .ol-foot { display: flex; gap: 8px; flex-wrap: wrap; }
      .ol-foot .ol-btn { flex: 1; }
      .ol-pill {
        display: inline-flex; align-items: center; gap: 6px;
        min-height: 36px; padding: 4px 10px; border-radius: 10px;
        background: linear-gradient(145deg, rgba(24, 62, 48, 0.94), rgba(14, 36, 30, 0.96));
        border: 1.5px solid rgba(126, 232, 152, 0.62); color: #eafff0;
        font: 700 0.78rem/1 system-ui, sans-serif; cursor: pointer;
        box-shadow: 0 4px 14px rgba(4, 14, 12, 0.45);
        white-space: nowrap; flex: none;
      }
      .ol-pill[hidden] { display: none !important; }
      .ol-toast {
        position: fixed; left: 50%; top: max(60px, calc(env(safe-area-inset-top) + 54px));
        transform: translate(-50%, -14px); opacity: 0; pointer-events: none; z-index: 9800;
        padding: 10px 18px; border-radius: 999px;
        background: rgba(16, 42, 34, 0.95); border: 1.5px solid #ffe49c;
        color: #fff6de; font: 700 0.92rem/1.2 system-ui, sans-serif;
        box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
        transition: opacity 220ms ease, transform 220ms ease;
      }
      .ol-toast.is-show { opacity: 1; transform: translate(-50%, 0); }
      .ol-toast[data-tone="ok"] { border-color: #7ee898; }
      .ol-toast[data-tone="warn"] { border-color: #ffd06b; }
      .ol-lobby-btn {
        background: linear-gradient(135deg, rgba(84, 212, 168, 0.24), rgba(32, 92, 78, 0.46)) !important;
        border: 1.5px solid rgba(132, 238, 198, 0.55) !important;
        color: #e8fff5 !important; border-radius: 12px !important;
        padding: 9px 14px !important; font-weight: 700 !important;
      }
      .ol-qr-wrap {
        display: flex; align-items: center; justify-content: center; flex-direction: column; gap: 6px;
        margin: 12px auto 4px;
      }
      .ol-qr-wrap svg {
        border-radius: 12px; border: 3px solid rgba(255, 230, 166, 0.55);
        box-shadow: 0 10px 26px rgba(0, 0, 0, 0.38);
      }
      .ol-qr-hint { font-size: 0.78rem; color: #b7d2c6; }
      .ol-emote-bar {
        position: fixed; right: max(12px, env(safe-area-inset-right)); top: 64px; z-index: 44;
        display: flex; flex-direction: column; gap: 5px;
        padding: 6px; border-radius: 14px;
        background: rgba(14, 30, 26, 0.80); backdrop-filter: blur(12px);
        border: 1px solid rgba(255, 232, 174, 0.28);
        box-shadow: 0 8px 22px rgba(0, 0, 0, 0.38);
      }
      .ol-emote-bar[hidden] { display: none !important; }
      .ol-emote-btn {
        width: 34px; height: 34px; border-radius: 10px; border: 1px solid transparent;
        background: rgba(255, 255, 255, 0.06); font-size: 1.05rem; cursor: pointer;
        display: grid; place-items: center; transition: transform 0.14s, background 0.14s;
      }
      .ol-emote-btn:hover { transform: scale(1.14); background: rgba(255, 232, 174, 0.18); border-color: rgba(255, 232, 174, 0.42); }
      .ol-emote-float {
        position: fixed; left: 50%; top: 24%; transform: translate(-50%, 0); z-index: 95;
        display: inline-flex; align-items: center; gap: 8px;
        padding: 10px 18px; border-radius: 999px;
        background: rgba(14, 32, 26, 0.92); border: 1.5px solid rgba(255, 232, 174, 0.58);
        color: #fff5d8; font-weight: 700; font-size: 1rem;
        box-shadow: 0 14px 34px rgba(0, 0, 0, 0.45); pointer-events: none;
        animation: olEmoteRise 2.1s ease-out forwards;
      }
      .ol-emote-float .em { font-size: 1.55rem; }
      @keyframes olEmoteRise {
        0%   { opacity: 0; transform: translate(-50%, 18px) scale(0.75); }
        16%  { opacity: 1; transform: translate(-50%, 0) scale(1.06); }
        75%  { opacity: 1; transform: translate(-50%, -22px) scale(1); }
        100% { opacity: 0; transform: translate(-50%, -44px) scale(0.92); }
      }
      @media (max-width: 767px) {
        .ol-emote-bar { flex-direction: row; top: auto; bottom: calc(182px + env(safe-area-inset-bottom)); right: 10px; padding: 4px 6px; }
        .ol-emote-btn { width: 30px; height: 30px; font-size: 0.95rem; }
      }
    `;
    document.head.appendChild(style);
  }

  function ensureModal() {
    if (modal) return modal;
    injectStyles();
    modal = document.createElement('div');
    modal.id = 'onlineModal';
    modal.className = 'ol-overlay';
    modal.hidden = true;
    modal.setAttribute('role', 'dialog');
    modal.setAttribute('aria-modal', 'true');
    modal.innerHTML = `
      <div class="ol-shell">
        <header class="ol-head">
          <div>
            <span class="ol-eyebrow" id="olEyebrow"></span>
            <h2 id="olTitle"></h2>
          </div>
          <button type="button" class="ol-close" id="olClose" aria-label="Close">✕</button>
        </header>
        <div class="ol-tabs" id="olTabs">
          <button type="button" class="ol-tab" data-tab="host"></button>
          <button type="button" class="ol-tab" data-tab="join"></button>
        </div>
        <div class="ol-body" id="olBody"></div>
      </div>
    `;
    modal.querySelector('#olClose').onclick = closeModal;
    modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
    modal.querySelectorAll('.ol-tab').forEach(btn => {
      btn.onclick = () => {
        if (isInRoom()) return;
        activeTab = btn.dataset.tab;
        renderModalBody();
      };
    });
    document.body.appendChild(modal);
    return modal;
  }

  function renderModalBody() {
    if (!modal || modal.hidden) return;
    modal.querySelector('#olEyebrow').textContent = ot('eyebrow');
    modal.querySelector('#olTitle').textContent = isInRoom() ? ot('roomStatusTitle', { code: roomCode }) : ot('modalTitle');
    const tabsEl = modal.querySelector('#olTabs');
    tabsEl.hidden = isInRoom();
    modal.querySelector('[data-tab="host"]').textContent = ot('tabHost');
    modal.querySelector('[data-tab="join"]').textContent = ot('tabJoin');
    modal.querySelectorAll('.ol-tab').forEach(b => b.classList.toggle('is-active', b.dataset.tab === activeTab));

    const body = modal.querySelector('#olBody');
    body.replaceChildren();

    if (statusText) {
      const st = document.createElement('div');
      st.className = 'ol-status';
      st.dataset.tone = statusTone;
      st.textContent = statusText;
      body.appendChild(st);
    }

    if (isInRoom()) {
      const box = document.createElement('div');
      box.className = 'ol-code-box';
      const big = document.createElement('div');
      big.className = 'ol-code-big';
      big.textContent = roomCode;
      const acts = document.createElement('div');
      acts.className = 'ol-code-actions';

      const url = inviteUrl(roomCode);
      const copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'ol-btn';
      copyBtn.textContent = ot('copyLink');
      copyBtn.onclick = async () => {
        try { await navigator.clipboard.writeText(url); } catch {
          const ta = document.createElement('textarea');
          ta.value = url; document.body.appendChild(ta); ta.select(); document.execCommand('copy'); ta.remove();
        }
        copyBtn.textContent = ot('copied');
        setTimeout(() => { copyBtn.textContent = ot('copyLink'); }, 2200);
      };
      acts.appendChild(copyBtn);

      if (navigator.share) {
        const shareBtn = document.createElement('button');
        shareBtn.type = 'button';
        shareBtn.className = 'ol-btn';
        shareBtn.textContent = ot('shareLink');
        shareBtn.onclick = () => navigator.share({ title: 'Mutalesye', text: ot('shareText', { code: roomCode }), url }).catch(() => {});
        acts.appendChild(shareBtn);
      }
      box.append(big, acts);
      if (window.MutalesyeQR?.toSvg) {
        const qrSvg = window.MutalesyeQR.toSvg(url, 138);
        if (qrSvg) {
          const qrw = document.createElement('div');
          qrw.className = 'ol-qr-wrap';
          qrw.innerHTML = qrSvg + '<span class="ol-qr-hint">📱 QR · ' + roomCode + '</span>';
          box.appendChild(qrw);
        }
      }
      body.appendChild(box);

      const ul = document.createElement('ul');
      ul.className = 'ol-roster';
      const totalSlots = matchStarted ? roster.length : maxPlayers;
      for (let i = 0; i < totalSlots; i++) {
        const li = document.createElement('li');
        const p = roster[i];
        if (p) {
          const left = document.createElement('span');
          const tags = [];
          if (p.isHost) tags.push(ot('seatHost'));
          if (p.seat === mySeat) tags.push(ot('seatYou'));
          left.textContent = (i + 1) + '. ' + p.name + (tags.length ? ' (' + tags.join(', ') + ')' : '');
          const badge = document.createElement('span');
          badge.className = 'ol-badge' + (p.connected ? '' : ' off');
          badge.textContent = p.connected ? ot('seatOnline') : ot('seatOffline');
          li.append(left, badge);
        } else {
          li.className = 'is-empty';
          li.textContent = (i + 1) + '. ' + ot('seatEmpty');
        }
        ul.appendChild(li);
      }
      body.appendChild(ul);

      if (role === 'host' && !matchStarted && resumeSnapshot) {
        const pick = document.createElement('label');
        pick.className = 'ol-field';
        pick.textContent = ot('resumePickSeat');
        const sel = document.createElement('select');
        roster.forEach((r, idx) => {
          const o = document.createElement('option');
          o.value = String(idx);
          o.textContent = (idx + 1) + '. ' + r.name;
          if (idx === mySeat) o.selected = true;
          sel.appendChild(o);
        });
        sel.onchange = () => switchResumeHostSeat(sel.value);
        pick.appendChild(sel);
        body.appendChild(pick);
      }

      if (role === 'host' && !matchStarted) {
        const startBtn = document.createElement('button');
        startBtn.type = 'button';
        startBtn.className = 'ol-btn primary';
        startBtn.textContent = resumeSnapshot
          ? ot('resumeMatchBtn', { round: resumeSnapshot.state.round || 1 })
          : ot('startMatch');
        startBtn.disabled = roster.filter(r => r.connected).length < 2;
        startBtn.onclick = hostStartMatch;
        body.appendChild(startBtn);
        if (startBtn.disabled) {
          const hint = document.createElement('p');
          hint.className = 'ol-hint';
          hint.textContent = ot('needTwo');
          body.appendChild(hint);
        }
      }

      if (role === 'guest' && !guestWelcomed) {
        const retryBtn = document.createElement('button');
        retryBtn.type = 'button';
        retryBtn.className = 'ol-btn primary';
        retryBtn.textContent = ot('retryNow');
        retryBtn.onclick = () => {
          helloAttempts = 0;
          setStatus(ot('searchingHost', { code: roomCode }), 'info');
          openTransport((brokerIdx + 1) % BROKERS.length);
        };
        body.appendChild(retryBtn);
      }

      const foot = document.createElement('div');
      foot.className = 'ol-foot';
      if (matchStarted) {
        const localBtn = document.createElement('button');
        localBtn.type = 'button';
        localBtn.className = 'ol-btn';
        localBtn.textContent = ot('continueLocal');
        localBtn.onclick = () => { resetSession(false); closeModal(); };
        foot.appendChild(localBtn);
      }
      const leaveBtn = document.createElement('button');
      leaveBtn.type = 'button';
      leaveBtn.className = 'ol-btn';
      leaveBtn.textContent = ot('leaveRoom');
      leaveBtn.onclick = () => {
        if (role === 'guest') sendToHost({ type: 'leave', clientId });
        resetSession(false);
      };
      foot.appendChild(leaveBtn);
      body.appendChild(foot);
      return;
    }

    // Not in room yet: show Host or Join form
    const nameField = document.createElement('label');
    nameField.className = 'ol-field';
    nameField.textContent = ot('yourName');
    const nameInput = document.createElement('input');
    nameInput.maxLength = 24;
    nameInput.placeholder = ot('namePlaceholder');
    nameInput.value = savedNick();
    nameField.appendChild(nameInput);
    body.appendChild(nameField);

    if (activeTab === 'host') {
      const row = document.createElement('div');
      row.className = 'ol-row';

      const plField = document.createElement('label');
      plField.className = 'ol-field';
      plField.textContent = ot('maxPlayers');
      const plSel = document.createElement('select');
      [2, 3, 4, 5, 6, 7, 8].forEach(n => {
        const o = document.createElement('option');
        o.value = String(n); o.textContent = String(n);
        if (n === 2) o.selected = true;
        plSel.appendChild(o);
      });
      plField.appendChild(plSel);

      const szField = document.createElement('label');
      szField.className = 'ol-field';
      szField.textContent = ot('mapSize');
      const szSel = document.createElement('select');
      [64, 117, 200, 220, 300].forEach(n => {
        const o = document.createElement('option');
        o.value = String(n); o.textContent = n + ' ' + ot('tiles');
        if (n === 117) o.selected = true;
        szSel.appendChild(o);
      });
      szField.appendChild(szSel);

      row.append(plField, szField);
      body.appendChild(row);

      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'ol-btn primary';
      goBtn.textContent = '🌐 ' + ot('createBtn');
      goBtn.onclick = () => createRoom(nameInput.value, plSel.value, szSel.value);
      body.appendChild(goBtn);
    } else {
      const codeField = document.createElement('label');
      codeField.className = 'ol-field';
      codeField.textContent = ot('roomCodeLabel');
      const codeInput = document.createElement('input');
      codeInput.className = 'ol-code-input';
      codeInput.maxLength = 120;
      codeInput.placeholder = ot('roomCodePh');
      codeInput.value = modal.dataset.prefillCode || '';
      codeField.appendChild(codeInput);
      body.appendChild(codeField);

      const goBtn = document.createElement('button');
      goBtn.type = 'button';
      goBtn.className = 'ol-btn primary';
      goBtn.textContent = '🔗 ' + ot('joinBtn');
      goBtn.onclick = () => joinRoom(codeInput.value, nameInput.value);
      body.appendChild(goBtn);
    }

    const hint = document.createElement('p');
    hint.className = 'ol-hint';
    hint.textContent = ot('inviteHint');
    body.appendChild(hint);
  }

  function openModal(tabOrCode = null) {
    ensureModal();
    if (!isInRoom()) {
      if (tabOrCode === 'host' || tabOrCode === 'join') {
        activeTab = tabOrCode;
      } else if (typeof tabOrCode === 'string' && cleanCode(tabOrCode).length >= 4) {
        activeTab = 'join';
        modal.dataset.prefillCode = cleanCode(tabOrCode);
      }
    }
    modal.hidden = false;
    renderModalBody();
  }

  function closeModal() {
    if (modal) modal.hidden = true;
  }

  function showEmoteBubble(emoji, sender = '') {
    const b = document.createElement('div');
    b.className = 'ol-emote-float';
    b.innerHTML = `<span class="em">${emoji}</span>` + (sender ? `<span>${String(sender).replace(/</g, '&lt;')}</span>` : '');
    document.body.appendChild(b);
    window.ForestAudio?.ui('ok');
    setTimeout(() => b.remove(), 2200);
  }

  let lastEmoteAt = 0;
  function sendEmote(emoji) {
    if (!isActive() || Date.now() - lastEmoteAt < 900) return;
    lastEmoteAt = Date.now();
    const myName = roster.find(r => r.seat === mySeat)?.name || '';
    showEmoteBubble(emoji, myName);
    if (role === 'host') {
      sendToGuests({ type: 'emote', emoji, sender: myName, originCid: clientId });
    } else {
      sendToHost({ type: 'emote', clientId, emoji });
    }
  }

  function updateEmoteBar() {
    let bar = document.getElementById('onlineEmoteBar');
    if (!bar) {
      const table = document.getElementById('table');
      if (!table) return;
      injectStyles();
      bar = document.createElement('div');
      bar.id = 'onlineEmoteBar';
      bar.className = 'ol-emote-bar';
      bar.hidden = true;
      ['👋', '✨', '💎', '😱', '👏', '🦉'].forEach(em => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'ol-emote-btn';
        btn.textContent = em;
        btn.setAttribute('aria-label', em);
        btn.onclick = () => sendEmote(em);
        bar.appendChild(btn);
      });
      table.appendChild(bar);
    }
    bar.hidden = !isActive();
  }

  function updateOnlinePill() {
    updateEmoteBar();
    let pill = document.getElementById('onlineStatusPill');
    if (!pill) {
      const mapSystem = document.querySelector('#table .map-system');
      if (!mapSystem) return;
      injectStyles();
      pill = document.createElement('button');
      pill.type = 'button';
      pill.id = 'onlineStatusPill';
      pill.className = 'ol-pill';
      pill.hidden = true;
      pill.onclick = () => openModal();
      mapSystem.prepend(pill);
    }
    if (!isActive()) {
      pill.hidden = true;
      return;
    }
    const onlineCnt = roster.filter(r => r.connected).length;
    pill.textContent = (window.innerWidth <= 767)
      ? ('🟢 ' + onlineCnt + '/' + roster.length)
      : ('🟢 ' + roomCode + ' · ' + onlineCnt + '/' + roster.length);
    pill.title = roomCode;
    pill.hidden = false;
  }

  function mountLobbyButtons() {
    injectStyles();
    const nav = document.querySelector('.mast nav');
    if (nav && !document.getElementById('onlineNavBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'onlineNavBtn';
      btn.className = 'navbtn';
      btn.textContent = '🌐 ' + ot('btnOnline');
      btn.onclick = () => openModal('host');
      const diceNav = document.getElementById('diceNavBtn');
      if (diceNav) nav.insertBefore(btn, diceNav);
      else nav.prepend(btn);
    }
    const startRow = document.querySelector('.start-row');
    if (startRow && !document.getElementById('onlineLobbyBtn')) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.id = 'onlineLobbyBtn';
      btn.className = 'textbtn ol-lobby-btn';
      btn.textContent = '🌐 ' + ot('btnOnlineFull');
      btn.onclick = () => openModal('host');
      startRow.insertBefore(btn, startRow.children[1] || null);
    }
  }

  function refreshStaticLabels() {
    const navBtn = document.getElementById('onlineNavBtn');
    if (navBtn) navBtn.textContent = '🌐 ' + ot('btnOnline');
    const lobBtn = document.getElementById('onlineLobbyBtn');
    if (lobBtn) lobBtn.textContent = '🌐 ' + ot('btnOnlineFull');
    if (modal && !modal.hidden) renderModalBody();
    updateOnlinePill();
  }

  function init(appHooks) {
    hooks = appHooks;
    mountLobbyButtons();
    window.addEventListener('mutalesye:langchange', refreshStaticLabels);
    document.addEventListener('keydown', e => {
      if (e.key === 'Escape' && modal && !modal.hidden) closeModal();
    });

    try {
      const params = new URLSearchParams(window.location.search);
      const code = cleanCode(params.get('room'));
      if (code.length >= 4) {
        setTimeout(() => openModal(code), 350);
      }
    } catch {}
  }

  window.MutalesyeOnline = {
    init,
    isActive,
    isInRoom,
    isMyTurn,
    getMySeat: () => mySeat,
    getRoomCode: () => roomCode,
    getRole: () => role,
    pushState,
    hostSavedMatch,
    openModal,
    closeModal,
    leaveRoom: () => {
      if (role === 'guest') sendToHost({ type: 'leave', clientId });
      resetSession(false);
    },
    showToast,
    t: ot
  };
})();
