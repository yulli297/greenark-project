// 그린 아크 프로젝트 — 화면 파일(public)을 보내 주는 간단한 서버
// 데이터 저장은 브라우저에서 Firebase Firestore로 바로 해요 (서비스 계정 키 필요 없음)
const express = require('express');
const path = require('path');
const app = express();
app.use(express.static(path.join(__dirname, 'public'), { maxAge: '1h' }));
app.get('/healthz', (req, res) => res.send('ok'));
app.get('*', (req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log('그린 아크 프로젝트 서버 실행: ' + PORT));
