(function(){
  var nav=document.getElementById('nav');
  if(nav){var wide=matchMedia('(min-width:56rem)').matches;nav.open=wide;}
  var blocks=document.querySelectorAll('pre > code.language-mermaid');
  if(!blocks.length||!window.mermaid)return;
  blocks.forEach(function(c){var d=document.createElement('div');d.className='mermaid';d.textContent=c.textContent;c.parentElement.replaceWith(d);});
  var dark=matchMedia('(prefers-color-scheme: dark)').matches;
  var font='"DM Sans",system-ui,-apple-system,"Segoe UI",sans-serif';
  var v=dark?{darkMode:true,background:'#161310',primaryColor:'#3D3630',primaryTextColor:'#F2EFE9',primaryBorderColor:'#A89E8E',secondaryColor:'#1E1A16',tertiaryColor:'#1E1A16',lineColor:'#A89E8E',textColor:'#F2EFE9',noteBkgColor:'#3D3630',noteTextColor:'#F2EFE9',fontFamily:font}
            :{background:'#FAF9F7',primaryColor:'#F2EFE9',primaryTextColor:'#1E1A16',primaryBorderColor:'#7D7168',secondaryColor:'#E5E0D8',tertiaryColor:'#FAF9F7',lineColor:'#5A5049',textColor:'#1E1A16',noteBkgColor:'#E5E0D8',noteTextColor:'#1E1A16',fontFamily:font};
  mermaid.initialize({startOnLoad:false,theme:'base',themeVariables:v,securityLevel:'strict'});
  mermaid.run({querySelector:'.mermaid'});
})();
