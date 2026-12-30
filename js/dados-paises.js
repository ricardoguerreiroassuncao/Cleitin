// Países e povos de 1828. Uma linha por país:
// sigla;nome;"de" + nome;título oficial;ideologia;variante;cor no mapa;cultura;governante;símbolo;cores da bandeira;desenho da bandeira;técnica 0-10;alfabetização %;marcas
// ideologia: M monarquia, R república liberal, S socialismo, A autoritarismo, T tradição/teocracia, C tecnocracia/mercantil
// marcas: E escravidão, S servidão, I isolamento, D descentralizado, V=XXX subordinado a XXX
export const LINHAS_PAISES = `
BRA;Brasil;do Brasil;Império do Brasil;M;3;#4f9a52;lus;D. Pedro I;coffee-beans;#1f8a3f,#f2c12e,#1d4f9e;losango;4;14;E
ARG;Províncias Unidas do Prata;do Prata;Províncias Unidas do Rio da Prata;R;2;#7fb2d6;esp;Manuel Dorrego;sun;#7ab6e0,#ffffff,#e0a526;h3;3;18;
CHL;Chile;do Chile;República do Chile;R;0;#b5524d;esp;Francisco Antonio Pinto;estrela5;#c8302c,#ffffff,#1f3f93;cantao;3;15;
BOL;Bolívia;da Bolívia;República da Bolívia;R;1;#c9a227;esp;José Miguel de Velasco;condor-emblem;#d52b1e,#f4d02c,#1f7a3a;h3;2;10;
PER;Peru;do Peru;República Peruana;R;0;#d98f8b;esp;José de La Mar;sol-raiado;#c8242b,#ffffff,#e0a526;v3;3;12;
GCO;Grã-Colômbia;da Grã-Colômbia;República da Colômbia;R;3;#d6b74a;esp;Simón Bolívar;cornucopia;#f5c518,#1d3f94,#cf2435;h3;3;12;E
PAR;Paraguai;do Paraguai;República do Paraguai;A;1;#8f6db0;esp;José Gaspar de Francia;palm-tree;#c9252c,#ffffff,#1f3f93;h3;3;30;I
MAP;Mapuche;dos Mapuche;Wallmapu;T;2;#7a8f4a;nat;Mangin Hueno;north-star-shuriken;#1f5fa8,#1f8a3f,#c9252c;h3;1;1;D
RAN;Ranqueles;dos Ranqueles;Cacicados Ranqueles;T;0;#a58a5a;nat;Yanquetruz;bow-arrow;#8a5a2b,#f0dfb0,#c9252c;h2;0;1;D
TEH;Tehuelche;dos Tehuelche;Povos Tehuelche;T;2;#8ba3a0;nat;;llama?feather;#2b7a9e,#ffffff,#d9a441;ch;0;1;D
HAI;Haiti;do Haiti;República do Haiti;R;1;#5a6fb0;fra;Jean-Pierre Boyer;palm-tree;#1f3f93,#c9252c,#ffffff;h2;2;5;
USA;Estados Unidos;dos Estados Unidos;Estados Unidos da América;R;2;#6d8fc4;ing;John Quincy Adams;eagle-emblem;#b22234,#ffffff,#3c3b6e;cantao;6;70;E
MEX;México;do México;Estados Unidos Mexicanos;R;2;#7f9e54;esp;Guadalupe Victoria;cactus;#0f6b45,#ffffff,#c8242b;v3;3;12;E
CAM;América Central;da América Central;República Federal da América Central;R;2;#6fb7c9;esp;Mariano Beltranena;volcano;#4d97d1,#ffffff,#e0a526;h3;2;8;
MSQ;Costa dos Mosquitos;da Costa dos Mosquitos;Reino da Mosquítia;M;0;#c98fb8;ing;Robert Charles Frederic;small-fishing-sailboat;#2563a8,#ffffff,#c9252c;h5;1;3;V=GBR
COM;Comanche;dos Comanche;Comanchería;T;2;#b07a4e;nat;;horse-head;#c9252c,#f2c12e,#1d3f94;v2;1;1;D
APA;Apache;dos Apache;Apacheria;T;2;#a3694a;nat;Juan José Compá;mountains;#8a2f1f,#f0dfb0,#1f6f6a;ch;0;1;D
CHY;Cheyenne e Arapaho;dos Cheyenne e Arapaho;Aliança Cheyenne-Arapaho;T;2;#c4a15f;nat;;hawk-emblem;#1d4f9e,#ffffff,#c9252c;saltire;0;1;D
LAK;Lakota;dos Lakota;Oceti Sakowin;T;2;#9c8a6a;nat;;bison;#b5212a,#ffffff,#1d2f6f;disco;1;1;D
BLK;Pés-Pretos;dos Pés-Pretos;Confederação Blackfoot;T;2;#6f7f8f;nat;;two-feathers;#1f3f93,#ffffff,#d9a441;borda;0;1;D
CHK;Cherokee;dos Cherokee;Nação Cherokee;R;0;#8fbf9a;nat;John Ross;seven-pointed-star;#d97a1f,#1f3f93,#ffffff;borda;3;45;V=USA
HBC;Companhia da Baía de Hudson;da Baía de Hudson;Terra de Rupert;C;1;#a9505a;ing;George Simpson;beaver;#b5212a,#ffffff,#1f3f93;cantao;4;20;V=GBR
HAW;Havaí;do Havaí;Reino do Havaí;M;0;#5fb7a5;pol;Kamehameha III;big-wave;#1f3f93,#ffffff,#c9252c;h7;1;15;
GBR;Reino Unido;do Reino Unido;Reino Unido da Grã-Bretanha e Irlanda;M;4;#c95a66;ing;Jorge IV;lion;#1d2f6f,#c8102e,#ffffff;uniao;9;55;E
FRA;França;da França;Reino da França;M;1;#5f7fbf;fra;Carlos X;fleur-de-lys;#1d3f94,#ffffff,#d3232e;v3;7;45;E
ESP;Espanha;da Espanha;Reino da Espanha;M;1;#d9a441;esp;Fernando VII;castle;#b5212a,#f2c12e,#7a2a6e;h3;5;25;E
POR;Portugal;de Portugal;Reino de Portugal e Algarves;M;1;#5a9e7c;lus;D. Miguel I;shield;#1d4f9e,#ffffff,#c9252c;v2;5;18;E
NLD;Países Baixos;dos Países Baixos;Reino Unido dos Países Baixos;M;4;#e08a3c;ale;Guilherme I;lion;#c8242b,#ffffff,#1d3f94;h3;7;70;E
BEL;Bélgica;da Bélgica;Reino da Bélgica;M;4;#c9b13c;fra;Leopoldo I;lion;#1a1a1a,#f2c12e,#d3232e;v3;8;55;X
PRU;Prússia;da Prússia;Reino da Prússia;M;1;#6a7f8c;ale;Frederico Guilherme III;eagle-emblem;#1a1a1a,#ffffff,#b5212a;h3;7;75;
AUT;Áustria;da Áustria;Império Austríaco;M;3;#d8cfa0;ale;Francisco I;double-dragon?eagle-emblem;#c8242b,#ffffff,#f2c12e;h3;6;45;S
BAV;Baviera;da Baviera;Reino da Baviera;M;4;#7fb8d9;ale;Luís I;checked-shield;#2f8fce,#ffffff,#d9a441;h2;6;65;
SAX;Saxônia;da Saxônia;Reino da Saxônia;M;0;#6fae6f;ale;Antônio;laurel-crown;#1f8a3f,#ffffff,#1a1a1a;h2;7;75;
WUR;Württemberg;de Württemberg;Reino de Württemberg;M;4;#8a5a5a;ale;Guilherme I;deer-head;#1a1a1a,#c8242b,#f2c12e;h2;6;75;
BAD;Baden;de Baden;Grão-Ducado de Baden;M;4;#d1b04a;ale;Luís I de Baden;griffin-symbol;#f2c12e,#c8242b,#ffffff;h3;6;70;
HES;Hesse-Darmstadt;de Hesse-Darmstadt;Grão-Ducado de Hesse;M;4;#b86a7a;ale;Luís I de Hesse;lion;#c8242b,#ffffff,#1d3f94;h3;6;70;
HEK;Hesse-Cassel;de Hesse-Cassel;Eleitorado de Hesse;M;1;#a77a9a;ale;Guilherme II;lion;#c8242b,#ffffff,#d9a441;h2;6;70;
NAS;Nassau;de Nassau;Ducado de Nassau;M;0;#d98a4a;ale;Guilherme de Nassau;lion;#1d4f9e,#e8872b,#ffffff;h2;6;70;
HAN;Hanôver;de Hanôver;Reino de Hanôver;M;0;#c9a55a;ale;Jorge IV;horse-head;#f2c12e,#ffffff,#c8242b;h2;6;65;V=GBR
OLD;Oldemburgo;de Oldemburgo;Ducado de Oldemburgo;M;0;#5a8fae;ale;Pedro I;cross-shield;#1d3f94,#c8242b,#ffffff;cruz;5;65;
BRW;Brunsvique;de Brunsvique;Ducado de Brunsvique;M;1;#7a9ab0;ale;Carlos II;horse-head;#2f7fc4,#f2c12e,#c8242b;h2;6;70;
MEC;Meclemburgo;de Meclemburgo;Grão-Ducado de Meclemburgo;M;0;#4f8f8a;ale;Frederico Francisco I;bull;#1d4f9e,#f2c12e,#c8242b;h3;5;60;S
THU;Estados Turíngios;dos Estados Turíngios;Ducados Ernestinos da Turíngia;M;2;#7aa06a;ale;Carlos Frederico;lion;#1f8a3f,#f2c12e,#ffffff;h3;6;75;
HSA;Cidades Hanseáticas;das Cidades Hanseáticas;Cidades Livres de Hamburgo e Bremen;C;2;#c24a4a;ale;Senado de Hamburgo;castle;#c8242b,#ffffff,#1d3f94;liso;7;75;
KRA;Cracóvia;de Cracóvia;Cidade Livre de Cracóvia;R;0;#5f8fc9;esl;Stanisław Wodzicki;tower-flag;#2f7fc4,#ffffff,#c8242b;h2;5;35;
CPL;Polônia do Congresso;da Polônia;Reino da Polônia;M;4;#c97a8a;esl;Nicolau I;eagle-emblem;#ffffff,#d3232e,#f2c12e;h2;5;25;V=RUS
SUI;Suíça;da Suíça;Confederação Suíça;R;2;#b04a42;ale;Dieta Federal;hospital-cross;#d3232e,#ffffff,#1d3f94;cruzc;7;75;
SAR;Sardenha-Piemonte;da Sardenha;Reino da Sardenha;M;1;#4a7f9e;ita;Carlos Félix;cross-shield;#1d3f94,#c8242b,#ffffff;cruzc;6;30;
PMA;Parma;de Parma;Ducado de Parma;M;0;#c9c06a;ita;Maria Luísa;trefoil-lily;#f2c12e,#1d3f94,#c8242b;quad;5;25;
MOD;Módena;de Módena;Ducado de Módena;M;1;#9a7fb5;ita;Francisco IV;eagle-emblem;#1d4f9e,#ffffff,#c8242b;v3;5;25;
LUC;Lucca;de Lucca;Ducado de Lucca;M;0;#e0b89a;ita;Carlos Ludovico;fleur-de-lys;#f2c12e,#c8242b,#ffffff;h2;5;25;
TUS;Toscana;da Toscana;Grão-Ducado da Toscana;M;4;#d9b48a;ita;Leopoldo II;fleur-de-lys;#c8242b,#ffffff,#d9a441;h3;6;28;
PAP;Estados Papais;dos Estados Papais;Estados da Igreja;T;1;#e6dc9a;ita;Leão XII;keyring?key;#f2c12e,#ffffff,#c8242b;v2;5;20;
TSI;Duas Sicílias;das Duas Sicílias;Reino das Duas Sicílias;M;1;#b58f5a;ita;Francisco I;horse-head;#ffffff,#c8242b,#d9a441;liso;5;15;
SWE;Suécia;da Suécia;Reino da Suécia;M;4;#5f93b8;nor;Carlos XIV João;queen-crown;#1f5fa8,#f2c12e,#ffffff;nord;6;85;
NOR;Noruega;da Noruega;Reino da Noruega;M;4;#7aa8c4;nor;Carlos XIV João;lion;#c8242b,#ffffff,#1d2f6f;nord;6;85;V=SWE
DNK;Dinamarca;da Dinamarca;Reino da Dinamarca;M;1;#b5636a;nor;Frederico VI;swan;#c8102e,#ffffff,#1d3f94;nord;6;80;E
FIN;Finlândia;da Finlândia;Grão-Principado da Finlândia;M;2;#9ab8cf;nor;Nicolau I;bear-head;#ffffff,#1f5fa8,#f2c12e;nord;5;60;V=RUS
RUS;Rússia;da Rússia;Império Russo;M;3;#5f8a6a;esl;Nicolau I;crowned-heart?eagle-emblem;#ffffff,#1d3f94,#c8242b;h3;5;8;S
OTT;Império Otomano;do Império Otomano;Sublime Estado Otomano;M;3;#b8655a;tur;Mahmud II;moon;#c8242b,#ffffff,#1f7a4a;liso;4;8;E
GRE;Grécia;da Grécia;Estado Helênico;R;0;#7fa8d9;gre;João Capodístria;olive?laurels;#1f5fa8,#ffffff,#d9a441;cruzc;4;15;
SER;Sérvia;da Sérvia;Principado da Sérvia;M;0;#a56a5a;esl;Miloš Obrenović;cross-shield;#c8242b,#1d3f94,#ffffff;h3;3;6;V=OTT
MNE;Montenegro;de Montenegro;Principado-Bispado de Montenegro;T;0;#7a6a8a;esl;Pedro I Petrović-Njegoš;gothic-cross;#c8242b,#ffffff,#d9a441;borda;2;5;
WAL;Valáquia;da Valáquia;Principado da Valáquia;M;0;#c9b06a;rom;Grigore IV Ghica;hawk-emblem;#1d4f9e,#f2c12e,#c8242b;v3;3;7;V=OTT,S
MOL;Moldávia;da Moldávia;Principado da Moldávia;M;0;#8fb35a;rom;Ioan Sturdza;buffalo-head;#1d3f94,#c8242b,#f2c12e;h2;3;7;V=OTT,S
ION;Ilhas Jônicas;das Ilhas Jônicas;Estados Unidos das Ilhas Jônicas;R;2;#6a9fc0;gre;Frederick Adam;drakkar-dragon?lion;#1d3f94,#c8242b,#f2c12e;borda;4;20;V=GBR
EGY;Egito;do Egito;Vice-Reino do Egito;A;1;#c98f5a;ara;Muhammad Ali;concentric-crescents;#c8242b,#ffffff,#1f7a4a;liso;4;6;V=OTT,E
TRI;Trípoli;de Trípoli;Regência de Trípoli;M;0;#a87fa0;ara;Yusuf Karamanli;scout-ship;#1f7a4a,#c8242b,#f2c12e;h5;2;6;V=OTT,E
TUN;Túnis;de Túnis;Beilhique de Túnis;M;0;#c9786a;ara;Hussein II Bey;moon;#c8242b,#ffffff,#1f7a4a;disco;3;8;V=OTT,E
ALG;Argel;de Argel;Regência de Argel;A;0;#8a7a6a;ara;Hussein Dey;crossed-sabres;#c8242b,#f2c12e,#1f7a4a;h3;3;10;V=OTT,E
MAR;Marrocos;do Marrocos;Sultanato do Marrocos;T;1;#a85a5a;ara;Abderramão;seven-pointed-star;#b5212a,#1f7a4a,#ffffff;liso;2;8;E
IRQ;Bagdá;de Bagdá;Mamelucos de Bagdá;A;0;#9a8a5a;ara;Dawud Paxá;crossed-sabres;#1a1a1a,#c8242b,#ffffff;h3;3;5;V=OTT
KUW;Kuwait;do Kuwait;Xecado do Kuwait;M;0;#7a9a8a;ara;Jaber I;small-fishing-sailboat;#c8242b,#ffffff,#1a1a1a;liso;1;5;
NEJ;Néjede;do Néjede;Emirado do Néjede;T;1;#6a8a5a;ara;Turki ibn Abdullah;crossed-swords;#1f7a4a,#ffffff,#d9a441;v2;1;4;
SHM;Jabal Shammar;de Jabal Shammar;Emirado de Jabal Shammar;T;0;#b59a7a;ara;Muhammad ibn Ali;camel;#6a1f3a,#ffffff,#d9a441;borda;1;4;
ASI;Asir;do Asir;Emirado do Asir;T;0;#7f8a4a;ara;Ali ibn Mujtal;mountains;#1f6f4a,#f2c12e,#ffffff;h2;1;4;
YEM;Iêmen;do Iêmen;Imamado do Iêmen;T;1;#c9705a;ara;Al-Mahdi Abdullah;coffee-beans;#c8242b,#ffffff,#1a1a1a;borda;1;6;
LAH;Lahej;de Lahej;Sultanato de Lahej;M;0;#a58fb0;ara;Muhsin ibn Fadl;anchor;#c8242b,#1f7a4a,#ffffff;h3;1;5;
HAD;Hadramaute;do Hadramaute;Sultanatos do Hadramaute;T;2;#d0b080;ara;;palm-tree;#1f5fa8,#f2c12e,#1f7a4a;h3;1;5;
OMA;Omã e Zanzibar;de Omã;Império de Omã;M;3;#5a8a8a;ara;Said ibn Sultan;small-fishing-sailboat;#b5212a,#ffffff,#1f7a4a;liso;3;6;E
TRU;Estados da Trégua;dos Estados da Trégua;Costa da Trégua;C;2;#9ab07a;ara;Sultan ibn Saqr;scout-ship;#c8242b,#ffffff,#1f7a4a;borda;1;4;
BHR;Bahrein;do Bahrein;Xecado do Bahrein;M;0;#c06a6a;ara;Abdullah ibn Ahmad;ringed-planet?pearl-earring;#c8242b,#ffffff,#1d3f94;v2;1;5;
PRS;Pérsia;da Pérsia;Sublime Estado da Pérsia;M;1;#b5a04a;per;Fath-Ali Xá;lion;#ffffff,#1f8a4a,#d9a441;borda;3;7;
CIR;Circássia;da Circássia;Confederação Circassiana;T;2;#7a9a5a;tur;;crossed-swords;#1f7a4a,#f2c12e,#ffffff;liso;2;3;D
DAG;Daguestão;do Daguestão;Imamado do Cáucaso;T;0;#8a7a4a;tur;Ghazi Muhammad;mountaintop;#1a1a1a,#ffffff,#1f7a4a;liso;2;8;
KZJ;Pequena Horda;da Pequena Horda;Jüz Menor Cazaque;T;2;#b0c08a;mon;Jängir-Kerey;horse-head;#2f9fc4,#f2c12e,#ffffff;ch;1;2;V=RUS,D
KZM;Média Horda;da Média Horda;Jüz Médio Cazaque;T;2;#a0b07a;mon;Ablai Gabbasuly;hawk-emblem;#2f8fae,#f2c12e,#ffffff;h2;1;2;V=RUS,D
KZG;Grande Horda;da Grande Horda;Jüz Maior Cazaque;T;2;#90a06a;mon;;sun;#1f7f9e,#f2c12e,#ffffff;disco;1;2;D
KOK;Cocande;de Cocande;Canato de Cocande;M;0;#5a9a8a;tur;Madali Khan;moon;#1f7a4a,#ffffff,#c8242b;v2;2;5;E
BUK;Bucara;de Bucara;Emirado de Bucara;T;1;#8a6aa0;tur;Nasrullah;sun-priest?book-cover;#1f7a3a,#f2c12e,#ffffff;borda;2;8;E
KHI;Quiva;de Quiva;Canato de Quiva;M;0;#c0905a;tur;Allah Quli;crescent-blade;#1a1a1a,#1f7a4a,#f2c12e;h3;2;5;E
TKM;Turcomanos;dos Turcomanos;Tribos Turcomanas;T;2;#a0a07a;tur;;horse-head;#1f7a4a,#c8242b,#ffffff;pal;1;2;D
BDK;Badaquexão;do Badaquexão;Emirado do Badaquexão;M;0;#7a7a9a;per;;crystal-earrings?big-diamond-ring;#1d4f9e,#ffffff,#c8242b;h2;1;4;
AFG;Cabul;de Cabul;Emirado de Cabul;M;0;#6a7a5a;per;Dost Mohammad;tower-flag;#1a1a1a,#c8242b,#1f7a4a;v3;2;4;
KND;Candaar;de Candaar;Principado de Candaar;M;0;#9a7a4a;per;Pur Dil Khan;crossed-sabres;#1f7a4a,#c8242b,#ffffff;h2;2;4;
HER;Herate;de Herate;Principado de Herate;M;0;#b08a6a;per;Mahmud Xá;castle;#1f5f8a,#ffffff,#c8242b;h2;2;5;
KDZ;Kunduz;de Kunduz;Canato de Kunduz;M;0;#7a8a7a;tur;Murad Beg;horse-head;#c8242b,#1a1a1a,#f2c12e;v2;1;3;E
SIK;Império Sikh;do Império Sikh;Sarkar-i-Khalsa;T;3;#d98a2b;ind;Ranjit Singh;swords-emblem;#e8872b,#1d3f94,#ffffff;tri;4;10;
SND;Sinde;do Sinde;Emirados do Sinde;M;2;#a0b56a;ind;Mir Murad Ali;fish-corpse?flatfish;#1f7a4a,#ffffff,#c8242b;h2;2;5;
KLT;Calate;de Calate;Canato de Calate;M;2;#8a8a6a;per;Mehrab Khan II;crossed-sabres;#1f7a4a,#c8242b,#f2c12e;v2;1;3;
LDK;Ladaque;do Ladaque;Reino do Ladaque;T;0;#9a9ac0;tib;Tsepal Namgyal;mountaintop;#1d4f9e,#ffffff,#c8242b;h5;1;10;
EIC;Índia da Companhia;da Índia;Presidências da Companhia das Índias;C;3;#d07a86;ing;William Bentinck;lion;#c8242b,#ffffff,#1d2f6f;cantao;6;6;V=GBR
JAI;Jaipur;de Jaipur;Estado de Jaipur;M;0;#d9908a;ind;Jai Singh III;sol-raiado;#f2c12e,#c8242b,#1f7a4a;h5;2;4;V=EIC
JOD;Marwar;de Marwar;Estado de Jodhpur;M;0;#c9a07a;ind;Man Singh;hawk-emblem;#e8872b,#ffffff,#1f7a4a;h5;2;4;V=EIC
MEW;Mewar;de Mewar;Estado de Udaipur;M;0;#e0b060;ind;Jawan Singh;heraldic-sun;#c8242b,#f2c12e,#ffffff;tri;2;5;V=EIC
AWA;Awadh;de Awadh;Reino de Awadh;M;1;#7ab08a;ind;Nasiruddin Haidar;double-fish;#1f7a4a,#f2c12e,#ffffff;liso;3;7;V=EIC
GWA;Gwalior;de Gwalior;Estado de Gwalior;M;0;#c07a5a;ind;Baiza Bai;snake-totem?snake;#e8872b,#c8242b,#f2c12e;tri;3;5;V=EIC
HOL;Indore;de Indore;Estado de Indore;M;0;#a06a7a;ind;Malhar Rao Holkar III;bull;#c8242b,#ffffff,#f2c12e;tri;3;5;V=EIC
BHO;Bhopal;de Bhopal;Estado de Bhopal;M;0;#6a9a9a;ind;Qudsia Begum;crescent-staff?moon;#1f7a4a,#ffffff,#d9a441;v2;2;5;V=EIC
NAG;Nagpur;de Nagpur;Reino de Nagpur;M;0;#c98a4a;ind;Raghoji III;snake-spiral;#e8872b,#ffffff,#c8242b;tri;3;5;V=EIC
SAT;Satara;de Satara;Principado de Satara;M;0;#d9a060;ind;Pratap Singh;crossed-swords;#e8872b,#f2c12e,#c8242b;tri;3;6;V=EIC
BRD;Baroda;de Baroda;Estado de Baroda;M;0;#b0855a;ind;Sayaji Rao II;elephant-head;#c8242b,#e8872b,#ffffff;tri;3;6;V=EIC
KTW;Kathiawar;de Kathiawar;Principados de Kathiawar;M;2;#a09a5a;ind;;lion;#1d3f94,#f2c12e,#c8242b;h3;2;6;V=EIC
KUT;Cutch;de Cutch;Estado de Cutch;M;0;#8aa0b0;ind;Deshalji II;tower-flag;#c8242b,#f2c12e,#1d3f94;h2;2;6;V=EIC
HYD;Hiderabade;de Hiderabade;Domínios do Nizam;M;1;#c9b85a;ind;Sikandar Jah;full-folder?moon;#f2c12e,#1f7a4a,#ffffff;h3;3;4;V=EIC
MYS;Misore;de Misore;Reino de Misore;M;0;#b56a8a;ind;Krishnaraja Wadiyar III;elephant;#8a1f3a,#f2c12e,#ffffff;h2;3;6;V=EIC
TRV;Travancore;de Travancore;Reino de Travancore;M;4;#5fae8a;ind;Gowri Parvati Bayi;sea-serpent?coiling-curl;#c8242b,#ffffff,#d9a441;liso;3;15;V=EIC
MNP;Manipur;de Manipur;Reino de Manipur;M;0;#8a9ad0;ind;Gambhir Singh;dragon-head;#1d4f9e,#ffffff,#c8242b;h7;1;4;V=EIC
SKM;Siquim;de Siquim;Reino de Siquim;T;0;#c0a0b0;tib;Tsugphud Namgyal;lotus-flower;#ffffff,#c8242b,#1d4f9e;borda;1;6;
NEP;Nepal;do Nepal;Reino do Nepal;M;1;#a8504a;ind;Rajendra;sun;#c8242b,#1d3f94,#ffffff;tri;2;5;
BHU;Butão;do Butão;Reino do Butão;T;0;#d9a07a;tib;Chokyi Gyaltshen;spiked-dragon-head;#f2c12e,#e8762b,#ffffff;diag;1;6;
TIB;Tibete;do Tibete;Ganden Phodrang;T;1;#c9a0a0;tib;10º Dalai Lama;lotus;#c8242b,#1d4f9e,#f2c12e;raios;1;10;V=QNG,I
MDV;Maldivas;das Maldivas;Sultanato das Maldivas;M;0;#5fc0b0;ind;Muhammad Mueenuddin I;moon;#c8242b,#ffffff,#1f7a4a;borda;1;20;
BUR;Birmânia;da Birmânia;Reino de Ava;M;1;#b0a05a;bir;Bagyidaw;peacock?swan;#ffffff,#c8242b,#1f7a4a;disco;3;35;
SIA;Sião;do Sião;Reino do Sião;M;1;#7a9ab5;tai;Rama III;elephant;#c8242b,#ffffff,#1d2f6f;disco;3;20;S
LUA;Luang Prabang;de Luang Prabang;Reino de Luang Prabang;M;0;#9ab59a;tai;Mangthaturath;elephant-head;#c8242b,#ffffff,#f2c12e;liso;1;10;V=SIA
KHM;Camboja;do Camboja;Reino do Camboja;M;0;#8a8ac0;tai;Ang Chan II;stone-tower;#1d3f94,#c8242b,#ffffff;h3;1;10;V=SIA
VIE;Vietnã;do Vietnã;Império do Dai Nam;M;1;#d0b04a;vie;Minh Mạng;dragon-spiral;#f2c12e,#c8242b,#1d4f9e;h3;3;25;
MLY;Estados Malaios;dos Estados Malaios;Sultanatos Malaios;M;2;#c0b07a;mal;;crescent-blade;#f2c12e,#1a1a1a,#c8242b;h2;1;8;
JOH;Johor-Riau;de Johor;Sultanato de Johor;M;0;#7a6a9a;mal;Hussein Shah;moon;#1d3f94,#c8242b,#ffffff;cantao;1;8;V=GBR
BRN;Brunei;do Brunei;Sultanato de Brunei;M;0;#e0c050;mal;Omar Ali Saifuddin II;crescent-staff;#f2c12e,#ffffff,#1a1a1a;diag;1;8;
SUL;Sulu;de Sulu;Sultanato de Sulu;M;0;#5a9ab0;mal;Jamalul Kiram I;scout-ship;#c8242b,#ffffff,#1f7a4a;h2;1;6;E
MAG;Maguindanao;de Maguindanao;Sultanato de Maguindanao;M;0;#b08a9a;mal;;crossed-sabres;#f2c12e,#1f7a4a,#c8242b;v3;1;6;E
YOG;Yogyakarta;de Yogyakarta;Sultanato de Yogyakarta;T;0;#9a5a4a;mal;Príncipe Diponegoro;winged-shield?imperial-crown;#1f5a3a,#c8242b,#f2c12e;borda;2;8;
ACE;Achém;do Achém;Sultanato de Achém;T;0;#c05a4a;mal;Muhammad Daud Syah;crescent-blade;#c8242b,#ffffff,#1a1a1a;h3;2;10;
MIN;Minangkabau;de Minangkabau;Confederação Padri;T;0;#8a7a5a;mal;Tuanku Imam Bonjol;buffalo-head;#1a1a1a,#c8242b,#f2c12e;v3;1;12;
RIA;Siak;de Siak;Sultanato de Siak;M;0;#7ab0a0;mal;;dragon-head;#f2c12e,#1f7a4a,#ffffff;h2;1;6;
BJM;Banjar;de Banjar;Sultanato de Banjar;M;0;#b0b05a;mal;Adam;big-diamond-ring;#f2c12e,#1f7a4a,#1a1a1a;liso;1;6;V=NLD
KTI;Kutai;de Kutai;Sultanato de Kutai;M;0;#6a8a9a;mal;;sea-dragon;#f2c12e,#c8242b,#ffffff;ch;1;5;
BON;Bone;de Bone;Reino de Bone;M;0;#a08a6a;mal;;rooster;#c8242b,#f2c12e,#1a1a1a;pal;1;8;
BAL;Bali;de Bali;Reinos de Bali;M;2;#d07a9a;mal;;lotus-flower;#ffffff,#1a1a1a,#c8242b;quad;1;10;
TER;Ternate;de Ternate;Sultanato de Ternate;M;0;#9ac07a;mal;Muhammad Zain;spoted-flower?flower-star;#f2c12e,#c8242b,#1f7a4a;tri;1;6;V=NLD
QNG;China Qing;da China;Grande Império Qing;M;3;#d6b56a;chi;Imperador Daoguang;dragon-head;#f2c12e,#1d4f9e,#c8242b;liso;3;30;I
KOR;Coreia Joseon;da Coreia;Reino da Coreia;M;1;#7ab0c0;cor;Sunjo;yin-yang;#ffffff,#c8242b,#1d3f94;disco;3;30;I,S
JAP;Japão;do Japão;Xogunato Tokugawa;M;2;#c9606a;jap;Tokugawa Ienari;sun;#ffffff,#c8242b,#1a1a1a;disco;4;40;I
AIN;Ainu;dos Ainu;Ainu Mosir;T;2;#7a9ac0;jap;;bear-head;#1f5fa8,#ffffff,#c8242b;ch;0;2;V=JAP,D
RYU;Ryukyu;de Ryukyu;Reino de Ryukyu;M;0;#a0c0d0;jap;Shō Kō;triple-yin;#ffffff,#c8242b,#1d3f94;disco;1;15;V=JAP
MAO;Maori;dos Maori;Povos Maori de Aotearoa;T;2;#6a9a6a;pol;;fern?curled-leaf;#1a1a1a,#ffffff,#c8242b;h3;1;4;D
FIJ;Fiji;de Fiji;Chefias de Fiji;T;2;#5aa0c0;pol;Naulivou;palm-tree;#5fb7e0,#ffffff,#c8242b;h2;0;2;D
TON;Tonga;de Tonga;Tu'i Tonga;T;0;#c07a7a;pol;Laufilitonga;hospital-cross;#c8242b,#ffffff,#1d3f94;cantao;0;4;
SAM;Samoa;de Samoa;Chefias de Samoa;T;2;#7ac0a0;pol;Malietoa Vainu'upo;star-formation?stars-stack;#c8242b,#1d3f94,#ffffff;cantao;0;4;D
TAH;Taiti;do Taiti;Reino do Taiti;M;0;#d08a6a;pol;Pomare IV;big-wave;#c8242b,#ffffff,#1d3f94;h3;0;15;
DAR;Darfur;de Darfur;Sultanato de Darfur;M;0;#b09a5a;sah;Muhammad al-Fadl;crossed-sabres;#1f7a4a,#ffffff,#1a1a1a;h3;1;5;E
SHI;Shilluk;dos Shilluk;Reino Shilluk;M;0;#8aa07a;afr;;spears;#1a1a1a,#ffffff,#1d4f9e;h2;0;1;
AZA;Azande;dos Azande;Reinos Azande;M;2;#6a8a4a;afr;;crossed-claws?spears;#1f7a3a,#f2c12e,#1a1a1a;diag;0;1;D
TUA;Tuaregues;dos Tuaregues;Confederações Tuaregues;T;2;#7a8ab0;sah;;camel;#1d3f94,#f2c12e,#ffffff;h3;1;8;D
TRZ;Emirados Mouros;dos Emirados Mouros;Emirados de Trarza e Adrar;T;2;#c0b090;sah;Muhammad al-Habib;moon;#1f7a4a,#f2c12e,#c8242b;h2;1;8;E,D
KAY;Jolof e Cayor;de Jolof;Reinos Wolof;M;2;#c09a4a;afr;;lion;#1f7a3a,#f2c12e,#c8242b;v3;1;4;E
FTT;Futa Toro;do Futa Toro;Imamado do Futa Toro;T;0;#8ab06a;sah;;book-cover;#1f7a4a,#ffffff,#d9a441;h2;1;10;E
KBU;Kaabu;de Kaabu;Império de Kaabu;M;2;#b0805a;afr;;horse-head;#c8242b,#f2c12e,#1a1a1a;ch;1;3;E
FTJ;Futa Jalom;do Futa Jalom;Imamado do Futa Jalom;T;2;#6aa08a;sah;;book-cover;#1f6f4a,#f2c12e,#ffffff;tri;1;12;E
LIB;Libéria;da Libéria;Colônia da Libéria;R;0;#8a9ac9;ing;Lott Carey;estrela5;#c8242b,#ffffff,#1d2f6f;cantao;3;20;V=USA
KNG;Kong;de Kong;Império de Kong;M;2;#a0705a;afr;;elephant-head;#e8872b,#ffffff,#1f7a3a;h3;1;6;E
ASA;Axante;dos Axante;Império Axante;M;3;#d9a030;afr;Osei Yaw Akoto;stool?throne-king;#f2c12e,#1a1a1a,#1f7a3a;h3;2;4;E
DGB;Dagomba;dos Dagomba;Reino de Dagbon;M;0;#a08a5a;afr;;drum;#c8242b,#1f7a3a,#f2c12e;v2;1;4;V=ASA
DAH;Daomé;do Daomé;Reino do Daomé;M;1;#c0605a;afr;Ghezo;elephant;#ffffff,#1d3f94,#c8242b;borda;2;3;E
BGU;Borgu;de Borgu;Reinos de Borgu;M;2;#8a9a7a;afr;;crossed-swords;#1d4f9e,#ffffff,#f2c12e;ch;1;4;
MOS;Mossi;dos Mossi;Reinos Mossi;M;2;#b57a6a;afr;;horse-head;#c8242b,#ffffff,#1f7a3a;pal;1;4;
MAC;Macina;de Macina;Califado de Hamdullahi;T;1;#5a9a6a;sah;Seku Amadu;book-cover;#1f7a4a,#ffffff,#1a1a1a;disco;1;15;
SEG;Segu;de Segu;Império Bambara;M;0;#9a6a4a;afr;Tyefolo;antelope?deer-head;#8a4a1f,#f2c12e,#ffffff;h2;1;4;E
ZIN;Damagaram;do Damagaram;Sultanato de Damagaram;M;0;#d08a5a;sah;;castle;#e8872b,#1f7a4a,#ffffff;h2;1;6;V=BOR
AIR;Agadez;de Agadez;Sultanato do Aïr;M;0;#a0907a;sah;;four-point?camargue-cross;#ffffff,#1d4f9e,#c8242b;saltire;1;8;
SOK;Califado de Sokoto;de Sokoto;Califado de Sokoto;T;3;#4a8a6a;sah;Muhammad Bello;moon;#1f6f3f,#ffffff,#f2c12e;h3;2;12;E
BOR;Bornu;de Bornu;Império de Kanem-Bornu;M;1;#c0a05a;sah;Muhammad al-Kanemi;horse-head;#c8242b,#f2c12e,#1f7a4a;diag;1;8;E
OYO;Oió;de Oió;Império de Oió;M;3;#7a5a9a;afr;;crossed-axes;#c8242b,#ffffff,#1a1a1a;quad;1;4;E
BNN;Benim;do Benim;Reino do Benim;M;1;#b04a3a;afr;Osemwende;leopard?tiger-head;#c8242b,#ffffff,#d9a441;liso;1;4;
BAM;Bamum;dos Bamum;Reino Bamum;M;0;#9a8a4a;afr;;snake-spiral;#1d3f94,#c8242b,#ffffff;v3;0;3;
MDR;Mandara;de Mandara;Sultanato de Mandara;M;0;#8a6a6a;sah;;mountains;#1f7a4a,#c8242b,#ffffff;ch;1;5;
WAD;Uadai;de Uadai;Sultanato de Uadai;M;0;#a5b05a;sah;Yusuf Kharifayn;camel;#1d4f9e,#ffffff,#1f7a4a;h2;1;6;E
BAG;Baguirmi;de Baguirmi;Sultanato de Baguirmi;M;0;#c0906a;sah;Burgumanda III;spears;#c8242b,#ffffff,#f2c12e;h5;1;5;V=WAD
TEK;Teke;dos Teke;Reino Teke;M;0;#7aa0a0;ban;;drum;#1f7a3a,#f2c12e,#c8242b;diag;0;2;
KON;Reino do Congo;do Congo;Reino do Congo;M;0;#c05a7a;ban;Garcia V;cross-shield;#c8242b,#ffffff,#f2c12e;cruz;1;5;
KUB;Kuba;dos Kuba;Reino Kuba;M;0;#9a5a7a;ban;;checked-shield;#8a4a1f,#f0dfb0,#1a1a1a;xadrez;1;2;
LUB;Império Luba;dos Luba;Império Luba;M;1;#8a5a4a;ban;;primitive-torch;#c8242b,#1a1a1a,#f2c12e;h3;1;2;
LUN;Império Lunda;dos Lunda;Império Lunda;M;2;#5a7a9a;ban;Nawej II;bow-arrow;#1d4f9e,#ffffff,#c8242b;ch;1;2;
KAZ;Cazembe;de Cazembe;Reino de Cazembe;M;0;#b0a07a;ban;;fish-escape?circling-fish;#1f7a7a,#f2c12e,#ffffff;h2;1;2;
KSJ;Kasanje;de Kasanje;Reino Imbangala;M;0;#a07a5a;ban;;spears;#1a1a1a,#c8242b,#ffffff;diag;1;2;
BAI;Bailundo;do Bailundo;Reinos Ovimbundu;M;2;#7ab07a;ban;;rooster;#1f7a3a,#ffffff,#c8242b;h3;1;2;
LOZ;Barotse;dos Lozi;Reino de Barotse;M;0;#5a9a9a;ban;Mulambwa;elephant;#c8242b,#ffffff,#1f7a3a;h2;1;2;
BEM;Bemba;dos Bemba;Reino Bemba;M;0;#9a9a5a;ban;Chileshe Chepela;croc-jaws;#1f6f3f,#1a1a1a,#e8872b;v3;1;2;
ROZ;Império Rozvi;dos Rozvi;Império Rozvi;M;0;#a06a8a;ban;Chirisamhuru II;stone-tower;#1a1a1a,#f2c12e,#c8242b;v2;1;2;
MUT;Mutapa;de Mutapa;Reino de Mutapa;M;0;#c0b05a;ban;;mining?gold-mine;#c8242b,#f2c12e,#1f7a3a;h2;1;2;
GAZ;Gaza;de Gaza;Império de Gaza;M;1;#7a8a5a;zul;Soshangane;tribal-shield;#c8242b,#1a1a1a,#ffffff;v2;1;1;
MDG;Madagascar;de Madagascar;Reino Merina;M;1;#d0605a;mal;Ranavalona I;eagle-emblem;#ffffff,#c8242b,#1f7a4a;h2;2;5;E
SAK;Sacalava;dos Sacalava;Reinos Sacalavas;M;2;#8ac0b0;mal;Andriantsoly;bull;#c8242b,#ffffff,#1f7a4a;v2;1;2;E
XHO;Xhosa;dos Xhosa;Reino Xhosa;M;2;#8a9a4a;zul;Hintsa;elephant-head;#e8762b,#ffffff,#1a1a1a;h3;1;1;
ZUL;Zulu;dos Zulu;Império Zulu;M;3;#4a4a5a;zul;Shaka;tribal-shield;#1a1a1a,#ffffff,#c8242b;escudo;2;1;
GRQ;Griquas;dos Griquas;Capitanias Griquas;R;2;#b0a0c0;zul;Andries Waterboer;ox?bull-horns;#ffffff,#1d4f9e,#e8872b;h3;2;8;
NDB;Ndebele;dos Ndebele;Reino Ndebele;M;1;#6a5a4a;zul;Mzilikazi;tribal-shield;#ffffff,#1a1a1a,#c8242b;ch;1;1;
BSO;Basoto;dos Basoto;Reino do Basoto;M;0;#7ac07a;zul;Moshoeshoe I;croc-jaws;#1d4f9e,#ffffff,#1f7a3a;h3;1;2;
SWA;Suázis;dos Suázis;Reino Suázi;M;0;#5a7ac0;zul;Sobhuza I;tribal-shield;#1d3f94,#f2c12e,#c8242b;h5;1;1;
TSW;Tsuanas;dos Tsuanas;Chefias Tsuanas;T;2;#90b0c0;zul;;zebra-shield;#6aaed6,#ffffff,#1a1a1a;h5;1;2;D
NYA;Nyamwezi;dos Nyamwezi;Chefias Nyamwezi;T;2;#c0a080;ban;;tusks?elephant-head;#1f7a3a,#f2c12e,#1a1a1a;h2;0;1;D
KRG;Karagwe;de Karagwe;Reino de Karagwe;M;0;#8ab0a0;ban;Ndagara I;bull;#8a4a1f,#ffffff,#1f7a3a;h3;0;1;
MSS;Massai;dos Massai;Terras Massai;T;2;#b04a4a;afr;Supeet;tribal-shield;#c8242b,#1a1a1a,#ffffff;escudo;0;1;D
MZR;Mombaça;de Mombaça;Governo Mazrui de Mombaça;M;0;#6a9ab0;ara;Salim ibn Ahmad;scout-ship;#c8242b,#ffffff,#1a1a1a;h2;1;8;
BUG;Buganda;do Buganda;Reino do Buganda;M;1;#a05a5a;ban;Kamanya;lion;#1d4f9e,#ffffff,#c8242b;v3;1;2;
BUN;Bunyoro;do Bunyoro;Reino do Bunyoro-Kitara;M;0;#7a9a9a;ban;Nyabongo II;moon;#1a1a1a,#f2c12e,#c8242b;v3;1;2;
RWA;Ruanda;de Ruanda;Reino de Ruanda;M;1;#5fa0d0;ban;Yuhi IV Gahindiro;bull-horns;#2f8fc4,#f2c12e,#1f7a3a;h3;1;1;
BDI;Burundi;do Burundi;Reino do Burundi;M;0;#c06a5a;ban;Ntare IV Rutaganzwa;drum;#c8242b,#ffffff,#1f7a3a;saltire;1;1;
ETH;Etiópia;da Etiópia;Império da Etiópia;T;2;#8a9a3a;eti;Ras Marye;lion;#1f8a3f,#f2c12e,#c8242b;h3;2;5;E
GOJ;Godjam;do Godjam;Principado do Godjam;M;0;#a0b05a;eti;Goshu Zewde;gothic-cross;#f2c12e,#1f8a3f,#c8242b;v3;1;4;
TIG;Tigré;do Tigré;Principado do Tigré;M;0;#c09a6a;eti;Sabagadis Woldu;stone-tower;#c8242b,#f2c12e,#1f8a3f;tri;2;5;
SHW;Xoa;do Xoa;Reino de Xoa;M;0;#6aa06a;eti;Sahle Selassie;lion;#c8242b,#1f8a3f,#f2c12e;h3;2;5;
JIM;Jimma;de Jimma;Reinos Oromo de Gibe;M;2;#b0704a;eti;;tree-branch?holy-oak;#1a1a1a,#c8242b,#ffffff;h3;1;3;E
KAF;Caffa;de Caffa;Reino de Caffa;M;0;#8a5a3a;eti;;coffee-beans;#8a4a1f,#f2c12e,#1f8a3f;h3;1;2;
HRR;Harar;de Harar;Emirado de Harar;T;0;#d0c07a;ara;Abd ar-Rahman ibn Muhammad;elven-castle?castle;#c8242b,#1f7a4a,#ffffff;pal;1;12;
AFR;Afar;dos Afar;Sultanato de Aussa;T;0;#a0a090;ara;;croc-sword?crossed-sabres;#2f8fc4,#ffffff,#1f7a4a;h3;0;3;
MJT;Majeerteen;de Majeerteen;Sultanato Majeerteen;M;0;#7ab0c9;ara;;leopard?tiger-head;#2f8fc4,#ffffff,#c8242b;diag;1;4;
GEL;Geledi;de Geledi;Sultanato dos Geledi;M;0;#c0b0a0;ara;Yusuf Mahamud;bow-arrow;#1f7a4a,#ffffff,#c8242b;v2;1;4;
`;
export const REBELDES = { // países que podem nascer durante a partida
URU:"Uruguai;do Uruguai;Estado Oriental do Uruguai;R;0;#8fc0d9;esp;Fructuoso Rivera;sun;#7ab6e0,#ffffff,#e0a526;h7;3;18;",
VEN:"Venezuela;da Venezuela;Estado da Venezuela;R;0;#c9905a;esp;José Antonio Páez;horse-head;#f5c518,#1d3f94,#cf2435;h3;3;12;E",
ECU:"Equador;do Equador;Estado do Equador;R;0;#c9c05a;esp;Juan José Flores;condor-emblem;#f5c518,#1d3f94,#cf2435;h3;3;10;",
NGR:"Nova Granada;de Nova Granada;Estado de Nova Granada;R;1;#b0a04a;esp;Francisco de Paula Santander;condor-emblem;#cf2435,#1d3f94,#f5c518;v3;3;12;E",
TEX:"Texas;do Texas;República do Texas;R;0;#d9c08a;ing;Sam Houston;estrela5;#1d2f6f,#ffffff,#b22234;v3;5;50;E",
CSA:"Estados Confederados;dos Estados Confederados;Estados Confederados da América;R;2;#9a9aa0;ing;Jefferson Davis;cotton-flower;#7a7f86,#ffffff,#8a1f2b;h3;6;55;E",
FAR:"Rio Grande;do Rio Grande;República Rio-Grandense;R;0;#c9b04a;lus;Bento Gonçalves;crossed-sabres;#1f8a3f,#c8242b,#f2c12e;diag;4;15;E",
GUA:"Guatemala;da Guatemala;Estado da Guatemala;R;1;#6a9ad0;esp;Rafael Carrera;parrot-head;#4d97d1,#ffffff,#1f8a3f;v3;2;8;",
SAL:"El Salvador;de El Salvador;Estado de El Salvador;R;0;#5a7ab0;esp;;volcano;#1d4f9e,#ffffff,#e0a526;h3;2;8;",
HON:"Honduras;de Honduras;Estado de Honduras;R;0;#7ac0d0;esp;Francisco Ferrera;pine-tree;#4d97d1,#ffffff,#1f8a3f;h3;2;8;",
NIC:"Nicarágua;da Nicarágua;Estado da Nicarágua;R;0;#4a8a9a;esp;;mountains;#2f7fc4,#ffffff,#e0a526;h3;2;8;",
CRI:"Costa Rica;da Costa Rica;Estado Livre da Costa Rica;R;0;#8ac08a;esp;Braulio Carrillo;coffee-beans;#1d3f94,#ffffff,#c8242b;h5;2;12;",
DOM:"República Dominicana;da República Dominicana;República Dominicana;R;0;#7a8ac9;esp;Pedro Santana;gothic-cross;#1d3f94,#ffffff,#c8242b;cruz;2;8;",
CUB:"Cuba;de Cuba;República de Cuba;R;0;#5ab0a0;esp;Carlos Manuel de Céspedes;estrela5;#1d3f94,#ffffff,#c8242b;tri;5;30;",
CAN:"Canadá;do Canadá;Domínio do Canadá;M;2;#c98a8a;ing;John A. Macdonald;maple-leaf;#c8242b,#ffffff,#1d2f6f;pal;7;70;",
IRL:"Irlanda;da Irlanda;República da Irlanda;R;0;#4aa05a;ing;Daniel O'Connell;harp;#1f8a4f,#ffffff,#e8872b;v3;6;50;",
HUN:"Hungria;da Hungria;Estado Húngaro;R;0;#a8b06a;hun;Lajos Kossuth;cross-shield;#c8242b,#ffffff,#1f7a4a;h3;5;35;",
POL:"Polônia;da Polônia;República da Polônia;R;0;#d08a9a;esl;Adam Czartoryski;eagle-emblem;#ffffff,#d3232e,#f2c12e;h2;5;25;",
CZE:"Boêmia;da Boêmia;Estado Tcheco;R;0;#7a9ac9;esl;František Palacký;lion;#ffffff,#d3232e,#1d3f94;tri;6;60;",
CRO:"Croácia;da Croácia;Reino Triuno da Croácia;M;2;#b0c0d9;esl;Josip Jelačić;checked-shield;#d3232e,#ffffff,#1d3f94;h3;5;25;",
ROM:"Romênia;da Romênia;Principados Unidos da Romênia;M;4;#d0b04a;rom;Alexandre João Cuza;eagle-emblem;#1d3f94,#f2c12e,#d3232e;v3;5;12;",
BUL:"Bulgária;da Bulgária;Principado da Bulgária;M;0;#7aa86a;esl;Alexandre de Battenberg;lion;#ffffff,#1f7a4a,#d3232e;h3;4;15;",
ALB:"Albânia;da Albânia;Estado da Albânia;R;0;#a04a4a;gre;Ismail Qemali;eagle-emblem;#c8242b,#1a1a1a,#d9a441;liso;4;10;",
LEB:"Líbano;do Líbano;Emirado do Monte Líbano;M;0;#6ab08a;ara;Bashir Shihab II;pine-tree;#c8242b,#ffffff,#1f7a4a;h3;4;15;",
SYR:"Síria;da Síria;Estado da Síria;R;0;#b0906a;ara;;hawk-emblem;#1f7a4a,#ffffff,#1a1a1a;h3;4;10;",
ARM:"Armênia;da Armênia;República da Armênia;R;0;#d09a6a;esl;;mountaintop;#c8242b,#1d3f94,#f2a12e;h3;4;20;",
GEO:"Geórgia;da Geórgia;República da Geórgia;R;0;#c0b0b0;esl;;jerusalem-cross;#ffffff,#c8242b,#1a1a1a;cruz;4;20;",
UKR:"Ucrânia;da Ucrânia;Hetmanato da Ucrânia;R;0;#d9c95a;esl;;trident-shield;#2f7fc4,#f2c12e,#ffffff;h2;5;20;",
BLT:"Países Bálticos;dos Países Bálticos;Federação Báltica;R;2;#8ab0a8;esl;;castle;#8a1f3a,#ffffff,#1d4f9e;h3;6;60;",
IND:"Índia;da Índia;República da Índia;R;2;#e0a060;ind;;wheel?sol-raiado;#e8872b,#ffffff,#1f8a4a;h3;5;12;",
INO:"Indonésia;da Indonésia;República da Indonésia;R;1;#c07060;mal;;eagle-emblem;#c8242b,#ffffff,#d9a441;h2;4;12;",
FIL:"Filipinas;das Filipinas;República das Filipinas;R;0;#6a9ac9;mal;;sun;#1d3f94,#c8242b,#ffffff;tri;4;15;",
SAF:"África do Sul;da África do Sul;União da África do Sul;R;2;#c9a05a;ale;;big-diamond-ring;#1f7a4a,#f2c12e,#1d3f94;pal;6;25;",
AUS:"Austrália;da Austrália;Comunidade da Austrália;M;2;#c9906a;ing;;kangaroo;#1d2f6f,#ffffff,#c8242b;cantao;7;70;",
ANG:"Angola;de Angola;República de Angola;S;0;#b0605a;lus;;gears;#c8242b,#1a1a1a,#f2c12e;h2;4;8;",
ITA:"Itália;da Itália;Reino da Itália;M;4;#5f9a6a;ita;Vítor Emanuel II;estrela5;#1f7a4a,#ffffff,#c8242b;v3;6;30;",
DEU:"Alemanha;da Alemanha;Império Alemão;M;3;#7a7a80;ale;Guilherme I;eagle-emblem;#1a1a1a,#ffffff,#c8242b;h3;8;85;",
PBO:"Confederação Peru-Boliviana;da Confederação Peru-Boliviana;Confederação Peru-Boliviana;R;2;#d0806a;esp;Andrés de Santa Cruz;condor-emblem;#c8242b,#f2c12e,#1f7a3a;liso;3;12;",
TUR:"Turquia;da Turquia;República da Turquia;R;1;#b85a55;tur;Mustafa Kemal;moon;#c8242b,#ffffff,#1f7a4a;liso;5;15;",
MOZ:"Moçambique;de Moçambique;República de Moçambique;S;0;#6a9a7a;lus;;open-book;#1f7a4a,#1a1a1a,#f2c12e;h3;4;8;"
};
export function lePais(tag, f){
  const [nome,gen,titulo,ideo,vari,cor,cul,lider,simb,cores,des,tec,alf,marcas=''] = f;
  const m = marcas.split(',');
  return {t:tag,nome,gen,titulo,ideo,vari:+vari,cor,cul,lider,simb:simb.split('?').pop(),cores:cores.split(','),des,tec:+tec,alf:+alf,
    esc:m.includes('E'),serv:m.includes('S'),iso:m.includes('I'),desc:m.includes('D'),fora:m.includes('X'),sup:(m.find(x=>x.startsWith('V='))||'').slice(2)};
}
export const PAISES = {};
for (const l of LINHAS_PAISES.trim().split('\n')) { const f=l.split(';'); PAISES[f[0]] = lePais(f[0], f.slice(1)); }
for (const t in REBELDES) { PAISES[t] = lePais(t, REBELDES[t].split(';')); PAISES[t].fora = true; }

// nomes para governantes, ministros e generais gerados durante a partida
export const NOMES = {
lus:['João Pedro Antônio José Manuel Francisco Luís Miguel Bernardo Diogo Joaquim Honório','Silva Souza Andrada Feijó Carneiro Vasconcelos Pereira Araújo Lima Nabuco Queirós Paranhos'],
esp:['Juan José Manuel Antonio Diego Rafael Mariano Santiago Ramón Agustín Tomás Vicente','García Rivas Morales Herrera Castillo Rojas Paredes Santa-María Vargas Quiroga Montes Urrutia'],
ing:['William John Henry George Robert James Edward Charles Thomas Arthur Samuel Andrew','Ashford Bennett Clayton Harrington Lowell Marsh Pemberton Russell Stanton Whitmore Fairfax Grant'],
fra:['Louis Jean Charles Henri Philippe Auguste Émile Jules Victor Armand Étienne Hugues','Beaumont Duval Laffitte Marchand Moreau Perrin Rochefort Delacourt Lefèvre Garnier Broussard Aubry'],
ale:['Friedrich Wilhelm Karl Otto Heinrich Ludwig Ernst August Johann Leopold Gustav Albrecht','von-Arnim Brandt von-Hardenberg Keller Lindner von-Moltke Reinhardt Schaffer Vogel Weber van-Dijk Ziegler'],
ita:['Carlo Giuseppe Vittorio Camillo Luigi Marco Pietro Alfonso Massimo Enrico Giacomo Silvio','Bassi Ferrante Gallo Lanza Manin Ricasoli Rossi Savio Tedesco Visconti Bianchi Moro'],
esl:['Alexei Ivan Mikhail Pavel Sergei Dmitri Stanisław Józef Milan Nikola Piotr Andrei','Volkov Orlov Sokolov Vorontsov Kowalski Petrović Novák Zieliński Belinsky Horák Marković Speranski'],
nor:['Karl Erik Lars Nils Axel Gustaf Anders Olof Henrik Magnus Johan Sven','Lindqvist Bjelke Hansen Lund Stenberg Nygaard Falk Holm Dahl Ekström Krag Rosen'],
rom:['Alexandru Ion Mihail Constantin Gheorghe Nicolae Barbu Dimitrie Radu Ștefan','Bălcescu Golescu Cantacuzino Rosetti Văcărescu Filipescu Kogălniceanu Sutzu'],
gre:['Ioannis Georgios Theodoros Andreas Dimitrios Konstantinos Petros Nikolaos','Mavros Kolettis Zaimis Miaoulis Kanaris Notaras Trikoupis Deligiannis'],
hun:['Lajos István Ferenc Sándor Miklós Gyula Bertalan Lázár','Batthyány Deák Széchenyi Andrássy Klapka Görgey Szemere Eötvös'],
tur:['Ahmed Mehmed Mustafa Ibrahim Osman Reshid Suleiman Hafiz Yusuf Ali','Paxá Beg Efendi Agha Koca Köprülü Izzet Hilmi'],
ara:['Abdullah Khalid Hassan Omar Faisal Hamad Rashid Saud Tariq Yusuf','ibn-Ahmad ibn-Saud al-Rashid al-Hashimi ibn-Said al-Qasimi al-Nasir ibn-Omar'],
per:['Abbas Hossein Naser Mirza Reza Karim Bahram Aga Jafar Farhad','Khan Farahani Qajar Mirza Shirazi Tabrizi Afshar Zand'],
ind:['Arjun Hari Ranjit Vikram Madhav Raghunath Dilip Govind Amar Bhawani','Singh Rao Sharma Holkar Bhonsle Rathore Das Chand'],
tib:['Tsering Tenzin Ngawang Sonam Dorje Jigme Pema Lobsang','Namgyal Wangchuk Rinpoche Dorji Gyatso Palden'],
bir:['Maha Thado Min Kyaw Bandu Nanda Thiha Zeya','Bandula Kyaw Thura Yaza Mingyi Sithu'],
tai:['Chao Phraya Luang Somdet Phra Kham Boun Narin','Bodin Chakri Phichai Ratana Surin Anuwong'],
vie:['Nguyễn Trần Lê Phan Đặng Hoàng Võ Phạm','Văn-Duyệt Công-Trứ Thanh-Giản Tri-Phương Minh-Giảng Quốc-Toản'],
mal:['Raja Tengku Abdul Ibrahim Mahmud Ismail Daeng Rakoto','Shah Jalil Rahman Alam Bugis Andriana Muda Hakim'],
chi:['Li Zeng Lin Zuo Zhang Wang Chen Qi Mu Guan','Hongzhang Guofan Zexu Zongtang Zhidong Shan Yuying Wenxiang'],
cor:['Kim Yi Pak Cho Min Hong Jeong Choe','Jo-sun Ha-eung Gyu-su Man-yeong Yeong-ik Gi-hun Seong-won'],
jap:['Mizuno Abe Ii Matsudaira Hotta Shimazu Ōkubo Saigō Itō Katsu','Tadakuni Masahiro Naosuke Shungaku Masayoshi Nariakira Toshimichi Takamori'],
mon:['Kenesary Ablai Bökei Syrym Isatay Makhambet Nauryzbai Taymas','Khan Batyr Sultan Bi Tölengit Tore'],
nat:['Lobo Águia Trovão Rio Nuvem Falcão Urso Cavalo','Ligeiro Alto Sereno Vermelho do-Norte da-Manhã de-Pedra Errante'],
pol:['Kamaka Tama Hone Te-Rangi Mahina Kawika Tane Malosi','Kalani Paki Tupua Keliʻi Ariki Toa Moana Nui'],
afr:['Kofi Kwame Adebayo Osei Mamadou Sundiata Ousmane Oluwole Babatunde Kwasi','Boateng Mensah Traoré Keita Adeyemi Coulibaly Nkansah Diarra'],
sah:['Usman Abubakar Ibrahim Musa Aliyu Modibbo Hamid Bukar Idris Umar','dan-Fodio Bello Tall Kanemi Adama Lawal Barry Diallo'],
ban:['Kabongo Mutombo Ilunga Mwata Nzinga Kasongo Mukasa Ntare Lukeni Kalala','Mulopwe Yamvo Kalonji Kyabaggu Mwanga Nkuwu Lunda Chisenga'],
zul:['Mpande Ndlela Sekonyela Mhlakaza Maqoma Ngqika Dambuza Cetshwayo Letsie Sobhuza','kaSenzangakhona kaMashobane Nzobo Sithole Dlamini Khumalo Mokoena'],
eti:['Tewodros Wube Ali Gebre Yohannes Kassa Tekle Haile','Giorgis Mariam Selassie Hailu Wolde Dawit Gugsa']
};
