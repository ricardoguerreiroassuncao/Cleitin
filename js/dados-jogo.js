// Regras fixas do jogo: bens, fábricas, leis, tecnologias, grandes obras, traços e rotas de mar.

export const IDEOS = {
M:{n:'Monarquia',cor:'#c9a13b',ic:'crown',d:'Coroa, tradição e nobreza.'},
R:{n:'República Liberal',cor:'#3f7fc4',ic:'scales',d:'Voto, comércio e direitos civis.'},
S:{n:'Socialismo',cor:'#c0392f',ic:'big-gear',d:'Trabalho, igualdade e economia comum.'},
A:{n:'Autoritarismo',cor:'#5b6169',ic:'crossed-swords',d:'Ordem, exército e poder central.'},
T:{n:'Tradicionalismo',cor:'#7d5aa6',ic:'open-book',d:'Fé, costume e autoridade religiosa.'},
C:{n:'Tecnocracia',cor:'#17808f',ic:'compass',d:'Mercadores, engenheiros e método.'}};
export const IDS_IDEO = Object.keys(IDEOS);
export const VARS = ['Reformista','Centralizada','Federal','Imperial','Moderna'];
// título oficial por ideologia e versão; $ vira "do Brasil", "da França"...
export const TITULOS = {
M:['Reino $','Reino Unificado $','Reinos Unidos $','Império $','Monarquia Constitucional $'],
R:['República $','República Unitária $','Repúblicas Unidas $','Grande República $','Nova República $'],
S:['República Popular $','Estado dos Trabalhadores $','União dos Conselhos $','União Continental $','República Social $'],
A:['Estado Nacional $','Governo Central $','Juntas Unidas $','Grande Estado $','Nova Ordem Civil $'],
T:['Estado Sagrado $','Santo Governo $','Confederação dos Fiéis $','Sagrado Império $','Estado da Tradição $'],
C:['Diretório Técnico $','Conselho Geral $','Liga Mercantil $','Companhia Mundial $','Federação Técnica $']};
export const CARGO = {M:'Monarca',R:'Presidente',S:'Primeiro-Secretário',A:'Chefe de Estado',T:'Guia Supremo',C:'Diretor-Geral'};

// ---------- economia ----------
export const BENS = { // preço base, ícone, consumo por milhão de pessoas, tipo
grao:{n:'Grãos',p:2,ic:'wheat',c:58,k:'com'},gado:{n:'Gado',p:3,ic:'bull',c:14,k:'com'},madeira:{n:'Madeira',p:2.2,ic:'pine-tree',c:12,k:'mat'},
algodao:{n:'Algodão',p:3.2,ic:'cotton-flower',c:2,k:'mat'},cafe:{n:'Café',p:4.4,ic:'coffee-beans',c:1.4,k:'lux'},acucar:{n:'Açúcar',p:3.6,ic:'sugar-cane',c:2.2,k:'lux'},
cha:{n:'Chá',p:4,ic:'curled-leaf',c:1.2,k:'lux'},especiarias:{n:'Especiarias',p:4.6,ic:'flower-star',c:1.4,k:'lux'},peles:{n:'Peles',p:4,ic:'beaver',c:.5,k:'lux'},
ferro:{n:'Ferro',p:3,ic:'war-pick',c:1,k:'mat'},carvao:{n:'Carvão',p:2.4,ic:'miner',c:1.6,k:'mat'},ouro:{n:'Ouro e prata',p:11,ic:'gold-mine',c:.35,k:'lux'},
salitre:{n:'Salitre',p:3.8,ic:'volcano',c:.2,k:'mat'},borracha:{n:'Borracha',p:5,ic:'fruit-tree',c:.1,k:'mat'},petroleo:{n:'Petróleo',p:4.5,ic:'oil-pump',c:.1,k:'mat'},
tecidos:{n:'Tecidos',p:6,ic:'windmill',c:5,k:'man'},aco:{n:'Aço',p:7,ic:'anvil-impact',c:.4,k:'man'},maquinas:{n:'Máquinas',p:12,ic:'gears',c:.3,k:'man'},
armas:{n:'Armas',p:10,ic:'cannon',c:.05,k:'man'},eletronicos:{n:'Eletrônicos',p:16,ic:'processor',c:.02,k:'man'}};
export const IDS_BEM = Object.keys(BENS);
export const FAB = {
tecelagem:{n:'Tecelagem',ic:'windmill',e:{algodao:5},s:{tecidos:9},custo:110,mat:{madeira:20},req:null},
siderurgica:{n:'Siderúrgica',ic:'anvil-impact',e:{ferro:5,carvao:4},s:{aco:6},custo:170,mat:{madeira:15,ferro:15},req:'alto_forno'},
maquinas:{n:'Fábrica de máquinas',ic:'gears',e:{aco:4,carvao:2},s:{maquinas:4.4},custo:230,mat:{aco:15},req:'ferramentas'},
arsenal:{n:'Arsenal',ic:'cannon',e:{ferro:3,salitre:1.5},s:{armas:3},custo:190,mat:{ferro:20},req:null},
eletronica:{n:'Fábrica de eletrônicos',ic:'processor',e:{maquinas:1.4,petroleo:2},s:{eletronicos:4},custo:420,mat:{maquinas:10,aco:10},req:'computador'}};
export const OBRA = { // construções de província
campo:{n:'Lavouras e minas',ic:'wheat',custo:60,max:8,mat:{madeira:10},d:'Mais produção do solo.'},
ferrovia:{n:'Ferrovia',ic:'steam-locomotive',custo:130,max:5,mat:{madeira:20,ferro:20},req:'ferrovia',d:'Produção, tropas rápidas e suprimento.'},
porto:{n:'Porto',ic:'anchor',custo:90,max:5,mat:{madeira:25},d:'Comércio e suprimento pelo mar.',costa:1},
forte:{n:'Fortaleza',ic:'castle',custo:80,max:5,mat:{madeira:10},d:'Defesa e tempo de cerco.'}};

export const CLASSES = {
agr:{n:'Agricultores',ic:'wheat'},ope:{n:'Operários',ic:'gears'},com:{n:'Comerciantes',ic:'scales'},nob:{n:'Nobres e proprietários',ic:'crown'},esc:{n:'Escravizados',ic:'key'}};

// ---------- leis ----------
// f: efeitos; g: quanto cada classe gosta (-2 a 2); i: ideologias que apoiam; req: tecnologia
export const LEIS = {
estado:{n:'Organização do Estado',ic:'castle',d:'Define a versão da bandeira e o nome oficial.',o:[
 {n:'Reformista',f:{est:3},g:{agr:1,com:1},i:'MRS'},{n:'Centralizada',f:{adm:12,inq:6},g:{nob:1,agr:-1},i:'MACT'},{n:'Federal',f:{inq:-12,adm:-8},g:{agr:1,com:1,nob:-1},i:'RSC'},
 {n:'Imperial',f:{exe:6,pre:.2,rel:-6},g:{nob:1,ope:-1},i:'MAT'},{n:'Moderna',f:{adm:8,ind:6,lib:4},g:{com:1,ope:1,nob:-1},i:'RCS',req:'censo'}]},
voto:{n:'Voto',ic:'conversation',d:'Quem escolhe o parlamento.',o:[
 {n:'Ninguém vota',f:{pp:.4,lib:-10},g:{nob:1,com:-1,ope:-2},i:'MAT'},{n:'Só quem tem renda',f:{lib:4,pp:.1},g:{com:2,nob:1,ope:-1},i:'MRC'},{n:'Todos os homens',f:{lib:14,est:3},g:{agr:1,ope:1,nob:-1},i:'RS'},{n:'Voto universal',f:{lib:22,est:6},g:{agr:1,ope:2,nob:-2},i:'RSC',req:'partidos'}]},
trabalho:{n:'Trabalho',ic:'flat-hammer',d:'Da escravidão aos direitos trabalhistas.',o:[
 {n:'Escravidão ou servidão',f:{agri:8,lib:-14,ind:-10,inq:5},g:{nob:2,esc:-2,ope:-1,agr:-1},i:'MAT'},{n:'Fim do tráfico',f:{agri:4,lib:-7,ind:-5,rel:4},g:{nob:-1,com:0,esc:-1},i:'MRC'},{n:'Trabalho livre',f:{lib:6,ind:6,rel:4},g:{nob:-1,com:1,agr:1,ope:1},i:'RSMC'},
 {n:'Sindicatos legais',f:{lib:10,vida:5},g:{ope:2,com:-1,nob:-1},i:'RS',req:'partidos'},{n:'Direitos trabalhistas',f:{lib:12,vida:10,ind:-3,est:4},g:{ope:2,agr:1,com:-1},i:'SR',req:'previdencia'}]},
imprensa:{n:'Imprensa',ic:'open-book',d:'O que os jornais podem publicar.',o:[
 {n:'Censura',f:{lib:-10,est:3,pesq:-8},g:{nob:1,com:-1,ope:-1},i:'MATS'},{n:'Vigiada',f:{lib:0},g:{},i:'MC'},{n:'Livre',f:{lib:12,pesq:8,est:-2},g:{com:1,ope:1,nob:-1},i:'RC'}]},
educacao:{n:'Educação',ic:'book-cover',d:'Quem aprende a ler.',o:[
 {n:'Só para a elite',f:{edu:0},g:{nob:1},i:'MA'},{n:'Escolas religiosas',f:{edu:18,custo:2},g:{agr:1},i:'TM'},{n:'Escolas públicas',f:{edu:45,custo:5,lib:3},g:{agr:1,ope:1,com:1,nob:-1},i:'RCS'},{n:'Ensino obrigatório e gratuito',f:{edu:80,custo:10,lib:5},g:{ope:2,agr:1,com:1},i:'RSC',req:'normal'}]},
economia:{n:'Economia',ic:'scales',d:'Como o Estado trata o mercado.',o:[
 {n:'Agrária tradicional',f:{agri:6,ind:-8},g:{nob:2,agr:1,com:-1},i:'MT'},{n:'Protecionismo',f:{ind:8,com:-12},g:{com:1,ope:1},i:'MARC'},{n:'Livre-comércio',f:{com:20,ind:2},g:{com:2,ope:-1,nob:0},i:'RC'},{n:'Economia planejada',f:{ind:14,com:-15,agri:-4,vida:3},g:{ope:2,com:-2,nob:-2},i:'SA',req:'partidos'}]},
exercito:{n:'Exército',ic:'crossed-swords',d:'Como se formam as tropas.',o:[
 {n:'Milícias',f:{rec:.4,qual:-10},g:{agr:1},i:'RT'},{n:'Voluntários',f:{rec:.8,qual:8},g:{},i:'RCM'},{n:'Recrutamento',f:{rec:1.5},g:{agr:-1},i:'MAT'},{n:'Serviço obrigatório',f:{rec:3,qual:-4,vida:-3},g:{agr:-1,ope:-1,nob:1},i:'ASC',req:'estado_maior'}]},
religiao:{n:'Religião',ic:'cruz-latina',d:'A relação entre fé e governo.',o:[
 {n:'Religião de Estado',f:{est:4,lib:-6,pesq:-5},g:{nob:1,agr:1,com:-1},i:'TMA'},{n:'Tolerância',f:{lib:3},g:{com:1},i:'MRC'},{n:'Estado laico',f:{lib:7,pesq:8,est:-2},g:{ope:1,com:1,nob:-1},i:'RSC'}]},
assistencia:{n:'Assistência',ic:'heart-tower',d:'Amparo aos pobres, doentes e idosos.',o:[
 {n:'Nenhuma',f:{},g:{ope:-1},i:'MCA'},{n:'Caridade e santas casas',f:{vida:3,custo:2},g:{agr:1},i:'TM'},{n:'Previdência',f:{vida:9,custo:6,est:3},g:{ope:2,agr:1,com:-1},i:'SRA',req:'previdencia'},{n:'Bem-estar social',f:{vida:16,custo:12,est:6},g:{ope:2,agr:2,com:-1,nob:-1},i:'SR',req:'previdencia'}]},
fronteira:{n:'Portos e fronteiras',ic:'anchor',d:'Abertura ao comércio estrangeiro.',o:[
 {n:'Isolamento',f:{com:-85,est:6,pesq:-22},g:{nob:1,com:-2},i:'T'},{n:'Portos restritos',f:{com:-45,pesq:-8,est:2},g:{com:-1},i:'MTA'},{n:'Portos abertos',f:{com:0},g:{com:1},i:'RMCS'}]}};
export const IDS_LEI = Object.keys(LEIS);

// ---------- tecnologia ----------
export const RAMOS = {ind:{n:'Indústria',ic:'factory'},tra:{n:'Transporte',ic:'steam-locomotive'},exe:{n:'Guerra',ic:'crossed-swords'},soc:{n:'Sociedade',ic:'conversation'},cie:{n:'Ciência',ic:'atom'}};
const T=`
vapor;ind;Máquina a vapor;1826;ind:8,mina:5;Bombas e teares sem força animal.
tear;ind;Tear mecânico;1831;ind:10;Tecidos mais baratos.
alto_forno;ind;Alto-forno a coque;1836;ind:6,mina:8;Libera siderúrgicas.
ferramentas;ind;Máquinas-ferramenta;1843;ind:10;Libera fábricas de máquinas.
adubo;ind;Adubos e rotação de culturas;1850;agri:15;Colheitas maiores.
bessemer;ind;Aço Bessemer;1857;ind:12,mina:6;Aço em grande escala.
refino;ind;Refino de petróleo;1862;ind:4,mina:6;Libera a extração de petróleo.
dinamite;ind;Dinamite e perfuração;1868;mina:20;Minas fundas e túneis.
motor_eletrico;ind;Motor elétrico;1884;ind:16;Fábricas longe dos rios.
combustao;ind;Motor a combustão;1893;ind:10,agri:6;Tratores e caminhões.
fertilizante;ind;Fertilizante sintético;1911;agri:22,pop:.1;Comida para cidades enormes.
linha;ind;Linha de montagem;1914;ind:20;Produção em massa.
plastico;ind;Plásticos;1937;ind:14;Novos materiais.
revolucao_verde;ind;Revolução Verde;1961;agri:30,pop:.1;Sementes de alto rendimento.
automacao;ind;Automação;1966;ind:22;Máquinas que controlam máquinas.
robotica;ind;Robótica;1984;ind:25;Fábricas quase sem pausa.
renovavel;ind;Energia renovável;2004;ind:16,vida:4;Vento e sol na rede.
macadame;tra;Estradas de macadame;1825;infra:6;Estradas que não viram lama.
ferrovia;tra;Ferrovia;1829;infra:6;Libera ferrovias.
navio_vapor;tra;Navio a vapor;1838;com:10,mar:10;Viagens com hora marcada.
casco_ferro;tra;Casco de ferro;1857;mar:20,com:6;Marinhas blindadas.
trilho_aco;tra;Trilhos de aço;1866;infra:12,com:6;Trens mais pesados.
canal;tra;Grandes canais;1861;com:6;Libera Suez e Panamá.
encouracado;tra;Encouraçados;1890;mar:25;Domínio dos oceanos.
asfalto;tra;Estradas de asfalto;1908;infra:14;Caminhões por toda parte.
aviao;tra;Avião;1909;infra:5,exe:4;O céu vira caminho.
porta_avioes;tra;Porta-aviões;1927;mar:28;Força aérea no mar.
jato;tra;Motor a jato;1945;com:10,exe:6;Continentes a horas de distância.
conteiner;tra;Contêiner;1957;com:22;Portos mecanizados.
trem_rapido;tra;Trem de alta velocidade;1965;infra:14;Cidades mais próximas.
rede_logistica;tra;Logística por satélite;1992;com:15,infra:12;Cada carga localizada.
linha_baioneta;exe;Infantaria de linha;1820;exe:4;Fileiras, fogo e baioneta.
percussao;exe;Fuzil de percussão;1839;exe:8;Dispara até na chuva.
fuzil_raiado;exe;Fuzil raiado;1850;exe:12;Alcance e precisão.
canhao_raiado;exe;Canhão raiado;1859;exe:10,cerco:15;Fortalezas ficam frágeis.
estado_maior;exe;Estado-maior;1864;exe:6,org:10;Libera o serviço obrigatório.
retrocarga;exe;Fuzil de retrocarga;1871;exe:14;Soldados atiram deitados.
metralhadora;exe;Metralhadora;1886;exe:6,def:20;Defender fica mais fácil.
trincheira;exe;Trincheiras e arame;1906;def:20;Frentes que não se movem.
blindado;exe;Blindados;1917;exe:18,cerco:15;Rompem trincheiras.
aviacao;exe;Aviação de combate;1918;exe:14;Reconhecimento e bombardeio.
armas_comb;exe;Armas combinadas;1938;exe:18,org:10;Tanques, rádio e aviões juntos.
radar;exe;Radar;1940;def:14,mar:14;Ver antes de ser visto.
missil;exe;Mísseis guiados;1956;exe:18,def:10;Precisão a longa distância.
dissuasao;exe;Dissuasão estratégica;1952;def:35,pre:.5;Ninguém quer atacar primeiro.
forca_prof;exe;Forças profissionais;1979;exe:16,org:10;Menos soldados, mais preparo.
drones;exe;Drones;2003;exe:16;Olhos e asas sem piloto.
adm;soc;Administração pública;1822;adm:6;Registros e impostos em ordem.
censo;soc;Censo e estatística;1836;adm:10;Libera o Estado moderno.
saude;soc;Saúde pública;1849;pop:.12,vida:4;Água limpa e esgoto.
cruz;soc;Enfermagem e hospitais;1860;pop:.05,org:4;Menos mortes na paz e na guerra.
partidos;soc;Partidos e sindicatos;1863;lib:3;Libera sindicatos e voto universal.
normal;soc;Escolas normais;1870;edu:15;Libera o ensino obrigatório.
previdencia;soc;Seguro social;1886;vida:4,est:3;Libera a previdência.
propaganda;soc;Comunicação de massa;1919;est:5,pp:.4;O governo entra na sala.
orcamento;soc;Orçamento moderno;1934;adm:16;O Estado planeja anos à frente.
direitos;soc;Direitos civis;1956;lib:6,est:4;Igualdade perante a lei.
ambiente;soc;Política ambiental;1973;vida:7;Ar e rios protegidos.
gov_digital;soc;Governo digital;1998;adm:18,pp:.4;Menos fila, mais controle.
sociedade;cie;Sociedades científicas;1820;pesq:5;Sábios trocam cartas.
telegrafo;cie;Telégrafo;1840;adm:5,org:6;Notícias em minutos.
fotografia;cie;Fotografia;1846;pesq:5;A imagem vira prova.
evolucao;cie;Biologia moderna;1862;pesq:8,agri:4;A vida explicada.
vacina;cie;Vacinas;1879;pop:.15;Epidemias recuam.
eletricidade;cie;Eletricidade;1880;pesq:8,ind:6,vida:4;Cidades acesas.
radio;cie;Rádio;1899;adm:5,org:8;Voz sem fio.
fisica;cie;Física atômica;1913;pesq:12;O mundo muito pequeno.
antibiotico;cie;Antibióticos;1932;pop:.2,vida:5;Infecções têm cura.
foguete;cie;Foguetes;1943;exe:4,pesq:5;O caminho do espaço.
computador;cie;Computador;1947;pesq:14;Libera fábricas de eletrônicos.
satelite;cie;Satélites;1957;pesq:8,org:8;Libera o primeiro satélite.
tripulado;cie;Voo tripulado;1961;pesq:8;Libera a viagem à Lua.
estacao;cie;Módulos orbitais;1971;pesq:10;Libera a estação espacial.
internet;cie;Internet;1989;pesq:20,com:10;O mundo conectado.
ia;cie;Inteligência artificial;2015;pesq:25,ind:15;Máquinas que aprendem.`;
export const TEC = {};
for(const l of T.trim().split('\n')){const[id,r,n,a,f,d]=l.split(';');TEC[id]={id,r,n,a:+a,d,f:Object.fromEntries(f.split(',').map(x=>{const[k,v]=x.split(':');return[k,+v]}))}}
export const IDS_TEC = Object.keys(TEC).sort((a,b)=>TEC[a].a-TEC[b].a);
export const NOME_EF = {agri:'Produção agrícola',ind:'Produção industrial',mina:'Mineração',infra:'Infraestrutura',com:'Comércio',mar:'Marinha',exe:'Força do exército',def:'Defesa',cerco:'Cerco',org:'Organização',adm:'Arrecadação',est:'Estabilidade',lib:'Liberdade',edu:'Ensino',pesq:'Pesquisa',pop:'Crescimento da população',vida:'Qualidade de vida',pp:'Influência por mês',pre:'Prestígio por mês',inq:'Agitação',rec:'Tropas',qual:'Preparo das tropas',rel:'Relações',custo:'Custo'};

// ---------- grandes obras ----------
export const GRANDES = {
suez:{n:'Canal de Suez',ic:'cargo-ship',prov:['Sinai'],lat:30.6,lon:32.3,req:'canal',custo:3200,meses:110,f:{com:10,pre:.4},d:'Liga o Mediterrâneo ao Mar Vermelho. Encurta as rotas para a Ásia.',mar:['med4','red1']},
panama:{n:'Canal do Panamá',ic:'cargo-ship',prov:['Panamá'],lat:9.1,lon:-79.7,req:'dinamite',custo:5200,meses:120,f:{com:10,pre:.4},d:'Liga o Atlântico ao Pacífico.',mar:['car2','pac1']},
telegrafo:{n:'Cabo telegráfico submarino',ic:'radio-tower',cap:1,req:'telegrafo',custo:900,meses:36,f:{adm:6,com:4,pre:.2},d:'Mensagens atravessam o oceano.'},
exposicao:{n:'Exposição Universal',ic:'globe',cap:1,req:'ferramentas',custo:1100,meses:24,f:{pesq:8,pre:.5},d:'O mundo vem ver suas máquinas.'},
transcontinental:{n:'Ferrovia transcontinental',ic:'steam-locomotive',cap:1,req:'trilho_aco',minp:18,custo:3600,meses:96,f:{infra:15,com:8,pre:.3},d:'Trilhos de um oceano a outro. Exige 18 províncias.'},
universidade:{n:'Cidade universitária',ic:'greek-temple',cap:1,req:'fotografia',custo:1300,meses:48,f:{pesq:14,edu:6},d:'Laboratórios, biblioteca e hospital-escola.'},
hidreletrica:{n:'Grande hidrelétrica',ic:'light-bulb',cap:1,req:'motor_eletrico',custo:2600,meses:72,f:{ind:12,vida:3},d:'Um rio inteiro virado em energia.'},
capital:{n:'Capital planejada',ic:'white-tower',cap:1,req:'orcamento',custo:4200,meses:60,f:{adm:10,est:5,pre:.4},d:'Uma cidade nova, desenhada do zero.'},
satelite:{n:'Primeiro satélite',ic:'satellite',cap:1,req:'satelite',custo:4500,meses:36,f:{pesq:10,pre:1},d:'Um ponto brilhante que apita sobre o mundo.',esp:1},
lua:{n:'Missão à Lua',ic:'rocket',cap:1,req:'tripulado',pre:'satelite',custo:9000,meses:84,f:{pesq:12,pre:2,est:6},d:'Deixar uma pegada na Lua.',esp:1},
estacao:{n:'Estação espacial',ic:'orbitas',cap:1,req:'estacao',pre:'satelite',custo:11000,meses:96,f:{pesq:18,pre:1.5},d:'Um laboratório que nunca pousa.',esp:1}};

// ---------- personagens ----------
export const TRACOS = {
reformista:{n:'Reformista',d:'Reformas 25% mais rápidas.',f:{ref:25,lib:3}},conservador:{n:'Conservador',d:'Mais estabilidade, reformas lentas.',f:{est:6,ref:-20}},
estrategista:{n:'Estrategista',d:'Exércitos mais fortes.',f:{exe:10}},diplomata:{n:'Diplomata',d:'Relações melhoram mais.',f:{dip:30}},
carismatico:{n:'Carismático',d:'O povo gosta.',f:{est:4,pp:.6}},avarento:{n:'Avarento',d:'Arrecada mais, agrada menos.',f:{adm:10,est:-3}},
esclarecido:{n:'Esclarecido',d:'Pesquisa mais.',f:{pesq:14}},impulsivo:{n:'Impulsivo',d:'Age sem pensar.',f:{pp:.8,est:-5}},
piedoso:{n:'Piedoso',d:'Agrada os tradicionais.',f:{est:3,pesq:-5}},industrioso:{n:'Industrioso',d:'Fábricas rendem mais.',f:{ind:8}},
austero:{n:'Austero',d:'Gasta pouco com a corte.',f:{adm:6}},ambicioso:{n:'Ambicioso',d:'Quer mais território.',f:{pre:.2,exe:4}},
corrupto:{n:'Corrupto',d:'Parte do dinheiro some.',f:{adm:-12}},mercador:{n:'Mercador',d:'Comércio rende mais.',f:{com:12}}};
export const TRACOS_GEN = {ofensivo:{n:'Ofensivo',a:.15,d:0},defensor:{n:'Defensor',a:0,d:.18},engenheiro:{n:'Engenheiro',a:.03,d:.03,cerco:1},cavalariano:{n:'Cavalariano',a:.1,d:.02,vel:1},logistico:{n:'Logístico',a:.03,d:.05,sup:1},cauteloso:{n:'Cauteloso',a:-.05,d:.12}};
export const PASTAS = {eco:{n:'Economia',ic:'scales',f:'adm'},gue:{n:'Guerra',ic:'crossed-swords',f:'exe'},ext:{n:'Exterior',ic:'shaking-hands',f:'dip'},cie:{n:'Instrução e Obras',ic:'book-cover',f:'pesq'}};

export const TERR = {p:{n:'Planície',ic:'wheat',d:0,m:1},h:{n:'Colina',ic:'mountains',d:.15,m:1.25},m:{n:'Montanha',ic:'mountaintop',d:.35,m:1.8},f:{n:'Floresta',ic:'pine-tree',d:.15,m:1.3},j:{n:'Selva',ic:'palm-tree',d:.25,m:1.8},d:{n:'Deserto',ic:'camel',d:.1,m:1.5},e:{n:'Estepe',ic:'horse-head',d:0,m:1.1},t:{n:'Tundra',ic:'bear-head',d:.15,m:1.7},a:{n:'Pântano',ic:'big-wave',d:.25,m:1.7}};

// ---------- mar ----------
const N=`atn1 48 -12|atn2 45 -30|atn3 42 -50|atn4 40 -66|atn5 31 -72|atn6 30 -45|atn7 25 -30|atn8 38 -14|can1 27 -18|noa1 50 -3|nor1 56 3|nor2 64 2|nor3 71 15|art1 73 38|bal0 57.5 9.5|bal1 55.5 16|bal2 59.5 22|nl1 58 -45|lab1 53 -50|hud1 60 -85|hud0 61 -65|stl 47 -61
med1 36 -2|med2 40 5|med3 37 12|med4 33.5 28|adr 42 16.5|ege 38 25|mne 43 33
car1 21 -65|car2 13 -76|car3 23 -84|gol 25 -92|car4 14 -64
afo1 14 -20|afo2 5 -12|afo3 2 4|afo4 -8 8|afo5 -22 10|cab -36 18
bra1 3 -44|bra2 -5 -33|bra3 -15 -36|bra4 -24 -42|bra5 -32 -49|pla -37 -54|pat -48 -63|hor -57 -66
ats1 -25 -15|ats2 -5 -20
pac0 -48 -77|pac8 -33 -74|pac7 -18 -73|pac6 -3 -82|pac1 7 -81|pac2 14 -95|pac3 22 -110|pac4 34 -122|pac5 48 -128|ala1 56 -145|ala2 54 -165|haw 20 -152|pcn 38 -165|pcs 0 -140|pol -18 -148|pmi 8 -178|fij -18 178
ino1 -28 36|ino2 -16 42|ino3 -3 44|ino4 10 53|ino5 -20 60|ino6 -5 70|red1 26 35|red2 13 43.5|ara1 18 62|orm 25.5 56|per 27.5 51|ind1 10 73|ind2 5 80|ben1 14 85|ben2 14 93|mal1 4 99|sin 1 104|ino7 -30 85
jav 5.5 108|java -5 111|ban -6 127|sch1 12 112|sch2 19 116|fil 9 121|fip 14 127|tim -11 125|aus1 -20 112|aus2 -35 115|aus3 -39 138|aus4 -36 152|aus5 -24 155|cor -12 146|nze -41 167|nzl -38 179
lch 29 124|ama 36 123|jap1 35 130|jap2 40 134|jap3 34 141|okh 53 148|kam 51 162`;
export const MAR = {};
for(const s of N.split(/[|\n]/)){const[i,la,lo]=s.split(' ');MAR[i]={lat:+la,lon:+lo,v:[]}}
export const LIGA=(a,b)=>{if(!MAR[a].v.includes(b)){MAR[a].v.push(b);MAR[b].v.push(a)}};
for(const s of `atn1 atn2 atn3 atn4 atn5 car1|atn1 noa1 nor1 nor2 nor3 art1|nor1 bal0 bal1 bal2|atn1 atn8 can1 afo1 afo2 afo3 afo4 afo5 cab|atn8 med1 med2 med3 med4 ege mne|med3 adr|med3 ege|atn2 atn6 car1|atn6 atn7 can1|atn7 car1|atn7 ats2|atn3 lab1 nl1|atn3 stl|atn4 stl|lab1 hud0 hud1|lab1 stl|nl1 nor2|nl1 atn2|atn1 nor2|atn8 atn6|atn5 car3 gol|car1 car2 car3|car1 car4 car2|car4 bra1|afo1 bra2|bra1 bra2 bra3 bra4 bra5 pla pat hor|afo1 ats2 bra2|ats2 ats1 cab|ats1 bra4|afo4 ats1|cab pla|hor pac0 pac8 pac7 pac6 pac1 pac2 pac3 pac4 pac5 ala1 ala2 kam okh|kam jap3|pac3 haw pac4|haw pcn jap3|haw pmi fip|haw pcs pol fij|pac7 pol|pac6 pcs|pmi fij nzl|pol nzl|pac0 pol|cab ino1 ino2 ino3 ino4 red2 red1|ino2 ino5 ino6 ind2|ino1 ino5 ino7 aus2|ino4 ara1 ind1 ind2 ben1 ben2 mal1 sin jav sch1 sch2 lch ama|ara1 orm per|ino4 orm|ino3 ino6 ind1|ind2 mal1|ino7 aus1|ino7 mal1|sin java ban|jav java|ban tim aus1 aus2 aus3 aus4 aus5 cor tim|ban fip|java aus1|sch1 fil fip|fil ban|sch2 fip lch|lch jap1 jap2|lch jap3|jap1 ama|jap2 okh|aus4 nze nzl|aus3 nze|nzl fij aus5|cor fij|fip jap3`.split('|')){const q=s.split(' ');for(let i=1;i<q.length;i++)LIGA(q[i-1],q[i])}

// ---------- países: ajustes de 1828 ----------
export const CAPITAL = {BRA:'Rio de Janeiro',BOL:'Chuquisaca',PER:'Lima',GCO:'Cundinamarca',GBR:'Londres',NLD:'Holanda',ESP:'Madri',FRA:'Paris',POR:'Lisboa',PRU:'Brandemburgo',AUT:'Viena',QNG:'Pequim',SWE:'Estocolmo',SUI:'Berna',OTT:'Constantinopla',EGY:'Cairo',USA:'Maryland',RUS:'São Petersburgo',PRS:'Teerã',SIK:'Lahore e Amritsar',EIC:'Bengala',VIE:'Hue',KOR:'Hanyang',PAP:'Roma',TUA:'Ahaggar',SOK:'Sokoto',KON:'Reino do Congo',KAZ:'Kazembe',BRN:'Brunei',SUL:'Sulu',OMA:'Mascate',CHY:'Cheyenne e Arapaho'};
export const LEI0 = { // leis de partida fora do padrão
BRA:{voto:1,imprensa:2,religiao:1,economia:2},USA:{voto:1,imprensa:2,religiao:2,economia:1,educacao:1,exercito:1},GBR:{voto:1,trabalho:1,imprensa:2,religiao:1,economia:1,exercito:1,assistencia:1},FRA:{voto:1,trabalho:1,economia:1,exercito:2,educacao:1},
NLD:{voto:1,trabalho:1,religiao:1,economia:2,educacao:2},PRU:{trabalho:2,educacao:2,exercito:2,economia:1},HAI:{trabalho:2},CHL:{trabalho:2,voto:1},MEX:{voto:1,trabalho:1},GCO:{voto:1,trabalho:1},PER:{voto:1,trabalho:1},BOL:{voto:1,trabalho:1},ARG:{voto:1,trabalho:1,economia:2},CAM:{voto:1,trabalho:2},
GRE:{trabalho:2,voto:1},SUI:{trabalho:2,voto:1,religiao:1},NOR:{voto:1,trabalho:2,educacao:1},SWE:{voto:1,trabalho:2,educacao:1},DNK:{trabalho:1,educacao:2},JAP:{educacao:1,exercito:0},QNG:{exercito:0},PAR:{trabalho:1,educacao:1},RUS:{exercito:2},AUT:{exercito:2,trabalho:1}};
export const RIVAIS = 'BRA ARG|FRA GBR|RUS OTT|GBR RUS|AUT PRU|USA GBR|PER GCO|GRE OTT|EGY OTT|SIK AFG|SIA VIE|SIA BUR|FRA PRU|AUT FRA|EIC BUR|ZUL NDB|SOK BOR|XHO GBR|MEX USA|CHL PER|SAR AUT|BUK KOK|KHI BUK|PRS RUS|PRS OTT|MAR ALG|OYO SOK|ASA GBR|TIG ETH|BUG BUN|HAI ESP|MEX ESP|COM MEX|NEJ EGY'.split('|').map(s=>s.split(' '));
export const AMIGOS = 'GBR POR|GBR BRA|RUS PRU|PRU AUT|RUS AUT|GBR NLD|FRA ESP|FRA EGY|RUS GRE|GBR GRE|FRA GRE|RUS SER|AUT TUS|AUT MOD|AUT PMA|AUT TSI|BOL PER|QNG KOR|BRA AUT|SWE RUS|GCO USA|NLD PRU|GBR HAN'.split('|').map(s=>s.split(' '));
export const POTENCIAS = ['GBR','FRA','RUS','AUT','PRU'];
export const DESTAQUES = ['BRA','USA','GBR','FRA','RUS','OTT','GCO','PRU','JAP','QNG','ETH','ZUL','HAI','MAO'];
