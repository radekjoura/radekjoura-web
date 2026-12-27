# MARKET – měsíční správa
- První vydání: listopad 2026, datový stav 27. 12. 2026. Stránka používá stávající web, navigaci i poptávkový formulář. Žádná další doména, databáze ani API klíč.
- Každý měsíc přidejte do `market.html` novou kopii článku `article.market-report` před starší vydání. Změňte `id="report-RRRR-MM"`, `data-period="RRRR-MM"`, `data-label`, datum sestavení, ukazatele, jejich období, grafy, komentář a odkazy. Hodnoty grafů musí odpovídat délce na zadané ose od nuly.
- Archiv automaticky seřadí měsíce a dovolí odkazovat na jednotlivá vydání přes #report-RRRR-MM. Starší články nemažte.
- Ověřte údaje na primárních zdrojích, nepoužívejte neověřené hodnoty a u kvartálních dat uvádějte období. Komentáře před publikací schvaluje Radek Joura.
- Pro veřejné zobrazování dat FMP (akcie, indexy, ETF, komodity) ověřte oprávnění k distribuci včetně grafů a odvozených dat. Nepublikujte klíč v HTML/JS ani v repozitáři. Soukromé ranní reporty patří do odděleného pracovního procesu, nejsou součástí tohoto webu.
- Před sloučením do produkční větve zkontrolujte náhled na desktopu i mobilu, kontakt s předvoleným tématem, zdroje, archiv a sitemap. Testovací větev neslučujte bez schválení.
