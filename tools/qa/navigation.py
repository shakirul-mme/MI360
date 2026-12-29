import pathlib
exec(pathlib.Path(__file__).with_name('layout.py').read_text().split('for width in [390')[0])
head=(site/'research.html').read_text().split('<header class="site-header"')[1].split('</header>')[0]
head='<header class="site-header"'+head+'</header>'
head=head.replace('<button class="language-toggle"', '<div class="text-size-control"><button>−</button><span>100%</span><button>+</button></div><button class="language-toggle"')
for width in [320,375,390,410,411,520,768,1024,1120,1200,1279,1280,1301,1366,1440]:
 css=screen(width)
 if width>=901 and width<=1120:css+=' .nav-link{font-size:13px}'
 text='<html><style>'+css+'</style><body data-page="research">'+head+'</body></html>'
 d=HTML(string=text,media_type='screen').render()
 boxes=[b for b in d.pages[0]._page_box.descendants() if b.element is not None and b.element.get('class') in ('brand','nav-group nav-left','nav-group nav-right','nav-actions','menu-toggle','language-toggle','text-size-control') and type(b).__name__ in ('FlexBox','BlockBox','GridBox')]
 print(width,[(b.element.get('class'),round(b.position_x),round(b.position_x+b.border_width()))for b in boxes],flush=True)
