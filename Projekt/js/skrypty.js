// Funkcja obsługująca stronę główną
function loadMainPage(){
    // Inicjalizacja pustego stringa do przechowywania treści HTML
    var content = "";
    // Dodanie tagu div z wyrównanym tekstem do środka i marginesem górnym
    content += '<div class="text-center mt-5">';
    // Dodanie nagłówka (h1) z powitaniem
    content += '<h1>Witaj w Garwolinie</h1>';
    // Dodanie akapitu (p) z klasą lead jako tekst wprowadzający
    content += '<p class="lead">Zapraszam do zapoznania się z moją stroną poświęconą mojemu ulubionemu miastu, jakim jest Garwolinowi</p>';
    // Dodanie obrazka z atrybutem źródła i tekstem alternatywnym dla panoramy miasta
    content += '<img src="zdjecia/baner.jpg" alt="Panorama Garwolina">';
    // Zamknięcie tagu div
    content += '</div>';
    // Wyświetlenie zawartości na stronie przeze ustawienie wewnętrznego HTML elementu kontenera na skonstruowaną zawartość
    document.getElementById('container').innerHTML = content;
}

function loadAboutPage(){
    // Inicjalizacja pustego stringa do przechowywania treści HTML
    var content = "";
    // Dodanie tagu div z klasą row
    content += '<div class="row">';
    // Dodanie tagu div z wyrównanym tekstem do środka, marginesem górnym i klasą rozmiaru kolumny
    content += '<div class="text-center mt-5" col-md-4>';
    // Dodanie nagłówka (h1) dla sekcji o mieście
    content += '<h1>O mieście</h1>';
    // Dodanie kilku akapitów z klasą lead dla szczegółowych informacji o mieście
    content += '<p class="lead">Garwolin to miasto o długoletniej historii i tradycji. Pierwsza wzmianka o mieście pochodzi z 1386r. Sprawą sporną pozostaje dokładna data nadania Garwolinowi praw miejskich. Przywilej lokacyjny z 1423r. prawdopodobnie potwierdził posiadane już prawa miejskie Garwolina.</p>';
    content += '<p class="lead">Obecny Garwolin jest miastem powiatowym wschodniego Mazowsza, położonym na trasie Warszawa-Lublin w odległości 60 km od stolicy oraz w pobliżu szlaku kolejowego Warszawa-Dęblin. Miasto zajmuje powierzchnię 22,08 km2, a zamieszkuje je ok. 17 tys. mieszkańców.</p>';
    content += '<p class="lead">Garwolin dysponuje dobrymi warunkami pod inwestycje. Dogodne położenie miasta (bliskość Warszawy, usytuowanie przy trasie Warszawa-Lublin, niedalekie sąsiedztwo szlaku kolejowego Warszawa-Dęblin), dobra infrastruktura techniczna (miasto jest w blisko 100% zwodociągowane i w blisko 90% skanalizowane), duże zasoby czystej wody, mogące zaspokoić potrzeby miasta kilkakrotnie większego oraz niskie podatki – to główne atuty Garwolina. Miasto posiada także nowoczesną, zmodernizowaną oczyszczalnię ścieków, która w pełni zaspokaja potrzeby mieszkańców, jak i miejscowych zakładów przemysłowych. Do największych zakładów, znanych nie tylko na lokalnym rynku, ale również krajowym, a nawet zagranicznym należy zaliczyć: AVON – największą na świecie fabrykę kosmetyków, w której zatrudnionych jest ponad 3000 osób, firmę OCHNIK – producenta odzieży skórzanej oraz Okręgową Spółdzielnię Mleczarską ze swoimi zdrowymi i smacznymi Miejsceami. Ze względu na obecność tych firm Garwolin jest zwany „miastem zdrowia, mody i urody”. Oprócz tego do znanych na rynku firm należy zaliczyć producentów opakowań – ZELLER Plastik Polska i CO-STA-POL oraz INTERDRUK – lidera na rynku artykułów papierniczych. W 2006 roku powstał nowy zakład „ERCA” – producent komponentów chemicznych.</p>';
    content += '<p class="lead">W granicach administracyjnych miasta znajdują się tereny, o łącznej powierzchni ok. 108 ha, przeznaczone pod inwestycje. Stanowią one własność Starostwa Powiatowego w Garwolinie oraz własność prywatną. Teren o powierzchni 60 ha został wydzielony jako Garwolińska Strefa Aktywności Gospodarczej. Jest on przeznaczony pod działalność produkcyjno-usługowo-techniczną. Teren ten jest położony w sąsiedztwie obwodnicy Garwolina.</p>';
    content += '<p class="lead">Garwolin dba o potrzeby swoich mieszkańców, rozbudowując bazę sportowo-rekreacyjną i kulturalną. Znajdziemy tu kino Wilga, nowoczesną bibliotekę, pływalnię miejską „Garwolanka”, kilka hal sportowych i boisk ze sztuczną nawierzchnią, stadion piłkarski i korty tenisowe oraz atrakcyjne tereny zielone.</p>';
    content += '<p class="lead">W mieście znajduje się Wydział Zamiejscowy Społecznej Akademii Nauk z siedzibą w Łodzi, który kształci studentów w systemie zaocznym na kierunkach: zarządzanie i marketing oraz informatyka.</p>';
    content += '<p class="lead">Zapraszamy do urokliwego miasta z dużymi możliwościami, tętniącego życiem i życzliwością ludzi.</p>';
    // Zamknięcie tagów div
    content += '</div>';
    content += '</div>'
     // Ustawienie wewnętrznego HTML elementu kontenera na skonstruowaną zawartość
    document.getElementById('container').innerHTML = content;
}

function loadZabytkiPage(){
     // Inicjalizacja pusty string do przechowywania treści HTML
    var content = "";
    // Dodanie tagu div z wyrównanym tekstem do środka i marginesem górnym
    content += '<div class="text-center mt-5">';
     // Dodanie nagłówka (h1) dla sekcji o zabytkach
    content += '<h1>Zabytki Garwolina</h1>';
     // Dodanie tagu div z klasami row, gx-4 i gx-lg-5 dla układu siatki
    content += '<div class="row gx-4 gx-lg-5">';
    // Dodanie tagu div z klasami col-md-4 i mb-5 dla karty z informacjami o zabytku
    content += '    <div class="col-md-4 mb-5">';
    // Dodanie tagu div z klasą card
    content += '        <div class="card h-100">';
    // Dodanie tagu div z klasą card-body
    content += '            <div class="card-body">';
    // Dodanie nagłówka (h2) dla karty z informacjami o zabytku
    content += '                <h2 class="card-title">Neobarokowa kolegiata z 1900 r. pw. Przemienienia Pańskiego</h2>';
    // Dodanie akapitu (p) z klasą card-text dla opisu zabytku
    content += '                <p class="card-text">Kościół pw. Przemienia Pańskiego jest główną świątynią parafii powstałej w 1466 r. Powstał na miejscu poprzedniej świątyni, którą rozebrano ze względu na zły stan.';
    content += '                    Budowę rozpoczęto w 1890 r., a w 1900 r. nowo wybudowaną świątynię. Kościół został wybudowany w stylu neobarokowym na planie krzyża łacińskiego. Jest trzynawowy, z ośmioma oknami w nawie głównej i dwoma w prezbiterium.';
    content += '                </p>';
    // Zamknięcie tagu div z klasą card-body
    content += '            </div>';
    // Dodanie atrybutu data-lightbox z wartością galeriaZabytki oraz data-title z nazwą zabytku dla galerii zdjęć aby uzyskać efekt lightbox i interaktywne zdjęcie
    content += '            <a data-lightbox="galeriaZabytki" data-title="Kolegiata pw. Przemienienia Pańskiego" href="zdjecia/zabytki/kolegiata.png" ><img src="zdjecia/zabytki/kolegiata.png" class="card-img-bottom crop" alt="Kolegiata"></a>';
    // Dodanie tagu div z klasą card-footer, a w nim przyciskiem do dodania zabytku do ulubionych i zapisaniem go w localStorage
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Kolegiata pw. Przemienienia Pańskiego'"+',51.89763650086736, 21.616876835354454)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    // Dodanie kolejnych div z klasami col-md-4 i mb-5 dla kart z informacjami o zabytkach
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Pamiątkowy krzyż z obrazem św. Anny w miejscu pierwszego kościoła parafialnego w Garwolinie</h2>';
    content += '                <p class="card-text">Pomnik został odsłonięty podczas obchodów 600-lecia erygowania parafii w Garwolinie w 2018 r.';
    content += '                    Na cokole widnieją figury św. Anny, Dzieciątka Jezus oraz Maryi.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Krzyż z obrazem św. Anny" href="zdjecia/zabytki/krzyzKosciol.png" ><img src="zdjecia/zabytki/krzyzKosciol.png" class="card-img-bottom crop" alt="KrzyzAnny"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Krzyż z obrazem św. Anny'"+',51.89762910823867, 21.616573350845425)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Budynek z 1910 r., obecnie siedziba Urzędu Miasta Garwolin</h2>';
    content += '                <p class="card-text">Budynek został wybudowany w 1910 r. w stylu mieszanym jako obiekt użyteczności publicznej. Pierwotnie pełnił funkcję siedziby starostwa powiatowego, w czasie II wojny światowej służył władzom okupacyjny, a po 1945 r. ponownie przeszedł w ręce lokalnych władz. Do 2018 r. mieścił starostwo powiatowe i urząd miasta. Obecnie swoją siedzibę mają w nim władze miasta Garwolin.';
    content += '                    Budynek w 1974 r. został wpisany do rejestru zabytków jako cenny przykład architektury z początku XX w.    ';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Urząd Miasta" href="zdjecia/zabytki/urzadMiasta.png" ><img src="zdjecia/zabytki/urzadMiasta.png" class="card-img-bottom crop" alt="UrzadMiasta"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Urząd Miasta'"+',51.898864669975104, 21.618642264068434)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Pomnik księcia Janusza I Starszego z kalendarium dziejów miasta z 2013 r.</h2>';
    content += '                <p class="card-text">Powstanie pomnika związane jest z obchodami 590. rocznicy nadania praw miejskich Garwolinowi w 2013 r. Z inicjatywy społeczności miasta postawiono pomnik księcia Janusza I Starszego, który w 1423 r. nadał Garwolinowi prawa miejskie, a także tablice z kalendarium dziejów miasta oraz element małej architektury w postaci dwójki dzieci nad książką.';
    content += '                    Założenie pomnikowe znajduje się przy skwerze im. Prezydenta Lecha Kaczyńskiego, w pobliżu skrzyżowania ul. Tadeusza Kościuszki i Długiej.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Pomnik księcia Janusza I Starszego" href="zdjecia/zabytki/pomnikJanusz.png" ><img src="zdjecia/zabytki/pomnikJanusz.png" class="card-img-bottom crop" alt="PomnikJanusza"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Pomnik księcia Janusza'"+',51.897372680113726, 21.61506621015593)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Pomnik bitwy warszawskiej 1920 r.</h2>';
    content += '                <p class="card-text">Pomnik w formie kamienia z tablicą upamiętnia wyzwolenie Garwolina spod okupacji bolszewickiej 16 VIII 1920 r. przez 14. Wielkopolską Dywizję Piechoty dowodzoną przez gen. Daniela Konarzewskiego. Pomnik został ufundowany przez społeczność ziemi garwolińskiej w 80. rocznicę wyzwolenia miasta w 2000 r.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Pomnik Bitwa Warszawska" href="zdjecia/zabytki/pomnikBitwa.png" ><img src="zdjecia/zabytki/pomnikBitwa.png" class="card-img-bottom crop" alt="PomnikBitwaWarszawska"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Pomnik Bitwy warszawskiej'"+',51.896562219410896, 21.61614801087847)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Pomnik ku czci żołnierzy Armii Krajowej obwodu „Gołąb”, poległych i pomordowanych w latach 1939-1956</h2>';
    content += '                <p class="card-text">Pomnik znajduje się na skwerze im. prezydenta Lecha Kaczyńskiego. Na jego głównej części widnieje orzeł oraz napis: „Żołnierzom Armii Krajowej obwodu „Gołąb” poległym, pomordowanym w latach 1939-1956 oraz zmarłym. Społeczeństwo ziemi garwolińskiej”. Poniżej znajdują się dwie tablice. Pierwsza upamiętnia wizytę prezydenta Lecha Kaczyńskiego w Garwolinie, która miała miejsce 27 V 2009 r., a druga została ufundowana 1 III 2015 r., w 4. rocznicę ustanowienia święta Żołnierzy Wyklętych.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Pomnik AK" href="zdjecia/zabytki/pomnikAK.png" ><img src="zdjecia/zabytki/pomnikAK.png" class="card-img-bottom crop" alt="PomnikAK"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Pomnik Armii Krajowej'"+',51.897333354201905, 21.615041504633492)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Kamień upamiętniający wizytę Józefa Piłsudskiego w Garwolinie w dniach 17-18 VIII 1920 r.</h2>';
    content += '                <p class="card-text">Kamień został ufundowany przez społeczeństwo Garwolina w 1936 r., ale w czasie II wojny światowej został zakopany w obawie przed Niemcami. Dopiero w sierpniu 1981 r. wykopano go i ustawiono na obecnym miejscu. Kamień zwieńczony jest figurą orła z zerwanymi kajdanami. Widnieje na nim też wizerunek Józefa Piłsudskiego oraz dwie pamiątkowe tablice.</p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Kamień Piłsudskiego" href="zdjecia/zabytki/kamienPilsudski.png" ><img src="zdjecia/zabytki/kamienPilsudski.png" class="card-img-bottom crop" alt="KamienPilsudski"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Kamień Józefa Piłsudskiego'"+',51.898236406942274, 21.61841336460967)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Zabytkowy cmentarz wojenny założony w latach 1949-1953</h2>';
    content += '                <p class="card-text">Cmentarz wojenny w Garwolinie został wpisany do rejestru zabytków ze względu na swoją wartość historyczną i artystyczną. Pochowani są na nim żołnierze Wojska Polskiego, którzy zginęli w latach 1939 i 1944, oraz żołnierze Armii Czerwonej. Ich ciała zostały ekshumowane z różnych grobów głównie z terenu powiatów garwolińskiego, kozienickiego i puławskiego.';
    content += '                    Tuż po założeniu cmentarza ustawiono na nim pomnik żołnierza na cokole wykonany z piaskowca. Po 1989 r. ustawiono krzyż, tablicę pamiątkową z nazwiskami żołnierzy Wojska Polskiego poległych przy forsowaniu Wisły w 1944 r. oraz płaskorzeźbę z orłem i napisem: „Żołnierzom Wojska Polskiego poległym w walce z hitlerowskim najeźdźcą w latach 1939-1945”.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Cmentarz Wojenny" href="zdjecia/zabytki/cmentarzWojenny.png" ><img src="zdjecia/zabytki/cmentarzWojenny.png" class="card-img-bottom crop" alt="CmentarzWojenny"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Cmentarz wojenny'"+',51.908287743440816, 21.60663458253752)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
    content += '    <div class="col-md-4 mb-5">';
    content += '        <div class="card h-100">';
    content += '            <div class="card-body">';
    content += '                <h2 class="card-title">Kaplica św. Antoniego z 1839 r. na cmentarzu parafialnym</h2>';
    content += '                <p class="card-text">Murowana, klasycystyczna kaplica powstała w 1839 r. z inicjatywy ks. Józefa Żarnowskiego, proboszcza garwolińskiej parafii. Obiekt znajduje się w centralnej części cmentarza parafialnego.';
    content += '                    W środku znajduje się obraz Matki Bożej Różańcowej z II poł. XVIII w., krucyfiks z I poł. XIX w. oraz epitafia Józefy z Krajewskich Żarnowskiej oraz ks. Józefa Żarnowskiego.';
    content += '                </p>';
    content += '            </div>';
    content += '            <a data-lightbox="galeriaZabytki" data-title="Kaplica św. Antoniego" href="zdjecia/zabytki/kaplicaAntoni.png" ><img src="zdjecia/zabytki/kaplicaAntoni.png" class="card-img-bottom crop" alt="KaplicaAntoni"></a>';
    content += '            <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Kaplica św. Antoniego'"+', 51.899332729740856, 21.60291944468167)">Dodanie do listy ulubionych</a></div>';
    content += '        </div>';
    content += '    </div>';
     // Zamknięcie tagu div z klasą text-center
    content += '</div>';
    // Ustawienie wewnętrznego HTML elementu kontenera na skonstruowaną zawartość
    document.getElementById('container').innerHTML = content;
}

function loadPlacesPage(){
    // Inicjalizacja pustego stringa do przechowywania treści HTML
    var content = "";
    // Dodanie tagu div z wyrównanym tekstem do środka i marginesem górnym
    content += '<div class="text-center mt-5">';
    // Dodanie nagłówka (h1) dla sekcji o ciekawych miejscach
    content += '    <h1>Ciekawe miejsca w Garwolinie warte odwiedzenia</h1>';
    // Dodanie tagu div z klasami row, gx-4 i gx-lg-5 dla układu siatki
    content += '    <div class="row gx-4 gx-lg-5">';
    // Dodanie tagu div z klasami col-md-4 i mb-5 dla karty z informacjami o miejscu
    content += '        <div class="col-md-4 mb-5">';
    // Dodanie tagu div z klasą card
    content += '            <div class="card h-100">';
    // Dodanie tagu div z klasą card-body
    content += '                <div class="card-body">';
    // Dodanie nagłówka (h2) dla karty z informacjami o miejscu
    content += '                    <h2 class="card-title">Park Wodny Mamut</h2>';
    // Dodanie akapitu (p) z klasą card-text dla opisu miejsca
    content += '                    <p class="card-text">Jeśli macie ochotę odpocząć trochę od klasycznego zwiedzania i dać porwać się przygodzie i wypoczynkowi, to świetnym miejscem do tego, będzie Park Wodny Mamut. Jego rozmiary są faktycznie, iście mamucie. Park jest przyjaznym miejscem dla małych dzieci, oraz tych starszych. Do naszej dyspozycji są rowery i skutery wodne, siatkówka plażowa, narty wodne, beach soccer, oraz oczywiście skoro woda i słońce, to muszą być leżaki! Na miejscy znajduje się też gastronomia, więc po wodnym szaleństwie, będzie można się dobrze posilić. Miejsce idealne do letniego wypoczynku razem z rodziną.';
    content += '                    </p>';
    content += '                </div>';
    // Dodanie atrybutu data-lightbox z wartością galeriaMiejsca oraz data-title z nazwą miejsca dla galerii zdjęć aby uzyskać efekt lightbox i interaktywne zdjęcie
    content += '                <a data-lightbox="galeriaMiejsca" data-title="Park Wodny Mamut" href="zdjecia/miejsca/mamut.jpg" ><img src="zdjecia/miejsca/mamut.jpg" class="card-img-bottom crop" alt="Park Wodny Mamut"></a>';
    // Dodanie tagu div z klasą card-footer, a w nim przyciskiem do dodania miejsca do ulubionych i zapisaniem go w localStorage
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Park Wodny Mamut'"+', 51.88753170096635, 21.578249214718216)">Dodanie do listy ulubionych</a></div>';
    // Zamknięcie tagu div z klasą card
    content += '            </div>';
    // Zamknięcie tagu div z klasami col-md-4 i mb-5
    content += '        </div>';
    content += '        <div class="col-md-4 mb-5">';
    content += '            <div class="card h-100">';
    content += '                <div class="card-body">';
    content += '                    <h2 class="card-title">Widmo Garwolin Paintball</h2>';
    content += '                    <p class="card-text">Gdyby emocji i adrenaliny nadal było Wam za mało, to musicie udać się do Garwolin Paintball. To idealne miejsce na rozładowanie wszystkich negatywnych emocji, podczas pełne adrenaliny oraz zdrowej rywalizacji, rozgrywki paintballowej. Poligon o wielkości 20 tysięcy m2 robi naprawdę spore wrażenie, a znajdujące się na niej przeszkody i miejscówki, takie, jak ścianki, wieżyczki, bunkry i okopy, sprawią, że mecz paintballa będzie ekscytujący, jak nigdy wcześniej. Do naszej dyspozycji jest 6 wykwalifikowanych i doświadczonych instruktorów, 16 przygotowanych scenariuszy rozgrywki, oraz takie bajery, jak zasłony dymne podczas gry. Każdy miłośnik militariów, paintballa, a także dobrej zabawy, koniecznie musi odwiedzić to niesamowite miejsce.';
    content += '                    </p>';
    content += '                </div>';
    content += '                <a data-lightbox="galeriaMiejsca" data-title="Widmo Garwolin Paintball" href="zdjecia/miejsca/widmo.jpg" ><img src="zdjecia/miejsca/widmo.jpg" class="card-img-bottom crop" alt="Widmo Garwolin Paintball"></a>';
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Paintball Widmo'"+', 51.80664470265963, 21.720190269692186)">Dodanie do listy ulubionych</a></div>';
    content += '            </div>';
    content += '        </div>';
    content += '        <div class="col-md-4 mb-5">';
    content += '            <div class="card h-100">';
    content += '                <div class="card-body">';
    content += '                    <h2 class="card-title">Pływania Miejska Garwolanka</h2>';
    content += '                    <p class="card-text">Wody i relaksu w wodzie nigdy dość, dlatego jeśli jesteście zapalonymi pływakami, to musicie wybrać się do Pływalni Miejskiej Garwolanka. Czeka tu na was multum atrakcji, począwszy od tych najbardziej oczywistych na pływalni, czyli basenów, których w tym wypadku są aż trzy. Pierwszy, jest basenem typowo sportowym, z 6 torami. Drugi, który skierowany jest do osób chcących nauczyć się pływać, lub podszkolić i udoskonalić swoje umiejętności. Trzeci natomiast, jest basenem rekreacyjnym, czyli zapewniającym moc wodnych wrażeń. Zjeżdżalnia, bicze wodne, rwąca rzeka, wanny do hydromasażu, oraz gejzery do masażu pleców. Oczywiście Pływalnie Garwolanka, to nie tylko baseny. Mamy tu do dyspozycji także siłownię, zewnętrzne boisko sportowe, kort tenisowy, sauny, zajęcia z fitness, jogi, salon kosmetyczny oraz salon masażu, a w sezonie zimowym też lodowisko. Jest to idealnie miejsce na wypoczynek samemu, jak i ze swoimi pociechami.';
    content += '                    </p>';
    content += '                </div>';
    content += '                <a data-lightbox="galeriaMiejsca" data-title="Pływalnia Miejska Garwolanka" href="zdjecia/miejsca/garwolanka.jpg" ><img src="zdjecia/miejsca/garwolanka.jpg" class="card-img-bottom crop" alt="Pływalnia Miejska Garwolanka"></a>';
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Pływalnia miejska Garwolanka'"+', 51.89661400706824, 21.621062954075594)">Dodanie do listy ulubionych</a></div>';
    content += '            </div>';
    content += '        </div>';
    content += '        <div class="col-md-4 mb-5">';
    content += '            <div class="card h-100">';
    content += '                <div class="card-body">';
    content += '                    <h2 class="card-title">Miejskie Centrum Sportu i Kultury</h2>';
    content += '                    <p class="card-text">Centrum Sportu i Kultury to największa i najważniejsza placówka kulturalna w Garwolinie. Program instytucji tworzy fachowy zespół specjalistów z dziedzin takich jak: muzyka, teatr, plastyka, film. Centrum dysponuje wielofunkcyjną salą widowiskowo-koncertową, pełniącą jednocześnie rolę kina. W budynku Centrum można skorzystać z klimatycznej kawiarni „Moja muzyka”. W piwnicach budynku mieszczą się: pracownia plastyczna, ceramiczna oraz Galeria „Kotłownia” Dla osób zainteresowanych sztuką i kulturą, a także dla kinomaniaków jest to idealne miejsce do spędzenia wolnego czasu.';
    content += '                    </p>';
    content += '                </div>';
    content += '                <a data-lightbox="galeriaMiejsca" data-title="Miejskie Centrum Sportu i Kultury" href="zdjecia/miejsca/csik.jpg" ><img src="zdjecia/miejsca/csik.jpg" class="card-img-bottom crop" alt="Miejskie Centrum Sportu i Kultury"></a>';
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Centrum Sportu i Kultury'"+',51.89710977639365, 21.61828082638858)">Dodanie do listy ulubionych</a></div>';
    content += '            </div>';
    content += '        </div>';
    content += '        <div class="col-md-4 mb-5">';
    content += '            <div class="card h-100">';
    content += '                <div class="card-body">';
    content += '                    <h2 class="card-title">Tereny rekreacyjne Zarzecze</h2>';
    content += '                    <p class="card-text">Tereny rekreacyjne Zarzecze. – to ulubione miejsce odpoczynku mieszkańców miasta. Latem – rzeka i zalew dają ochłodę, zimą- dzieci szaleją na górce, nazywaną przez miejscowych „górką Mikulskiego”- od nazwiska burmistrza Tadeusza Mikulskiego. Teren parku miejskiego został uporządkowany i ukształtowany w 2002 roku. Dzisiaj odbywa się tutaj wiele imprez kulturalnych i sportowych. Warto odwiedzić znajdujący się na terenie parku amfiteatr, który jest miejscem wielu koncertów i imprez plenerowych.';
    content += '                    </p>';
    content += '                </div>';
    content += '        <a data-lightbox="galeriaMiejsca" data-title="Tereny rekreacyjne Zarzecze" href="zdjecia/miejsca/zarzecze.jpg" ><img src="zdjecia/miejsca/zarzecze.jpg" class="card-img-bottom crop" alt="Tereny rekreacyjne Zarzecze"></a>';
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Park miejski Zarzecze'"+', 51.893357161640516, 21.616168773085533)">Dodanie do listy ulubionych</a></div>';
    content += '            </div>';
    content += '        </div>';
    content += '        <div class="col-md-4 mb-5">';
    content += '            <div class="card h-100">';
    content += '                <div class="card-body">';
    content += '                    <h2 class="card-title">Skwer Solidarności</h2>';
    content += '                    <p class="card-text">Skwer Solidarności jest prawdziwym centrum miasta, przestrzenią, gdzie życie codzienne mieszkańców styka się z historią. Znajduje się na nim multimedialna fontanna, która w letnie wieczory przyciąga mieszkańców i turystów. Warto zwrócić uwagę na pomnik upamiętniający ofiary katastrofy smoleńskiej, który znajduje się na skwerze. Warto odwiedzić to miejsce, by poczuć ducha miasta i zobaczyć jak wygląda życie w centrum Garwolina.';
    content += '                    </p>';
    content += '                </div>';
    content += '                <a data-lightbox="galeriaMiejsca" data-title="Skwer Solidarności" href="zdjecia/miejsca/skwer.jpg" ><img src="zdjecia/miejsca/skwer.jpg" class="card-img-bottom crop" alt="Skwer Solidarności"></a>';
    content += '                <div class="card-footer"><a class="btn btn-primary btn-sm" onclick="zapiszMiejsce('+"'Skwer Solidarności'"+',51.89673293141939, 21.616226008460508)">Dodanie do listy ulubionych</a></div>';
    content += '            </div>';
    content += '        </div>';
    content += '    </div>';
    // Zamknięcie tagu div z klasą text-center
    document.getElementById('container').innerHTML = content;
}

function loadGalleryPage(){
    // Inicjalizacja zmiennej content
    var content = "";

    // Dodanie głównego nagłówka i struktury strony
    content += '<div class="text-center mt-5">';
    content += '    <h1>Galeria</h1>';

    // Ustawienie kontenera karuzeli z określonymi ustawieniami
    content += '    <div class="row gx-4 gx-lg-5 align-items-center my-5">';
    content += '        <div class="col-lg-6 offset-lg-3">';
    // Ustawienie karuzeli z określonymi ustawieniami
    content += '            <div id="banerCarousel" class="carousel slide carousel-fade" data-bs-pause="false" data-bs-ride="carousel" data-bs-interval="1500">';
    content += '                <div class="carousel-inner">';

    // Dodanie elementów karuzeli, z pierwszym elementem jako aktywnym
    content += '                    <div class="carousel-item active">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/baner.jpg" alt="Zdj1">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok1.jpg" alt="Zdj2">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok2.jpg" alt="Zdj4">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok3.jpg" alt="Zdj5">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok4.jpg" alt="Zdj6">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok5.jpg" alt="Zdj7">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/galeria/widok6.jpg" alt="Zdj8">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/csik.jpg" alt="Zdj9">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/garwolanka.jpg" alt="Zdj10">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/mamut.jpg" alt="Zdj11">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/skwer.jpg" alt="Zdj12">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/widmo.jpg" alt="Zdj13">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/miejsca/zarzecze.jpg" alt="Zdj14">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/cmentarzWojenny.png" alt="Zdj15">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/kamienPilsudski.png" alt="Zdj16">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/kaplicaAntoni.png" alt="Zdj17">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/kolegiata.png" alt="Zdj18">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/krzyzKosciol.png" alt="Zdj19">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/pomnikAK.png" alt="Zdj20">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/pomnikAnna.png" alt="Zdj21">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/pomnikBitwa.png" alt="Zdj22">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/pomnikJanusz.png" alt="Zdj23">';
    content += '                    </div>';
    content += '                    <div class="carousel-item">';
    content += '                        <img class="d-block w-100 crop" style="height:400px;" src="zdjecia/zabytki/urzadMiasta.png" alt="Zdj24">';
    content += '                    </div>';
    content += '                </div>';
    content += '            </div>';
    content += '        </div>';
    content += '    </div>';
    // Dodanie podtytułu galerii
    content += '    <h2>Obejrzyj zdjęcia miasta</h2>';

    // Dodanie zdjęć do galerii
    content += '    <div class="row gx-4 gx-lg-5 align-items-center my-5">';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Panorama Garwolina z lotu ptaka" href="zdjecia/baner.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/baner.jpg" alt="Zdj1"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Poranna panorama Garwolina z lotu ptaka" href="zdjecia/galeria/widok1.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok1.jpg" alt="Zdj2"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Mleczarnia OSM Garwolin" href="zdjecia/galeria/widok2.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok2.jpg" alt="Zdj4"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Starostwo Powiatowe Garwolin" href="zdjecia/galeria/widok3.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok3.jpg" alt="Zdj5"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Szpital Powiatowy w Garwolinie" href="zdjecia/galeria/widok4.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok4.jpg" alt="Zdj6"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Rzeka Wilga" href="zdjecia/galeria/widok5.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok5.jpg" alt="Zdj7"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Wyścig kolażowy" href="zdjecia/galeria/widok6.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/galeria/widok6.jpg" alt="Zdj8"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Miejskie Centrum Sportu i Kultury" href="zdjecia/miejsca/csik.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/csik.jpg" alt="Zdj9"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Pływalnia Miejska Garwolanka" href="zdjecia/miejsca/garwolanka.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/garwolanka.jpg" alt="Zdj10"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Park wodny Mamut" href="zdjecia/miejsca/mamut.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/mamut.jpg" alt="Zdj11"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Skwer Solidarności" href="zdjecia/miejsca/skwer.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/skwer.jpg" alt="Zdj12"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Widmo Garwolin Paintball" href="zdjecia/miejsca/widmo.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/widmo.jpg" alt="Zdj13"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Tereny rekreacyjne Zarzecze" href="zdjecia/miejsca/zarzecze.jpg"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/miejsca/zarzecze.jpg" alt="Zdj14"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Cmentarz Wojenny" href="zdjecia/zabytki/cmentarzWojenny.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/cmentarzWojenny.png" alt="Zdj15"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Kamień Piłsudskiego" href="zdjecia/zabytki/kamienPilsudski.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/kamienPilsudski.png" alt="Zdj16"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Kaplica św. Antoniego" href="zdjecia/zabytki/kaplicaAntoni.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/kaplicaAntoni.png" alt="Zdj17"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Kolegiata pw. Przemienienia Pańskiego" href="zdjecia/zabytki/kolegiata.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/kolegiata.png" alt="Zdj18"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Krzyż z obrazem św. Anny" href="zdjecia/zabytki/krzyzKosciol.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/krzyzKosciol.png" alt="Zdj19"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Pomnik AK" href="zdjecia/zabytki/pomnikAK.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/pomnikAK.png" alt="Zdj20"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Pomnik św. Anny" href="zdjecia/zabytki/pomnikAnna.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/pomnikAnna.png" alt="Zdj21"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2 offset-lg-2"><a data-lightbox="galeria" data-title="Pomnik Bitwa Warszawska" href="zdjecia/zabytki/pomnikBitwa.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/pomnikBitwa.png" alt="Zdj22"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Pomnik księcia Janusza I Starszego" href="zdjecia/zabytki/pomnikJanusz.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/pomnikJanusz.png" alt="Zdj23"></div></a>';
    content += '        <div class="gallerypane col-lg-2 my-2"><a data-lightbox="galeria" data-title="Urząd Miasta" href="zdjecia/zabytki/urzadMiasta.png"><img class="d-block w-100 crop" style="height: 400 px;" src="zdjecia/zabytki/urzadMiasta.png" alt="Zdj24"></div></a>';
    content += '    </div>';
    content += '    </div>';
    document.getElementById('container').innerHTML = content;
    $('#banerCarousel').carousel();
}

// Funkcja zapisująca nowe miejsce w localStorage
function zapiszMiejsce(nazwa, szerokosc, dlugosc) {
    // Tworzenie obiektu dla nowego miejsca
    var item = {
        nazwa: nazwa,
        szerokosc: szerokosc,
        dlugosc: dlugosc
    };

    // Pobieranie istniejących miejsc z localStorage
    var existingItems = JSON.parse(localStorage.getItem('items')) || [];

    // Sprawdzanie, czy miejsce już istnieje
    if (existingItems.length > 0) {
        var wyniki = existingItems.filter(function (newitem) {
            return item.nazwa === newitem.nazwa;
        });
        if (wyniki.length > 0) {
            return; // Jeśli miejsce już istnieje, kończymy funkcję
        }
    }

    // Dodawanie nowego miejsca do listy i zapisywanie w localStorage
    existingItems.push(item);
    localStorage.setItem('items', JSON.stringify(existingItems));
}

// Funkcja wyświetlająca listę miejsc
function wyswietlListe() {
    // Resetowanie wartości w polu wyszukiwania
    document.getElementById('wyszukaj').value = "";
    
    // Pobieranie miejsc z localStorage
    var items = JSON.parse(localStorage.getItem('items')) || [];

    // Sprawdzanie, czy są jakieś zapisane miejsca
    if (items && items.length > 0) {
        // Tworzenie tabeli do wyświetlenia miejsc
        var output = "<table border='1'>";
        output += "<tr><th>Nazwa</th><th>Akcje</th></tr>";

        // Dodawanie każdego miejsca do tabeli
        for (var i = 0; i < items.length; i++) {
            output += "<tr>";
            output += "<td>" + items[i].nazwa + "</td>";
            output += "<td><button onclick='usunMiejsce(" + i + ")'>Usuń</button></td>";
            output += "</tr>";
        }
        output += "</table>";
        document.getElementById('Lista').innerHTML = output;
    } else {
        // Jeśli brak miejsc, wyświetlanie odpowiedniego komunikatu
        document.getElementById('Lista').innerHTML = "Brak ulubionych miejsc.";
    }
    // Logowanie listy miejsc do konsoli
    console.log(JSON.stringify(items));
}

// Funkcja usuwająca wybrane miejsce
function usunMiejsce(index) {
    // Pobieranie miejsc z localStorage
    var items = JSON.parse(localStorage.getItem('items'));

    // Sprawdzanie, czy indeks jest poprawny i usuwanie miejsca
    if (items && items.length > index) {
        items.splice(index, 1); // Usuwanie miejsca z listy
        localStorage.setItem('items', JSON.stringify(items)); // Aktualizacja localStorage

        // Aktualizacja wyświetlanej listy lub wyników wyszukiwania
        if (document.getElementById("wyszukaj").value === "") {
            wyswietlListe();
        } else {
            wyszukajMiejsce();
        }
    }
}

// Funkcja usuwająca wszystkie miejsca
function usunWszystkieMiejsca() {
    localStorage.removeItem('items'); // Usuwanie wszystkich miejsc z localStorage
    wyswietlListe(); // Aktualizacja wyświetlanej listy
}

// Funkcja wyszukująca miejsce po nazwie
function wyszukajMiejsce() {
    var szukaneMiejsce = document.getElementById("wyszukaj").value; // Pobieranie nazwy miejsca do wyszukania
    var items = JSON.parse(localStorage.getItem('items')); // Pobieranie miejsc z localStorage

    // Sprawdzanie, czy są jakieś zapisane miejsca
    if (items && items.length > 0) {
        // Filtracja miejsc pasujących do wyszukiwanej nazwy
        var wyniki = items.filter(function (item) {
            return item.nazwa.substr(0,szukaneMiejsce.length).toLowerCase() === szukaneMiejsce.toLowerCase();
        });
        if (wyniki.length > 0) {
            // Tworzenie tabeli do wyświetlenia wyników wyszukiwania
            var output = "<table border='1'>";
            output += "<tr><th>Nazwa</th><th>Akcje</th></tr>";

            // Dodawanie każdego wyniku do tabeli
            for (var i = 0; i < wyniki.length; i++) {
                output += "<tr>";
                output += "<td>" + wyniki[i].nazwa + "</td>";
                output += "<td><button onclick='usunMiejsce(" + i + ")'>Usuń</button></td>";
                output += "</tr>";
            }
            output += "</table>";
            document.getElementById('Lista').innerHTML = output;
        } else {
            // Jeśli brak wyników wyszukiwania, wyświetlanie odpowiedniego komunikatu
            document.getElementById('Lista').innerHTML = "Brak ulubionego miejsca o podanej nazwie na liście.";
        }
    } else {
        // Jeśli brak miejsc, wyświetlanie odpowiedniego komunikatu
        document.getElementById('Lista').innerHTML = "Brak ulubionych miejsc.";
    }
}

// Funkcja inicjalizująca mapę
async function initMap() {
    // Ustawienia początkowe mapy
    const position = { lat: 51.89723122596838, lng: 21.614845498396242 };
    
    // Importowanie bibliotek Google Maps
    const { Map } = await google.maps.importLibrary("maps");
    const { AdvancedMarkerElement } = await google.maps.importLibrary("marker");

    // Tworzenie mapy z ustawionymi opcjami
    let map = new Map(document.getElementById("mapka"), {
        zoom: 12,
        center: position,
        mapId: "DEMO_MAP_ID",
    });

    // Pobieranie miejsc z localStorage lub ustawianie domyślnych miejsc
    var items = JSON.parse(localStorage.getItem('items')) || [];
    if (!items || items.length === 0) {
        // Jeśli brak miejsc, ustawianie domyślnych miejsc
        items = JSON.parse('[{"nazwa":"Park Wodny Mamut","szerokosc":51.88753170096635,"dlugosc":21.578249214718216},{"nazwa":"Paintball Widmo","szerokosc":51.80664470265963,"dlugosc":21.720190269692186},{"nazwa":"Pływalnia miejska Garwolanka","szerokosc":51.89661400706824,"dlugosc":21.621062954075594},{"nazwa":"Centrum Sportu i Kultury","szerokosc":51.89710977639365,"dlugosc":21.61828082638858},{"nazwa":"Park miejski Zarzecze","szerokosc":51.893357161640516,"dlugosc":21.616168773085533},{"nazwa":"Skwer Solidarności","szerokosc":51.89673293141939,"dlugosc":21.616226008460508},{"nazwa":"Kolegiata pw. Przemienienia Pańskiego","szerokosc":51.89763650086736,"dlugosc":21.616876835354454},{"nazwa":"Krzyż z obrazem św. Anny","szerokosc":51.89762910823867,"dlugosc":21.616573350845425},{"nazwa":"Urząd Miasta","szerokosc":51.898864669975104,"dlugosc":21.618642264068434},{"nazwa":"Pomnik księcia Janusza","szerokosc":51.897372680113726,"dlugosc":21.61506621015593},{"nazwa":"Pomnik Bitwy warszawskiej","szerokosc":51.896562219410896,"dlugosc":21.61614801087847},{"nazwa":"Pomnik Armii Krajowej","szerokosc":51.897333354201905,"dlugosc":21.615041504633492},{"nazwa":"Kamień Józefa Piłsudskiego","szerokosc":51.898236406942274,"dlugosc":21.61841336460967},{"nazwa":"Cmentarz wojenny","szerokosc":51.908287743440816,"dlugosc":21.60663458253752},{"nazwa":"Kaplica św. Antoniego","szerokosc":51.899332729740856,"dlugosc":21.60291944468167}]');
    }

    // Dodawanie markerów na mapę dla każdego miejsca
    for (var i = 0; i < items.length; i++) {
        const marker = new AdvancedMarkerElement({
            map: map,
            position: { lat: items[i].szerokosc, lng: items[i].dlugosc },
            title: items[i].nazwa,
        });
    }
}

// Funkcja ładująca stronę z mapą i listą miejsc
function loadMapPage(){
    var content = "";
       // Tworzenie zawartości strony z listą miejsc i mapą
    content += '    <div class="row mt-5">';
    content += '        <div id="ListaMiejsc" class="offset-lg-2 col-lg-4">';
    content += '            <h1>Lista ulubionych miejsc</h1>';
    content += '            <div id="Lista"></div>';
    content += '            <button type="button" class="btn btn-secondary" onclick="wyswietlListe()">Wyświetl listę</button>';
    content += '            <button type="button" class="btn btn-danger" onclick="usunWszystkieMiejsca()">Wyczyść listę</button>    ';
    content += '            <div id="wyszukajMiejsce" class="mt-3">';
    content += '                <label for="wyszukaj" class="form-label">Wyszukaj miejsce:</label>';
    content += '                <input type="text" class="form-control" id="wyszukaj" name="wyszukaj">';
    content += '            </div>';
    content += '        </div>';
    content += '        <div class="text-center col-lg-5">';
    content += '            <h1>Mapa</h1>';
    content += '            <p class="lead">Mapa Garwolina</p>';
    content += '            <p><button class="btn btn-primary" onclick="initMap()">Odśwież mapę</button></p>';
    content += '            <div id="mapka" style="width:500px; height:300px;"></div>';
    content += '        </div>';
    content += '    </div>';
    // Wstawianie zawartości strony do kontenera
    document.getElementById('container').innerHTML = content;
    // Dodanie nasłuchiwania na pole wyszukiwania miejsc po nazwie przy każdej zmianie wartości pola wyszukiwania
    document.getElementById("wyszukaj").addEventListener("keyup", function() {
        wyszukajMiejsce();
    });
    initMap();
}

// Funkcja sprawdza, czy wartość pola o podanym ID pasuje do podanego wyrażenia regularnego
function sprawdzPole(pole_id, obiektRegex){
    return obiektRegex.test(document.getElementById(pole_id).value);
}

// Funkcja sprawdzająca cały formularz kontaktowy
function sprawdzFormularz(){
    // Wyrażenia regularne do sprawdzenia poprawności danych
    var imieRegex = /^[A-ZŁŚĆŻŹ]{1}[a-ząęółśćżź]{2,}$/;
    var emailRegex = /^([a-zA-Z0-9])+([.a-zA-Z0-9_-])*@([a-zA-Z0-9_-])+(.[a-zA-Z0-9_-]+)+/;
    var ok = true;

    // Sprawdzenie pola imienia
    if(!sprawdzPole('imie', imieRegex)){
        ok = false;
        document.getElementById('imie_error').innerHTML = 'Imię musi zaczynać się wielką literą i mieć co najmniej 3 znaki';
    }
    else{
        document.getElementById('imie_error').innerHTML = '';
    }

    // Sprawdzenie pola email
    if(!sprawdzPole('email', emailRegex)){
        ok = false;
        document.getElementById('email_error').innerHTML = 'Niepoprawny adres email';
    }
    else{
        document.getElementById('email_error').innerHTML = '';
    }

    // Sprawdzenie pola wiadomości
    if(document.getElementById('wiadomosc').value.length < 10){
        ok = false;
        document.getElementById('wiadomosc_error').innerHTML = 'Wiadomość musi zawierać co najmniej 10 znaków';
    }
    else{
        document.getElementById('wiadomosc_error').innerHTML = '';
    }

    // Jeśli wszystkie pola są poprawne, wyświetlenie danych do potwierdzenia
    if(ok){
        dane = "Imie: " + document.getElementById('imie').value;
        dane += "\nEmail: " + document.getElementById('email').value;
        dane += "\nWiadomość: " + document.getElementById('wiadomosc').value;
        return confirm(dane);
    }
}

// Funkcja ładuje stronę kontaktową
function loadContactPage(){
    var content = "";

    // Tworzenie struktury strony kontaktowej
    content += '<div class="text-center mt-5">';
    content += '    <h1>Kontakt</h1>';
    content += '    <p class="lead">Masz jakieś pytania? Chcesz zostawić opinię o stronie?</p>';
    content += '    <p>Skontaktuj się z nami!</p>';
    content += '    <p>Podaj swoje dane i napisz wiadomość, a wkrótce się do Ciebie odezwiemy!</p>';
    content += '        <form onsubmit="sprawdzFormularz()" method="post" mailto="przykladowy_mail@email.com">';
    content += '            <div class="mb-3">';
    content += '                <label for="imie" class="form-label">Imię</label>';
    content += '                <input type="text" class="form-control" id="imie" placeholder="Wpisz swoje imię" required>';
    content += '                <div id="imie_error" class="form-text"></div>';
    content += '            </div>';
    content += '            <div class="mb-3">';
    content += '                <label for="email" class="form-label">Adres email</label>';
    content += '                <input type="email" class="form-control" id="email" placeholder="Wpisz swój adres email" required>';
    content += '                <div id="email_error" class="form-text"></div>';
    content += '            </div>';
    content += '            <div class="mb-3">';
    content += '                <label for="wiadomosc" class="form-label">Wiadomość</label>';
    content += '                <textarea class="form-control" id="wiadomosc" rows="5" placeholder="Wpisz swoją wiadomość" required></textarea>';
    content += '                <div id="wiadomosc_error" class="form-text"></div>';
    content += '            </div>';
    content += '            <button class="btn btn-primary" type="submit">Wyślij</button>';
    content += '        </form>';
    content += '</div>';

    // Wstawienie zawartości do elementu o ID 'container'
    document.getElementById('container').innerHTML = content;
}

// Funkcja ładuje stronę ze źródłami
function loadSourcePage(){
    var content = "";

    // Tworzenie struktury strony ze źródłami
    content += '<div class="text-center mt-5">';
    content += '<h1>Źródło</h1>';
    content += '<p class="lead">Strona została stworzona na potrzeby przedmiotu "Programowanie aplikacji internetowych"</p>';
    content += 'Źródła wykorzystane do stworzenia strony:';
    content += '<p><a href="https://getbootstrap.com/">Bootstrap</a></p>';
    content += '<p><a href="https://jquery.com/">jQuery</a></p>';
    content += '<p><a href="https://lokalnyatrakcyjnyszlak.pl/przewodnik/gmina-garwolin/miasto-garwolin/">Lokalny atrakcyjny szlak Garwolina</a></p>';
    content += '<p><a href="https://csik.garwolin.pl/dom-kultury/">Centrum Sportu i Kultury w Garwolinie</a></p>';
    content += '<p><a href="https://fajnepodroze.pl/garwolin-atrakcje/">Fajne Podróże - Garwolin</a></p>';
    content += '<p><a href="https://pl.wikipedia.org/wiki/Garwolin">Wikipedia</a></p>';
    content += '<p><a href="https://zwiedzaj.garwolin.pl">Garwolin - Portal Turystyczny</a></p>';
    content += '<p><a href="https://www.garwolin.pl/">Oficjalna strona miasta Garwolin</a></p>';
    content += '<p><a href="https://www.facebook.com/widmopaintball/">Widmo Paintball</a></p>';
    content += '</div>';

    // Wstawienie zawartości do elementu o ID 'container'
    document.getElementById('container').innerHTML = content;
}

// Funkcja ładuje odpowiednią stronę w zależności od wybranej sekcji
function loadPage(section){
    page = section;

    // Efekt zanikania elementu o ID 'container'
    $('#container').fadeOut(500);
    $('#container').promise().done(function(){
        switch(page){
            case 'main':
                loadMainPage();
                break;
            case 'about':
                loadAboutPage();
                break;
            case 'kontakt':
                loadContactPage();
                break;
            case 'miejsca':
                loadPlacesPage();
                break;
            case 'galeria':
                loadGalleryPage();
                break;
            case 'mapa':
                loadMapPage();
                break;
            case 'zabytki':
                loadZabytkiPage();
                break;
            case 'zrodla':
                loadSourcePage();
                break;
        }

        // Efekt pojawiania się elementu o ID 'container'
        $('#container').fadeIn(500);
    });
}
