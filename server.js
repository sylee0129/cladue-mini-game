const express = require('express');
const { ExpressPeerServer } = require('peer');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// gomoku.html 등 정적 파일 서빙
app.use(express.static(path.join(__dirname)));

// 상태 확인
app.get('/health', (_, res) => res.json({ status: 'ok' }));

const httpServer = app.listen(PORT, () => {
  console.log('\n🎮 게임 서버 실행 중!');
  console.log(`   오목:       http://localhost:${PORT}/gomoku.html`);
  console.log(`   알까기:     http://localhost:${PORT}/alkakgi.html`);
  console.log(`   벽돌 깨기:  http://localhost:${PORT}/breakout.html`);
  console.log(`   PeerJS:     http://localhost:${PORT}/peerjs`);
  console.log(`   상태확인:   http://localhost:${PORT}/health\n`);
});

// PeerJS 중계 서버
const peerServer = ExpressPeerServer(httpServer, {
  path: '/',
  allow_discovery: false,
});

app.use('/peerjs', peerServer);

peerServer.on('connection', client => {
  console.log(`[접속] ${client.getId()}`);
});
peerServer.on('disconnect', client => {
  console.log(`[종료] ${client.getId()}`);
});
