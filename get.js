// 다운로드 버튼을 가장 최근에 올린 설치 파일에 연결한다. 확인하지 못하면 릴리스 페이지로 간다
fetch('https://api.github.com/repos/bymadeinfade/reiren/releases/latest').then((r) => r.json()).then((j) => { const f = (j.assets || []).find((a) => a.name.endsWith('.exe')); if (f) document.querySelectorAll('[data-dl]').forEach((a) => { a.href = f.browser_download_url; }); }).catch(() => {});
