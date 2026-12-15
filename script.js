(() => {
  const languageSelector = document.querySelector('.language-selector');
  const languageToggle = languageSelector?.querySelector('.language-toggle');
  const languageMenu = languageSelector?.querySelector('.language-menu');
  const languageOptions = languageMenu ? [...languageMenu.querySelectorAll('button')] : [];
  const setLanguageOpen = (open) => {
    languageToggle.setAttribute('aria-expanded', String(open));
    languageMenu.hidden = !open;
  };
  const renderLanguage = (option) => {
    const language = option.dataset.language;
    languageOptions.forEach((item) => item.setAttribute('aria-pressed', String(item === option)));
    const flag = languageToggle.querySelector('img');
    if (flag) flag.src = option.querySelector('img').getAttribute('src');
    languageToggle.querySelector('.language-code').textContent = language.toUpperCase();
    languageToggle.setAttribute('aria-label', `Seleccionar idioma: ${option.textContent.trim()}`);
  };
  // Static UI strings only. Keep the Spanish originals for instant restoration.
  const locales = ['en','ca','gl','eu','pt','it','de','fr'];
  const labels = {
    "Montar":["Assemble","Munta","Montar","Muntatu","Montar","Assembla","Montieren","Assembler"],
    "Desmontar":["Separate","Desmunta","Desmontar","Desmuntatu","Desmontar","Separa","Zerlegen","Séparer"],
    "Imprimir ticket":["Print ticket","Imprimeix el tiquet","Imprimir tícket","Inprimatu tiketa","Imprimir talão","Stampa scontrino","Beleg drucken","Imprimer le ticket"],
    "Tacógrafo interactivo":["Interactive tachograph","Tacògraf interactiu","Tacógrafo interactivo","Takografo interaktiboa","Tacógrafo interativo","Tachigrafo interattivo","Interaktiver Tachograph","Tachygraphe interactif"],
    "Desliza para montar":["Scroll to assemble","Llisca per muntar","Desliza para montar","Irristatu muntatzeko","Deslize para montar","Scorri per assemblare","Scrollen zum Montieren","Défiler pour assembler"],
    "Elige con ▲ ▼ y pulsa OK":["Use ▲ ▼ and press OK","Tria amb ▲ ▼ i prem OK","Escolle con ▲ ▼ e preme OK","Hautatu ▲ ▼ eta sakatu OK","Escolha com ▲ ▼ e prima OK","Scegli con ▲ ▼ e premi OK","Mit ▲ ▼ wählen und OK drücken","Choisissez avec ▲ ▼ et validez par OK"],
    "Saltar al contenido":["Skip to content","Salta al contingut","Ir ao contido","Edukira joan","Ir para o conteúdo","Vai al contenuto","Zum Inhalt","Aller au contenu"],
    "Soluciones":["Solutions","Solucions","Solucións","Irtenbideak","Soluções","Soluzioni","Lösungen","Solutions"],
    "Tacógrafo digital":["Digital tachograph","Tacògraf digital","Tacógrafo dixital","Takografo digitala","Tacógrafo digital","Tachigrafo digitale","Digitaler Tachograph","Tachygraphe numérique"],
    "Control de jornada":["Working hours","Control de jornada","Control de xornada","Lanaldiaren kontrola","Horário de trabalho","Orario di lavoro","Arbeitszeiten","Temps de travail"],
    "Documentación digital":["Digital documents","Documentació digital","Documentación dixital","Dokumentu digitalak","Documentos digitais","Documenti digitali","Digitale Dokumente","Documents numériques"],
    "Cómo funciona":["How it works","Com funciona","Como funciona","Nola dabil","Como funciona","Come funziona","So geht’s","Fonctionnement"],
    "Contacto":["Contact","Contacte","Contacto","Kontaktua","Contacto","Contatti","Kontakt","Contact"],
    "Soporte":["Support","Suport","Soporte","Laguntza","Apoio","Assistenza","Support","Assistance"],
    "Acceso clientes":["Client login","Accés clients","Acceso clientes","Bezeroen sarbidea","Área de cliente","Area clienti","Kundenlogin","Espace client"],
    "Software para el transporte":["Transport software","Programari per al transport","Software para o transporte","Garraiorako softwarea","Software para transportes","Software per i trasporti","Transportsoftware","Logiciel de transport"],
    "Tu flota.":["Your fleet.","La teva flota.","A túa frota.","Zure flota.","A sua frota.","La tua flotta.","Ihre Flotte.","Votre flotte."],
    "En movimiento.":["On the move.","En moviment.","En movemento.","Mugimenduan.","Em movimento.","In movimento.","In Bewegung.","En mouvement."],
    "Bajo control.":["Under control.","Sota control.","Baixo control.","Kontrolpean.","Sob controlo.","Sotto controllo.","Im Griff.","Sous contrôle."],
    "Ver soluciones":["See solutions","Veure solucions","Ver solucións","Ikusi aukerak","Ver soluções","Vedi soluzioni","Lösungen ansehen","Voir les solutions"],
    "¿Qué necesitas":["What do you need","Què necessites","Que precisas","Zer kudeatu","O que precisa","Cosa devi","Was möchten Sie","Que souhaitez-vous"],
    "gestionar?":["to manage?","gestionar?","xestionar?","behar duzu?","de gerir?","gestire?","verwalten?","gérer ?"],
    "De la cabina":["From the cab","De la cabina","Da cabina","Kabinatik","Da cabina","Dalla cabina","Vom Fahrerhaus","De la cabine"],
    "a la oficina.":["to the office.","a l’oficina.","á oficina.","bulegora.","ao escritório.","all’ufficio.","ins Büro.","au bureau."],
    "Antes de":["Getting","Abans de","Antes de","Hasi","Antes de","Prima di","Erste","Avant de"],
    "empezar.":["started.","començar.","comezar.","aurretik.","começar.","iniziare.","Schritte.","commencer."],
    "¿Te enseñamos":["Want to see","Vols conèixer","Queres coñecer","Ezagutu nahi duzu","Quer conhecer","Vuoi scoprire","Interesse an","Envie de découvrir"],
    "Demo interactiva":["Interactive demo","Demo interactiva","Demo interactiva","Demo interaktiboa","Demo interativa","Demo interattiva","Interaktive Demo","Démo interactive"],
    "Gestiona el tacógrafo, las jornadas de tus conductores y la documentación de cada porte con GesaRuta.":["Manage tachographs, driver hours and documents for every shipment with GesaRuta.","Gestiona el tacògraf, les jornades dels conductors i la documentació de cada transport amb GesaRuta.","Xestiona o tacógrafo, as xornadas dos teus condutores e a documentación de cada porte con GesaRuta.","Kudeatu takografoa, gidarien lanaldiak eta garraio bakoitzaren agiriak GesaRutarekin.","Faça a gestão do tacógrafo, dos horários dos motoristas e dos documentos de cada transporte com a GesaRuta.","Gestisci il tachigrafo, gli orari degli autisti e i documenti di ogni trasporto con GesaRuta.","Verwalten Sie Tachographen, Arbeitszeiten und Transportdokumente mit GesaRuta.","Gérez le tachygraphe, les horaires de vos conducteurs et les documents de chaque transport avec GesaRuta."],
    "Solicitar una demo":["Request a demo","Demana una demo","Solicitar unha demo","Eskatu demo bat","Pedir uma demo","Richiedi una demo","Demo anfragen","Demander une démo"],
    "Ver GesaDeCA":["Watch GesaDeCA","Veure GesaDeCA","Ver GesaDeCA","Ikusi GesaDeCA","Ver GesaDeCA","Guarda GesaDeCA","GesaDeCA ansehen","Voir GesaDeCA"],
    "Descargas y alertas del tacógrafo":["Tachograph downloads and alerts","Descàrregues i alertes del tacògraf","Descargas e alertas do tacógrafo","Takografoaren deskargak eta alertak","Descargas e alertas do tacógrafo","Download e avvisi del tachigrafo","Downloads und Warnmeldungen","Téléchargements et alertes"],
    "Consulta qué vehículos y tarjetas tienen la descarga al día. Revisa las alertas de conducción y descanso antes de preparar tus informes.":["Check vehicle and card downloads and review driving and rest alerts before preparing reports.","Comprova les descàrregues de vehicles i targetes. Revisa les alertes de conducció i descans abans de preparar informes.","Comproba as descargas de vehículos e tarxetas. Revisa as alertas de condución e descanso antes de preparar os informes.","Egiaztatu ibilgailuen eta txartelen deskargak. Berrikusi gidatze- eta atseden-alertak txostenak prestatu aurretik.","Confira as descargas dos veículos e cartões. Reveja os alertas de condução e repouso antes de preparar os relatórios.","Verifica i download di veicoli e carte. Controlla gli avvisi di guida e riposo prima di preparare i rapporti.","Prüfen Sie Downloads von Fahrzeugen und Fahrerkarten sowie Hinweise zu Lenk- und Ruhezeiten vor der Berichterstellung.","Vérifiez les téléchargements des véhicules et des cartes ainsi que les alertes de conduite et de repos avant de préparer vos rapports."],
    "Descarga remota y custodia de ficheros":["Remote downloads and file storage","Descàrrega remota i custòdia de fitxers","Descarga remota e custodia de ficheiros","Urruneko deskarga eta fitxategien zaintza","Descarga remota e arquivo de ficheiros","Download remoto e archivio dei file","Ferndownload und Dateiarchivierung","Téléchargement à distance et archivage"],
    "Avisos por conductor y vehículo":["Driver and vehicle alerts","Avisos per conductor i vehicle","Avisos por condutor e vehículo","Gidarien eta ibilgailuen abisuak","Avisos por motorista e veículo","Avvisi per autista e veicolo","Hinweise je Fahrer und Fahrzeug","Alertes par conducteur et véhicule"],
    "Informes de actividad e infracciones":["Activity and infringement reports","Informes d’activitat i infraccions","Informes de actividade e infraccións","Jarduera eta arau-hausteen txostenak","Relatórios de atividade e infrações","Rapporti su attività e infrazioni","Berichte über Aktivitäten und Verstöße","Rapports d’activité et d’infractions"],
    "Solicitar propuesta":["Request a quote","Demana una proposta","Solicitar proposta","Eskatu proposamena","Pedir proposta","Richiedi un preventivo","Angebot anfordern","Demander un devis"],
    "Las horas de cada conductor":["Hours by driver","Les hores de cada conductor","As horas de cada condutor","Gidari bakoitzaren orduak","As horas de cada motorista","Le ore di ogni autista","Arbeitsstunden je Fahrer","Les heures de chaque conducteur"],
    "Distingue conducción, otros trabajos, disponibilidad y descanso. Compara los tiempos registrados con la jornada del convenio que aplica a tu equipo.":["Separate driving, other work, availability and rest. Compare recorded hours with your collective agreement.","Distingeix conducció, altres treballs, disponibilitat i descans. Compara el temps registrat amb la jornada del conveni.","Distingue condución, outros traballos, dispoñibilidade e descanso. Compara o tempo rexistrado coa xornada do convenio.","Bereizi gidatzea, bestelako lanak, prestasuna eta atsedena. Alderatu orduak hitzarmeneko lanaldiarekin.","Distinga condução, outros trabalhos, disponibilidade e repouso. Compare as horas com o horário da convenção coletiva.","Distingui guida, altri lavori, disponibilità e riposo. Confronta gli orari con il contratto collettivo.","Unterscheiden Sie Lenkzeit, sonstige Arbeit, Bereitschaft und Ruhezeit. Vergleichen Sie die Zeiten mit dem Tarifvertrag.","Distinguez conduite, autres tâches, disponibilité et repos. Comparez les horaires à la convention collective."],
    "Desglose de actividad por día":["Daily activity breakdown","Detall diari de l’activitat","Detalle da actividade diaria","Eguneko jardueraren xehetasunak","Atividade por dia","Attività giornaliera","Tagesübersicht","Activité par jour"],
    "Detección de excesos de jornada":["Excess hours detection","Detecció d’excessos de jornada","Detección de excesos de xornada","Gehiegizko lanorduak hautematea","Deteção de horas em excesso","Rilevamento delle ore in eccesso","Arbeitszeitüberschreitungen erkennen","Détection des dépassements horaires"],
    "Informes para administración":["Reports for administration","Informes per a administració","Informes para administración","Administraziorako txostenak","Relatórios administrativos","Rapporti per l’amministrazione","Berichte für die Verwaltung","Rapports administratifs"],
    "El documento de cada porte, en el móvil":["Transport documents on your phone","El document de cada transport, al mòbil","O documento de cada porte, no móbil","Garraio-agiria mugikorrean","Documentos de transporte no telemóvel","I documenti di trasporto sul telefono","Transportdokumente auf dem Handy","Les documents de transport sur mobile"],
    "Crea el documento de control administrativo en la oficina. El conductor puede mostrarlo con un código QR durante el trayecto.":["Create the administrative control document in the office. Drivers can present it via QR code on the road.","Crea el document de control administratiu a l’oficina. El conductor el pot mostrar amb un codi QR durant el trajecte.","Crea o documento de control administrativo na oficina. O condutor pode amosalo cun código QR durante o traxecto.","Sortu administrazio-kontroleko agiria bulegoan. Gidariak QR kodearekin erakuts dezake bidean.","Crie o documento de controlo administrativo no escritório. O motorista pode apresentá-lo através de um código QR.","Crea il documento di controllo amministrativo in ufficio. L’autista può mostrarlo con un codice QR durante il viaggio.","Erstellen Sie das Kontrolldokument im Büro. Unterwegs kann der Fahrer es per QR-Code vorzeigen.","Créez le document de contrôle administratif au bureau. Le conducteur peut le présenter par code QR en route."],
    "Acceso por QR desde el móvil":["Mobile QR access","Accés per QR des del mòbil","Acceso por QR desde o móbil","QR bidezko sarbidea mugikorretik","Acesso por QR no telemóvel","Accesso tramite QR dal telefono","Mobiler Zugriff per QR-Code","Accès par QR sur mobile"],
    "Registro de la entrega":["Delivery records","Registre del lliurament","Rexistro da entrega","Entregaren erregistroa","Registo da entrega","Registrazione della consegna","Liefernachweis","Enregistrement de la livraison"],
    "Histórico de documentos":["Document history","Historial de documents","Historial de documentos","Agirien historia","Histórico de documentos","Storico documenti","Dokumentenarchiv","Historique des documents"],
    "Conocer GesaDeCA":["Explore GesaDeCA","Descobreix GesaDeCA","Coñecer GesaDeCA","Ezagutu GesaDeCA","Conhecer a GesaDeCA","Scopri GesaDeCA","GesaDeCA entdecken","Découvrir GesaDeCA"],
    "Descarga los registros":["Download records","Descarrega els registres","Descarga os rexistros","Deskargatu erregistroak","Descarregue os registos","Scarica i dati","Daten herunterladen","Téléchargez les données"],
    "Con GESATD, reúne los ficheros del tacógrafo y de las tarjetas de conductor.":["Collect tachograph and driver card files with GESATD.","Amb GESATD, recull els fitxers del tacògraf i de les targetes de conductor.","Con GESATD, reúne os ficheiros do tacógrafo e das tarxetas de condutor.","Bildu takografoaren eta gidari-txartelen fitxategiak GESATDrekin.","Reúna os ficheiros do tacógrafo e dos cartões de motorista com a GESATD.","Raccogli i file del tachigrafo e delle carte degli autisti con GESATD.","Sammeln Sie mit GESATD die Dateien von Tachographen und Fahrerkarten.","Rassemblez les fichiers du tachygraphe et des cartes conducteurs avec GESATD."],
    "Revisa las jornadas":["Review working hours","Revisa les jornades","Revisa as xornadas","Berrikusi lanaldiak","Reveja os horários","Verifica gli orari","Arbeitszeiten prüfen","Vérifiez les horaires"],
    "En GESALAB, comprueba los tiempos de trabajo y localiza los días que requieren revisión.":["Check working times and identify days to review with GESALAB.","A GESALAB, comprova els temps de treball i localitza els dies que cal revisar.","En GESALAB, comproba os tempos de traballo e localiza os días que precisan revisión.","Egiaztatu lanorduak GESALABen eta aurkitu berrikusi beharreko egunak.","Na GESALAB, confira as horas de trabalho e identifique os dias a rever.","Con GESALAB, controlla i tempi di lavoro e individua i giorni da esaminare.","Überprüfen Sie mit GESALAB die Arbeitszeiten und finden Sie auffällige Tage.","Avec GESALAB, vérifiez les temps de travail et repérez les jours à examiner."],
    "Documenta el transporte":["Document each shipment","Documenta el transport","Documenta o transporte","Prestatu garraio-agiriak","Documente o transporte","Documenta il trasporto","Transport dokumentieren","Documentez le transport"],
    "Prepara el DeCA y comparte el acceso con el conductor. Al finalizar, consulta el registro de entrega.":["Prepare the DeCA, share access with the driver and check the delivery record afterwards.","Prepara el DeCA i comparteix l’accés amb el conductor. En acabar, consulta el registre de lliurament.","Prepara o DeCA e comparte o acceso co condutor. Ao rematar, consulta o rexistro de entrega.","Prestatu DeCA eta partekatu gidariarekin. Amaitzean, egiaztatu entregaren erregistroa.","Prepare o DeCA, partilhe o acesso com o motorista e consulte o registo da entrega.","Prepara il DeCA, condividi l’accesso con l’autista e consulta la registrazione della consegna.","Erstellen Sie das DeCA, teilen Sie es mit dem Fahrer und prüfen Sie anschließend den Liefernachweis.","Préparez le DeCA, partagez-le avec le conducteur et consultez la preuve de livraison."],
    "Preguntas frecuentes":["Frequently asked questions","Preguntes freqüents","Preguntas frecuentes","Ohiko galderak","Perguntas frequentes","Domande frequenti","Häufige Fragen","Questions fréquentes"],
    "¿Qué solución necesito para el tacógrafo?":["What do I need for the tachograph?","Què necessito per al tacògraf?","Que preciso para o tacógrafo?","Zer behar dut takograforako?","O que preciso para o tacógrafo?","Cosa mi serve per il tachigrafo?","Was brauche ich für den Tachographen?","Quel outil pour le tachygraphe ?"],
    "GESATD organiza las descargas y permite revisar tiempos de conducción y descanso. Para analizar también la jornada laboral según convenio, consulta GESALAB.":["GESATD manages downloads, driving and rest times. Use GESALAB to check working hours against your agreement.","GESATD gestiona descàrregues, conducció i descans. Per analitzar la jornada segons conveni, consulta GESALAB.","GESATD organiza as descargas e os tempos de condución e descanso. Para analizar a xornada segundo convenio, consulta GESALAB.","GESATDk deskargak eta gidatze- eta atseden-denborak kudeatzen ditu. Hitzarmenaren araberako lanaldia aztertzeko, erabili GESALAB.","A GESATD organiza as descargas e os tempos de condução e repouso. Para analisar o horário segundo a convenção, consulte a GESALAB.","GESATD organizza i download e i tempi di guida e riposo. Per analizzare gli orari secondo il contratto, consulta GESALAB.","GESATD verwaltet Downloads, Lenk- und Ruhezeiten. GESALAB analysiert die Arbeitszeiten gemäß Tarifvertrag.","GESATD gère les téléchargements et les temps de conduite et de repos. GESALAB analyse les horaires selon la convention collective."],
    "¿Cómo accede el conductor al DeCA?":["How does the driver access the DeCA?","Com accedeix el conductor al DeCA?","Como accede o condutor ao DeCA?","Nola ikusten du gidariak DeCA?","Como acede o motorista ao DeCA?","Come accede l’autista al DeCA?","Wie erhält der Fahrer Zugriff auf das DeCA?","Comment le conducteur accède-t-il au DeCA ?"],
    "El conductor puede consultar el documento en su móvil y mostrar el código QR durante el porte.":["Drivers can view the document on their phone and show the QR code during transport.","El conductor pot consultar el document al mòbil i mostrar el codi QR durant el transport.","Pode consultar o documento no móbil e amosar o código QR durante o porte.","Gidariak mugikorrean ikus dezake agiria eta QR kodea erakutsi bidean.","Pode consultar o documento no telemóvel e apresentar o código QR durante o transporte.","L’autista può consultare il documento sul telefono e mostrare il codice QR durante il trasporto.","Der Fahrer kann das Dokument auf dem Handy einsehen und den QR-Code vorzeigen.","Il consulte le document sur son téléphone et présente le code QR pendant le transport."],
    "¿Está disponible el eCMR?":["Is eCMR available?","Està disponible l’eCMR?","Está dispoñible o eCMR?","eCMR erabil daiteke?","O eCMR está disponível?","È disponibile l’eCMR?","Ist eCMR verfügbar?","L’eCMR est-il disponible ?"],
    "El eCMR está previsto para una fase posterior. Actualmente puedes gestionar el documento de control administrativo digital con GesaDeCA.":["eCMR is planned for a later phase. GesaDeCA already handles digital administrative control documents.","L’eCMR està previst per a més endavant. Ara pots gestionar el document de control administratiu digital amb GesaDeCA.","O eCMR está previsto para máis adiante. Xa podes xestionar o documento de control administrativo dixital con GesaDeCA.","eCMR aurrerago iritsiko da. GesaDeCArekin administrazio-kontroleko agiri digitala kudea dezakezu dagoeneko.","O eCMR está previsto para mais tarde. Já pode gerir o documento de controlo administrativo digital com a GesaDeCA.","L’eCMR è previsto in una fase successiva. Puoi già gestire il documento di controllo amministrativo digitale con GesaDeCA.","eCMR ist für später geplant. Digitale Kontrolldokumente können Sie bereits mit GesaDeCA verwalten.","L’eCMR est prévu pour plus tard. GesaDeCA gère déjà le document de contrôle administratif numérique."],
    "¿Dónde puedo pedir ayuda?":["Where can I get help?","On puc demanar ajuda?","Onde podo pedir axuda?","Non eska dezaket laguntza?","Onde posso pedir ajuda?","Dove posso chiedere aiuto?","Wo erhalte ich Hilfe?","Où trouver de l’aide ?"],
    "Contacta con nuestro equipo":["Contact our team","Contacta amb nosaltres","Contacta co equipo","Jarri gurekin harremanetan","Contacte a nossa equipa","Contatta il nostro team","Kontaktieren Sie uns","Contactez notre équipe"],
    "o busca tu":["or find your","o busca la","ou busca a","edo bilatu","ou procure a","o cerca la","oder finden Sie Ihre","ou trouvez"],
    "delegación más cercana":["nearest branch","delegació més propera","delegación máis próxima","hurbilen duzun bulegoa","delegação mais próxima","sede più vicina","nächste Niederlassung","l’agence la plus proche"],
    ". Para asistencia remota, utiliza el botón de soporte.":[". For remote assistance, use the support button.",". Per a assistència remota, fes servir el botó de suport.",". Para asistencia remota, utiliza o botón de soporte.",". Urruneko laguntzarako, erabili laguntza-botoia.",". Para assistência remota, utilize o botão de apoio.",". Per l’assistenza remota usa il pulsante di assistenza.",". Für Fernwartung wählen Sie Support.",". Pour une aide à distance, utilisez le bouton d’assistance."],
    "Hablemos":["Get in touch","Parlem","Falemos","Hitz egin dezagun","Vamos falar","Parliamone","Kontakt","Parlons-en"],
    "Una empresa de Gesa Grupo":["A Gesa Grupo company","Una empresa de Gesa Grupo","Unha empresa de Gesa Grupo","Gesa Grupoko enpresa","Uma empresa do Gesa Grupo","Un’azienda di Gesa Grupo","Ein Unternehmen von Gesa Grupo","Une société de Gesa Grupo"],
    "Atención al cliente":["Customer service","Atenció al client","Atención ao cliente","Bezeroentzako arreta","Apoio ao cliente","Servizio clienti","Kundendienst","Service client"],
    "Delegaciones":["Branches","Delegacions","Delegacións","Bulegoak","Delegações","Sedi","Standorte","Agences"],
    "Soporte remoto":["Remote support","Suport remot","Soporte remoto","Urruneko laguntza","Apoio remoto","Assistenza remota","Fernwartung","Assistance à distance"],
    "Web corporativa ↗":["Corporate site ↗","Web corporativa ↗","Web corporativa ↗","Enpresaren webgunea ↗","Site institucional ↗","Sito aziendale ↗","Unternehmensseite ↗","Site du groupe ↗"],
    "Dónde estamos":["Locations","On som","Onde estamos","Non gaude","Onde estamos","Dove siamo","Standorte","Nos implantations"],
    "Aviso legal":["Legal notice","Avís legal","Aviso legal","Lege-oharra","Aviso legal","Note legali","Impressum","Mentions légales"],
    "Privacidad":["Privacy","Privacitat","Privacidade","Pribatutasuna","Privacidade","Privacy","Datenschutz","Confidentialité"],
    "Cookies":["Cookies","Galetes","Cookies","Cookieak","Cookies","Cookie","Cookies","Cookies"],
    "Configurar cookies":["Cookie settings","Configura les galetes","Configurar cookies","Cookieak konfiguratu","Configurar cookies","Configura cookie","Cookie-Einstellungen","Gérer les cookies"],
    "Si necesitas ayuda,":["If you need help,","Si necessites ajuda,","Se precisas axuda,","Laguntza behar baduzu,","Se precisar de ajuda,","Se hai bisogno di aiuto,","Bei Fragen","Besoin d’aide ?"],
    "contacta con nuestro equipo":["contact our team","contacta amb nosaltres","contacta co equipo","jarri gurekin harremanetan","contacte a nossa equipa","contatta il nostro team","kontaktieren Sie uns","Contactez notre équipe"],
    ". Cuando nuestro equipo te lo indique, descarga AnyDesk para Windows.":[". Download AnyDesk for Windows when instructed by our team.",". Descarrega AnyDesk per a Windows quan t’ho indiquem.",". Cando cho indiquemos, descarga AnyDesk para Windows.",". Guk esandakoan, deskargatu Windows-erako AnyDesk.",". Quando lhe indicarmos, descarregue o AnyDesk para Windows.",". Scarica AnyDesk per Windows quando te lo chiediamo.",". Laden Sie AnyDesk für Windows auf Anweisung unseres Teams herunter.",". Téléchargez AnyDesk pour Windows à la demande de notre équipe."],
    "Descargar AnyDesk":["Download AnyDesk","Descarrega AnyDesk","Descargar AnyDesk","Deskargatu AnyDesk","Descarregar AnyDesk","Scarica AnyDesk","AnyDesk herunterladen","Télécharger AnyDesk"],
    "Por defecto solo utilizamos las necesarias. Si lo aceptas, Google Analytics nos ayudará a conocer el uso de la web.":["We only use necessary cookies by default. With your consent, Google Analytics helps us understand site usage.","Per defecte només fem servir les galetes necessàries. Si ho acceptes, Google Analytics ens ajudarà a conèixer l’ús de la web.","Por defecto só usamos as necesarias. Se o aceptas, Google Analytics axudaranos a coñecer o uso da web.","Berez, beharrezko cookieak soilik erabiltzen ditugu. Onartuz gero, Google Analytics erabiliko dugu webgunearen erabilera ezagutzeko.","Por predefinição só usamos cookies necessários. Se aceitar, o Google Analytics ajuda-nos a conhecer a utilização do site.","Utilizziamo solo cookie necessari per impostazione predefinita. Con il tuo consenso, Google Analytics ci aiuta a capire come viene usato il sito.","Standardmäßig verwenden wir nur notwendige Cookies. Mit Ihrer Zustimmung analysieren wir die Nutzung der Website mit Google Analytics.","Par défaut, seuls les cookies nécessaires sont utilisés. Avec votre accord, Google Analytics nous aide à comprendre l’utilisation du site."],
    "Política de cookies":["Cookie policy","Política de galetes","Política de cookies","Cookie-politika","Política de cookies","Informativa sui cookie","Cookie-Richtlinie","Politique de cookies"],
    "Solo necesarias":["Necessary only","Només les necessàries","Só necesarias","Beharrezkoak soilik","Apenas necessários","Solo necessari","Nur notwendige","Nécessaires uniquement"],
    "Aceptar todas":["Accept all","Accepta-les totes","Aceptar todas","Onartu guztiak","Aceitar todos","Accetta tutti","Alle akzeptieren","Tout accepter"],
    "Acceder":["Log in","Accedeix","Acceder","Sartu","Entrar","Accedi","Anmelden","Connexion"],
    "Inicio":["Home","Inici","Inicio","Hasiera","Início","Home","Startseite","Accueil"],
    "HABLEMOS DE TU PRÓXIMA RUTA":["LET’S TALK ABOUT YOUR NEXT ROUTE","PARLEM DE LA TEVA PROPERA RUTA","FALEMOS DA TÚA PRÓXIMA RUTA","ZURE HURRENGO IBILBIDEA","A SUA PRÓXIMA ROTA","IL TUO PROSSIMO VIAGGIO","IHRE NÄCHSTE ROUTE","VOTRE PROCHAIN TRAJET"],
    "Estamos cerca.":["We’re nearby.","Som a prop.","Estamos preto.","Hurbil gaude.","Estamos perto.","Siamo vicini.","Ganz in Ihrer Nähe.","À vos côtés."],
    "Hablemos.":["Let’s talk.","Parlem.","Falemos.","Hitz egin dezagun.","Vamos falar.","Parliamone.","Kontakt aufnehmen.","Parlons-en."],
    "Formamos parte de":["Part of","Formem part de","Formamos parte de","Taldeko kide gara","Fazemos parte de","Facciamo parte di","Teil von","Membre de"],
    "Al otro lado,":["Our team","A l’altra banda,","Ao outro lado,","Zure taldea","Do outro lado,","Dall’altra parte,","Ihr Team","Notre équipe"],
    "tu equipo.":["is here for you.","el teu equip.","o teu equipo.","hemen duzu.","a sua equipa.","il tuo team.","ist für Sie da.","à votre écoute."],
    "Resolvemos tus dudas sobre tacógrafos, control laboral y documentación digital.":["Ask us about tachographs, working hours and digital documents.","Resolem els dubtes sobre tacògrafs, jornades i documentació digital.","Resolvemos dúbidas sobre tacógrafos, xornadas e documentación dixital.","Takografo, lanaldi eta dokumentu digitalei buruzko zalantzak argitzen ditugu.","Esclarecemos dúvidas sobre tacógrafos, horários e documentação digital.","Rispondiamo alle domande su tachigrafi, orari e documenti digitali.","Wir helfen bei Fragen zu Tachographen, Arbeitszeiten und digitalen Dokumenten.","Nous répondons à vos questions sur les tachygraphes, les horaires et les documents numériques."],
    "LLÁMANOS":["CALL US","TRUCA’NS","CHÁMANOS","DEITU","LIGUE-NOS","CHIAMACI","ANRUFEN","APPELEZ-NOUS"],
    "ESCRÍBENOS":["EMAIL US","ESCRIU-NOS","ESCRÍBENOS","IDATZI","ESCREVA-NOS","SCRIVICI","E-MAIL","ÉCRIVEZ-NOUS"],
    "DELEGACIÓN CENTRAL":["HEAD OFFICE","SEU CENTRAL","SEDE CENTRAL","EGOITZA NAGUSIA","SEDE","SEDE CENTRALE","ZENTRALE","SIÈGE"],
    "Una red cerca de ti.":["Near you.","Una xarxa a prop teu.","Unha rede preto de ti.","Zure ondoan.","Uma rede perto de si.","Una rete vicina a te.","In Ihrer Nähe.","À proximité."],
    "Encuentra tu delegación":["Find a branch","Troba la teva delegació","Atopa a túa delegación","Aurkitu bulegoa","Encontre a sua delegação","Trova la tua sede","Standort finden","Trouver une agence"],
    "02 / TU CONSULTA":["02 / YOUR ENQUIRY","02 / CONSULTA","02 / A TÚA CONSULTA","02 / KONTSULTA","02 / PEDIDO","02 / RICHIESTA","02 / ANFRAGE","02 / DEMANDE"],
    "¿En qué podemos":["How can we","Com et podem","En que podemos","Nola lagun","Como podemos","Come possiamo","Wie können wir","Comment pouvons-nous"],
    "ayudarte?":["help you?","ajudar?","axudarte?","diezazukegu?","ajudar?","aiutarti?","helfen?","vous aider ?"],
    "Los campos con * son obligatorios.":["Fields marked * are required.","Els camps amb * són obligatoris.","Os campos con * son obrigatorios.","* duten eremuak nahitaezkoak dira.","Os campos com * são obrigatórios.","I campi con * sono obbligatori.","Felder mit * sind Pflichtfelder.","Les champs marqués * sont obligatoires."],
    "Nombre *":["Name *","Nom *","Nome *","Izena *","Nome *","Nome *","Name *","Nom *"],
    "Email *":["Email *","Correu *","Correo *","Posta elektronikoa *","Email *","Email *","E-Mail *","Email *"],
    "Teléfono":["Phone","Telèfon","Teléfono","Telefonoa","Telefone","Telefono","Telefon","Téléphone"],
    "Provincia":["Province","Província","Provincia","Probintzia","Província","Provincia","Provinz","Province"],
    "Número de vehículos":["Number of vehicles","Nombre de vehicles","Número de vehículos","Ibilgailu kopurua","Número de veículos","Numero di veicoli","Fahrzeuganzahl","Nombre de véhicules"],
    "Mensaje *":["Message *","Missatge *","Mensaxe *","Mezua *","Mensagem *","Messaggio *","Nachricht *","Message *"],
    "Se abrirá tu aplicación de correo con el mensaje preparado para que puedas revisarlo y enviarlo.":["Your email app will open with a draft for you to review and send.","S’obrirà l’aplicació de correu amb el missatge preparat per revisar-lo i enviar-lo.","Abrirase a aplicación de correo coa mensaxe preparada para revisala e enviala.","Posta-aplikazioa irekiko da, mezua berrikusi eta bidal dezazun.","A aplicação de email abre com a mensagem pronta para rever e enviar.","Si aprirà l’app di posta con il messaggio da rivedere e inviare.","Ihre E-Mail-App öffnet einen Entwurf zum Prüfen und Senden.","Votre messagerie ouvrira un brouillon à vérifier et à envoyer."],
    "Preparar correo":["Prepare email","Prepara el correu","Preparar correo","Prestatu mezua","Preparar email","Prepara email","E-Mail vorbereiten","Préparer le courriel"],
    "03 / NUESTRAS DELEGACIONES":["03 / OUR BRANCHES","03 / DELEGACIONS","03 / DELEGACIÓNS","03 / BULEGOAK","03 / DELEGAÇÕES","03 / SEDI","03 / STANDORTE","03 / AGENCES"],
    "La misma ruta.":["The same route.","La mateixa ruta.","A mesma ruta.","Ibilbide bera.","A mesma rota.","La stessa strada.","Dieselbe Route.","La même route."],
    "Más cerca de ti.":["Closer to you.","Més a prop teu.","Máis preto de ti.","Zuregandik gertuago.","Mais perto de si.","Più vicini a te.","Näher bei Ihnen.","Plus près de vous."],
    "Encuentra tu delegación y consulta cómo llegar. Estamos presentes en diez ubicaciones de España.":["Find directions to any of our ten locations in Spain.","Troba la teva delegació i consulta com arribar-hi. Tenim deu ubicacions a Espanya.","Atopa a túa delegación e consulta como chegar. Estamos en dez lugares de España.","Bilatu bulegoa eta ikusi nola iritsi. Hamar kokaleku ditugu Espainian.","Encontre a delegação e veja como chegar. Estamos em dez locais em Espanha.","Trova la tua sede e scopri come arrivare. Siamo presenti in dieci località in Spagna.","Finden Sie die Anfahrt zu unseren zehn Standorten in Spanien.","Consultez les itinéraires vers nos dix agences en Espagne."],
    "Nuestras delegaciones · Gesa Grupo":["Our branches · Gesa Grupo","Delegacions · Gesa Grupo","Delegacións · Gesa Grupo","Bulegoak · Gesa Grupo","Delegações · Gesa Grupo","Sedi · Gesa Grupo","Standorte · Gesa Grupo","Agences · Gesa Grupo"],
    "Abrir en Google Maps ↗":["Open in Google Maps ↗","Obre a Google Maps ↗","Abrir en Google Maps ↗","Ireki Google Maps-en ↗","Abrir no Google Maps ↗","Apri in Google Maps ↗","In Google Maps öffnen ↗","Ouvrir dans Google Maps ↗"]};
  const originals = new WeakMap();
  function translatePage(language) {
    document.documentElement.lang = language;
    const column = locales.indexOf(language);
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (node.parentElement.closest('script,style,.language-selector,textarea,.form-consent,[data-no-translate]')) continue;
      const source = originals.get(node) || node.nodeValue;
      const key = source.trim();
      if (!Object.hasOwn(labels, key)) continue;
      originals.set(node, source);
      node.nodeValue = column < 0 ? source : source.replace(key, labels[key][column]);
    }
    document.querySelectorAll('.sample,.form-consent,.office-grid').forEach(element => element.lang = 'es');
  }
  const selectLanguage = (option) => {
    const language = option.dataset.language;
    renderLanguage(option);
    try { localStorage.setItem('gesaruta-language', language); } catch { /* Storage may be unavailable. */ }
    translatePage(language);
  };
  if (languageSelector && languageToggle && languageMenu) {
    try {
      const savedOption = languageOptions.find((option) => option.dataset.language === localStorage.getItem('gesaruta-language'));
      if (savedOption) {
        renderLanguage(savedOption);
        if (savedOption.dataset.language !== 'es') {
          document.addEventListener('DOMContentLoaded', () => translatePage(savedOption.dataset.language));
        }
      }
    } catch { /* Keep the default language when storage is unavailable. */ }
    languageToggle.addEventListener('click', () => setLanguageOpen(languageMenu.hidden));
    languageOptions.forEach((option) => option.addEventListener('click', () => {
      selectLanguage(option);
      setLanguageOpen(false);
      languageToggle.focus();
    }));
    languageSelector.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        setLanguageOpen(false);
        languageToggle.focus();
        event.preventDefault();
      }
      if (['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) {
        event.preventDefault();
        setLanguageOpen(true);
        const current = languageOptions.indexOf(document.activeElement);
        const next = event.key === 'Home' ? 0 : event.key === 'End' ? languageOptions.length - 1
          : current < 0 ? (event.key === 'ArrowUp' ? languageOptions.length - 1 : 0)
          : (current + (event.key === 'ArrowDown' ? 1 : -1) + languageOptions.length) % languageOptions.length;
        languageOptions[next].focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (!languageSelector.contains(event.target)) setLanguageOpen(false);
    });
    languageSelector.addEventListener('focusout', (event) => {
      if (!languageSelector.contains(event.relatedTarget)) setLanguageOpen(false);
    });
  }

  // Secondary pages retain their own headers.
  const compactMenu = document.querySelector('.menu-toggle');
  if (compactMenu) {
    const setOpen = open => {
      compactMenu.setAttribute('aria-expanded', String(open));
      compactMenu.querySelector('.sr-only').textContent = open ? 'Cerrar menú' : 'Abrir menú';
    };
    compactMenu.addEventListener('click', () => setOpen(compactMenu.getAttribute('aria-expanded') !== 'true'));
    document.addEventListener('click', event => {
      if (!compactMenu.contains(event.target)) setOpen(false);
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && compactMenu.getAttribute('aria-expanded') === 'true') {
        setOpen(false);
        compactMenu.focus();
      }
    });
  }
  if (!document.querySelector('.mast')) return;

  // Header and dismissible navigation
  const menu = document.querySelector('.toggle');
  const nav = document.getElementById('nav');
  const products = nav.querySelector('.products');
  function closeMenu() {
    menu.setAttribute('aria-expanded', 'false');
    products.open = false;
  }
  menu.addEventListener('click', () => {
    if (menu.getAttribute('aria-expanded') === 'true') closeMenu();
    else menu.setAttribute('aria-expanded', 'true');
  });
  document.addEventListener('click', event => {
    if (!products.contains(event.target) || event.target.closest('a')) products.open = false;
    if (!menu.contains(event.target) && (!nav.contains(event.target) || event.target.closest('a,button'))) closeMenu();
  });
  document.addEventListener('focusin', event => {
    if (!products.contains(event.target)) products.open = false;
    if (!nav.contains(event.target) && !menu.contains(event.target)) closeMenu();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape') return;
    if (products.open) {
      products.open = false;
      products.querySelector('summary').focus();
    } else if (menu.getAttribute('aria-expanded') === 'true') {
      closeMenu();
      menu.focus();
    }
  });

  // Three fictional shifts. Blocks are [activity, minutes] in chronological order.
  // Driving and other work count towards effective working time.
  const shifts = [
    {
      download: 'Hoy, 08:15', file: 'V_01.TGD', status: 'Al día', start: 420,
      blocks: [['work',30],['driving',240],['idle',45],['driving',195],['work',45],['idle',45]],
      doc:'DeCA · 0082', state:'Entregado', origin:'Santander', destination:'Madrid',
      event:'Entrega registrada', time:'16:30 h',
    },
    {
      download: 'Hoy, 08:20', file: 'V_02.TGD', status: 'Al día', start: 465,
      blocks: [['work',60],['driving',165],['idle',60],['work',30],['driving',180],['work',15]],
      doc:'DeCA · 0083', state:'Entregado', origin:'Bilbao', destination:'Zaragoza',
      event:'Entrega registrada', time:'14:15 h',
    },
    {
      download: 'Hace 28 días', file: 'V_03.TGD', status: 'Revisar', start: 390,
      blocks: [['work',30],['driving',210],['idle',45],['driving',150],['work',30]],
      doc:'DeCA · 0084', state:'En ruta', origin:'Oviedo', destination:'Vigo',
      event:'Salida registrada', time:'07:00 h',
    },
  ];
  function selectVehicle(index) {
    const shift = shifts[index];
    const totals = { driving:0, work:0, idle:0 };
    const chart = document.querySelector('.timeline');
    const duration = m => [m >= 60 && Math.floor(m / 60) + ' h', m % 60 && (m % 60) + ' min'].filter(Boolean).join(' ') || '0 min';
    const clock = m => [Math.floor(m / 60), m % 60].map(n => String(n).padStart(2, '0')).join(':');
    chart.replaceChildren();
    for (const [activity, minutes] of shift.blocks) {
      totals[activity] += minutes;
      const block = document.createElement('span');
      block.className = activity;
      block.style.flexGrow = minutes;
      chart.append(block);
    }
    const total = totals.driving + totals.work;
    const values = {
      ...shift, total:duration(total), driving:duration(totals.driving), work:duration(totals.work),
      idle:duration(totals.idle), start:clock(shift.start), end:clock(shift.start + total + totals.idle),
    };
    document.dispatchEvent(new CustomEvent('vehiclechange',{ detail:{index,values,totals} }));
    document.querySelectorAll('[data-field]').forEach(field => {
      field.textContent = values[field.dataset.field];
      if (field.tagName === 'EM') field.classList.toggle('warning', index === 2);
    });
    document.querySelectorAll('[data-unit]').forEach(button => {
      button.setAttribute('aria-pressed', String(Number(button.dataset.unit) === index));
    });
  }
  document.querySelectorAll('[data-unit]').forEach(button => {
    button.addEventListener('click', () => selectVehicle(Number(button.dataset.unit)));
  });
  if (document.querySelector('[data-unit]')) selectVehicle(0);

  // Product links are shareable, and all content remains readable without JS.
  const solutions = document.querySelector('.solutions');
  if (solutions) {
    const links = [...solutions.querySelectorAll('.tabs a')];
    const panels = [...solutions.querySelectorAll('.solution')];
    function showProduct(hash) {
      const current = links.find(link => link.hash === hash) || links[0];
      links.forEach(link => {
        if (link === current) link.setAttribute('aria-current', 'true');
        else link.removeAttribute('aria-current');
      });
      panels.forEach(panel => { panel.hidden = panel.id !== current.hash.slice(1); });
    }
    function syncProduct() {
      showProduct(location.hash);
      if (links.some(link => link.hash === location.hash)) solutions.scrollIntoView({behavior: 'instant'});
    }
    solutions.classList.add('enhanced');
    document.querySelectorAll('a[href*="#"]').forEach(link => {
      if (link.pathname !== '/' || !links.some(item => item.hash === link.hash)) return;
      link.addEventListener('click', event => {
        if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.defaultPrevented) return;
        event.preventDefault();
        if (link.hash !== location.hash) history.pushState(null, '', link.hash);
        showProduct(link.hash);
        if (!link.closest('.tabs')) {
          solutions.scrollIntoView();
          solutions.querySelector('[aria-current]').focus({ preventScroll: true });
        }
      });
    });
    syncProduct();
    window.addEventListener('hashchange', syncProduct);
    if (links.some(link => link.hash === location.hash)) window.addEventListener('load', syncProduct, {once:true});
  }

  document.querySelectorAll('[data-open]').forEach(button => {
    const dialog = document.getElementById(button.dataset.open);
    button.addEventListener('click', () => {
      dialog.showModal();
      const video = dialog.querySelector('video');
      if (video) {
        if (!video.src) video.src = video.dataset.src;
        video.play().catch(() => { /* Keep native controls available. */ });
      }
    });
  });
  document.querySelectorAll('dialog').forEach(dialog => {
    dialog.querySelector('.close').addEventListener('click', () => dialog.close());
    dialog.addEventListener('close', () => dialog.querySelector('video')?.pause());
    dialog.addEventListener('click', event => {
      if (event.target !== dialog) return;
      const rect = dialog.getBoundingClientRect();
      if (event.clientX < rect.left || event.clientX > rect.right ||
          event.clientY < rect.top || event.clientY > rect.bottom) dialog.close();
    });
  });

  // Analytics is opt-in. The footer opens the preferences on every page.
  const consentKey = 'gesaruta-cookie-consent';
  const analyticsId = 'G-MJ1S7P0BSZ';
  let choice = 'necessary';
  try { choice = localStorage.getItem(consentKey) || choice; } catch { /* use essentials */ }
  function applyConsent() {
    document.querySelectorAll('[data-choice]').forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.choice === choice));
    });
    window['ga-disable-' + analyticsId] = choice !== 'all';
    if (choice !== 'all' || document.getElementById('analytics')) return;
    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }
    gtag('js', new Date());
    gtag('config', analyticsId);
    const script = document.createElement('script');
    script.id = 'analytics';
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + analyticsId;
    document.head.append(script);
  }
  applyConsent();
  document.querySelectorAll('[data-choice]').forEach(button => {
    button.addEventListener('click', () => {
      choice = button.dataset.choice;
      try { localStorage.setItem(consentKey, choice); } catch { /* session only */ }
      applyConsent();
      button.closest('dialog').close();
    });
  });
})();
