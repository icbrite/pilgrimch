{
  const $ = id => document.getElementById(id);

  // 모바일 메뉴
  const setMenu = open => {
    $('nav').classList.toggle('open', open);
    $('menu').setAttribute('aria-expanded', open);
    $('menu').textContent = open ? '닫기' : '메뉴';
  };
  $('menu').addEventListener('click', () => setMenu(!$('nav').classList.contains('open')));
  $('nav').addEventListener('click', e => e.target.closest('a') && setMenu(false));

  addEventListener('keydown', e => {
    if (e.key === 'Escape' && $('nav').classList.contains('open')) { setMenu(false); $('menu').focus(); }
  });

  // 주소 복사
  $('copy').addEventListener('click', async e => {
    const b = e.currentTarget;
    try { await navigator.clipboard.writeText($('addr').textContent); b.textContent = '복사했습니다'; }
    catch { getSelection().selectAllChildren($('addr')); b.textContent = '선택된 주소를 복사해 주세요'; }
    setTimeout(() => { b.textContent = '주소 복사'; }, 3000);
  });
}
