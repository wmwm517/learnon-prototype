/* 시작 */
(function(){
  LO.load();
  if(!location.hash) location.hash = LO.cur() ? '/dash' : '/select';
  LO.render();
})();
